<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { deleteAccount, events, me, signOut, type Account, type FriendEvent } from '#lib/api.ts';
	import { clock, day, fromNow } from '#lib/time.ts';

	let account = $state<Account | null>(null);
	let list = $state<FriendEvent[]>([]);
	let nextBefore = $state<number | null>(null);
	let loading = $state(true);
	let loadingMore = $state(false);
	let error = $state('');
	let confirmingDelete = $state(false);

	const LABELS: Record<FriendEvent['kind'], string> = {
		unfriended: 'is no longer your friend',
		friended: 'became your friend',
		gone: 'is gone (the account was deleted or banned)'
	};

	// The changes grouped by the day they were noticed, newest day first.
	let days = $derived.by(() => {
		const groups: { day: string; items: FriendEvent[] }[] = [];
		for (const event of list) {
			const label = day(event.occurred_at);
			if (groups.at(-1)?.day !== label) groups.push({ day: label, items: [] });
			groups.at(-1)!.items.push(event);
		}
		return groups;
	});

	onMount(async () => {
		try {
			account = await me();
			if (!account) return goto('/', { replaceState: true });
			const page = await events();
			list = page.events;
			nextBefore = page.next_before;
		} catch {
			error = "Couldn't load your history. Please try again in a moment.";
		}
		loading = false;
	});

	async function more() {
		if (!nextBefore) return;
		loadingMore = true;
		try {
			const page = await events(nextBefore);
			list = [...list, ...page.events];
			nextBefore = page.next_before;
		} catch {
			error = "Couldn't load more. Please try again.";
		}
		loadingMore = false;
	}

	async function leave() {
		await signOut();
		goto('/');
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
	<title>Your history · unfriended.me</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#if loading}
	<p class="muted">Loading…</p>
{:else if account}
	<section class="who">
		{#if account.avatar_url}<img src={account.avatar_url} alt="" width="56" height="56" />{/if}
		<div>
			<h1><a href={account.profile_url}>{account.persona_name ?? account.steam_id}</a></h1>
			<p class="muted">
				{#if account.list_private}Friends list hidden on Steam.{:else}{account.friends_count} friends, watched since {day(account.tracking_since)}.{/if}
				{#if account.last_checked_at}
					Checked {fromNow(account.last_checked_at)}{#if account.next_check_at}, next check {fromNow(account.next_check_at)}{/if}.
				{/if}
			</p>
		</div>
	</section>

	{#if account.list_private}
		<p class="notice">
			Steam won't show us your friends list, so we can't watch it yet. On Steam, open Edit Profile, then Privacy
			Settings, and set both My profile and Friends List to Public. We try again every 6 hours, and watching starts as
			soon as Steam shows the list.
		</p>
	{/if}

	{#if error}<p class="error">{error}</p>{/if}

	{#if list.length === 0}
		{#if !account.list_private}
			<p class="empty">
				Nothing has changed yet. unfriended.me can't see the past, only what happens from now on. We're watching your
				{account.friends_count} friends and look every 6 hours, so come back in a few days.
			</p>
		{/if}
	{:else}
		{#each days as group (group.day)}
			<h2>{group.day}</h2>
			<ul>
				{#each group.items as event (event.id)}
					<li class={event.kind}>
						{#if event.friend.avatar_url}
							<img src={event.friend.avatar_url} alt="" width="36" height="36" />
						{:else}
							<span class="blank"></span>
						{/if}
						<span class="text">
							<a href={event.friend.profile_url}>{event.friend.name}</a>
							{LABELS[event.kind]}
						</span>
						<span class="time" title="When it was noticed">{clock(event.occurred_at)}</span>
					</li>
				{/each}
			</ul>
		{/each}
		{#if nextBefore}
			<button class="quiet" onclick={more} disabled={loadingMore}>{loadingMore ? 'Loading…' : 'Show older'}</button>
		{/if}
	{/if}

	<section class="account">
		<button class="quiet" onclick={leave}>Sign out</button>
		{#if confirmingDelete}
			<span class="confirm">
				This deletes your account and everything stored about your friends list.
				<button class="danger" onclick={remove}>Yes, delete it</button>
				<button class="quiet" onclick={() => (confirmingDelete = false)}>Keep it</button>
			</span>
		{:else}
			<button class="quiet" onclick={() => (confirmingDelete = true)}>Delete my account</button>
		{/if}
	</section>
{:else if error}
	<p class="error">{error}</p>
{/if}

<style>
	.muted {
		color: var(--muted);
	}
	.who {
		display: flex;
		gap: 16px;
		align-items: center;
		margin: 32px 0 24px;
	}
	.who img {
		border-radius: 6px;
	}
	.who h1 {
		font-size: 24px;
		margin: 0;
	}
	.who h1 a {
		color: var(--text);
		text-decoration: none;
	}
	.who p {
		margin: 2px 0 0;
		font-size: 14px;
	}
	.notice {
		background: var(--panel);
		border-left: 3px solid var(--left);
		padding: 12px 16px;
		border-radius: 4px;
	}
	.empty {
		background: var(--panel);
		padding: 20px;
		border-radius: 6px;
		color: var(--muted);
	}
	.error {
		color: var(--left);
	}
	h2 {
		font-size: 14px;
		color: var(--muted);
		font-weight: 600;
		margin: 28px 0 8px;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 12px;
		background: var(--panel);
		border-left: 3px solid var(--line);
		border-radius: 4px;
		margin-bottom: 6px;
	}
	li.unfriended,
	li.gone {
		border-left-color: var(--left);
	}
	li.friended {
		border-left-color: var(--joined);
	}
	li img,
	.blank {
		border-radius: 4px;
		width: 36px;
		height: 36px;
		flex: none;
		background: var(--line);
	}
	.text {
		flex: 1;
	}
	.text a {
		color: var(--text);
		font-weight: 600;
	}
	.time {
		color: var(--muted);
		font-size: 13px;
	}
	.account {
		margin-top: 40px;
		padding-top: 16px;
		border-top: 1px solid var(--line);
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
		align-items: center;
		font-size: 14px;
	}
	.quiet {
		background: none;
		border: 1px solid var(--line);
		color: var(--muted);
		padding: 6px 12px;
		border-radius: 4px;
		cursor: pointer;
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
	}
</style>
