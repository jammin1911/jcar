<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  // Date/time format, units, and fuel efficiency, plus Manage
  // Locations. Everything here saves per user.
  let { data, form } = $props();
  const s = data.settings;
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
</script>

<SubHeader title="Settings" save formId="settings-form" />

<div class="page">
  <form id="settings-form" class="stack" method="POST">
    <section class="card stack">
      <div class="section">
        <span class="sec-icon">{@html ic.settings}</span>
        <h2>Appearance</h2>
      </div>
      <label>Theme
        <select id="theme" name="theme">
          <option value="light" selected={s.theme !== 'dark'}>Light</option>
          <option value="dark" selected={s.theme === 'dark'}>Dark</option>
        </select>
      </label>
    </section>

    <section class="card stack">
      <h2>Date/Time</h2>
      <label>Date/Time Format
        <select id="dtfmt" name="dateFormat">
          <option value="mdy" selected={s.dateFormat === 'mdy'}>Oct 14, 2026 - 09:50 a.m.</option>
          <option value="iso" selected={s.dateFormat === 'iso'}>2026-10-14 09:50</option>
          <option value="dmy" selected={s.dateFormat === 'dmy'}>14 Oct 2026 - 09:50</option>
        </select>
      </label>
    </section>

    <section class="card stack">
      <h2>Units</h2>
      <label>Distance Unit
        <select id="dist-unit" name="distanceUnit">
          <option selected={s.distanceUnit === 'Kilometers'}>Kilometers</option>
          <option selected={s.distanceUnit === 'Miles'}>Miles</option>
        </select>
      </label>
      <label>Volume Unit
        <select id="vol-unit" name="volumeUnit">
          <option selected={s.volumeUnit === 'Liters'}>Liters</option>
          <option selected={s.volumeUnit === 'Gallons'}>Gallons</option>
        </select>
      </label>
      <label>Fuel Efficiency Unit
        <select id="fe-unit" name="efficiencyUnit">
          <option selected={s.efficiencyUnit === 'L/100km'}>L/100km</option>
          <option selected={s.efficiencyUnit === 'MPG (US)'}>MPG (US)</option>
        </select>
      </label>
    </section>

    <section class="card stack">
      <h2>Manage</h2>
      <div class="list">
        <a class="cell" href="/locations"><span class="grow"><b>Manage Locations</b></span><span class="chev">›</span></a>
        <a class="cell" href="/vehicles"><span class="grow"><b>Manage Vehicles</b></span><span class="chev">›</span></a>
        <a class="cell" href="/import-export"><span class="grow"><b>Import / Export</b></span><span class="chev">›</span></a>
      </div>
    </section>

    {#if form?.saved}
      <p class="card pill good saved-note">Settings saved.</p>
    {/if}
  </form>

  <div class="center account-block">
    <p>Signed in as <b>{data.displayName}</b><br /><small>{data.username}</small></p>
    <form method="POST" action="/logout">
      <button type="submit" class="btn">Sign Out</button>
    </form>
  </div>
</div>

<style>
  .chev { color: var(--grey); font-size: 22px; flex: none; }
  .saved-note { text-align: center; }
  .account-block { display: grid; gap: 10px; justify-items: center; }
</style>
