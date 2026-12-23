# unfriended.me

See who left your Steam friends list. A static SvelteKit app on S3 behind CloudFront; the API is the jane-berlin
app (its `Unfriended::` controllers), reached on the same address under `/api`. Infrastructure: terraform-cloud's
`main/unfriended_me.tf`.

```bash
nvm use               # Node 22
npm install
MOCK=1 npm run dev    # made-up data, no sign-in needed (?mock=private, ?mock=empty)
npm run dev           # against a local jane-berlin on http://localhost:3020 (or API=...)
npm run build         # static files in build/
```
