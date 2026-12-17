<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data, form } = $props();

  // With JS the run goes through the run endpoint so the page can
  // show what is happening while the model thinks. Without JS the
  // form action runs the same call server side.
  let running = $state(false);
  let stage = $state(0); // 1 sending, 2 waiting, 3 preparing
  let jsError = $state('');

  const steps = ['Sending the vehicle details', 'Waiting for the AI answer', 'Preparing your summary'];

  async function start(e: SubmitEvent) {
    e.preventDefault();
    if (running) return;
    running = true;
    jsError = '';
    // the send is instant, the wait is the step the user sits on
    stage = 2;
    try {
      const res = await fetch('/reminders/ai/run', { method: 'POST', body: new FormData() });
      const out = (await res.json().catch(() => null)) as { jobId?: string; error?: string } | null;
      if (!res.ok || !out?.jobId) {
        jsError = out?.error ?? 'Something went wrong while talking to the AI service. Try again.';
        running = false;
        stage = 0;
        return;
      }
      stage = 3;
      window.location.href = `/reminders/ai/summary?job=${out.jobId}`;
    } catch {
      jsError = 'The AI service did not respond. Try again.';
      running = false;
      stage = 0;
    }
  }
</script>

<SubHeader title="AI Auto Fill" backHref="/reminders" />

<div class="page">
  {#if data.demo}
    <section class="card stack">
      <p>AI services are disabled on the demo account. On a real install this asks the AI for the factory service schedule for the selected vehicle, and you review the suggestions before anything is saved.</p>
    </section>
  {:else if !data.configured}
    <section class="card stack">
      <p>AI Auto Fill is not set up yet - the AI endpoint is not configured on this server. Reminders still work fine by hand with the + button on the Reminders page.</p>
    </section>
  {:else if data.planBlocked}
    <section class="card stack">
      <p>AI Auto Fill is a Paid plan feature.</p>
    </section>
  {:else if data.missing.length > 0}
    <section class="card stack">
      <p>
        The AI needs the full specs for <b>{data.vehicle.name}</b> before it can look up the right schedule.
        Still missing: {data.missing.join(', ')}.
      </p>
      <a class="primary" href={data.editHref}>Fill in the vehicle specs</a>
      <p class="hint">Once the specs are in, come back here and run it again. No AI call has been made.</p>
    </section>
  {:else}
    <section class="card stack">
      <h2>{data.vehicle.name}</h2>
      <p>
        Ask the AI for the factory service schedule for <b>{data.vehicle.name}</b>. You get a summary
        to review and edit first, nothing is added until you confirm it.
      </p>
      <p class="hint">
        Suggestions come from the public internet and AI. They are not guaranteed accurate, double
        check them against your owner's manual. Your vehicle may not be available.
      </p>
    </section>
    {#if running}
      <section class="card stack" aria-live="polite">
        <div class="progress"></div>
        {#each steps as label, i}
          <div class="step" class:done={stage > i + 1} class:active={stage === i + 1}>
            <span class="step-dot">{stage > i + 1 ? '✓' : i + 1}</span>
            <span>{label}</span>
          </div>
        {/each}
        <p class="hint">This usually takes about 20 to 30 seconds.</p>
      </section>
    {:else}
      <form method="POST" onsubmit={start}>
        <button type="submit" class="primary">Get Suggestions</button>
      </form>
    {/if}
    {#if form?.error}<p class="card late">{form.error}</p>{/if}
    {#if jsError}<p class="card late">{jsError}</p>{/if}
  {/if}
</div>

<style>
  .step { display: flex; align-items: center; gap: 12px; padding: 6px 0; font-size: 16px; color: var(--grey); }
  .step.active { color: var(--ink); font-weight: 700; }
  .step.done { color: var(--mint); }
  .step-dot {
    width: 26px; height: 26px; border-radius: 50%; border: 2px solid var(--key); flex: 0 0 auto;
    display: inline-flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700;
  }
  .step.active .step-dot { border-color: var(--teal-dark); color: var(--teal-dark); }
  .step.done .step-dot { border-color: var(--mint); background: var(--mint); color: var(--on); }
</style>
