# AGENTS.md

## Cursor Cloud specific instructions

This is a **Next.js 16 static marketing site** (SINAPSIS). No backend, database, or external services required.

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Build | `npm run build` |
| Lint | `npm run lint` — **currently broken**: `eslint` is not listed in `package.json` dependencies; Next.js 16 removed built-in `next lint`. |

### Gotchas

- **Lint script is non-functional**: The `"lint": "eslint ."` script in `package.json` fails because `eslint` is not a project dependency. This is a pre-existing project issue, not an environment problem.
- **TypeScript build errors are ignored**: `next.config.mjs` sets `typescript.ignoreBuildErrors: true`.
- **No automated tests exist**: There are no test scripts, test frameworks, or test files in the project.
- **Single route**: The app has only one page (`app/page.tsx`) — a long scrolling marketing page with GSAP/Framer Motion animations and Lenis smooth scroll.
