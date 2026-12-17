<script lang="ts">
  let { data, form } = $props();
</script>

<div class="page auth">
  <div class="center">
    <img src="/logo-sm.png" alt="jCar" class="auth-logo" />
  </div>

  {#if form?.setupAdmin}
    <section class="card stack">
      <h1 class="auth-title">Create Admin Account</h1>
      <p class="hint">
        No admin account exists yet. Pick a username and password for it -
        you'll sign in with them from this same screen afterwards.
      </p>
      {#if form?.error}
        <p class="card late">{form.error}</p>
      {/if}
      <form method="POST" action="?/setupAdmin" class="stack">
        <label>Admin Username
          <input id="username" name="username" type="text" autocomplete="username" value={form?.username ?? 'admin'} required />
        </label>
        <label>Admin Password
          <input id="new-password" name="password" type="password" autocomplete="new-password" required />
        </label>
        <label>Confirm Password
          <input id="confirm" name="confirm" type="password" autocomplete="new-password" required />
        </label>
        <label class="check">
          <input id="remember2" name="remember" type="checkbox" checked />
          Remember Me
        </label>
        <button type="submit" class="primary">Create Admin Account</button>
      </form>
    </section>
    <p class="center"><a href="/login">Back to Sign In</a></p>
  {:else}
    <section class="card stack">
      <h1 class="auth-title">Sign In</h1>
      {#if form?.error}
        <p class="card late">{form.error}</p>
      {/if}
      <form method="POST" action="?/signin" class="stack">
        <label>Email Address
          <input id="email" name="email" type="text" autocomplete="username" required />
        </label>
        <label>Password
          <!-- Not `required`: signing in as "admin" before the admin account
               exists must accept a blank password and go to admin setup. -->
          <input id="password" name="password" type="password" autocomplete="current-password" />
        </label>
        <label class="check">
          <input id="remember" name="remember" type="checkbox" checked />
          Remember Me
        </label>
        <button type="submit" class="primary">Sign In</button>
      </form>
    </section>

    {#if data.adminSetupPending}
      <p class="hint center">Admin not set up yet - sign in as <b>admin</b> to create the admin account.</p>
    {/if}
    <p class="center">No account yet? <a href="/register">Register</a></p>
    {#if data.demoUrl}
      <p class="center">or try the <a href={data.demoUrl}>live demo</a></p>
    {/if}
  {/if}
</div>

<style>
  .auth-logo { width: 92px; height: 92px; border-radius: 18px; }
  .auth-title { font-size: 24px; text-align: center; }
</style>
