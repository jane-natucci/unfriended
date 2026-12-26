<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { me, signInUrl } from '#lib/api.ts';

	let checking = $state(true);
	let problem = $state('');

	// Signed in already: straight to the history.
	onMount(async () => {
		problem = new URLSearchParams(location.search).get('signin') ?? '';
		try {
			if (await me()) return goto('/history', { replaceState: true });
		} catch {
			// The page still works for signing in.
		}
		checking = false;
	});
</script>

<svelte:head>
	<title>Who unfriended me on Steam? · unfriended.me</title>
	<meta
		name="description"
		content="Find out who unfriended you on Steam. Sign in with Steam, and unfriended.me checks your friends list every 6 hours and shows who left, who joined and whose account is gone. Free."
	/>
	<link rel="canonical" href="https://unfriended.me/" />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://unfriended.me/" />
	<meta property="og:title" content="Who unfriended me on Steam?" />
	<meta property="og:description" content="Sign in with Steam and see who left your friends list. Checked every 6 hours, free." />
	<meta property="og:image" content="https://unfriended.me/og-image.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<section class="hero">
	<h1>Who unfriended me on Steam?</h1>
	<p class="lead">Sign in with Steam. Your friends list is checked every 6 hours, and every change shows up here.</p>
	<p class="plain">It can't see the past. Watching starts when you sign in, so your history stays empty until someone leaves or joins.</p>

	{#if problem === 'busy'}
		<p class="error">Too many sign-in attempts. Please wait a few minutes and try again.</p>
	{:else if problem}
		<p class="error">Signing in didn't work. Please try again.</p>
	{/if}

	<a class={["steam", checking && "hidden"]} href={signInUrl} rel="external" data-sveltekit-reload>Sign in through Steam</a>
</section>

<section class="how">
	<h2>How it works</h2>
	<ul>
		<li>You sign in on Steam's own page. Your password never comes here.</li>
		<li>The first check notes who is on your list. From then on you see who left, who joined, and whose account is gone.</li>
		<li>Your profile and your friends list have to be public on Steam (Edit Profile, Privacy Settings, My profile: Public and Friends List: Public).</li>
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
		margin: 0 0 12px;
	}
	.plain {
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
