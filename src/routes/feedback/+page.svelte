<script lang="ts">
  import SubHeader from '$lib/components/SubHeader.svelte';
  import { plusCircleIcon } from '$lib/icons';
  let { data, form } = $props();

  // Optional single photo, same attach pattern as AI Auto Fill.
  // Picking shows a thumbnail and the x clears it, and the input
  // stays mounted so the form posts the file with or without JS.
  let photo = $state<{ url: string } | null>(null);
  let fileInput: HTMLInputElement | undefined = $state();

  function onPick() {
    const f = fileInput?.files?.[0];
    if (photo) URL.revokeObjectURL(photo.url);
    photo = f ? { url: URL.createObjectURL(f) } : null;
  }
  function clearPhoto() {
    if (photo) URL.revokeObjectURL(photo.url);
    photo = null;
    if (fileInput) fileInput.value = '';
  }
</script>

<SubHeader title="Feedback/Support" backHref="/" />

<div class="page">
  {#if form?.sent}
    <section class="card stack center sent-box">
      <p class="sent-title">Thank you - your message was sent.</p>
      <p class="hint">We read every message. If a reply is needed we'll use your account email ({data.email}).</p>
      <a class="btn" href="/">Back to Dashboard</a>
    </section>
  {:else}
    <p class="hint">
      Send feedback, report a problem, or ask for help. Your message is stored with your
      email address ({data.email}) and the date so we can follow up.
    </p>
    {#if form?.error}<p class="card late">{form.error}</p>{/if}
    <form method="POST" enctype="multipart/form-data" class="stack">
      <section class="card stack">
        <label>Your Message
          <textarea id="message" name="message" rows="8" maxlength="5000" required placeholder="Type your feedback or support question..."></textarea>
        </label>
      </section>
      <section class="card stack">
        <h2>Photo (optional)</h2>
        <div class="photos">
          {#if photo}
            <div class="thumb">
              <img src={photo.url} alt="Attached photo" />
              <button type="button" onclick={clearPhoto} aria-label="Remove photo">&#10005;</button>
            </div>
          {/if}
          <label class="attach" class:sq-hidden={photo !== null} aria-label="Attach a photo">
            {@html plusCircleIcon}
            <input bind:this={fileInput} type="file" name="photo" accept="image/*" hidden onchange={onPick} />
          </label>
        </div>
      </section>
      <button type="submit" class="primary">Send Feedback</button>
    </form>
  {/if}
</div>

<style>
  .sq-hidden { display: none; }
  .sent-title { font-size: 19px; font-weight: 700; }
  .sent-box { justify-items: center; }
</style>
