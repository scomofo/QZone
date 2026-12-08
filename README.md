# QZone

A QR code studio that runs in the browser. Type or paste any text or URL,
pick colors, an output size and an error-correction level, watch the code
render live, and download it as a PNG ready to print or share.

Everything happens client-side. The code is generated in your browser with
the `qrcode` package; nothing you type is sent to a server to make the image.

## What you can set

- **Content** — any text or URL, with a live character count. If the text is
  too long for the selected error-correction level, the studio says so in
  plain language ("This text is too long for the selected error correction.
  Shorten it or choose a lower level.") instead of failing silently.
- **Foreground and background colors** — a native color picker plus a hex
  field for each. Two shortcuts sit beside them: **Swap colors** and
  **Ink on white** (reset to the default dark ink `#1a1714` on white).
- **Contrast check** — the studio computes the WCAG-style contrast ratio
  between the two colors as you edit. Below 4.5:1 the preview shows the
  warning "Low contrast — some scanners may fail to read this mark." It warns;
  it does not block you from downloading.
- **Size** — a slider from 128 × 128 to 1024 × 1024 px, in 16 px steps
  (default 320). The preview caption reports the current size and the
  correction level in use.
- **Error correction** — the four standard levels, each with its recovery
  figure stated in the picker:
  - **L (Low)** — recovers about 7% damage, holds the most data
  - **M (Medium)** — recovers about 15%; the default
  - **Q (Quartile)** — recovers about 25%
  - **H (High)** — recovers about 30%; best for prints that may get scuffed

## Export

**Download PNG** saves the rendered code. The filename is derived from the
content: the scheme is stripped, the rest is slugified and truncated to 40
characters, so `https://example.com/menu` downloads as
`qr-example-com-menu.png` (falling back to `qr-code.png` for content with no
usable characters). Pressing Enter in the content field triggers the same
download.

## How it works

- `src/components/qr-studio.tsx` is the whole studio: content field, color
  fields, size slider, error-correction radio group, live preview and the
  download button. Rendering is debounced through a React effect that calls
  into the QR library and swaps the preview image when the new data URL
  resolves.
- `src/lib/qr.ts` holds the non-UI logic: the error-correction table, the
  size limits, the filename slugger, sRGB luminance and contrast-ratio math,
  the async `renderQrDataUrl` wrapper around `qrcode`'s `toDataURL`
  (margin 4, PNG), and the mapping from library errors to the friendly
  capacity message.
- The preview has three states — empty (a placeholder mark), ready (the
  rendered code), and error (the message) — and the download button is only
  enabled in the ready state.

## Run it

```sh
npm ci
npm run dev   # http://localhost:8089
```

8089 is the preferred port, not a required one. `PORT` is authoritative when
set; a CLI `--port` or `DEV_PORT` also works. An explicitly requested port
that is occupied fails with an error rather than moving; with no override,
the launcher reuses a verified running server for this checkout or scans
upward from 8089. `startup.sh` (or `node scripts/dev-server.mjs`) starts the
same server in the background. See `docs/dev-launcher.md` for the full port
and reuse rules.

Other scripts:

```sh
npm run build        # production build, then database migrations
npm run preview      # serve the built output
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm test             # Node test suites (see below)
npm run check:auth   # auth invariant check
```

## Stack and scaffold

QZone is a single-route TanStack Start / React 19 app (Vite, Tailwind CSS 4,
Radix UI primitives, Lucide icons). The route at `src/routes/index.tsx`
renders only the studio.

The repository also carries the Grok App Builder scaffold it was exported
from, which the studio itself does not use at runtime:

- `src/lib/auth/` — Better Auth wiring (email/password and Grok sign-in),
  session gates and a PGLite dialect, with the schema in
  `migrations/auth/0001_auth.sql`. Migrations apply to a Postgres database
  when `DATABASE_URL` is set and to a local PGLite fallback otherwise.
- `src/lib/app-data/` — per-user data helpers and connector-readiness code.
- `src/lib/multiplayer/` — a peer-to-peer helper (`p2p.ts`).
- `scripts/` — the dev launcher, preview manager, PWA plugin, brand-asset
  check and migration tooling described below.

## Files

```
src/
├── routes/index.tsx          # the single route; renders the studio
├── components/
│   ├── qr-studio.tsx         # the studio UI
│   ├── preview-host-bridge.tsx
│   └── ui/                   # Radix-based button, input, label,
│                             # radio-group, slider, textarea
├── lib/
│   ├── qr.ts                 # QR options, contrast math, PNG rendering
│   ├── auth/                 # Better Auth scaffold
│   ├── app-data/             # per-user data scaffold
│   └── multiplayer/          # peer-to-peer helper
├── router.tsx, routeTree.gen.ts, styles.css
scripts/                      # dev launcher, preview, PWA, brand check,
                              # migrations — most with .test.mjs suites
docs/dev-launcher.md          # port selection and server-reuse contract
migrations/auth/              # Better Auth schema
```

## Checks

`npm test` runs the Node test suites under `scripts/` (dev ports, dev
launch, preview, PWA plugin, migration plan, sign-out plan, atomic writes,
brand check, browser-smoke verdict, auth invariant and more) plus the
TypeScript tests for the app-data and auth libraries. The `Dev launcher`
GitHub Actions workflow runs the launcher-focused tests on Linux and native
Windows, including a repository path containing spaces.

Two checks are worth knowing about:

- `scripts/brand-check.mjs` fails the build if the share-card assets fall
  back to the platform placeholder; this repo ships a custom `favicon.svg`
  and install artwork under `public/`.
- `scripts/browser-smoke.mjs` renders the built app and records verdicts;
  the `screenshots/` folder holds the QA captures from that process
  (styled, swapped colors, typed content, low-contrast, reset and empty
  states).

Exported from a Grok App Builder project.
