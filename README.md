# MEX — Autonomous Work Agent

MEX is being developed web-first. The web dashboard is the first interface; a desktop companion will follow.

## Current milestone
- Next.js dashboard foundation
- Dark charcoal and fresh-lime visual direction
- Task composer and model selector UI (presentation only at this stage)
- Human approval principle for external actions
- Server-side environment variable template

## Planned architecture
- **Web:** Next.js + TypeScript
- **AI orchestration:** OpenAI and Anthropic APIs, called only from server routes
- **Data and authentication:** Supabase
- **Browser automation:** isolated Playwright worker on a VPS
- **Background tasks:** queue/worker service
- **Desktop later:** Electron companion

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add credentials only to the local server environment.
4. Run `npm run dev` and open http://localhost:3000.

## Security principles
- Never put provider secrets in browser code or variables prefixed with `NEXT_PUBLIC_`.
- Never commit `.env.local` or API keys.
- Require explicit user approval before MEX sends messages, publishes content, submits forms, makes purchases, or performs other consequential external actions.
- Keep browser sessions isolated and revokeable.

## Roadmap
1. Dashboard foundation
2. Authentication and persistent task history
3. Secure AI orchestration
4. Task planning and tool permissions
5. Browser worker and approval checkpoints
6. Google and Microsoft integrations
7. Desktop companion