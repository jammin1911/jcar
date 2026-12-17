<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data, form } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
</script>

<SubHeader title="Manage Vehicles" backHref="/settings" />

<div class="page">
  <p class="hint">
    Disabled vehicles stay stored with all their records - they just stop appearing in
    the vehicle selector. Deleting a vehicle removes it and all of its records permanently.
  </p>

  {#if form?.error}<p class="card late">{form.error}</p>{/if}

  {#if data.vehicles.length === 0}
    <div class="card center"><p class="hint">You don't own any vehicles yet.</p></div>
  {/if}

  {#each data.vehicles as v}
    <section class="card stack" class:off={!v.active}>
      <div class="row">
        <div class="section">
          <span class="sec-icon">{@html ic.car}</span>
          <h2>{v.name}</h2>
        </div>
        <span class="pill" class:good={v.active}>{v.active ? 'Enabled' : 'Disabled'}</span>
      </div>
      <p class="hint">
        {[v.sub, `${v.recordCount} record${v.recordCount === 1 ? '' : 's'}`, v.costTracking ? 'Cost Tracking' : ''].filter(Boolean).join(' · ')}
      </p>
      <div class="row actions">
        <form method="POST" action="?/edit">
          <input type="hidden" name="vehicleId" value={v.id} />
          <button type="submit" class="btn">Edit</button>
        </form>
        <form method="POST" action="?/toggle">
          <input type="hidden" name="vehicleId" value={v.id} />
          <button type="submit" class="btn">{v.active ? 'Disable' : 'Enable'}</button>
        </form>
        <form
          method="POST"
          action="?/delete"
          onsubmit={(e) => {
            if (!confirm(`Delete ${v.name} and ALL of its records? This can't be undone.`)) e.preventDefault();
          }}
        >
          <input type="hidden" name="vehicleId" value={v.id} />
          <button type="submit" class="btn danger">Delete</button>
        </form>
      </div>
    </section>
  {/each}
</div>

<style>
  .off h2, .off .hint { color: var(--grey); }
  .actions { justify-content: flex-start; }
</style>
