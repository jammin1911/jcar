<script lang="ts">
  // The green saved pop-up. It floats over the page - the layout under
  // it never moves - and the CSS animation in app.css fades it out on
  // its own after a few seconds. No JS involved.
  let { message, detail, warning }: { message: string; detail?: string | null; warning?: string | null } = $props();
</script>

<div class="save-toast" class:warn={warning} role="status">
  {#if warning}
    <span>{warning}</span>
  {:else}
    <span>{message}</span>
    {#if detail}
      <span class="save-toast-detail">{detail}</span>
    {/if}
  {/if}
</div>
