# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Client-only shopping list PWA ("Einkaufsliste"), originally a to-do app, so the code still uses `todo` names. All visible text is German; identifiers are English. Stack: React 19 (plain JSX, no TypeScript), Vite 7, Tailwind CSS 4. There is no backend. `README.md` is the unmodified Vite template and says nothing about this project.

## Commands

- `npm run dev`: dev server (the service worker is active here too)
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the production build
- `npm run lint`: ESLint over the whole repo

Dev and preview server serve the app under `/ToDoListe/`, not `/`.

No test framework is set up.

## Deployment

`.github/workflows/deploy.yml` lints, builds and publishes `dist/` to GitHub Pages (https://leeyyllaa.github.io/ToDoListe/) on every push to `main`. The repository setting Pages > Source must be "GitHub Actions". The path is the `base` constant in `vite.config.js`, which the manifest also uses; Vite adds it to root-relative URLs in `index.html` itself.

## Architecture

**State** lives in `src/components/NewContext.jsx`, which exports both the context (`NewContext`) and its provider (`AppDataProvider`, mounted in `App.jsx`). Components read state and handlers with `useContext(NewContext)`. Only UI state is local: the current view (`MainTodo`), open categories (`CategorySection`) and edit mode (`CategoryItem`).

**Views**: `MainTodo` switches between two views of the same items, where a checkbox means different things:

- "Kategorien" (`CategoryList` > `CategorySection` > `CategoryItem`) shows every item. Checked means it is on the shopping list (`onList`). Adding, editing and permanent deletion happen only here; deletion asks for confirmation in `ConfirmDialog`, a native modal `<dialog>`.
- "Einkaufsliste" (`FilterButtons`, `TodoList` > `TodoItem`, `ResetListButton`) shows only items with `onList`. Checked means bought (`status`). The × button and "Liste zurücksetzen" (all items, whatever the filter) only take items off the list; they stay in their categories.

**Data**: an item is `{ id, name, category, onList, status, addedAt }`.

- `category` is an id from `src/categories.js`. The ids are stored, so rename only the labels.
- `addedAt` is when the item last came onto the list, in milliseconds, or `null` if unknown (entries that predate the field) or never (untouched starter items).
- `setOnList` always resets `status` to `false`; putting an item on the list also updates `addedAt`.
- `resetList` works without confirmation; `UndoToast` offers to undo it for 6 seconds, in both views. `undoReset` restores only the list fields of the affected items and skips those put on the list again since (recognised by a changed `addedAt`), so changes made in between survive. The undo data is not saved.
- The context provides `todos` (all items) and `listTodos` (on the list and matching `filter`: `"all" | "active" | "completed"`; newest `addedAt` first, `null` last).
- Items are saved to `localStorage` under the key `todos` on every change (keep this key, or existing users lose their entries). `migrateTodo` upgrades older entries on load, so extend it when the item shape changes. View and filter are not saved.
- Starter items from `src/starterItems.js` are added once, skipping names that already exist in any category (case-insensitive). The `localStorage` flag `starterItemsAdded` then keeps deleted ones from returning, so items added to that file later do not reach existing users.

**PWA**: `vite-plugin-pwa` generates the service worker and manifest from `vite.config.js`; `main.jsx` registers it through `virtual:pwa-register` with auto-update. With `devOptions.enabled`, the service worker also runs in development, so stale content in the browser may come from its cache.

**iPhone**: `index.html` holds the Home Screen meta tags. `viewport-fit=cover` lets the page reach the screen edges, so `MainTodo` and `UndoToast` add `env(safe-area-inset-*)` spacing; anything else fixed to an edge needs it too. Text inputs must stay at 16px or more, or Safari zooms in on focus. `einkaufswagen-192.png` is also the `apple-touch-icon` and must be opaque, because iOS fills transparency with black. When the icon image changes, rename the files too: iOS keeps showing the cached image for a known URL.

**Styling**: Tailwind 4 runs through its Vite plugin and is imported in `src/index.css`; there is no `tailwind.config.js`. `src/App.css` is a template leftover that nothing imports.
