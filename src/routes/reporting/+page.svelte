<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data } = $props();
</script>

<SubHeader title="Reporting" />

<div class="page">
  {#each data.groups as g}
    <section class="stack">
      <h2 class="group-head"><span class="tick" style="background: var({g.tick})"></span>{g.label}</h2>
      <div class="report-grid">
        {#each g.cards as c}
          {#snippet inner()}
            <span class="cap">{c.cap}</span>
            <svg viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true">
              {#if c.line}
                <path d={c.line.area} fill="var({c.color})" fill-opacity="0.14" />
                <polyline points={c.line.line} fill="none" stroke="var({c.color})" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
                <circle cx={c.line.lastX} cy={c.line.lastY} r="3" fill="var({c.color})" />
              {:else if c.bars}
                {#each c.bars as b}
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="1" fill="var({c.color})" />
                {/each}
              {:else if c.cmpBars}
                {#each c.cmpBars as b, i}
                  <rect x={14 + i * 22} y={56 - b.h} width="15" height={b.h} rx="2" fill={b.mine ? 'var(--blue)' : 'var(--purple)'} />
                {/each}
              {/if}
            </svg>
            <span class="headline-val">{c.headline}</span>
            <small>{c.sub}</small>
          {/snippet}
          {#if c.href}
            <a class="card report-card" href={c.href}>{@render inner()}</a>
          {:else}
            <div class="card report-card dim">{@render inner()}</div>
          {/if}
        {/each}
      </div>
    </section>
  {/each}
</div>

<style>
  .group-head { display: flex; align-items: center; gap: 9px; }
  .tick { width: 4px; height: 20px; border-radius: 2px; flex: none; }
  .report-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  .report-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 12px 8px;
    text-decoration: none;
    color: inherit;
    gap: 2px;
  }
  .report-card.dim { opacity: 0.65; }
  .cap { font-weight: 700; font-size: 14.5px; line-height: 1.25; min-height: 36px; display: flex; align-items: center; }
  .report-card svg { width: 100%; height: 56px; margin: 2px 0 4px; }
  .headline-val { font-weight: 700; font-size: 16.5px; letter-spacing: -0.02em; }
  .report-card small { font-size: 12.5px; }
  @media (max-width: 380px) {
    .report-grid { gap: 8px; }
    .cap { font-size: 13.5px; }
    .headline-val { font-size: 15px; }
  }
</style>
