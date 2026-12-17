<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';

  // Address fields plus a Notes field, nothing else.
  let { data } = $props();

  const rows: { label: string; id: string }[] = [
    { label: 'Street Address', id: 'street' },
    { label: 'City', id: 'city' },
    { label: 'Province', id: 'province' },
    { label: 'Postal Code', id: 'postal' },
    { label: 'Country', id: 'country' }
  ];
</script>

<SubHeader title="New Location" save formId="location-form" backHref={data.backHref} />

<div class="page">
  <form id="location-form" class="stack" method="POST">
    <section class="card stack">
      {#each rows as r}
        <label>{r.label}
          <input id={r.id} name={r.id} type="text" />
        </label>
      {/each}
      <label>Notes
        <textarea id="notes" name="notes" rows="3" placeholder="Add a note…"></textarea>
      </label>
    </section>
  </form>
</div>
