---
name: VektraHub entry point
description: main.tsx must use App.tsx (full Clerk app), not AppLocal.tsx (marketing-only, no ClerkProvider).
---

## Rule

`artifacts/vektrahub/src/main.tsx` must import `App` from `./App`, NOT `AppLocal` from `./AppLocal`.

**Why:** `AppLocal.tsx` is a Clerk-free marketing-only shell used during early development. `Navbar.tsx` uses `<Show>` from `@clerk/react`, which requires a `ClerkProvider` ancestor. Running under `AppLocal` (no ClerkProvider) causes React to throw "Invalid hook call" + "@clerk/react: Show can only be used within the <ClerkProvider /> component" on every page load — including the home page.

**How to apply:** If the Clerk "Show not within ClerkProvider" error reappears, first check `main.tsx` — if it says `import AppLocal`, change it to `import App`. Do not delete `AppLocal.tsx`; it's kept as a reference/fallback.
