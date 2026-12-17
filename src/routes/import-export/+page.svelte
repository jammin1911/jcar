<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data, form } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;

  // Each import button IS the file picker: the styled label opens the
  // file dialog natively, and picking a file submits the form to the
  // scan action, which validates the file and returns a summary for
  // confirmation. Nothing is imported at scan time.
  function pickAndSubmit(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) input.form?.requestSubmit();
  }

  const importKinds = [
    { kind: 'jcar', label: 'Import jCar Backup', sub: 'Restore a backup made by jCar (.json)', accept: '.json,application/json', selected: false },
    { kind: 'abp', label: 'Import aCar Backup', sub: 'Vehicles and all records from an aCar backup (.abp)', accept: '.abp', selected: false },
    { kind: 'fuelio', label: 'Import Fuelio Backup', sub: 'Fuelio backup CSV - vehicle, fuel log and costs', accept: '.csv,text/csv', selected: false },
    { kind: 'fuelly', label: 'Import Fuelly CSV', sub: 'Fuel-ups from a Fuelly CSV export', accept: '.csv,text/csv', selected: true },
    { kind: 'simplyauto', label: 'Import Simply Auto', sub: 'The Fuel_Log.csv from a Simply Auto (Fuel Buddy) backup', accept: '.csv,text/csv', selected: true },
    { kind: 'drivvo', label: 'Import Drivvo', sub: 'Drivvo CSV export - vehicle, refuelling, services and expenses', accept: '.csv,text/csv', selected: false },
    { kind: 'spritmonitor', label: 'Import Spritmonitor', sub: 'Spritmonitor.de fuelings or costs CSV', accept: '.csv,text/csv', selected: true },
    { kind: 'generic', label: 'Import Generic CSV', sub: 'Columns matched by name - LubeLogger, Gas Cubby, Road Trip and similar exports', accept: '.csv,text/csv', selected: true },
    { kind: 'motostat', label: 'Import Motostat', sub: 'Motostat.pl CSV export', accept: '.csv,text/csv', selected: true },
    { kind: 'fuellog', label: 'Import Fuel Log', sub: 'Fuel Log app backup CSV - all vehicles', accept: '.csv,text/csv', selected: false }
  ];
</script>

<SubHeader title="Import/Export" />

<div class="page">
  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.importExport}</span>
      <h2>Export</h2>
    </div>
    {#if data.upgrade}
      <p class="card warn">Data export is not included in the Free plan. Upgrade to a Paid account to export your records and download backups.</p>
    {/if}
    <p class="hint">Take your records out of jCar - both exports cover all of your vehicles.</p>
    <a class="primary" href="/import-export/export.csv">Export Records (CSV)</a>
    <a class="btn" href="/import-export/backup.json">Export Backup (JSON)</a>
  </section>

  <section class="card stack">
    <h2>Import</h2>
    <p class="hint">Bring your existing records into jCar. Tap an import type and choose the file - it is checked first, and nothing is imported until you confirm the summary.</p>

    {#if form?.done}<p class="pill good banner">{form.done}</p>{/if}
    {#if form?.scanError}<p class="card late">{form.scanError}</p>{/if}

    {#if form?.scan}
      <div class="scan-box stack">
        <p class="scan-title">{form.scan.kindLabel} - ready to import</p>
        <small>{form.scan.fileName}</small>
        <p>
          Found <b>{form.scan.totalRecords} record{form.scan.totalRecords === 1 ? '' : 's'}</b>
          ({form.scan.counts.fuel} fuel-up{form.scan.counts.fuel === 1 ? '' : 's'},
          {form.scan.counts.service} service{form.scan.counts.service === 1 ? '' : 's'},
          {form.scan.counts.expense} expense{form.scan.counts.expense === 1 ? '' : 's'}{#if form.scan.counts.note},
          {form.scan.counts.note} note{form.scan.counts.note === 1 ? '' : 's'}{/if}).
          {#if form.scan.mostRecent}Most recent record: <b>{form.scan.mostRecent}</b>.{/if}
          {#if form.scan.skippedRows}{form.scan.skippedRows} row{form.scan.skippedRows === 1 ? '' : 's'} could not be read and will be skipped.{/if}
        </p>
        {#if form.scan.targetName}
          <p>Records will be added to: <b>{form.scan.targetName}</b></p>
        {:else}
          <p>Vehicles in this file: <b>{form.scan.vehicleNames.join(', ')}</b></p>
        {/if}
        {#if form.scan.note}<p class="hint">{form.scan.note}</p>{/if}
        {#if form.scan.limitWarning}<p class="card late">{form.scan.limitWarning}</p>{/if}
        {#if form.scan.abpMatched > 0}
          <p>
            Heads up: {form.scan.abpMatched} of the vehicles in this backup match vehicles already in
            your account, and {form.scan.abpDuplicates} of its records are already in them.
          </p>
          <form method="POST" action="?/execute" class="stack">
            <input type="hidden" name="token" value={form.scan.token} />
            <button type="submit" name="mode" value="merge" class="primary">Merge - only add what's new, skip the duplicates</button>
            <button type="submit" name="mode" value="fresh" class="btn">Import everything anyway (creates duplicates)</button>
          </form>
        {:else}
          <form method="POST" action="?/execute" class="stack">
            <input type="hidden" name="token" value={form.scan.token} />
            <button type="submit" name="mode" value="fresh" class="primary">Import Now</button>
          </form>
        {/if}
        <form method="POST" action="?/cancelImport" class="stack">
          <input type="hidden" name="token" value={form.scan.token} />
          <button type="submit" class="btn">Cancel</button>
        </form>
      </div>
    {/if}

    <div class="list">
      {#each importKinds as k}
        <form method="POST" action="?/scan" enctype="multipart/form-data">
          <input type="hidden" name="kind" value={k.kind} />
          <label class="cell pick">
            <span class="grow">
              <b>{k.label}</b>
              <small>{k.sub}{#if k.selected && data.vehicleName} - into {data.vehicleName}{/if}</small>
            </span>
            <span class="chev" aria-hidden="true">›</span>
            <input type="file" name="file" accept={k.accept} class="file-hidden" onchange={pickAndSubmit} />
          </label>
        </form>
      {/each}
    </div>
    {#if !data.vehicleName}
      <p class="hint">Imports marked "into ..." need a vehicle: add one first, and their records will go into it.</p>
    {/if}
  </section>
</div>

<style>
  .banner { text-align: center; }
  .scan-box {
    border: 1.5px solid var(--teal-dark);
    border-radius: 12px;
    padding: 14px;
    background: var(--selected);
  }
  .scan-title { font-weight: 700; font-size: 16.5px; }
  .pick { cursor: pointer; }
  .file-hidden { display: none; }
  .chev { color: var(--grey); font-size: 22px; flex: none; }
</style>
