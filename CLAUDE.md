# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Skills Usage Priority

**CRITICAL**: Before starting ANY task, check if a skill is relevant and invoke it IMMEDIATELY as the first action.

### Workflow
```
User request → Identify skills needed → Invoke skill(s) FIRST → Follow skill instructions
```

NOT:
```
User request → Start planning/exploring → Mention skill later ❌
```

If unsure whether a skill applies, invoke it anyway - the skill will provide specialized guidance.

## What this is

A second-hand toy marketplace SPA: browse/search listings, create & edit listings with images, save favorites, and message sellers in real time. Bootstrapped with Lovable (`lovable-tagger` runs in dev). Frontend is Vite + React 18 + TypeScript + shadcn/ui (Radix) + Tailwind; backend is entirely Supabase (Postgres + Auth + Storage + Realtime).

## Commands

```bash
npm run dev        # Vite dev server on http://localhost:8080
npm run build      # production build
npm run build:dev  # build in development mode
npm run lint       # eslint over the repo
npm run preview    # serve the production build
```

There is **no test runner configured** — do not assume `npm test` works.

### Supabase (local backend)

```bash
supabase start            # local stack; Studio at http://localhost:54323, API at http://127.0.0.1:54321
supabase db reset         # re-applies ALL migrations in supabase/migrations + seed.sql
supabase migration new <name>_<table>   # then edit the generated SQL, then `supabase db reset`
supabase link --project-ref $SUPABASE_PROJECT_REF && supabase db push   # deploy schema to remote
```

`src/integrations/supabase/client.ts` auto-selects backend by hostname: `localhost`/`127.0.0.1` → local stack, everything else → the hosted project. Running `npm run dev` therefore talks to your **local** Supabase, so `supabase start` must be running.

## Architecture

### Data access goes through RPC, not table queries

This is the most important convention. Almost all reads/writes call Postgres functions via `supabase.rpc('fn_name', {...})` rather than `supabase.from('table').select()`. The functions are `SECURITY DEFINER` and live in `supabase/migrations/00000000_consolidated_migration.sql` (plus the two later migrations). They exist to sidestep RLS failures that occur when joining tables across policy boundaries (the common symptom being an empty result instead of an error).

**Before writing any data-fetching code:** grep the migrations for an existing function and reuse it. If you need data that joins tables, prefer adding a new RPC function (new migration) over a client-side join. Key functions include `get_public_products`, `get_public_product_detail`, `get_user_saved_products`, `toggle_saved_product`/`is_product_saved`, and the conversation/message set (`get_user_conversations`, `get_conversation_messages_with_read_status`, `create_conversation`, `mark_conversation_read`, `get_unread_count_for_conversation`).

The generated `src/integrations/supabase/types.ts` is the source of truth for table/RPC signatures — regenerate it after schema changes rather than hand-editing.

### Domain model (Postgres)

`profiles` (1:1 with auth users, auto-created by `handle_new_user` trigger) · `products` + `product_images` (images stored in the `product-images` storage bucket) · `saved_products` · messaging: `conversations` → `participants` → `messages` → `message_status` (read receipts). Conversations auto-populate participants and bump `updated_at` via triggers.

### Frontend layers

- **Routing** — all routes declared in `src/App.tsx`. Note `/` renders `Categories` (the listings grid), not a separate home page. Catch-all `*` → `NotFound` must stay last.
- **Data hooks** — `src/hooks/use*Products.tsx`, `useSavedProducts`, `useUnreadMessagesCount`, etc. wrap the RPC calls; components consume hooks, not Supabase directly.
- **Server state** — `@tanstack/react-query` (`QueryClientProvider` in `App.tsx`).
- **Auth** — `src/hooks/useAuth.tsx`; Google OAuth provider configured in Supabase (Authentication > Providers).
- **Realtime presence** — `src/contexts/PresenceProvider.tsx` wraps the app and tracks online users via a Supabase presence channel; used to show seller online status in messaging.
- **UI** — shadcn/ui primitives in `src/components/ui/` (generated; avoid editing). Feature components and `src/pages/` build on them. Import alias `@/` → `src/` (see `vite.config.ts` / `tsconfig`).

## Project conventions

- **Component/page files use camelCase**, e.g. `CreateListingForm.tsx` (per repo README).
- **Never commit PII** (emails, real user data) in code, seeds, or fixtures.
- `@typescript-eslint/no-unused-vars` is disabled in `eslint.config.js`.
- `.mcp.json` (gitignored; see `.mcp.json.example`) wires up Supabase, Playwright, Context7, and Sentry MCP servers. Secrets — `PROJECT_REF`, `SUPABASE_ACCESS_TOKEN`, API keys — belong only in `.mcp.json`, never in tracked files.
