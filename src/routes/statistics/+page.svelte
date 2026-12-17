<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
  const overallRows = data.groups.flat();
  const totalRow = overallRows[0];
  const restRows = overallRows.slice(1);
</script>

<SubHeader title="Statistics" />

<div class="page">
  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.statistics}</span>
      <h2>Overall ({data.overallCount})</h2>
    </div>
    {#if totalRow}
      <div>
        <small>{totalRow[0]}</small>
        <b class="num">{totalRow[1]}</b>
      </div>
    {/if}
    <div class="list">
      {#each restRows as [k, v]}
        <div class="kv"><span>{k}</span><b>{v}</b></div>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.fuel}</span>
      <h2>Fuel-Ups ({data.fuelCount})</h2>
    </div>
    <div class="pair">
      {#each data.fuelUps as [k1, v1, k2, v2]}
        <div class="metric"><small>{k1}</small><b>{v1}</b></div>
        <div class="metric"><small>{k2}</small><b>{v2}</b></div>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.service}</span>
      <h2>Services &amp; Expenses ({data.seCount})</h2>
    </div>
    <div class="pair">
      {#each data.servicesExpenses as [k1, v1, k2, v2]}
        <div class="metric"><small>{k1}</small><b>{v1}</b></div>
        {#if k2}<div class="metric"><small>{k2}</small><b>{v2}</b></div>{/if}
      {/each}
    </div>
  </section>
</div>
