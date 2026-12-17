<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  // Fields match aCar's New Vehicle Part form. The vehicle is the
  // one selected on the dashboard, shown read-only.
  let { data, form } = $props();

  const rows: { label: string; id: string; placeholder?: string; type?: string }[] = [
    { label: 'Type', id: 'type' },
    { label: 'Brand', id: 'brand' },
    { label: 'Size', id: 'size' },
    { label: 'Volume', id: 'volume', placeholder: '----------' },
    { label: 'Pressure', id: 'pressure', placeholder: '----------' },
    { label: 'Quantity', id: 'quantity', placeholder: '----------', type: 'number' }
  ];
</script>

<SubHeader title={data.part ? 'Edit Vehicle Part' : 'New Vehicle Part'} save formId="part-form" backHref="/vehicle" />

<div class="page">
  {#if form?.error}
    <p class="card late">{form.error}</p>
  {/if}

  <form id="part-form" class="stack" method="POST">
    <section class="card stack">
      {#if data.part}<input type="hidden" name="partId" value={data.part.id} />{/if}
      <label>Name
        <input id="name" name="name" type="text" placeholder="Required" required value={data.part?.name ?? ''} />
      </label>
      <label>Part #
        <input id="partno" name="partno" type="text" value={data.part?.partNumber ?? ''} />
      </label>
      <p class="prev">Vehicle &nbsp;<b>{data.vehicleName}</b></p>
      {#each rows as r}
        <label>{r.label}
          <input id={r.id} name={r.id} type={r.type ?? 'text'} step="any" placeholder={r.placeholder ?? ''} value={data.part?.[r.id as keyof typeof data.part] ?? ''} />
        </label>
      {/each}
      <label>Notes
        <textarea name="notes" rows="3">{data.part?.notes ?? ''}</textarea>
      </label>
    </section>
  </form>

  {#if data.part}
    <form
      method="POST"
      action="/vehicle/parts/{data.part.id}/delete"
      onsubmit={(e) => {
        if (!confirm('Delete this part? This cannot be undone.')) e.preventDefault();
      }}
    >
      <button type="submit" class="btn danger delete-btn">Delete Part</button>
    </form>
  {/if}
</div>

<style>
  .delete-btn { width: 100%; }
</style>
