<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  let { data } = $props();
  const l = data.location;

  const rows: { label: string; id: string; value: string }[] = [
    { label: 'Street Address', id: 'street', value: l.street ?? '' },
    { label: 'City', id: 'city', value: l.city ?? '' },
    { label: 'Province', id: 'province', value: l.province ?? '' },
    { label: 'Postal Code', id: 'postal', value: l.postalCode ?? '' },
    { label: 'Country', id: 'country', value: l.country ?? '' }
  ];
</script>

<SubHeader title="Edit Location" save formId="location-form" backHref="/locations" />

<div class="page">
  <form id="location-form" class="stack" method="POST" action="?/save">
    <section class="card stack">
      {#each rows as r}
        <label>{r.label}
          <input id={r.id} name={r.id} type="text" value={r.value} />
        </label>
      {/each}
      <label>Notes
        <textarea id="notes" name="notes" rows="3">{l.notes ?? ''}</textarea>
      </label>
    </section>
  </form>

  <form method="POST" action="?/delete" onsubmit={(e) => { if (!confirm('Delete this location? Records keep their data but lose the link.')) e.preventDefault(); }}>
    <button type="submit" class="btn danger delete-btn">Delete Location</button>
  </form>
</div>

<style>
  .delete-btn { width: 100%; }
</style>
