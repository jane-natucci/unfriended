// The jane-berlin API behind unfriended.me (Unfriended:: controllers there), on the same address under /api.

export type Account = {
	steam_id: string;
	persona_name: string | null;
	avatar_url: string | null;
	profile_url: string;
	list_private: boolean;
	friends_count: number;
	tracking_since: string;
	last_checked_at: string | null;
	next_check_at: string | null;
};

export type FriendEvent = {
	id: number;
	kind: 'friended' | 'unfriended' | 'gone';
	occurred_at: string;
	friends_after: number;
	friend: { steam_id: string; name: string; avatar_url: string | null; profile_url: string };
};

const BASE = '/api/unfriended';

export const signInUrl = `${BASE}/session/start`;

async function request(method: string, path: string): Promise<Response> {
	// Anything that changes something carries this header: the API refuses those requests without it, which is what
	// stops other sites from sending them.
	const headers: Record<string, string> = method === 'GET' ? {} : { 'X-Unfriended': '1' };
	return fetch(`${BASE}${path}`, { method, headers, credentials: 'same-origin' });
}

// The signed-in account, or null when nobody is signed in.
export async function me(): Promise<Account | null> {
	const response = await request('GET', '/me');
	if (response.status === 401) return null;
	if (!response.ok) throw new Error(`The server answered ${response.status}`);
	return response.json();
}

export async function events(before?: number): Promise<{ events: FriendEvent[]; next_before: number | null }> {
	const response = await request('GET', before ? `/events?before=${before}` : '/events');
	if (!response.ok) throw new Error(`The server answered ${response.status}`);
	return response.json();
}

export async function signOut(): Promise<void> {
	await request('DELETE', '/session');
}

export async function deleteAccount(): Promise<void> {
	const response = await request('DELETE', '/me');
	if (!response.ok) throw new Error(`The server answered ${response.status}`);
}
