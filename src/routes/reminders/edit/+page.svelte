<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { remindersIcon } from '$lib/icons';

  let { data, form } = $props();
  const v = form?.values ?? data.values;
</script>

<SubHeader title={data.editing ? 'Edit Reminder' : 'Add Reminder'} save formId="reminder-form" backHref="/reminders" />

<div class="page">
  {#if form?.error}
    <p class="card late">{form.error}</p>
  {/if}

  <form id="reminder-form" class="stack" method="POST" action="?/save">
    {#if data.editing}<input type="hidden" name="id" value={data.editing.id} />{/if}
    <section class="card stack">
      <div class="section">
        <span class="sec-icon">{@html remindersIcon(false, data.theme === 'dark')}</span>
        <h2>{data.vehicle.name}</h2>
      </div>
      <label>Service
        <input id="title" name="title" type="text" list="reminder-titles" value={v.title} autocomplete="off" placeholder="Service name" />
        <datalist id="reminder-titles">
          {#each data.suggestions as s}
            <option value={s}></option>
          {/each}
        </datalist>
      </label>
    </section>

    {#if !data.vehicle.costTracking}
      <section class="card stack">
        <h2>Distance</h2>
        <div class="pair">
          <label>Distance Interval
            <span class="field">
              <input id="distanceInterval" name="distanceInterval" type="text" inputmode="decimal" value={v.distanceInterval} autocomplete="off" placeholder="0" />
              <span class="suffix">{data.distanceUnit}</span>
            </span>
          </label>
          <label>Distance Due
            <span class="field">
              <input id="distanceDue" name="distanceDue" type="text" inputmode="decimal" value={v.distanceDue} autocomplete="off" placeholder="0" />
              <span class="suffix">{data.distanceUnit}</span>
            </span>
          </label>
        </div>
      </section>
    {/if}

    <section class="card stack">
      <h2>Time</h2>
      <label>Time Interval
        <span class="field">
          <input id="timeInterval" name="timeInterval" type="number" min="1" max="600" step="1" value={v.timeInterval} autocomplete="off" placeholder="0" />
          <span class="suffix">months</span>
        </span>
      </label>
      <label>Time Due
        <input id="timeDue" name="timeDue" type="date" value={v.timeDue} />
      </label>
    </section>

    <section class="card stack">
      <label>Notes
        <textarea id="notes" name="notes" rows="3">{v.notes}</textarea>
      </label>
      <p class="hint">Leave a due field empty to start counting from the vehicle's current odometer or today's date. A reminder with an interval repeats, one without fires once.</p>
    </section>
  </form>

  {#if data.editing}
    <form method="POST" action="?/done">
      <input type="hidden" name="id" value={data.editing.id} />
      <button type="submit" class="primary">Mark Done</button>
    </form>
    <form
      method="POST"
      action="?/delete"
      onsubmit={(e) => {
        if (!confirm('Delete this reminder?')) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={data.editing.id} />
      <button type="submit" class="btn danger delete-btn">Delete Reminder</button>
    </form>
  {/if}
</div>

<style>
  .delete-btn { width: 100%; }
</style>
