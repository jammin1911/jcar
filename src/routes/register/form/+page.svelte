<script lang="ts">
  let { data, form } = $props();
</script>

<div class="page auth">
  <div class="center">
    <img src="/logo-sm.png" alt="jCar" class="auth-logo" />
  </div>

  <section class="card stack">
    <h1 class="auth-title">Register</h1>
    {#if data.plan}
      <p class="center">
        Plan: <strong>{data.plan.name}</strong> - <a href="/register">Change</a><br />
        <small>{data.plan.vehicleLimit} vehicles - retention {data.plan.retentionLabel} - {data.plan.cost}</small>
      </p>
    {/if}
    {#if form?.error}
      <p class="card late">{form.error}</p>
    {/if}
    <form method="POST" class="stack">
      {#if data.plan}<input type="hidden" name="plan" value={data.plan.key} />{/if}
      <label>Email Address
        <input id="email" name="email" type="email" autocomplete="email" required value={form?.values?.email ?? ''} />
      </label>
      <label>Display Name
        <input id="displayName" name="displayName" type="text" autocomplete="name" required value={form?.values?.displayName ?? ''} />
      </label>
      <label>Password
        <input id="password" name="password" type="password" autocomplete="new-password" required />
      </label>
      <label>Confirm Password
        <input id="confirm" name="confirm" type="password" autocomplete="new-password" required />
      </label>
      <button type="submit" class="primary">Create Account</button>
    </form>
  </section>

  <p class="center">Already registered? <a href="/login">Sign In</a></p>
</div>

<style>
  .auth-logo { width: 62px; height: 62px; border-radius: 13px; }
  .auth-title { font-size: 22px; text-align: center; }
</style>
