# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Client-only to-do list PWA: React 19 (plain JSX, no TypeScript), Vite 7, Tailwind CSS 4. There is no backend. `README.md` is the unmodified Vite template and says nothing about this project.

## Commands

- `npm run dev`: dev server (the service worker is active here too)
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build
- `npm run lint`: ESLint over the whole repo
- `npx eslint src`: lint only the source

No test framework is set up.

`npm run lint` also scans the generated `dev-dist/` folder, because `eslint.config.js` ignores only `dist`. Most of its errors come from there, so use `npx eslint src` to judge your changes. `src` itself has 4 existing errors: unused variables in `EditTodoIcon.jsx` and `MainTodo.jsx`, and `react-refresh/only-export-components` in `NewContext.jsx`.

## Architecture

**State** lives in `src/components/NewContext.jsx`, which exports both the context (`NewContext`) and its provider (`AppDataProvider`, mounted in `App.jsx`). Components read state and handlers with `useContext(NewContext)`; only a todo's own edit mode is local, in `TodoItem`.

- A todo is `{ id, name, status }`: `id` is a UUID, `name` the text, and `status` a boolean where `true` means completed.
- The context's `todos` is the list **already filtered** by `filter` (`"all" | "active" | "completed"`). The full list is private to the provider, so anything that needs all todos (such as counts) must be exposed from there.
- `addTodo` is a `keydown` handler, not a function that takes text: it acts on Enter, reads `event.target.value` and clears the uncontrolled input.
- Todos are saved to `localStorage` under the key `todos` on every change and loaded without validation or migration, so changing the todo shape must account for data already stored. The filter is not saved.

**PWA**: `vite-plugin-pwa` generates the service worker and manifest from `vite.config.js`; `main.jsx` registers it through `virtual:pwa-register` with auto-update. With `devOptions.enabled`, the service worker also runs in development, so stale content in the browser may come from its cache.

**Styling**: Tailwind 4 runs through its Vite plugin and is imported in `src/index.css`; there is no `tailwind.config.js`. `src/App.css` is a template leftover that nothing imports.
