<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="page">
	<header><a href="/" class="logo">unfriended<span>.me</span></a></header>
	<main>{@render children()}</main>
	<footer>
		<span>Made by <a href="https://jane.berlin">jane.berlin</a></span>
		<a href="/contact">Contact</a>
		<a href="/privacy">Privacy</a>
		<span>Not affiliated with Valve or Steam</span>
	</footer>
</div>

<style>
	:global(:root) {
		color-scheme: dark;
		--bg: #111317;
		--panel: #1a1d23;
		--line: #2a2e36;
		--text: #e8e9ec;
		--muted: #8b909a;
		--left: #e0525a;
		--joined: #4fb37a;
		--accent: #6aa8ff;
	}
	:global(body) {
		margin: 0;
		background: var(--bg);
		color: var(--text);
		font: 16px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif;
	}
	:global(a) {
		color: var(--accent);
	}
	:global(button) {
		font: inherit;
	}
	.page {
		max-width: 640px;
		margin: 0 auto;
		padding: 24px 20px;
		min-height: calc(100vh - 48px);
		display: flex;
		flex-direction: column;
	}
	main {
		flex: 1;
	}
	.logo {
		color: var(--text);
		text-decoration: none;
		font-weight: 700;
		font-size: 18px;
	}
	.logo span {
		color: var(--left);
	}
	footer {
		margin-top: 48px;
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
		font-size: 13px;
		color: var(--muted);
	}
	footer a {
		color: var(--muted);
	}
</style>
