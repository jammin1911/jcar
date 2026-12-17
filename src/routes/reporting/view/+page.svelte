<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data } = $props();

  let smooth = $state(false);
  let picked = $state<number | null>(null);
  const inspect = $derived(data.inspect ?? []);
  const shown = $derived(
    inspect.length ? inspect[picked ?? inspect.length - 1] : null
  );

  function onTap(e: PointerEvent) {
    if (!inspect.length) return;
    const svg = e.currentTarget as SVGSVGElement;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    let best = 0;
    for (let i = 1; i < inspect.length; i++) {
      if (Math.abs(inspect[i].x - x) < Math.abs(inspect[best].x - x)) best = i;
    }
    picked = best;
  }
  function onKeys(e: KeyboardEvent) {
    if (!inspect.length) return;
    const cur = picked ?? inspect.length - 1;
    if (e.key === 'ArrowLeft') {
      picked = Math.max(0, cur - 1);
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      picked = Math.min(inspect.length - 1, cur + 1);
      e.preventDefault();
    }
  }
</script>

<SubHeader title={data.title} backHref="/reporting" />

<div class="page">
  {#if data.kind !== 'compare'}
  <nav class="chips" aria-label="Period">
    {#each data.ranges as r}
      <a class="chip" class:active={r.active} href={r.href}>{r.label}</a>
    {/each}
  </nav>
  {/if}

  <div class="row range-row">
    <div>
      <b>{data.vehicleName}</b>
      <small class="block">{data.rangeLabel}</small>
    </div>
    {#if data.kind === 'line'}
      <label class="toggle smooth-toggle">Smooth
        <input type="checkbox" bind:checked={smooth} />
      </label>
    {/if}
  </div>

  {#if data.spend}
    <form method="GET" class="card stack spend-form">
      <input type="hidden" name="chart" value="spending" />
      <input type="hidden" name="range" value={data.ranges.find((r) => r.active)?.key ?? 'all'} />
      <input type="hidden" name="tf" value="1" />
      <label class="check">
        <input type="checkbox" name="veh" value="all" checked={data.spend.all} onchange={(e) => e.currentTarget.form?.requestSubmit()} />
        All Vehicles
      </label>
      <div class="spend-types">
        {#each data.spend.typeOptions as t}
          <label class="check">
            <input type="checkbox" name="types" value={t.key} checked={t.on} onchange={(e) => e.currentTarget.form?.requestSubmit()} />
            {t.label}
          </label>
        {/each}
      </div>
      <noscript><button type="submit" class="btn">Apply</button></noscript>
    </form>
  {/if}

  <section class="card stack">
    <div>
      <small class="headline-label">{data.headlineLabel}</small>
      <span class="num">{data.headline}</span>
    </div>

    {#if data.kind === 'compare' && data.cmpBars}
      <svg viewBox="0 0 400 250" class="plot" role="img" aria-label="Average efficiency by vehicle">
        <line x1="52" y1="220" x2="390" y2="220" stroke="var(--line)" />
        {#each data.cmpBars as b, i}
          {@const slot = 338 / data.cmpBars.length}
          <rect x={52 + i * slot + slot * 0.22} y={220 - b.h} width={slot * 0.56} height={b.h} rx="5" fill={b.mine ? 'var(--blue)' : 'var(--purple)'} />
          <text x={52 + i * slot + slot / 2} y={212 - b.h} text-anchor="middle" class="axis val">{b.value}</text>
          <text x={52 + i * slot + slot / 2} y="240" text-anchor="middle" class="axis">{b.name}</text>
        {/each}
      </svg>
    {:else if data.chart}
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <svg
        viewBox="0 0 400 250"
        class="plot"
        role="img"
        aria-label="{data.title} chart. Tap to inspect a value, arrow keys step through readings."
        tabindex="0"
        onpointerdown={onTap}
        onkeydown={onKeys}
      >
        {#each data.chart.yTicks as t}
          <line x1="52" y1={t.y} x2="390" y2={t.y} stroke="var(--line)" stroke-width="1" />
          <text x="46" y={t.y + 4} text-anchor="end" class="axis">{t.label}</text>
        {/each}
        <path d={smooth ? data.chart.smoothArea : data.chart.rawArea} fill="var({data.color})" fill-opacity="0.14" />
        <path d={smooth ? data.chart.smoothPath : data.chart.rawPath} fill="none" stroke="var({data.color})" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
        {#if !smooth}
          {#each data.chart.dots as d}
            <circle cx={d.x} cy={d.y} r="3.2" fill="var({data.color})" />
          {/each}
        {/if}
        {#if shown}
          <line x1={shown.x} y1="14" x2={shown.x} y2={data.chart.baseY} stroke="var(--grey)" stroke-dasharray="4 4" />
          <circle cx={shown.x} cy={shown.y} r="5" fill="var({data.color})" stroke="var(--surface)" stroke-width="2" />
        {/if}
        {#each data.chart.xTicks as t}
          <text x={t.x} y="242" text-anchor={t.anchor} class="axis">{t.label}</text>
        {/each}
      </svg>
    {:else if data.bars}
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <svg
        viewBox="0 0 400 250"
        class="plot"
        role="img"
        aria-label="{data.title} chart. Tap to inspect a month, arrow keys step through months."
        tabindex="0"
        onpointerdown={onTap}
        onkeydown={onKeys}
      >
        {#each data.bars.yTicks as t}
          <line x1="52" y1={t.y} x2="390" y2={t.y} stroke="var(--line)" stroke-width="1" />
          <text x="46" y={t.y + 4} text-anchor="end" class="axis">{t.label}</text>
        {/each}
        {#each data.bars.rects as b}
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="1.5" fill="var({data.color})" />
        {/each}
        {#if shown}
          <line x1={shown.x} y1="14" x2={shown.x} y2={data.bars.baseY} stroke="var(--grey)" stroke-dasharray="4 4" />
        {/if}
        {#each data.bars.xTicks as t}
          <text x={t.x} y="242" text-anchor={t.anchor} class="axis">{t.label}</text>
        {/each}
      </svg>
    {:else}
      <p class="hint center empty">No data in this period. Try a longer period.</p>
    {/if}

    {#if shown && data.kind !== 'compare'}
      <div class="inspect-bar">
        <span>{shown.date}</span>
        <b>{shown.value}</b>
      </div>
    {/if}
  </section>

  {#if data.stats}
    <section class="card stack">
      <div class="stat-grid">
        <div class="metric"><small>{data.readingLabel}</small><b>{data.stats.count}</b></div>
        <div class="metric"><small>Minimum</small><b>{data.stats.min}</b></div>
        <div class="metric"><small>Average</small><b>{data.stats.avg}</b></div>
        <div class="metric"><small>Maximum</small><b>{data.stats.max}</b></div>
      </div>
      <p>{data.summary}</p>
    </section>
  {/if}

  {#if data.kind !== 'compare' && inspect.length}
    <p class="hint center">Tap the plot to inspect a value.</p>
  {/if}
</div>

<style>
  .chips { display: flex; gap: 6px; }
  .chip {
    flex: 1 1 0;
    justify-content: center;
    white-space: nowrap;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    padding: 8px 4px;
    border-radius: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--ink);
    font-weight: 700;
    font-size: clamp(13px, 3.8vw, 14.5px);
    text-decoration: none;
  }
  .chip.active { background: var(--badge); border-color: var(--badge); color: var(--on); }
  .range-row { align-items: flex-start; }
  .smooth-toggle { min-height: 44px; gap: 4px; font-weight: 700; }
  .headline-label { font-weight: 700; color: var(--grey); }
  .plot { width: 100%; height: auto; display: block; touch-action: manipulation; }
  .plot:focus-visible { outline: 3px solid var(--teal-dark); outline-offset: 2px; border-radius: 8px; }
  .axis { font-size: 12.5px; fill: var(--grey); font-family: inherit; }
  .axis.val { font-weight: 700; fill: var(--ink); }
  .inspect-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--selected);
    color: var(--teal-dark);
    border-radius: 12px;
    padding: 11px 14px;
    font-size: 15px;
  }
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .metric small { display: block; }
  .metric b { font-size: 19px; color: var(--ink); }
  .spend-types { display: flex; gap: 16px; flex-wrap: wrap; }
  .empty { padding: 30px 0; }
</style>
