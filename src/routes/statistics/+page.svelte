<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
  const totalRow = data.overall[0];
  const restRows = data.overall.slice(1);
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
    <table class="stats-table">
      <tbody>
        {#each restRows as [k, v]}
          <tr><td class="k">{k}</td><td class="v">{v}</td></tr>
        {/each}
      </tbody>
    </table>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.fuel}</span>
      <h2>Fuel-Ups ({data.fuelCount})</h2>
    </div>
    <table class="stats-table">
      <tbody>
        {#each data.fuelGroups as group}
          <tr class="sub"><td colspan="2">{group.title}</td></tr>
          {#each group.rows as [k, v]}
            <tr><td class="k">{k}</td><td class="v">{v}</td></tr>
          {/each}
        {/each}
      </tbody>
    </table>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.service}</span>
      <h2>Services ({data.serviceCount})</h2>
    </div>
    <table class="stats-table">
      <tbody>
        {#each data.services as [k, v]}
          <tr><td class="k">{k}</td><td class="v">{v}</td></tr>
        {/each}
      </tbody>
    </table>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.expense}</span>
      <h2>Expenses ({data.expenseCount})</h2>
    </div>
    <table class="stats-table">
      <tbody>
        {#each data.expenses as [k, v]}
          <tr><td class="k">{k}</td><td class="v">{v}</td></tr>
        {/each}
      </tbody>
    </table>
  </section>
</div>
