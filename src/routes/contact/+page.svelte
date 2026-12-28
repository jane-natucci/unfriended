<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { deleteAccount, FEEDBACK_MAX_LENGTH, me, sendFeedback, signInUrl, type Account } from '#lib/api.ts';

	let account = $state<Account | null>(null);
	let loading = $state(true);
	let message = $state('');
	let sending = $state(false);
	let sent = $state(false);
	let error = $state('');
	let confirmingDelete = $state(false);

	onMount(async () => {
		try {
			account = await me();
		} catch {
			error = "Couldn't reach unfriended.me. Please try again in a moment.";
		}
		loading = false;
	});

	async function send(event: SubmitEvent) {
		event.preventDefault();
		if (!message.trim()) return;
		sending = true;
		error = '';
		try {
			await sendFeedback(message);
			message = '';
			sent = true;
		} catch {
			error = "Couldn't send that. Please try again in a few minutes.";
		}
		sending = false;
	}

	async function remove() {
		try {
			await deleteAccount();
			goto('/');
		} catch {
			error = "Couldn't delete your account. Please try again.";
		}
	}
</script>

<svelte:head>
	<title>Contact · unfriended.me</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<h1>Contact</h1>

{#if loading}
	<p class="muted">Loading…</p>
{:else if account}
	<h2>Send feedback</h2>
	{#if sent}
		<p class="thanks">Thank you, I got it.</p>
		<button class="quiet" onclick={() => (sent = false)}>Write another</button>
	{:else}
		<form onsubmit={send}>
			<textarea
				bind:value={message}
				maxlength={FEEDBACK_MAX_LENGTH}
				rows="6"
				placeholder="An idea, something broken, or just hello"
				aria-label="Your message"
			></textarea>
			<button class="send" type="submit" disabled={sending || !message.trim()}>{sending ? 'Sending…' : 'Send'}</button>
		</form>
	{/if}

	{#if error}<p class="error">{error}</p>{/if}

	<h2>Your account</h2>
	{#if confirmingDelete}
		<p class="confirm">
			This deletes your account and everything stored about your friends list.
			<button class="danger" onclick={remove}>Yes, delete it</button>
			<button class="quiet" onclick={() => (confirmingDelete = false)}>Keep it</button>
		</p>
	{:else}
		<button class="quiet" onclick={() => (confirmingDelete = true)}>Delete my account</button>
	{/if}
{:else}
	{#if error}<p class="error">{error}</p>{/if}
	<p>Sign in to send feedback or to delete your account.</p>
	<a class="steam" href={signInUrl} rel="external" data-sveltekit-reload>Sign in through Steam</a>
{/if}

<style>
	h1 {
		margin-top: 32px;
	}
	h2 {
		font-size: 16px;
		color: var(--muted);
		font-weight: 600;
		margin: 32px 0 10px;
	}
	.muted {
		color: var(--muted);
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 10px;
		align-items: flex-start;
	}
	textarea {
		box-sizing: border-box;
		width: 100%;
		background: var(--panel);
		color: var(--text);
		border: 1px solid var(--line);
		border-radius: 6px;
		padding: 10px 12px;
		font: inherit;
		resize: vertical;
	}
	textarea:focus {
		outline: none;
		border-color: var(--accent);
	}
	.send {
		background: var(--accent);
		border: 0;
		color: #0b1220;
		font-weight: 600;
		padding: 8px 18px;
		border-radius: 4px;
		cursor: pointer;
	}
	.send:disabled {
		opacity: 0.5;
		cursor: default;
	}
	.thanks {
		color: var(--joined);
	}
	.error {
		color: var(--left);
	}
	.quiet {
		background: none;
		border: 1px solid var(--line);
		color: var(--muted);
		padding: 6px 12px;
		border-radius: 4px;
		cursor: pointer;
		font-size: 14px;
	}
	.quiet:hover {
		color: var(--text);
	}
	.danger {
		background: var(--left);
		border: 0;
		color: #fff;
		padding: 6px 12px;
		border-radius: 4px;
		cursor: pointer;
		margin: 0 8px;
	}
	.confirm {
		color: var(--muted);
		font-size: 14px;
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
</style>
