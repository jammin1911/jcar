<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { page } from '$app/state';
  import { plusCircleIcon, pinIcon, icons, iconsDark } from '$lib/icons';
  import { groupOdometerInput } from '$lib/odometer';

  interface FormValues {
    odometer: string;
    price: string;
    volume: string;
    totalCost: string;
    notes: string;
    partial: boolean;
    missed: boolean;
    datetime: string;
  }

  interface Props {
    title: string;
    kind: 'fuel' | 'service' | 'expense';
    vehicleName: string;
    prevOdometer: string;
    defaultDateTime: string;
    locationId?: number | null;
    locationLabel?: string;
    error?: string;
    /** info banner above the form */
    info?: string;
    /** when set, an AI chip shows beside save */
    aiHref?: string;
    /** prefilled values when editing */
    values?: FormValues | null;
    /** the record being edited, turns on the delete button */
    recordId?: number | null;
    /** photos already on the record being edited */
    photos?: { id: number; bytes: number }[];
    /** cost tracking vehicle, no odometer or partial/missed fields */
    costTracking?: boolean;
    /** who entered the record being edited, shown read-only when set */
    recordedBy?: string;
    /** unit labels for the field suffixes */
    distUnit?: string;
    volUnit?: string;
    theme?: string;
  }
  let { title, kind, vehicleName, prevOdometer, defaultDateTime, locationId = null, locationLabel = '', error, info, aiHref, values = null, recordId = null, photos = [], costTracking = false, recordedBy = '', distUnit = 'km', volUnit = 'L', theme = 'light' }: Props = $props();

  const kindIcon = (theme === 'dark' ? { ...icons, ...iconsDark } : icons)[kind === 'fuel' ? 'fuel' : kind];
  const notesLabel = kind === 'service' ? 'Service Notes' : kind === 'expense' ? 'Expense Notes' : '';
  const pickerFrom = recordId ? `${page.url.pathname}?edit=${recordId}` : page.url.pathname;

  // picked photos join the row as squares and picking more adds up,
  // the input file list gets rebuilt from state with DataTransfer so
  // removed picks never reach the server
  const MAX_PHOTOS = 10;
  let photoInput = $state<HTMLInputElement | null>(null);
  let pending = $state<{ file: File; url: string }[]>([]);
  function syncPhotoInput() {
    if (!photoInput) return;
    const dt = new DataTransfer();
    for (const p of pending) dt.items.add(p.file);
    photoInput.files = dt.files;
  }
  function onPickPhotos() {
    const picked = Array.from(photoInput?.files ?? []);
    const room = Math.max(0, MAX_PHOTOS - photos.length - pending.length);
    for (const f of picked.slice(0, room)) {
      pending = [...pending, { file: f, url: URL.createObjectURL(f) }];
    }
    syncPhotoInput();
  }
  function removePending(i: number) {
    URL.revokeObjectURL(pending[i].url);
    pending = pending.filter((_, j) => j !== i);
    syncPhotoInput();
  }

  // the service and expense notes box grows to fit the whole note
  // so nothing hides behind a scrollbar, it sizes once on load and
  // again on every input
  function autoGrow(node: HTMLTextAreaElement) {
    const resize = () => {
      node.style.height = 'auto';
      node.style.height = `${node.scrollHeight + 2}px`;
    };
    resize();
    requestAnimationFrame(resize);
    node.addEventListener('input', resize);
    return {
      destroy() {
        node.removeEventListener('input', resize);
      }
    };
  }

  // the fuel numbers are live linked: on every keystroke one of
  // price, volume and total is calculated from the other two. the
  // calculated field is the empty one when there is exactly one, and
  // otherwise follows the preference order total, then volume, then
  // price, sticking with the field the calc already owns when it can.
  type FuelField = 'price' | 'volume' | 'total';
  const FUEL_PREF: FuelField[] = ['total', 'volume', 'price'];
  let price = $state(values?.price ?? '');
  let volume = $state(values?.volume ?? '');
  let totalCost = $state(values?.totalCost ?? '');
  // the field whose current value came from the calc, if any. only a
  // machine filled value is ever cleared again by the calc, a value
  // the user typed or a saved one is left alone.
  let fuelMachine = $state<FuelField | null>(null);

  function fuelNum(s: string): number {
    const n = parseFloat(s);
    return s.trim() !== '' && Number.isFinite(n) && n >= 0 ? n : NaN;
  }
  function fuelFmt(n: number, field: FuelField): string {
    if (field === 'total') return n.toFixed(2);
    return n.toFixed(3).replace(/\.?0+$/, '');
  }
  function fuelSet(field: FuelField, text: string) {
    if (field === 'price') price = text;
    else if (field === 'volume') volume = text;
    else totalCost = text;
  }
  function fuelValue(field: FuelField): string {
    return field === 'price' ? price : field === 'volume' ? volume : totalCost;
  }
  function fuelChoose(edited: FuelField): FuelField | null {
    const others = FUEL_PREF.filter((f) => f !== edited);
    const empty = others.filter((f) => fuelValue(f).trim() === '');
    if (empty.length === 1) return empty[0];
    if (empty.length === 2) return null;
    if (fuelMachine && others.includes(fuelMachine)) return fuelMachine;
    return others[0];
  }
  function onFuelInput(field: FuelField, e: Event) {
    fuelSet(field, (e.currentTarget as HTMLInputElement).value);
    if (fuelMachine === field) fuelMachine = null;
    const d = fuelChoose(field);
    if (!d) return;
    let out: number | null = null;
    if (d === 'total') {
      const p = fuelNum(price), v = fuelNum(volume);
      if (!Number.isNaN(p) && !Number.isNaN(v)) out = p * v;
    } else if (d === 'volume') {
      const p = fuelNum(price), t = fuelNum(totalCost);
      if (!Number.isNaN(p) && !Number.isNaN(t) && p > 0) out = t / p;
    } else {
      const v = fuelNum(volume), t = fuelNum(totalCost);
      if (!Number.isNaN(v) && !Number.isNaN(t) && v > 0) out = t / v;
    }
    if (out !== null) {
      fuelSet(d, fuelFmt(out, d));
      fuelMachine = d;
    } else if (fuelMachine === d) {
      fuelSet(d, '');
      fuelMachine = null;
    }
  }
  // a prefill can land price and volume with no total, fill it in
  if (kind === 'fuel' && totalCost === '') {
    const p = fuelNum(price), v = fuelNum(volume);
    if (!Number.isNaN(p) && !Number.isNaN(v)) {
      totalCost = fuelFmt(p * v, 'total');
      fuelMachine = 'total';
    }
  }
