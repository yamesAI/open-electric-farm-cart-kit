# Open 48 V Electric Farm & Permaculture Cart Simulator (`sim/`)

**Live Portal:** https://open-electric-farm-cart-kit.yamesai.workers.dev/  
**Unified 5-Kit Hub & 1-Click Firmware Flasher:** https://open-alternative-energy.yamesai.workers.dev/

Interactive hill-grade, payload torque, and battery autonomy simulator for **Kit 04 (`yamesAI/open-electric-farm-cart-kit`)**—reusing the exact same swappable 48 V battery, VESC controller, and \$5 ESP32/Pico 2 brain as Kit 01 inside a motorized steel wheelbarrow or market-garden cart.

![5-Piece Electric Farm Cart Overview](public/images/farmcart-5-pieces-overview.jpg)

---

## Features

- **Interactive Tilting Hill-Slope & Force-Vector SVG** — Visually tilts the farm cart to the exact chosen hill grade (`0%–25%`), scales compost/harvest payload height, displays forward hub-wheel torque vs. gravity rollback arrows, and highlights speed/safety lockouts.
- **Power vs. Slope Canvas Chart (`src/ui/`)** — Plots required motor power (`W`), battery current (`A`), and wheel-axle torque (`N·m`) across flat ground to steep wet-mud inclines.
- **Drivetrain & Ergonomics Physics (`src/sim/`)** — Models small-diameter `16"–20"` hub wheel torque multiplication, rolling resistance on grass/mud/gravel, 48 V pack trips per charge, shed solar panel recharging, and UN SDG 2 / 7 / 8 / 13 estimates (`verified: false`).
- **Illustrated Beginner Posters & Printable Shopkeeper Cards** — Bolted steel torque arm safety checklist, dead-man squeeze lever test, and local hardware/welder shopping scripts.

---

## Quick Start (Local Development)

```bash
cd sim
npm ci
npm run dev      # http://localhost:5173
```

## Verification & Build

```bash
npm test         # Run Node unit tests for hill-grade torque & trips-per-charge physics
npm run build    # TypeScript strict check + Vite production bundle (dist/)
```

## Deploying to Cloudflare Workers

Configured via [`wrangler.jsonc`](wrangler.jsonc) serving `./dist`:

```bash
npx wrangler deploy
```

> **Safety Notice:** Educational model only (`UNVERIFIED`). Always bolt 6–8 mm steel torque arms on BOTH axle sides, never bypass the hold-to-run dead-man squeeze lever, engage a mechanical parking brake when loading on slopes, and test empty on wooden blocks first. See [`../SAFETY.md`](../SAFETY.md).
