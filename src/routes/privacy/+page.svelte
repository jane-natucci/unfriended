<svelte:head>
	<title>Privacy · unfriended.me</title>
	<meta
		name="description"
		content="What unfriended.me stores about you and your Steam friends list, where it comes from, and how to delete it."
	/>
	<link rel="canonical" href="https://unfriended.me/privacy" />
</svelte:head>

<h1>Privacy</h1>

<h2>Who runs this</h2>
<p>
	unfriended.me is a one-person project by <a href="https://jane.berlin">jane.berlin</a>. It started as the Steam
	friends tracker on my own site, and this is the same thing for anyone.
</p>

<h2>What is stored</h2>
<ul>
	<li>Your Steam id, Steam name and profile picture.</li>
	<li>Your friends list as Steam shows it: each friend's Steam id, name, profile picture and since when you are friends.</li>
	<li>The changes to that list: who left or joined, and when it was noticed.</li>
	<li>Messages you send from the contact page, with your Steam id and name.</li>
</ul>
<p>No password, no email address, nothing from your games.</p>

<h2>Where it comes from</h2>
<p>
	Signing in happens on Steam's own page, which only tells this site your Steam id. Everything else comes from Steam's
	public Web API, which only shares friends lists that are set to public.
</p>

<h2>Cookies</h2>
<p>One cookie, to keep you signed in. No tracking, no ads, nothing shared with anyone.</p>

<h2>Deleting it</h2>
<p>
	"Delete my account" on the <a href="/contact">contact page</a> removes your account and everything stored about
	your friends list, right away. Feedback you sent from there stays with me, so I can still read it.
</p>

<style>
	h1 {
		margin-top: 32px;
	}
	h2 {
		font-size: 16px;
		margin-top: 28px;
	}
	p,
	li {
		color: var(--muted);
	}
</style>
