<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { icons, iconsDark } from '$lib/icons';

  let { data, form } = $props();
  const ic = data.theme === 'dark' ? { ...icons, ...iconsDark } : icons;
</script>

<SubHeader title="Sharing" />

<div class="page">
  <p class="hint">
    Share your vehicles with other jCar users. They get an invite here and on their
    Sharing page - nothing is shared until they accept.
  </p>

  {#if form?.ok}<p class="card pill good banner">{form.ok}</p>{/if}
  {#if form?.error}<p class="card late">{form.error}</p>{/if}

  <section class="card stack">
    <div class="section">
      <span class="sec-icon">{@html ic.sharing}</span>
      <h2>Shared with me</h2>
    </div>
    {#if data.incoming.length === 0}
      <p class="hint">No vehicles have been shared with you.</p>
    {:else}
      <div class="list">
        {#each data.incoming as s}
          <div class="cell">
            <span class="row-icon">{@html ic.car}</span>
            <span class="grow">
              <b>{s.vehicleName}</b>
              <small>shared by {s.ownerName}</small>
              {#if s.status === 'pending'}<span class="pill warn-pill">Invited</span>{/if}
              {#if !s.vehicleActive}<span class="pill">Disabled</span>{/if}
            </span>
            <span class="actions">
              {#if s.status === 'pending'}
                <form method="POST" action="?/accept">
                  <input type="hidden" name="shareId" value={s.shareId} />
                  <button type="submit" class="btn accept">Accept</button>
                </form>
                <form method="POST" action="?/deny">
                  <input type="hidden" name="shareId" value={s.shareId} />
                  <button type="submit" class="btn">Deny</button>
                </form>
              {:else}
                <form method="POST" action="?/leave">
                  <input type="hidden" name="shareId" value={s.shareId} />
                  <button type="submit" class="btn">Remove</button>
                </form>
              {/if}
            </span>
          </div>
        {/each}
      </div>
    {/if}
  </section>

  <section class="card stack">
    <h2>My vehicles</h2>
    {#if data.mine.length === 0}
      <p class="hint">You don't own any vehicles yet.</p>
    {:else}
      <div class="list">
        {#each data.mine as v}
          <div class="veh-block">
            <div class="cell">
              <span class="row-icon">{@html ic.car}</span>
              <span class="grow">
                <b>{v.name}</b>
                {#if v.sub}<small>{v.sub}</small>{/if}
                {#if !v.active}<span class="pill">Disabled</span>{/if}
              </span>
              <details class="share-details">
                <summary class="btn">Share</summary>
                <form method="POST" action="?/share" class="share-form">
                  <input type="hidden" name="vehicleId" value={v.id} />
                  <input type="email" name="email" placeholder="Their email address" autocomplete="off" required />
                  <button type="submit" class="primary">Send Invite</button>
                </form>
              </details>
            </div>
            {#each v.shares as s}
              <div class="sharee">
                <span class="grow">{s.displayName} <small>({s.email})</small></span>
                <span class="pill" class:warn-pill={s.status === 'pending'}>{s.status === 'pending' ? 'Invited' : 'Accepted'}</span>
                <form method="POST" action="?/revoke">
                  <input type="hidden" name="shareId" value={s.shareId} />
                  <button type="submit" class="remove-btn">Remove</button>
                </form>
              </div>
            {/each}
          </div>
        {/each}
      </div>
    {/if}
  </section>
</div>

<style>
  .banner { text-align: center; }
  .actions { display: flex; gap: 8px; flex: none; }
  .accept { background: var(--badge); color: var(--on); }
  .warn-pill { background: var(--warm); color: var(--warn); }
  .share-details { position: relative; flex: none; }
  .share-details summary { list-style: none; min-height: 48px; }
  .share-details summary::-webkit-details-marker { display: none; }
  .share-form {
    position: absolute; right: 0; top: calc(100% + 6px); z-index: 50;
    background: var(--surface); border: 1px solid var(--line); border-radius: 12px;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22); padding: 12px;
    display: grid; gap: 8px; width: 250px;
  }
  .share-form input { margin: 0; }
  .sharee {
    display: flex; align-items: center; gap: 8px;
    padding: 4px 0 10px 48px; font-size: 14px;
  }
  .remove-btn {
    background: none; border: 0; color: var(--late); font-size: 14px; font-weight: 700;
    cursor: pointer; font-family: inherit; padding: 6px 4px; min-height: 44px;
  }
</style>
