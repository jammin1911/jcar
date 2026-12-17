<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark, plusCircleIcon } from '$lib/icons';

  let { data, form } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
  const allRows = [...data.top, ...data.units, ...data.rest];
  const notesRow = allRows.find(([k]) => k === 'Notes');
  const specRows = allRows.filter(([k]) => k !== 'Notes');
</script>

<SubHeader title="Vehicle Details" />

<div class="page">
  <section class="card stack">
    <div class="row">
      <div class="section">
        <span class="sec-icon">{@html ic.vehicleDetails}</span>
        <h2>{data.vehicleName}</h2>
      </div>
      {#if data.isOwner}
        <a class="btn" href="/vehicle/new?edit={data.vehicleId}">Edit</a>
      {/if}
    </div>
    <div>
      {#if data.isOwner}
        <span class="pill good">This vehicle is active</span>
      {:else}
        <span class="pill">Shared with you by {data.ownerName}</span>
      {/if}
    </div>
    <div class="list">
      {#each specRows as [k, val]}
        <div class="kv"><span>{k}</span><b>{val}</b></div>
      {/each}
    </div>
  </section>

  {#if notesRow && notesRow[1]}
    <section class="card stack">
      <h2>Notes</h2>
      <p class="notes-text">{notesRow[1]}</p>
    </section>
  {/if}

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.purchased}</span>
      <h2>Purchased</h2>
    </div>
    <div class="list">
      {#each data.purchased as [k, val]}
        <div class="kv"><span>{k}</span><b>{val}</b></div>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.sold}</span>
      <h2>Sold</h2>
    </div>
    <div class="list">
      {#each data.sold as [k, val]}
        <div class="kv"><span>{k}</span><b>{val}</b></div>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="row">
      <h2>Vehicle Parts</h2>
      <a class="add-btn" href="/vehicle/parts/new" aria-label="Add vehicle part">{@html plusCircleIcon}</a>
    </div>
    {#if data.parts.length === 0}
      <p class="hint">Here you can record the specification of your vehicle parts for later reference...</p>
      <p class="hint">You've not entered any parts for this vehicle yet.</p>
    {:else}
      <div class="list">
        {#each data.parts as p}
          <div class="cell">
            <span class="grow">
              <b>{p.name}</b>
              {#if p.detail}<small>{p.detail}</small>{/if}
            </span>
            {#if data.isOwner}
              <a class="btn" href="/vehicle/parts/new?edit={p.id}">Edit</a>
            {/if}
          </div>
        {/each}
      </div>
    {/if}
  </section>

  {#if data.isOwner}
    <form method="POST" action="?/deleteVehicle" onsubmit={(e) => { if (!confirm('Delete this vehicle and ALL its records and parts? This cannot be undone.')) e.preventDefault(); }}>
      <button type="submit" class="btn danger delete-btn">Delete Vehicle</button>
    </form>
  {/if}
</div>

<style>
  .add-btn { width: 40px; height: 40px; color: var(--teal-dark); display: grid; place-items: center; }
  .add-btn svg { width: 34px; height: 34px; }
  .delete-btn { width: 100%; }
  .notes-text { white-space: pre-line; line-height: 1.5; }
</style>
