# Union Eternal — AI handoff

## What this is
A mobile-first alternate-history strategy game: keep the Soviet Union together through policy decisions from 1991 to 2040. Follow DESIGN.md for the active archival dossier UI. Political symbols are allowed as game artwork. Music is procedural and must remain optional and toggleable.

## Non-negotiable working rules
- Do not publish a preview, deploy, push, commit or create a pull request unless the user explicitly asks for that specific action. The user explicitly objected to repeated preview publishing.
- Do not spend time generating or iterating on icons. Do not replace the existing icon unless asked.
- All checks must be quick, executable and programmatic. Never manually play through the game, inspect it in a browser, or use screenshots as a test routine.
- Keep changes focused. The user stopped prior work because it became lost in UI/icon tinkering.

## Current entry point — important correction
`index.html` loads these classic scripts, in this exact order:
1. `vendor/phaser.min.js`
2. `src/score.js`
3. `src/scenes/BootScene.js`
4. `src/desk.js`

The active UI is **`src/desk.js`**, which writes DOM into `#stage` and reuses `BootScene.prototype` for campaign methods. `src/main.js` is the older Phaser-canvas entry point and is **not loaded by index.html**. An earlier version of this handoff incorrectly described `src/main.js` as active; do not repeat that mistake.

There is no build step, framework, package dependency, CDN, WASM or required backend. `package.json` exists only to expose the test command; it deliberately has no dependencies and no build script.

## Code map
- `index.html`: active classic-script load order and local assets.
- `src/desk.js`: active DOM interface, republic register, title/campaign/result layouts, controls and event handling. All art and typography are local. Treasury uses Reserve. Readiness and Loyalty display Industry and Union as labeled proxies. The register uses modern flags and has no geographic map or simulated regional states.
- `src/scenes/BootScene.js`: campaign data, rules, save validation and legacy Phaser rendering methods. The active desk uses its state methods but not its Phaser `create()` lifecycle.
- `src/score.js`: optional WebAudio procedural score. Preference key: `unionMusic`; M is the keyboard shortcut.
- `styles/main.css`: active interface and responsive layouts.
- `src/main.js`: inactive legacy Phaser startup.
- `vendor/`: vendored Phaser and licenses; never edit these files.
- `tests/game.test.cjs`: dependency-free Node tests using `node:test`, `assert` and `vm`.
- `game.json`: project metadata.

## Persistence and gameplay
Campaigns autosave to browser `localStorage` under `unionCampaignSave` after starting and after each valid policy choice. The title offers Continue and New Timeline when a valid save exists. Finishing or losing a campaign clears the active save. Music preference is stored separately and survives restarts.

A policy applies automatic drift, episode pressure and policy effects, then clamps each stat to 0–100. Stability or Union reaching zero loses; surviving all twelve mandates wins.

## Running and deployment
On desktop, the classic scripts are intended to work by opening `index.html` directly with its neighboring folders intact. iOS Safari does not provide a general way to open this multi-file folder from Files; do not claim that it does. For iOS Safari, the user's chosen route is GitHub Pages at `https://ibapps39.github.io/union-eternal/`. The repository is `ibapps39/union-eternal`. `.github/workflows/pages.yml` runs the Node test suite and deploys the static root to Pages after every push to `main` (and on manual dispatch). Do not use FreeMilk preview publishing.

## Tests
Requires Node 18 or newer. Nothing needs to be installed.

```sh
npm test
```

Equivalent without npm:

```sh
node --test tests/*.test.cjs
```

The suite checks campaign data integrity, exact policy arithmetic, autosave/resume, invalid saves, win/loss behavior, music preference toggling, the actual `desk.js` startup path, JavaScript syntax and local asset references. It uses small mocks instead of Phaser rendering, a browser, screenshots, network access or third-party packages. Extend this suite for every rules or persistence change.

## Roadmap state
Save/resume is complete. Pending feature milestones are the future technology tree and diplomacy with world blocs. Do not start pending milestones unless the user explicitly requests them.

## December 29, 2026 — dossier UI handoff
- Commit `e76dc48` added the supplied root DESIGN.md, replaced the inline poster with the 15-republic register, and restyled the title, campaign, pause and ending screens. The campaign has a sticky metrics strip and paper dossier. On narrow screens the register follows the dossier.
- Local SVG flags, Feather icons and Oswald / IBM Plex Mono fonts are documented in assets/SOURCES.md. The original app icon remains unchanged.
- Campaign arithmetic, saves and optional audio are unchanged. The modern flags, list-only view and proxy metrics described above remain provisional.
- All 11 npm tests passed before the authorized push to main, including desk startup, keyboard pause/resume and voting. No visual review was performed. The push triggers the existing Pages workflow. This authorization covers this push only.
