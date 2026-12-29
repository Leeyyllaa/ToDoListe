# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Client-only shopping list PWA ("Einkaufsliste"), originally a to-do app, so the code still uses `todo` names. All visible text is German; identifiers are English. Stack: React 19 (plain JSX, no TypeScript), Vite 7, Tailwind CSS 4. There is no backend. `README.md` is the unmodified Vite template and says nothing about this project.

## Commands

- `npm run dev`: dev server (the service worker is active here too)
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build
- `npm run lint`: ESLint over the whole repo

No test framework is set up.

## Architecture

**State** lives in `src/components/NewContext.jsx`, which exports both the context (`NewContext`) and its provider (`AppDataProvider`, mounted in `App.jsx`). Components read state and handlers with `useContext(NewContext)`; only a todo's own edit mode is local, in `TodoItem`.

- A todo is `{ id, name, status }`: `id` is a UUID, `name` the text, and `status` a boolean where `true` means completed.
- The context's `todos` is the list **already filtered** by `filter` (`"all" | "active" | "completed"`). The full list is private to the provider, so anything that needs all todos (such as counts) must be exposed from there.
- `addTodo(name)` stores the text as given. Trimming, ignoring empty input and clearing the uncontrolled input happen in the form's `onSubmit` handler in `MainTodo.jsx`.
- Todos are saved to `localStorage` under the key `todos` on every change (keep this key, or existing users lose their entries) and loaded without validation or migration, so changing the todo shape must account for data already stored. The filter is not saved.

**PWA**: `vite-plugin-pwa` generates the service worker and manifest from `vite.config.js`; `main.jsx` registers it through `virtual:pwa-register` with auto-update. With `devOptions.enabled`, the service worker also runs in development, so stale content in the browser may come from its cache.

**Styling**: Tailwind 4 runs through its Vite plugin and is imported in `src/index.css`; there is no `tailwind.config.js`. `src/App.css` is a template leftover that nothing imports.
