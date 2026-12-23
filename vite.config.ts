import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { mockApi } from './mock/api.js';

// The site is a single-page app: every page address is served the same index.html (CloudFront does that in
// production, see terraform-cloud's main/unfriended_me.tf), and the API lives under /api on the same address.
//
// Locally: `npm run dev` sends /api to a local jane-berlin (API=http://localhost:3020 by default), and
// `MOCK=1 npm run dev` answers /api with made-up data (mock/api.js), to see the pages without signing in.
export default defineConfig({
	plugins: [
		process.env.MOCK ? mockApi() : null,
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ fallback: 'index.html' })
		})
	],
	server: process.env.MOCK ? {} : { proxy: { '/api': process.env.API ?? 'http://localhost:3020' } }
});
