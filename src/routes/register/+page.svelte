<script lang="ts">
  let { data } = $props();
</script>

<div class="page auth">
  <div class="center">
    <img src="/logo-sm.png" alt="jCar" class="auth-logo" />
    <h1 class="auth-title">Choose Your Plan</h1>
  </div>

  {#each data.plans as p}
    <section class="card stack">
      <h2>
        {#if p.key === 'paid'}<s>Paid</s> Free Plan <span class="plan-left">({data.paidRemaining} Free Forever Paid Plans Left)</span>{:else}{p.name}{/if}
      </h2>
      <div class="list">
        <div class="kv"><span>Vehicles</span><b>{p.vehicleLimit}</b></div>
        <div class="kv"><span>Record Retention</span><b>{p.retentionLabel}</b></div>
        <div class="kv"><span>Cost</span><b>{#if p.key === 'paid'}<s>$5</s> $0 per year{:else}{p.cost}{/if}</b></div>
      </div>
      <p class="plan-note">{p.note}</p>
      {#if p.key === 'free'}
        <span class="btn plan-disabled" aria-disabled="true">Disabled</span>
      {:else}
        <a class="primary" href="/register/form?plan={p.key}">Select</a>
      {/if}
    </section>
  {/each}

  <p class="center">Already registered? <a href="/login">Sign In</a></p>
</div>

<style>
  .auth-logo { width: 62px; height: 62px; border-radius: 13px; }
  .auth-title { font-size: 22px; margin-top: 8px; }
  .plan-note { color: var(--teal-dark); font-weight: 600; font-size: 14.5px; }
  .plan-disabled { opacity: 0.55; cursor: not-allowed; }
  .plan-left { font-size: 12.5px; font-weight: 600; color: var(--teal-dark); white-space: nowrap; }
  s { color: var(--grey); }
</style>
