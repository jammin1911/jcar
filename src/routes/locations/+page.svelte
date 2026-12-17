<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { pinIcon, plusCircleIcon } from '$lib/icons';

  // Reached two ways: from a record form's Location field
  // (?from=/service), where tapping a location sends it back to the
  // form filled in, and from Settings, Manage Locations (no ?from),
  // where tapping opens it for editing.
  let { data } = $props();
  const from = data.from;
</script>

<SubHeader title="Locations" backHref={data.backHref} />

<div class="page">
  <section class="card stack">
    <div class="row">
      <h2>Locations</h2>
      <a class="add-btn" href="/locations/new{from ? `?from=${encodeURIComponent(from)}` : ''}" aria-label="Add location">{@html plusCircleIcon}</a>
    </div>
    {#if data.locations.length === 0}
      <p class="hint">You've not added any locations yet.</p>
    {:else}
      <div class="list">
        {#each data.locations as l}
          <a class="cell" href={from ? `${from}${from.includes('?') ? '&' : '?'}locationId=${l.id}` : `/locations/${l.id}`}>
            <span class="pin">{@html pinIcon}</span>
            <span class="grow">
              <b>{l.label}</b>
              {#if l.sub}<small>{l.sub}</small>{/if}
              {#if l.notes}<small>{l.notes}</small>{/if}
            </span>
            <span class="chev" aria-hidden="true">›</span>
          </a>
        {/each}
      </div>
    {/if}
  </section>
</div>

<style>
  .add-btn { width: 40px; height: 40px; color: var(--teal-dark); display: grid; place-items: center; }
  .add-btn svg { width: 34px; height: 34px; }
  .pin { flex: 0 0 auto; width: 24px; height: 24px; color: var(--red); }
  .pin svg { width: 24px; height: 24px; }
  .chev { color: var(--grey); font-size: 22px; flex: none; }
</style>
