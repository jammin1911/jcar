<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data } = $props();
</script>

<SubHeader title="Filter Records" backHref={data.backHref} />

<form method="GET" action="/browse" class="page">
  <p class="hint">Choose what Browse Records shows, then tap Show Records.</p>

  <section class="card stack">
    <div class="section"><h2>Vehicle</h2></div>
    <div class="list">
      {#each data.vehicles as v}
        <label class="check">
          <input type="checkbox" name="vehicles" value={v.id} checked={v.checked} />
          <span>{v.label}</span>
        </label>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section"><h2>Record Type</h2></div>
    <div class="list">
      {#each data.types as t}
        <label class="check">
          <input type="checkbox" name="types" value={t.key} checked={t.checked} />
          <span>{t.label}</span>
        </label>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section"><h2>Date Range</h2></div>
    <div class="list">
      {#each data.ranges as r}
        <label class="check">
          <input type="radio" name="range" value={r.key} checked={r.checked} />
          <span>{r.label}</span>
        </label>
      {/each}
    </div>
    <div class="pair">
      <label>From<input type="date" name="from" value={data.from} /></label>
      <label>To<input type="date" name="to" value={data.to} /></label>
    </div>
  </section>

  <button type="submit" class="primary">Show Records</button>
  <a class="link" href="/browse">Clear all filters</a>
</form>
