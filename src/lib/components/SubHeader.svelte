<script lang="ts">
  import { floppyIcon } from '$lib/icons';

  interface Props {
    title: string;
    save?: boolean;
    onsave?: () => void;
    backHref?: string;
    formId?: string;
    /** optional right-side link button (e.g. the Browse filter funnel) */
    actionHref?: string;
    actionIcon?: string;
    actionLabel?: string;
    /** optional second link button, shown left of the main action */
    action2Href?: string;
    action2Icon?: string;
    action2Label?: string;
    /** optional secondary link shown beside the save button (e.g. "AI") */
    secondaryHref?: string;
    secondaryLabel?: string;
  }
  let { title, save = false, onsave, backHref = '/', formId, actionHref, actionIcon, actionLabel, action2Href, action2Icon, action2Label, secondaryHref, secondaryLabel }: Props = $props();
</script>

<style>
  .header-actions { display: inline-flex; align-items: center; gap: 4px; }
  .ai-chip {
    color: var(--teal-dark); background: var(--surface); text-decoration: none;
    font-weight: 700; font-size: 15px; letter-spacing: 0.06em;
    border-radius: 999px; padding: 10px 14px; line-height: 1.25;
    box-shadow: var(--shadow);
  }
</style>

<header class="app-header">
  <a class="icon-btn back-btn" href={backHref} aria-label="Back">&#8249;</a>
  <div class="title">{title}</div>
  {#if save && formId}
    <span class="header-actions">
      {#if secondaryHref}
        <a class="ai-chip" href={secondaryHref}>{secondaryLabel ?? 'AI'}</a>
      {/if}
      <button class="icon-btn" type="submit" form={formId} aria-label="Save">{@html floppyIcon}</button>
    </span>
  {:else if save}
    <button class="icon-btn" onclick={onsave} aria-label="Save">{@html floppyIcon}</button>
  {:else if actionHref}
    <span class="header-actions">
      {#if action2Href}
        <a class="icon-btn" href={action2Href} aria-label={action2Label ?? 'Action'}>{@html action2Icon ?? ''}</a>
      {/if}
      <a class="icon-btn" href={actionHref} aria-label={actionLabel ?? 'Action'}>{@html actionIcon ?? ''}</a>
    </span>
  {:else}
    <div class="header-spacer"></div>
  {/if}
</header>