</script>

<SubHeader {title} save formId="record-form" secondaryHref={aiHref} secondaryLabel="AI" />

<div class="page">
  {#if error}
    <p class="card late">{error}</p>
  {/if}
  {#if info}
    <p class="card form-banner-info">{info}</p>
  {/if}

  <form id="record-form" class="stack" method="POST" enctype="multipart/form-data">
    <section class="card stack">
      <div class="section">
        <span class="kind-icon">{@html kindIcon}</span>
        <div class="vehicle"><small>Vehicle</small>{vehicleName}</div>
      </div>

      {#if recordedBy}
        <p class="prev">Recorded by <b>{recordedBy}</b></p>
      {/if}

      {#if !costTracking}
        <div>
          <label>Odometer
            <span class="field">
              <input id="odo" name="odometer" type="text" inputmode="decimal" placeholder="0" value={values?.odometer ?? ''} oninput={groupOdometerInput} />
              <span class="suffix">{distUnit}</span>
            </span>
          </label>
          <div class="prev">Previous odometer &nbsp;<b>{prevOdometer} {distUnit}</b></div>
        </div>
      {/if}

      {#if kind === 'fuel'}
        <div class="pair">
          <label>Price
            <span class="field">
              <i>$</i>
              <input id="price" name="price" type="number" step="any" inputmode="decimal" placeholder="0.000" value={price} oninput={(e) => onFuelInput('price', e)} />
              <span class="suffix">/{volUnit}</span>
            </span>
          </label>
          <label>Volume
            <span class="field">
              <input id="vol" name="volume" type="number" step="any" inputmode="decimal" placeholder="0.00" value={volume} oninput={(e) => onFuelInput('volume', e)} />
              <span class="suffix">{volUnit}</span>
            </span>
          </label>
        </div>
        <label class="total">Total Cost
          <span class="field">
            <i>$</i>
            <input id="cost" name="totalCost" type="number" step="any" inputmode="decimal" placeholder="0.00" value={totalCost} oninput={(e) => onFuelInput('total', e)} />
          </span>
        </label>
      {:else}
        <label>Total Cost
          <span class="field">
            <i>$</i>
            <input id="cost" name="totalCost" type="number" step="any" inputmode="decimal" placeholder="0.00" value={values?.totalCost ?? ''} />
          </span>
        </label>
        <label>Date/Time
          <input id="dt" name="datetime" type="datetime-local" value={values?.datetime ?? defaultDateTime} />
        </label>
      {/if}
    </section>

    {#if kind === 'fuel'}
      <section class="card stack">
        {#if !costTracking}
          <div>
            <label class="toggle">Partial Fuel-Up?
              <input id="partial" name="partial" type="checkbox" checked={values?.partial ?? false} />
            </label>
            <label class="toggle">Missed Fuel-Ups?
              <input id="missed" name="missed" type="checkbox" checked={values?.missed ?? false} />
            </label>
          </div>
        {/if}
        <label>Date/Time
          <input id="dt" name="datetime" type="datetime-local" value={values?.datetime ?? defaultDateTime} />
        </label>
      </section>
    {:else}
      <section class="card stack">
        <label>{notesLabel}
          <textarea id="notes" name="notes" rows="4" placeholder="Add a note…" use:autoGrow>{values?.notes ?? ''}</textarea>
        </label>
      </section>
    {/if}

    <section class="card stack">
      <h2>Photos</h2>
      <div class="photos">
        {#each photos as p}
          <div class="thumb">
            <a href="/photos/{p.id}" target="_blank" rel="noopener">
              <img src="/photos/{p.id}" alt="Record photo" loading="lazy" />
            </a>
            <form
              method="POST"
              action="/photos/{p.id}/delete?back={encodeURIComponent(pickerFrom)}"
              onsubmit={(e) => {
                if (!confirm('Delete this photo?')) e.preventDefault();
              }}
            >
              <button type="submit" aria-label="Delete photo">✕</button>
            </form>
          </div>
        {/each}
        {#each pending as p, i}
          <div class="thumb">
            <img src={p.url} alt={p.file.name} />
            <button type="button" onclick={() => removePending(i)} aria-label="Remove photo">✕</button>
          </div>
        {/each}
        {#if photos.length + pending.length < MAX_PHOTOS}
          <label class="attach" aria-label="Add photo">
            {@html plusCircleIcon}
            <input bind:this={photoInput} type="file" name="photos" accept="image/*" multiple hidden onchange={onPickPhotos} />
          </label>
        {/if}
        <p class="help">Up to 10 photos per record. Photos are resized and compressed automatically when saved.</p>
      </div>
    </section>

    {#if kind !== 'fuel'}
      <section class="card stack">
        <span class="label">Location</span>
        <a class="picker" href="/locations?from={pickerFrom}">
          {@html pinIcon}<span>{locationId ? locationLabel : 'Select a location...'}</span>
        </a>
        <input type="hidden" name="locationId" value={locationId ?? ''} />
      </section>
    {/if}
  </form>

  {#if recordId}
    <form
      method="POST"
      action="/records/{recordId}/delete"
      onsubmit={(e) => {
        if (!confirm('Delete this record? This cannot be undone.')) e.preventDefault();
      }}
    >
      <button type="submit" class="btn danger delete-btn">Delete Record</button>
    </form>
  {/if}
</div>

<style>
  .kind-icon { flex: 0 0 auto; width: 42px; height: 42px; }
  .kind-icon svg { width: 42px; height: 42px; }
  .delete-btn { width: 100%; }
</style>
