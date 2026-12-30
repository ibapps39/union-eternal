# UI & Design Reference: Soviet Continuation Game

## 1. Aesthetic & Era
- **Style:** Late-Soviet Brutalist / Constructivist Bureaucracy (1985–1995 archival dossier & CRT terminal hybrid).
- **NO:** Rounded corners (`border-radius: 0px` everywhere), modern drop shadows, glassmorphism, neon gradients, or emojis.

## 2. Color Palette (CSS Variables)
- `--bg-void: #141210` (Dark archival background)
- `--bg-panel: #1F1C18` (Weathered card/panel surface)
- `--bg-paper: #E5DEC9` (Aged dossier/document paper for event popups)
- `--accent-red: #9E1B1B` (State crimson for alerts, headers, active tabs)
- `--accent-gold: #C89D3C` (Muted brass/gold for seals, star borders, key stats)
- `--text-main: #E5DEC9` (Off-white/newsprint text on dark panels)
- `--text-ink: #1A1816` (Dark ink text on paper dossiers)
- `--border-crisp: #4A443C` (1px or 2px solid sharp borders)

## 3. Typography
- **Headers / Stamps:** Bold, uppercase condensed serif or slab-serif (Google Fonts: `Oswald` or `Roboto Slab`), wide letter-spacing (`0.08em`).
- **Body / Dossiers:** Typewriter monospace (Google Fonts: `IBM Plex Mono` or `Courier Prime`).
- **Numbers / Stats:** Tabular monospace (`font-variant-numeric: tabular-nums`).

## 4. Layout Rules
- **Top Bar:** Persistent dark crimson/charcoal strip showing core metrics (Treasury, Stability, Military Readiness, Party Loyalty) with sharp vertical dividers.
- **Main Area:** Left column = Map/Republic status list using real SVG flags from `/assets/flags/`. Right column = Active dossier/event card styled like a stamped paper folder (`--bg-paper` with `--text-ink`).
- **Buttons:** Flat, rectangular, thick 2px border. On hover, invert colors (`--accent-red` background with `--text-main` text). No bouncy animations.

## 5. Icon & Asset Rules
- **NEVER** generate inline SVG paths for flags, emblems, or complex icons.
- **ALWAYS** reference files in `/assets/flags/` and `/assets/icons/`.
