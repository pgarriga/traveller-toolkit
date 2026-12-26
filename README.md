# Traveller Toolkit

[![Version](https://img.shields.io/badge/Version-4.2.0-blue?style=flat-square)](https://github.com/pgarriga/traveller-toolkit)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.1-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A modern, browser-based set of tools for the **Mongoose Traveller 2nd Edition** tabletop RPG. The home page lists the available tools and you jump into the one you need — no install, no backend, works offline once loaded.

> **Note:** This is an unofficial fan-made tool designed to speed up gameplay and let you focus on what really matters — the fun of your sessions. For accurate and complete information, always refer to the official Mongoose Traveller rulebooks.

## Available Tools

| Route | Tool | What it does |
|-------|------|--------------|
| `/` | **Home** | Lists the available tools as cards, in four blocks: Navigation, Traffic, Ships and Compendium. The Ships block lists your fleet — one card per ship, with its name and type — plus a card that creates a new one. |
| `/search` | **Search World** | Looks up official Traveller worlds by name via the [Traveller Map](https://travellermap.com) API and jumps into the world detail with a full UWP breakdown. |
| `/recent` | **Visited Worlds** | Standalone tool listing the worlds you've visited (persisted in `localStorage`). Sortable and editable — see [Visited Worlds](#visited-worlds) below. |
| `/nearby` | **Worlds Near Me** | Pick the world you are on, describe your ship (jump rating, fuel range, fuel it accepts), set UWP filters, and get the matching worlds ranked by how many jumps away they are — see [Worlds Near Me](#worlds-near-me) below. |
| `/passengers` | **Passenger Traffic** | Rolls High / Middle / Basic / Low passenger availability with the Mongoose 2e DMs and computes income. Shows the booked seats as a passage contract you can download or share as an image. |
| `/freight` | **Freight Calculator** | Computes traffic DMs between two worlds, rolls lots automatically, and lets you pick which lots to take up to your cargo bay's capacity. Shows income live as you toggle lots, and shows the accepted lots and mail as a freight contract you can download or share as an image. |
| `/ship` | **My Ship** | Create a ship — name it and pick its type — and edit its sheet, laid out like a stat block in the rulebook: strip out or bolt on weapons, staterooms, craft and systems. Any of the 24 "Common Spacecraft" designs can be its type — see [My Ship](#my-ship) below. |
| `/skills` | **Skills** | Compendium of the 39 rulebook skills: a short summary of each, its specialities and the characteristics it is rolled with. Search by name or speciality, or filter by characteristic. |
| `/settings` | **Settings** | Theme (auto / light / dark) and language (auto / Spanish / English). |
| `/planet/{UWP}` | **World Detail** | Editable world name + UWP + zone, deep-linkable. |

## Features

### Search World
- **Traveller Map lookup** — Type at least 3 characters and query the [Traveller Map](https://travellermap.com) `/api/search` endpoint.
- **Live results** — Each match shows name, UWP, sector and hex.
- **One-click detail** — Selecting a result jumps into the World Detail view with a full UWP breakdown:
  - Starport class, facilities, and services
  - Planet size, diameter, and gravity
  - Atmosphere type, pressure, and required equipment
  - Hydrographics coverage
  - Population scale
  - Government type and common contraband
  - Law level with weapon and armor restrictions
  - Tech level with era equivalents
  - Travel zone warnings (Green / Amber / Red)

### Freight Calculator (Mongoose 2e Core Rulebook)
- **Per-attribute DM breakdown** — Sums population, starport, tech level, zone, parsec penalty and broker effect for origin and destination, with a live preview as you change inputs.
- **Traffic table** — Enter a 2D roll per lot type (Major / Minor / Incidental) and see how many d6 the program will roll for you (e.g. `(3D6)`).
- **Automatic dice rolling** — The "Calculate lots" button rolls the d6 internally. The dice of the traffic table are added up to get how many lots there are (`3D6` → 3 to 18 lots), then each lot rolls its own die:
  - Major lot tonnage = die value × 10 t
  - Minor lot tonnage = die value × 5 t
  - Incidental lot tonnage = die value × 1 t
- **Lot selection** — Each rolled lot is a clickable chip. Toggle them on/off; the summary updates live with selected tons vs total, cargo-bay fit, and gross/net income.
- **Late-delivery payment** — Optional toggle rolls the rulebook's 1D+4 × 10% reduction (50% to 100%) and applies it to the freight, never to the mail.
- **Gated output** — The "Price per ton", "Available lots" and "Summary" sections only appear after you press "Calculate lots", so the workflow is configure → calculate → pick.

### Worlds Near Me
- **Standalone tool** at `/nearby`, powered by the Traveller Map [`/api/jumpworlds`](https://travellermap.com/doc/api) endpoint.
- **Pick your current world** from Visited Worlds or by searching Traveller Map. It needs map coordinates, so a manually typed UWP is not enough.
- **My ship** — set the jump rating (J-1 to J-6), the fuel range (jumps the ship chains on full tanks, 1 by default) and which fuel it will take on.
- **Filters**: maximum distance (1–12 parsecs), minimum starport class, minimum tech level, minimum population, and which travel zones to include (Red is off by default).
- **Results sorted by jumps**, then by parsec distance and name as tie-breakers, with unreachable worlds last. A world 4 parsecs out can be two jumps away while one 3 parsecs out takes three, so route length is the useful ordering. Each row shows parsecs, jumps, world name, sector/hex, UWP and travel zone; tap it to open the full world profile.
- **Jumps column** — the fewest jumps to that world along a route where the ship never runs dry. It leaves with full tanks and burns one jump of fuel per leg, and a class A–D starport refills them. Excluded travel zones are never used as a fuel stop, and a world with no legal route reads "no route".
- **Fuel** — where the ship is willing to refuel. Each rung includes the one above it:
  - *Refined fuel* — class A and B starports only.
  - *Unrefined fuel* (default) — also class C and D, whose fuel is unrefined.
  - *Gather my own fuel* — also skims it from a gas giant (PBG) or an ocean (hydrographics 1+), which brings class E and X worlds into play.

  A world the ship cannot refuel at is never a barrier on its own — it is crossed as long as the fuel range covers the next leg.
- **Jump map** below the results — the official Traveller Map render of the area ([`/api/jumpmap`](https://travellermap.com/doc/api)), with a steel-blue ring drawn on every world that passed the filters — solid and tinted when there is a fuel-safe route to it, dashed and hollow when there is not — plus a dashed orange ring on the world you are on. The image is theirs and shows every world in range; the rings are ours and mark the matches, so the map answers "which of these are the ones I want" at a glance. Markers stay non-interactive on purpose — the results table above is the keyboard-accessible way into each world.
- **One request per search** — the radius (max distance + jump rating) is fetched once and the filters and ship settings re-apply instantly as you change them.
- **Exact parsec distances** computed from the map's world-space coordinates on an odd-q hex grid, validated against the API's own jump results across sector boundaries.

### My Ship
- **Create the ship first** — A small form asks for two things: a name and a type. The type is one of the 24 rulebook designs, which fills the whole sheet in, or *Custom*, which starts it blank. That is the only place the type is chosen: from then on the sheet shows it locked and lets you edit everything else. Want another type? Create another ship.
- **A fleet, not a single ship** — Every ship you create is kept. The home page's Ships block lists them all with their name and type and creates new ones, and opening one makes it the **active** ship — the one the Freight and Passenger calculators read. `/ship` itself is one ship's sheet, so it does not list the others.
- **Export and delete** — Two small actions on the Profile tab, just above the notes: **Export ship** downloads the whole thing as a `.json` file (a copy to keep, or to carry to another browser), and **Delete ship** removes it from the fleet. Deleting the last one drops you back to the create screen.
- **Four tabs** — *Profile* (identity and notes, then engines, power and cargo at a glance), *Details* (the component sheet), *Crew* and *Cargo hold*.
- **A sheet, not a designer** — Every row of the rulebook's stat block is here (TL, hull, armour, drives, power plant, fuel, bridge, computer, sensors, weapons, ammunition, craft, systems, software, staterooms, common areas, cargo), each line carrying its own tonnage. Nothing is validated: the sheet never checks tonnage against the hull, so every number stays yours. **No money** — no per-line price, no purchase price, no maintenance: the sheet says what the ship carries and how much room it takes.
- **24 designs from the rulebook** to pick a type from — 14 starships (Scout/Courier, Seeker, Free Trader, Far Trader, Safari Ship, System Defence Boat, Yacht, Gazelle-class Close Escort, Laboratory Ship, Patrol Corvette, Subsidised Merchant, Donosev-class Survey Scout, Subsidised Liner, Mercenary Cruiser) and 10 small craft (light fighter, launch, shuttle, ship's boat, slow boat, pinnace, slow pinnace, modular cutter, ferry, passenger shuttle). The design fills the sheet in as the ship is created; the passenger berths stay yours, since the rulebook does not split staterooms between passage classes.
- **Fit turrets from the rulebook tables** — The weaponry card has no generic "add" menu: it has **Fit a turret** and **Fit a barbette**, each opening a dialog on its own table. Choose the mount (fixed, single, double or triple, each turret also listed in its pop-up version) and fill each of its slots with any of the five turret weapons — mixed loadouts included. Barbettes are in the same list, with the eight barbette weapons of their own table. The tonnage and the Power points are worked out from the two tables, and the sheet then shows the turret on its own line with each weapon listed under it. That line is not typed by hand: click the turret to reopen the dialog and change what it carries.
- **Add and remove components** — Each section has its own "add" menu (except hull, armour, the drives, the power plant, fuel, bridge, computer and sensors, of which a ship carries one set: those are edited rather than added to), built from every part those 24 designs actually carry: turrets from single-empty to triple pulse laser, particle barbettes, fixed mounts, missile magazines, drones, labs, workshops, staterooms, low berths and the rest. "Custom" adds a blank row for anything the rulebook does not list. Accommodation lines carry a **quantity**, since staterooms (4 t) and low berths (0.5 t) are identical repeated pieces: type how many and the line's tonnage follows, and the tonnage stays editable if your ship disagrees with the table. Deleting is behind a **Remove rows** toggle, so the bins stay out of the way — and out of the layout — until you want them.
- **Feeds the calculators** — The cargo bay and the passenger berths live on the sheet, and the Freight and Passenger calculators read them from there. Each is typed into the calculator that uses it and that edits the ship, so there is only ever one answer to "how big is my hold?"; the Profile summary shows both back to you.
- **The cargo hold, as a manifest** — A tab of its own: how much hold the ship has, how much of it is taken and how much is left, and under that a table you fill with what you are actually carrying. Go over the hold and the free figure turns amber and negative — the sheet tells you, it does not stop you.
- **Export and import** — A ship leaves as a `.json` from its Profile tab and comes back from the fleet block on the home page. The file is the sheet itself, so it is also how you hand your ship to another player.
- **Two crews, kept apart** — The Crew tab holds both the crew the *design* calls for (the rulebook's line, filled in by the template) and a roster of who is actually aboard: a full-width table of name, post and monthly salary per person, added from a menu of the twelve shipboard roles, which stacks into cards on a phone. Flying short-handed is a normal state, and the sheet can say so.
- **Power requirements**, worked out for you from the rulebook's formulas: 20% of the hull for basic systems, 10% of the hull per point of Thrust and per jump number, plus the sensor grade and each weapon's own draw. Pick the Thrust, jump, sensor grade and power plant type from those sections' own selectors — and see, beside the total, what the plant actually produces.
- **Totals**, informational only: the components' tonnage against the hull.
- **Hull tonnage is the ship's tonnage** — it heads the hull card instead of sitting in a row, so the components are measured against it rather than added to it.

### Visited Worlds
- **Standalone tool** at `/recent` (its own card on the home page, its own navbar entry).
- **Auto-saves** worlds when you visit them; the list survives reloads via `localStorage` (key: `traveller-recent`).
- **Compact cards** with the world name and UWP on one row, and colored tags for Starport class, Atmosphere, Population (Twitter-style K/M/B ranges), Government type and Tech Level.
- **Sort** by most recent, oldest, name (A→Z / Z→A), tech level or population — dropdown at the top of the list.
- **Edit mode** — toggle "Edit" / "Done" to reveal per-card delete buttons. Card navigation is disabled while editing so you don't open a world by accident.
- **Empty state** offers a shortcut back to Search World.

### General
- **Trilingual** — Spanish, Catalan and English with auto-detection (`ca` → Catalan; `es`, `gl`, `eu` → Spanish; everything else → English). Manual override in Settings.
- **Themed** — Auto / light / dark theme. Auto follows your system setting.
- **Mobile responsive** — Designed mobile-first; the navbar collapses to a hamburger menu, and lot cards reflow on small screens.
- **Offline ready** — Works entirely in the browser, no server required after first load.
- **Accessible** — ARIA labels, keyboard navigation, focus trap in the mobile menu, screen-reader-only labels where icons stand in for text.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/pgarriga/traveller-toolkit.git

# Navigate to project directory
cd traveller-toolkit

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

### Checks

```bash
npm run typecheck
npm test
```

## Usage

### Looking up a world

1. From the home page, open **Search World**.
2. Type at least 3 characters of the world name (e.g. `Regi`) and press **Search**.
3. Pick the world from the results — it opens the World Detail view with the full UWP breakdown and is auto-saved to **Visited Worlds** (`/recent`).

### Calculating freight

1. From the home page, open **Freight Calculator**.
2. Configure **Origin** and **Destination** worlds (population, starport, TL, zone).
3. Set **Route** (parsec distance, free cargo bay tons) and **Skills** (broker / streetwise effect from your Average 8+ check).
4. Watch the **Modifiers (DM)** section update live with the base DM.
5. In **Number of lots**, roll 2D in real life per lot type and type each result. The label next to the input tells you how many d6 the program will roll (e.g. `(4D6)`).
6. Toggle **On-time delivery** if you want full payment (otherwise net income gets the late penalty).
7. Press **Calculate lots**. The program rolls the d6 for you and reveals:
   - **Price per ton** (driven by parsec distance)
   - **Available lots** (each chip is one rolled lot, with tonnage)
   - **Summary** (starts at 0 — select the lots you want)
8. Click lot chips to add them to your cargo. The summary tracks selected tons vs total, cargo-bay fit, and income in real time.
9. Press **Calculate lots** again to re-roll the d6 (selection resets).

### UWP Format

A UWP code consists of 8 characters in the format `XNNNNNN-N`:

| Position | Meaning | Values |
|:--------:|---------|--------|
| 1 | Starport | A-E, X |
| 2 | Size | 0-F (hex) |
| 3 | Atmosphere | 0-F (hex) |
| 4 | Hydrographics | 0-A |
| 5 | Population | 0-C (hex) |
| 6 | Government | 0-F (hex) |
| 7 | Law Level | 0-J (hex) |
| 8 | Tech Level | 0-F+ (hex) |

**Example:** `A788899-C` = Class A Starport, Medium size, Standard atmosphere, 80% water, Billions of inhabitants, Civil Service Bureaucracy, High law, Average Stellar tech.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI Framework |
| [TypeScript 7](https://www.typescriptlang.org/) | Type Safety (strict mode) |
| [Vite 8](https://vitejs.dev/) | Build Tool & Dev Server |
| [Traveller Map API](https://travellermap.com/doc/api) | World search + canonical UWP lookup |

No external UI library, no router library — custom components with inline styles, and a hand-rolled router built on top of the History API (`utils/routing.ts`).

## Internationalization

The app automatically detects your browser language:

- **Spanish**: For browsers set to `es`, `ca`, `gl`, or `eu`
- **English**: For all other languages

All UI elements, labels, and game data are fully translated. You can also override the language manually in Settings.

## Project Structure

```
src/
├── components/
│   ├── icons/          # SVG icon components (IconSearch, IconPin, IconBox, IconUsers, ...)
│   ├── ui/             # Button, Section, Row, Field, NumberInput, PageHeader, Modal
│   ├── ContractModal.tsx # Printable freight / passage contract sheet
│   ├── ShipCreateModal.tsx # New-ship form: name + type
│   └── ShipSectionEditor.tsx # One stat-block row of the My Ship sheet
├── constants/          # colors, zones, gameRules, freight, mail, passenger,
│                       # ship, shipParts, shipTemplates
├── hooks/              # useThemeMode, useRecentPlanets, useShip
├── i18n/               # translations (ES/CA/EN) + game data
├── types/              # theme, uwp, i18n, game-data, freight, mail, passenger,
│                       # contract, ship
├── utils/              # routing, uwp, freight, mail, passenger, travellerMap,
│                       # contractImage, format, ship, dice, storage, i18n-helpers
├── views/              # HomeView, SearchView, RecentWorldsView, ShipView, SkillsView,
│                       # FreightView, PassengerView, PlanetView, SettingsView
├── test/               # Mount helper; tests sit beside the code (*.test.ts)
├── App.tsx             # Main orchestration: view state + routing + popstate
├── index.css           # Global styles + responsive breakpoints
└── main.tsx            # Entry point (wraps App in ErrorBoundary)
```

Detailed architectural notes live in [CLAUDE.md](CLAUDE.md).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Mongoose Publishing** for the Traveller RPG system and the freight rules used by the calculator
- **Traveller Map** for the search + world data API
- The Traveller community for inspiration

---

<p align="center">
  Made with <a href="https://claude.ai/claude-code">Claude Code</a>
</p>
