# MEX — Autonomous Work Agent

MEX is being developed web-first. The web dashboard is the first interface; a desktop companion will follow.

## Current MVP foundation
- Next.js 15 dashboard foundation
- Server-side OpenAI chat endpoint
- Persistent conversation and message history in Apex Supabase
- Submission queue with manual approval by default
- Timed submission scheduling records and activity logs
- Server-side API token check

## Supabase setup
1. Open the Apex Supabase project.
2. Go to **SQL Editor**.
3. Run `supabase/migrations/001_mex_mvp.sql`.
4. Add the environment variables below to your deployment provider.

All MEX tables use the `mex_` prefix to avoid colliding with other Apex applications. Row Level Security is enabled and no public table policies are created. The server uses the Supabase secret key only.

## Environment variables
Set these in Vercel (or your server environment):
- `OPENAI_API_KEY`: OpenAI API key
- `OPENAI_MODEL`: defaults to `gpt-4.1-mini`
- `NEXT_PUBLIC_SUPABASE_URL`: Apex project URL
- `SUPABASE_SECRET_KEY`: Apex secret key (server-side only); alternatively the legacy `SUPABASE_SERVICE_ROLE_KEY`
- `MEX_API_TOKEN`: long random token used to protect MEX API routes
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: retained for future client-side Supabase Auth integration

Never commit real credentials or expose secret keys in browser code. Redeploy after adding environment variables.

## API
All endpoints below require `Authorization: Bearer <MEX_API_TOKEN>`.
- `POST /api/chat`: JSON `{ "message": "Hello MEX", "conversationId": null }`
- `GET /api/submissions`: list recent submission records
- `POST /api/submissions`: create a submission; defaults to manual approval
- `POST /api/submissions/:id`: JSON `{ "action": "approve" }` or `{ "action": "cancel" }`

For timed queue records, provide `mode` as `after_seconds`, `after_minutes`, or `custom_interval`, `intervalUs` in microseconds, and `authorized: true`. Ten seconds is `10000000` microseconds. The database stores the requested interval and due time, but it does not guarantee microsecond execution accuracy.

**Important MVP boundary:** These endpoints store and manage internal queue records only. They do not submit external forms, send messages, make purchases, control devices, or execute arbitrary actions. A durable worker and a specifically permissioned action adapter must be added before automatic external execution. Keep manual approval as the default.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add credentials locally.
4. Run `npm run dev` and open http://localhost:3000.

## Planned next
1. Connect the dashboard UI to these API routes.
2. Add Supabase Auth and per-user/device authorization.
3. Add durable scheduler/worker and action-specific permission adapters.
4. Add voice, camera/vision, and device pairing.
5. Add desktop companion.

## Security principles
- Never put provider secrets in browser code or variables prefixed with `NEXT_PUBLIC_`.
- Never commit `.env.local` or API keys.
- Require explicit user approval before consequential external actions.
- Keep browser sessions isolated and revokeable.