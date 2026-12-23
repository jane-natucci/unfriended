<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { me, signInUrl } from '#lib/api.ts';

	let checking = $state(true);
	const failed = page.url.searchParams.get('signin') === 'failed';

	// Signed in already: straight to the history.
	onMount(async () => {
		try {
			if (await me()) return goto('/history', { replaceState: true });
		} catch {
			// The page still works for signing in.
		}
		checking = false;
	});
</script>

<section class="hero">
	<h1>See who left your Steam friends list.</h1>
	<p class="lead">Sign in with Steam. Your friends list is checked every 6 hours, and every change shows up here.</p>

	{#if failed}
		<p class="error">Signing in didn't work. Please try again.</p>
	{/if}

	<a class={["steam", checking && "hidden"]} href={signInUrl}>Sign in through Steam</a>
</section>

<section class="how">
	<h2>How it works</h2>
	<ul>
		<li>You sign in on Steam's own page. Your password never comes here.</li>
		<li>The first check notes who is on your list. From then on you see who left, who joined, and whose account is gone.</li>
		<li>Your friends list has to be public on Steam (Edit Profile, Privacy Settings, Friends List: Public).</li>
		<li>Steam doesn't say who ended a friendship, only that it ended.</li>
	</ul>
</section>

<style>
	.hero {
		margin: 64px 0 48px;
	}
	h1 {
		font-size: 34px;
		line-height: 1.15;
		margin: 0 0 16px;
	}
	.lead {
		color: var(--muted);
		font-size: 18px;
		margin: 0 0 28px;
	}
	.steam {
		display: inline-block;
		background: #1b2838;
		border: 1px solid #66c0f4;
		color: #fff;
		padding: 12px 22px;
		border-radius: 6px;
		text-decoration: none;
		font-weight: 600;
	}
	.steam:hover {
		background: #2a475e;
	}
	.hidden {
		visibility: hidden;
	}
	.error {
		color: var(--left);
	}
	h2 {
		font-size: 16px;
		color: var(--muted);
		font-weight: 600;
	}
	ul {
		padding-left: 20px;
		color: var(--muted);
	}
	li {
		margin: 6px 0;
	}
</style>
