# HKR Algorithms (`hkr-algorithms`)

Side-by-side **Me vs. AI** algorithm viewer with Vitest unit tests & benchmarks, paired with the [HackerRank Study Plan in ZDocs05](https://zako05.dev/docs/learn/hackerrank).

## Commands

```bash
yarn dev          # Start Vite dev server (http://localhost:3000/hkr-algorithms/)
yarn build        # Static production build (dist/)
yarn test         # Run Vitest unit tests in watch mode
yarn test --run   # Run Vitest unit tests once (CI)
yarn bench        # Run Vitest benchmarks (Me vs. AI performance)
```

## How Static Loading Works

Instead of running a separate Express server, `src/lib/loadAlgorithms.js` uses Vite's `import.meta.glob(..., { query: '?raw', import: 'default', eager: true })` to bundle every algorithm, AI version (`improve*.js`), Markdown note (`*.md`), Vitest spec (`*.spec.js`), and benchmark (`*.bench.js`) directly into the static build for GitHub Pages.

## Guided React Build Plan (Build It Yourself!)

Work through these small milestones in order—each one teaches a core modern React pattern:

1. **Milestone 1 — Challenge Sidebar & Selection (`useState`)**
   - Extract a `<Sidebar algorithms={algorithms} selectedId={selectedId} onSelect={setSelectedId} />` component.
   - Render only the currently selected challenge instead of stacking all of them on one page.
2. **Milestone 2 — Side-by-Side "Me vs. AI" Layout (Props & Composition)**
   - Create a reusable `<CodePanel title="..." code={...} />` component.
   - Display `algo.myCode` and `algo.aiCode` side by side (`grid grid-cols-1 lg:grid-cols-2 gap-4`) with a toggle for mobile or missing AI solutions.
3. **Milestone 3 — Tabs for Notes, Vitest Specs & Benchmarks (`useState`)**
   - Add a tab bar below the code comparison (`Notes` | `Vitest Spec` | `Benchmark`) rendering `algo.myNotes`, `algo.specCode`, and `algo.benchCode`.
4. **Milestone 4 — Deep Linking with URL Hash (`useEffect` + `window.location.hash`)**
   - Sync `selectedId` with `#/<algo.slug>` (e.g. `#/dynamic-array`) so links from `zdocs05/docs/learn/hackerrank` open the exact challenge directly.
5. **Milestone 5 — Search & Filter (`useMemo` / derived state)**
   - Add a search input in the sidebar to filter challenges by title or whether an AI comparison / benchmark exists.
6. **Milestone 6 — 2-Way Progress Sync with `zdocs05` (Custom Hook `useChecklistSync`)**
   - Fetch `/state?page=/docs/learn/hackerrank` from your existing Cloudflare Worker (`https://zdocs05-checklist-sync.zako05.workers.dev`) to show a ✓ badge next to completed challenges!

## Renaming the Remote GitHub Repo

1. On GitHub, open **Settings → Repository name** and rename `react-app-algorithm` → `hkr-algorithms`.
2. Update your local Git remote:
   ```bash
   git remote set-url origin git@github.com:zako05/hkr-algorithms.git
   ```
3. Enable **Settings → Pages → Source: GitHub Actions**.
