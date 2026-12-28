// @ts-nocheck (a dev-only helper)
// `MOCK=1 npm run dev`: answers /api/unfriended/* with made-up data, to look at the pages without signing in.
// ?mock=private shows a private friends list, ?mock=empty a new account with no changes yet.
const now = Date.now();
const hours = (h) => new Date(now - h * 3600e3).toISOString();
const names = ['Mira', 'kettle', 'Old Sport', 'xX_Rook_Xx', 'Juniper', 'Pavel', 'sunflower', 'Toast'];
const kinds = ['unfriended', 'friended', 'unfriended', 'gone', 'friended', 'unfriended', 'friended', 'unfriended'];
const events = names.map((name, i) => ({
	id: 100 - i,
	kind: kinds[i],
	occurred_at: hours(2 + i * 19),
	friends_after: 94 - i,
	friend: { steam_id: `7650000000000010${i}`, name, avatar_url: null, profile_url: '#' }
}));

let signedIn = true;

export function mockApi() {
	return {
		name: 'mock-api',
		configureServer(server) {
			server.middlewares.use('/api/unfriended', (req, res) => {
				const mode = new URL(req.headers.referer ?? 'http://x/', 'http://x').searchParams.get('mock');
				const json = (status, body) => {
					res.statusCode = status;
					res.setHeader('Content-Type', 'application/json');
					res.end(body === undefined ? '' : JSON.stringify(body));
				};
				const path = req.url.split('?')[0];
				if (path === '/session/start') {
					signedIn = true;
					res.statusCode = 302;
					res.setHeader('Location', '/history');
					return res.end();
				}
				if (req.method === 'DELETE') {
					signedIn = false;
					return json(204);
				}
				if (!signedIn) return json(401, { error: 'not_signed_in' });
				if (path === '/me')
					return json(200, {
						steam_id: '76561190000000000',
						persona_name: 'Sample Person',
						avatar_url: null,
						profile_url: '#',
						list_private: mode === 'private',
						friends_count: 94,
						tracking_since: hours(170),
						last_checked_at: hours(2),
						next_check_at: hours(-4)
					});
				if (path === '/feedback' && req.method === 'POST') return json(201);
				if (path === '/events') return json(200, { events: mode === 'empty' ? [] : events, next_before: null });
				json(404, { error: 'not_found' });
			});
		}
	};
}
