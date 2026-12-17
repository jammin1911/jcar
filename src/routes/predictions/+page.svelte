<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
  const clean = (k: string) => k.replace(/:$/, '');
</script>

<SubHeader title="Predictions" />

<div class="page">
  <p class="hint">Disclaimer: The calculated values here are just estimations. Use them at your own risk!</p>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.predictions}</span>
      <h2>Next fuel-up</h2>
    </div>
    <b class="num">{data.rows[0].v}</b>
    <div class="list">
      {#each data.rows.slice(1, 3) as r}
        <div class="kv">
          <span>{clean(r.k)}</span>
          <b>{r.v}{#if r.small} <small>{r.small}</small>{/if}</b>
        </div>
      {/each}
    </div>
  </section>

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.expense}</span>
      <h2>Trip cost</h2>
    </div>
    <div class="list">
      {#each data.rows.slice(3) as r}
        <div class="kv"><span>{clean(r.k)}</span><b>{r.v}</b></div>
      {/each}
    </div>
  </section>
</div>
