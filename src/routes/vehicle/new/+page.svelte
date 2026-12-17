<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { fmtOdometer, groupOdometerInput } from '$lib/odometer';
  import { icons, iconsDark } from '$lib/icons';

  let { data, form } = $props();
  const v = data.vehicle;
  const carIcon = (data.theme === 'dark' ? { ...icons, ...iconsDark } : icons).car;

  const fields: { label: string; name: string; value: string; example: string }[] = [
    { label: 'Year', name: 'year', value: v?.year ?? '', example: 'e.g. 2022' },
    { label: 'Make', name: 'make', value: v?.make ?? '', example: 'e.g. Honda' },
    { label: 'Model', name: 'model', value: v?.model ?? '', example: 'e.g. Civic' },
    { label: 'Submodel', name: 'submodel', value: v?.submodel ?? '', example: 'e.g. LX' },
    { label: 'Engine', name: 'engine', value: v?.engine ?? '', example: 'e.g. 2.0L L4 GAS' },
    { label: 'Transmission', name: 'transmission', value: v?.transmission ?? '', example: 'e.g. Automatic CVT' },
    { label: 'Drive Type', name: 'driveType', value: v?.driveType ?? '', example: 'e.g. FWD' },
    { label: 'Body Type', name: 'bodyType', value: v?.bodyType ?? '', example: 'e.g. Sedan' }
  ];

  const psFields: { label: string; pName: string; sName: string; pVal: string | number | null; sVal: string | number | null; example: string; date?: boolean; odo?: boolean }[] = [
    { label: 'Odometer', pName: 'pOdometer', sName: 'sOdometer', pVal: v?.purchasedOdometer, sVal: v?.soldOdometer, example: 'e.g. 0', odo: true },
    { label: 'Price', pName: 'pPrice', sName: 'sPrice', pVal: v?.purchasedPrice, sVal: v?.soldPrice, example: 'e.g. 27000' },
    { label: 'Date', pName: 'pDate', sName: 'sDate', pVal: v?.purchasedDate, sVal: v?.soldDate, example: 'e.g. 2022-05-14', date: true },
    { label: 'Notes', pName: 'pNotes', sName: 'sNotes', pVal: v?.purchasedNotes, sVal: v?.soldNotes, example: 'e.g. Bought new from dealer' }
  ];
</script>

<SubHeader title={v ? 'Edit Vehicle' : 'Add Vehicle'} save formId="vehicle-form" backHref={v ? '/vehicle' : '/'} />

<div class="page">
  {#if form?.error}
    <p class="card late">{form.error}</p>
  {/if}

  <form id="vehicle-form" class="stack" method="POST">
    <section class="card stack">
      <div class="section">
        <span class="sec-icon">{@html carIcon}</span>
        <h2>Vehicle</h2>
      </div>
      <label>Display Name
        <input id="vname" name="name" type="text" placeholder="e.g. Civic" value={v?.name ?? ''} required />
      </label>
      <div class="pair">
        {#each fields.slice(0, 4) as f}
          <label>{f.label}
            <input id="f-{f.name}" name={f.name} type="text" value={f.value} placeholder={f.example} />
          </label>
        {/each}
      </div>
      {#each fields.slice(4) as f}
        <label>{f.label}
          <input id="f-{f.name}" name={f.name} type="text" value={f.value} placeholder={f.example} />
        </label>
      {/each}
    </section>

    <section class="card stack">
      <h2>Units</h2>
      <label>Distance Unit
        <select id="f-distanceUnit" name="distanceUnit">
          <option selected={!v || v.distanceUnit === 'Kilometers'}>Kilometers</option>
          <option selected={v?.distanceUnit === 'Miles'}>Miles</option>
        </select>
      </label>
      <label>Volume Unit
        <select id="f-volumeUnit" name="volumeUnit">
          <option selected={!v || v.volumeUnit === 'Liters'}>Liters</option>
          <option selected={v?.volumeUnit === 'Gallons'}>Gallons</option>
        </select>
      </label>
    </section>

    <section class="card stack">
      <label>License Plate
        <input id="f-licensePlate" name="licensePlate" type="text" placeholder="e.g. ABCD 123" value={v?.licensePlate ?? ''} />
      </label>
      <label>VIN
        <input id="f-vin" name="vin" type="text" placeholder="e.g. 2HGFE2F53NH123456" value={v?.vin ?? ''} />
      </label>
      <label>Tank Capacity
        <input id="f-tankCapacity" name="tankCapacity" type="number" step="any" inputmode="decimal" placeholder="e.g. 46.9" value={v?.tankCapacity ?? ''} />
      </label>
      <label>Notes
        <textarea id="f-notes" name="notes" rows="4" placeholder="e.g. Winter tires included">{v?.notes ?? ''}</textarea>
      </label>
      <label class="check">
        <input id="costTracking" name="costTracking" type="checkbox" checked={v?.costTracking === 1} />
        <span>Not a vehicle · Cost tracking only
          <small class="block">e.g. For tracking Jerry Can fuel costs</small>
        </span>
      </label>
    </section>

    <section class="card stack">
      <h2>Purchased</h2>
      {#each psFields as f}
        <label>{f.label}
          <input id="p-{f.pName}" name={f.pName} type={f.date ? 'date' : 'text'} placeholder={f.example} value={f.odo ? fmtOdometer(f.pVal) : (f.pVal ?? '')} inputmode={f.odo ? 'decimal' : undefined} oninput={f.odo ? groupOdometerInput : undefined} />
        </label>
      {/each}
    </section>

    <section class="card stack">
      <h2>Sold</h2>
      {#each psFields as f}
        <label>{f.label}
          <input id="s-{f.sName}" name={f.sName} type={f.date ? 'date' : 'text'} placeholder={f.example} value={f.odo ? fmtOdometer(f.sVal) : (f.sVal ?? '')} inputmode={f.odo ? 'decimal' : undefined} oninput={f.odo ? groupOdometerInput : undefined} />
        </label>
      {/each}
    </section>
  </form>
</div>
