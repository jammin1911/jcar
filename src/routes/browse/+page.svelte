<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import SaveToast from '$lib/components/SaveToast.svelte';
  import { icons, iconsDark, pumpIcon, filterIcon, backfillIcon } from '$lib/icons';

  // All four entry types (fuel-up, service, expense, note) live in the
  // one records list, and each renders its own icon here.
  let { data } = $props();

  type RecType = 'fuel' | 'service' | 'expense' | 'note';
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
  const typeIcons: Record<RecType, string> = {
    fuel: ic.fuel ?? pumpIcon,
    service: ic.service,
    expense: ic.expense,
    note: ic.note
  };
</script>

<SubHeader title="Browse Records" actionHref={data.filterHref} actionIcon={filterIcon} actionLabel="Filter records" action2Href={data.backfillHref} action2Icon={backfillIcon} action2Label="Backfill records" />

{#if data.flash}
  <SaveToast message={data.flash.message} detail={data.flash.detail} warning={data.flash.warning} />
{/if}

<div class="page">
  <div class="card metrics">
    <div><b>{data.summary.total}</b><small>Total spent</small></div>
    <div><b>{data.summary.avgEff}</b><small>{data.summary.avgEffLabel}</small></div>
    <div><b>{data.summary.count}</b><small>Records</small></div>
  </div>

  {#if data.filtered}
    <div class="card row filter-bar">
      <span>Filters active</span>
      <a href="/browse">Clear</a>
    </div>
  {/if}

  {#if data.rows.length === 0}
    <div class="card center browse-empty">
      {#if data.filtered}
        <p>No records match the current filters.</p>
      {:else}
        <p>No records yet for {data.vehicleName}. Add one from the Dashboard.</p>
      {/if}
    </div>
  {:else}
    <section class="card">
      <div class="list">
        {#each data.rows as r}
          <a class="cell" href={r.href} aria-label="Edit record">
            <span class="row-icon">{@html typeIcons[r.type as RecType] ?? pumpIcon}</span>
            <span class="grow">
              <b><span class="headline">{r.line1.join(' · ')}</span></b>
              <small>
                {#if r.cost}<b class="rec-cost">{r.cost}{#if r.odometer}{' @ '}{r.odometer.slice(1)}{/if}</b>{:else if r.odometer}<b class="rec-cost">{r.odometer.slice(1)}</b>{/if}
                {r.date}{#if r.photoCount} · 📷{r.photoCount > 1 ? ` ${r.photoCount}` : ''}{/if}
              </small>
              {#if data.multi || r.recordedBy}
                <small class="rec-meta">{#if data.multi}{r.vehicleName}{/if}{#if r.recordedBy}{#if data.multi} · {/if}Recorded by: {r.recordedBy}{/if}</small>
              {/if}
            </span>
          </a>
        {/each}
      </div>
    </section>
  {/if}
</div>

<style>
  .filter-bar { font-size: 15px; font-weight: 700; color: var(--teal-dark); }
  .filter-bar a { color: var(--teal-dark); }
  .browse-empty { color: var(--grey); font-size: 16px; line-height: 1.5; }
  .rec-cost { display: inline; color: var(--ink); }
  .rec-meta { font-weight: 700; }
</style>
