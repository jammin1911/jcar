<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { plusCircleIcon, icons, iconsDark } from '$lib/icons';
  import { groupOdometerInput } from '$lib/odometer';

  // Fields: date/time, odometer, the note text, and photos. Nothing
  // else.
  let { data, form } = $props();

  // Photo attach row: picked but unsaved photos join the row as
  // squares, and picking more accumulates, the input's FileList gets
  // rebuilt from state.
  const MAX_PHOTOS = 10;
  const noteIcon = (data.theme === 'dark' ? { ...icons, ...iconsDark } : icons).note;
  const existingPhotos = data.editing?.photos ?? [];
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
    const room = Math.max(0, MAX_PHOTOS - existingPhotos.length - pending.length);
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
</script>

<SubHeader title={data.editing ? 'Edit Note' : 'New Note'} save formId="note-form" />

<div class="page">
  {#if form?.error}
    <p class="card late">{form.error}</p>
  {/if}

  <form id="note-form" class="stack" method="POST" enctype="multipart/form-data">
    <section class="card stack">
      <label>Date/Time
        <input id="dt" name="datetime" type="datetime-local" value={form?.values?.datetime ?? data.editing?.values.datetime ?? data.defaultDateTime} />
      </label>

      {#if data.editing?.recordedBy}
        <p class="prev">Recorded by <b>{data.editing.recordedBy}</b></p>
      {/if}

      {#if !data.costTracking}
        <label>Odometer
          <span class="field">
            <input id="odo" name="odometer" type="text" inputmode="decimal" placeholder="0" value={form?.values?.odometer ?? data.editing?.values.odometer ?? ''} oninput={groupOdometerInput} />
            <span class="suffix">{data.distUnit}</span>
          </span>
        </label>
      {/if}

      <div class="section">
        <span class="kind-icon">{@html noteIcon}</span>
        <h2>Note</h2>
      </div>
      <textarea id="note" name="notes" rows="6" placeholder="Add a note…" aria-label="Note">{form?.values?.notes ?? data.editing?.values.notes ?? ''}</textarea>
    </section>

    <section class="card stack">
      <h2>Photos</h2>
      <div class="photos">
        {#each existingPhotos as p}
          <div class="thumb">
            <a href="/photos/{p.id}" target="_blank" rel="noopener">
              <img src="/photos/{p.id}" alt="Record photo" loading="lazy" />
            </a>
            <form
              method="POST"
              action="/photos/{p.id}/delete?back={encodeURIComponent(`/notes/new?edit=${data.editing?.id}`)}"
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
        {#if existingPhotos.length + pending.length < MAX_PHOTOS}
          <label class="attach" aria-label="Add photo">
            {@html plusCircleIcon}
            <input bind:this={photoInput} type="file" name="photos" accept="image/*" multiple hidden onchange={onPickPhotos} />
          </label>
        {/if}
        <p class="help">Up to 10 photos per record. Photos are resized and compressed automatically when saved.</p>
      </div>
    </section>
  </form>

  {#if data.editing}
    <form
      method="POST"
      action="/records/{data.editing.id}/delete"
      onsubmit={(e) => {
        if (!confirm('Delete this record? This cannot be undone.')) e.preventDefault();
      }}
    >
      <button type="submit" class="btn danger delete-btn">Delete Record</button>
    </form>
  {/if}
</div>

<style>
  .kind-icon { flex: 0 0 auto; width: 36px; height: 36px; }
  .kind-icon svg { width: 36px; height: 36px; }
  .delete-btn { width: 100%; }
</style>
