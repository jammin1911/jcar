<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import SaveToast from '$lib/components/SaveToast.svelte';
  import { fmtDate, fmtNum, distValue, distLabel } from '$lib/format';

  let { data } = $props();

  const plusIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;

  const idx = data.vehicles.findIndex((v) => v.id === data.vehicle.id);
  const prevVehicle = data.vehicles.length > 1 ? data.vehicles[(idx - 1 + data.vehicles.length) % data.vehicles.length] : null;
  const nextVehicle = data.vehicles.length > 1 ? data.vehicles[(idx + 1) % data.vehicles.length] : null;

  /** an ISO date plus whole months, the day clamps to the months length */
  function addMonthsIso(iso: string, months: number): string {
    const [y, m, d] = iso.split('-').map(Number);
    const total = y * 12 + (m - 1) + months;
    const ny = Math.floor(total / 12);
    const nm = (total % 12) + 1;
    const lastDay = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
    const p = (n: number) => String(n).padStart(2, '0');
    return `${ny}-${p(nm)}-${p(Math.min(d, lastDay))}`;
  }

  function dayDiff(fromIso: string, toIso: string): number {
    const a = fromIso.split('-').map(Number);
    const b = toIso.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }

  /** "3 months, 5 days" style span between two dates, calendar
   * months first so a yearly reminder reads 12 months, not
   * 11 months and change */
  function spanText(fromIso: string, toIso: string): string {
    const [y1, m1] = fromIso.split('-').map(Number);
    const [y2, m2] = toIso.split('-').map(Number);
    let months = (y2 - y1) * 12 + (m2 - m1);
    if (months > 0 && addMonthsIso(fromIso, months) > toIso) months--;
    const rem = dayDiff(addMonthsIso(fromIso, months), toIso);
    if (months === 0) return rem === 1 ? '1 day' : `${rem} days`;
    const m = months === 1 ? '1 month' : `${months} months`;
    if (rem === 0) return m;
    return `${m}, ${rem === 1 ? '1 day' : `${rem} days`}`;
  }

  function dateLine(r: (typeof data.reminders)[number]): string | null {
    if (!r.nextDueDate || r.daysLeft == null) return null;
    const when = fmtDate(`${r.nextDueDate}T12:00:00`, data.settings);
    if (r.daysLeft === 0) return `Due today (${when})`;
    if (r.daysLeft > 0) return `Due in ${spanText(data.today, r.nextDueDate)} (${when})`;
    return `Overdue by ${spanText(r.nextDueDate, data.today)} (${when})`;
  }

  function distLine(r: (typeof data.reminders)[number]): string | null {
    if (r.nextDueOdometer == null || data.vehicle.costTracking) return null;
    const at = `${fmtNum(Math.round(distValue(r.nextDueOdometer, data.settings)))} ${distLabel(data.settings)}`;
    if (r.kmLeft == null) return `Due at ${at}`;
    const left = `${fmtNum(Math.round(distValue(Math.abs(r.kmLeft), data.settings)))} ${distLabel(data.settings)}`;
    if (r.kmLeft === 0) return `Due now (@ ${at})`;
    if (r.kmLeft > 0) return `Due in ${left} (@ ${at})`;
    return `Overdue by ${left} (@ ${at})`;
  }

  function repeatLine(r: (typeof data.reminders)[number]): string | null {
    const parts: string[] = [];
    if (r.distanceIntervalKm != null && !data.vehicle.costTracking) {
      parts.push(`${fmtNum(Math.round(distValue(r.distanceIntervalKm, data.settings)))} ${distLabel(data.settings)}`);
    }
    if (r.timeIntervalMonths != null) {
      parts.push(r.timeIntervalMonths === 1 ? '1 month' : `${r.timeIntervalMonths} months`);
    }
    return parts.length ? `Repeating every: ${parts.join(' / ')}` : null;
  }
</script>

{#if data.flash}
  <SaveToast message={data.flash.message} detail={data.flash.detail} warning={data.flash.warning} />
{/if}

<SubHeader title="Reminders" actionHref="/reminders/edit" actionIcon={plusIcon} actionLabel="Add a reminder" />

<div class="page">
  <div class="row veh-strip">
    {#if prevVehicle}
      <form method="POST" action="?/select">
        <input type="hidden" name="vehicleId" value={prevVehicle.id} />
        <button type="submit" class="veh-arrow" aria-label="Previous vehicle: {prevVehicle.name}">&#8249;</button>
      </form>
    {:else}
      <span class="veh-arrow-spacer"></span>
    {/if}
    <b class="veh-name">{data.vehicle.name}</b>
    {#if nextVehicle}
      <form method="POST" action="?/select">
        <input type="hidden" name="vehicleId" value={nextVehicle.id} />
        <button type="submit" class="veh-arrow" aria-label="Next vehicle: {nextVehicle.name}">&#8250;</button>
      </form>
    {:else}
      <span class="veh-arrow-spacer"></span>
    {/if}
  </div>

  {#if data.aiAvailable}
    <a class="btn" href="/reminders/ai">Auto Fill with AI</a>
  {/if}

  {#if data.reminders.length === 0}
    <section class="card stack center">
      <p class="empty-title">No reminders for this vehicle yet.</p>
      <p class="hint">Add one with the + button, or let AI Auto Fill suggest the factory service schedule for this vehicle.</p>
    </section>
  {:else}
    {#each data.reminders as r}
      {@const dl = distLine(r)}
      {@const tl = dateLine(r)}
      {@const rl = repeatLine(r)}
      <a class="card stack rem-card {r.state}" href="/reminders/edit?edit={r.id}">
        <div class="row">
          <b class="rem-title">{r.title}</b>
          <span class="chev" aria-hidden="true">›</span>
        </div>
        {#if dl || tl}
          <span class="due-lines">
            {#if dl}<span class="block">{dl}</span>{/if}
            {#if tl}<span class="block">{tl}</span>{/if}
          </span>
        {/if}
        {#if rl}<small>{rl}</small>{/if}
        {#if r.notes}<small>{r.notes}</small>{/if}
      </a>
    {/each}
  {/if}
</div>

<style>
  .veh-name { font-size: 17px; text-align: center; flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .veh-arrow {
    background: var(--surface); border: 1px solid var(--line); border-radius: 50%;
    width: 44px; height: 44px; font-size: 26px; line-height: 1; color: var(--teal-dark);
    cursor: pointer; font-family: inherit; box-shadow: var(--shadow);
  }
  .veh-arrow-spacer { width: 44px; }
  .empty-title { font-size: 17px; font-weight: 700; }
  .rem-card { text-decoration: none; color: inherit; gap: 6px; }
  .rem-title { font-size: 17px; overflow-wrap: anywhere; }
  .chev { color: var(--grey); font-size: 22px; flex: none; }
  .due-lines { font-size: 15px; line-height: 1.45; }
  .rem-card.overdue { background: var(--hot); border-left: 5px solid var(--late); }
  .rem-card.overdue .due-lines { color: var(--late); font-weight: 600; }
  .rem-card.soon { background: var(--warm); border-left: 5px solid var(--warn); }
  .rem-card.soon .due-lines { color: var(--warn); font-weight: 600; }
</style>
