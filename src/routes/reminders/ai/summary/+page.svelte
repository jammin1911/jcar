<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data, form } = $props();

  const dispKm = (km: number | null) =>
    km == null ? '' : String(Math.round(data.distanceUnit === 'mi' ? km / 1.60934 : km));
</script>

<SubHeader title="Review Suggestions" backHref="/reminders/ai" />

<div class="page">
  <section class="card stack">
    <p>Suggested service schedule for <b>{data.vehicle.name}</b>. Check the numbers, untick anything you do not want, then confirm.</p>
    <p class="hint">
      Suggestions come from the public internet and AI. They are not guaranteed accurate, double
      check them against your owner's manual. Your vehicle may not be available.
    </p>
  </section>

  <form method="POST" class="stack">
    <section class="card">
      <div class="list">
        {#each data.suggestions as s}
          {#if s.suggested && !s.special}
            <div class="sugg-row">
              <label class="check">
                <input type="checkbox" name="use_{s.key}" value="1" checked />
                <b>{s.name}</b>
              </label>
              <div class="pair sugg-inputs">
                {#if !data.vehicle.costTracking}
                  <label>Distance
                    <span class="field">
                      <input type="text" inputmode="decimal" name="km_{s.key}" value={dispKm(s.km)} aria-label="Distance interval for {s.name}" />
                      <span class="suffix">{data.distanceUnit}</span>
                    </span>
                  </label>
                {/if}
                <label>Time
                  <span class="field">
                    <input type="text" inputmode="numeric" name="mo_{s.key}" value={s.months ?? ''} aria-label="Time interval in months for {s.name}" />
                    <span class="suffix">months</span>
                  </span>
                </label>
              </div>
            </div>
          {:else if s.suggested && s.special === 'lifetime'}
            <div class="sugg-row info">
              <b>{s.name}</b>
              <small class="block">The maker calls this lifetime, no reminder needed.</small>
            </div>
          {:else if s.suggested && s.special === 'monitor'}
            <div class="sugg-row info">
              <b>{s.name}</b>
              <small class="block">The vehicle itself decides this one, no reminder needed.</small>
            </div>
          {:else}
            <div class="sugg-row info">
              <b>{s.name}</b>
              <small class="block">No suggestion.</small>
            </div>
          {/if}
        {/each}
      </div>
    </section>

    {#if form?.error}<p class="card late">{form.error}</p>{/if}
    <button type="submit" class="primary">Add These Reminders</button>
    <a class="link" href="/reminders">Cancel, add nothing</a>
    <p class="hint center">Due dates count from today and due odometers from the vehicle's latest reading. You can adjust any reminder afterwards.</p>
  </form>
</div>

<style>
  .sugg-row { padding: 10px 0; }
  .sugg-row.info { color: var(--grey); padding: 12px 0; }
  .sugg-inputs { margin: 4px 0 6px 33px; }
</style>
