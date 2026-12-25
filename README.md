# Open 48 V Electric Farm & Permaculture Cart Kit (`open-electric-farm-cart-kit`)

> **Free, MIT-licensed open-source plans** for converting a standard steel wheelbarrow or two-wheel garden cart into a high-torque **48 V electric hauling cart**—sharing the **exact same swappable 48 V battery, VESC controller, and \$5 ESP32/Pico 2 brain** as [`open-ebike-kit`](https://github.com/yamesAI/open-ebike-kit)!
> **No physical kit is sold here.** Plans are uncertified open-source designs—read [`SAFETY.md`](SAFETY.md) first.

### 👋 Complete Beginner? Start Here!
- **[`START-HERE.md`](START-HERE.md)** — Zero-jargon build guide with illustrated posters, 🟢/🟡/🔴 skill badges, and phone photo safety check.
- **[`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md)** — Printable *"Show This to the Shopkeeper"* cards grouped by real local stores.
- **Interactive Slope & Payload Simulator:** `https://open-electric-farm-cart-kit.yamesai.workers.dev/`
- **1-Click Browser Firmware Flasher & Unified All-Kits Hub:** `https://open-alternative-energy.yamesai.workers.dev/`

![Open-Source 48V Electric Farm & Permaculture Hauling Cart — 5-Piece Overview](docs/images/farmcart-5-pieces-overview.jpg)

---

## Why This Kit Exists (Zero-Drudgery Regenerative Farming + Battery Sharing)

Small permaculture farms, market gardens, orchards, and rural homesteads move **hundreds of kilograms of compost, harvested produce crates, water, and firewood** up muddy paths every week.
- Commercial motorized wheelbarrows and gas mini-dumpers cost **\$1,800–\$6,000+**, burn noisy 2-stroke fuel, or lock users into heavy lead-acid batteries.
- **Shared Battery Ecosystem:** Because this kit uses the exact same **48 V battery pack, 60 V+ VESC controller, and \$5 ESP32/Pico 2 brain** as our Open E-Bike Kit, one homestead can swap a single solar-charged 48 V battery between commuting and heavy farm hauling!
- **Built-In Walk-Behind Safety:** Unlike an e-bike, this firmware enforces a **hold-to-run dead-man's squeeze lever**, a hard **6.0 km/h forward walking speed cap**, a **2.5 km/h reverse cap**, **active electromagnetic hill-hold braking** the moment you let go, and a **35° tip-over cutoff**.

---

## Reference Specifications (v1)

| Subsystem | Core Specification | Why It Works Anywhere |
|---|---|---|
| **Drive Wheel** | 48 V 500–750 W geared hub in **16"–20" small wheel** + **2× heavy steel torque arms** | Small wheel diameter boosts hill-climbing torque ~1.4× vs. 26" wheels |
| **Swappable Battery** | Sealed 48 V (13S Li-ion or 15S/16S LiFePO4, 10–15 Ah) w/ smart BMS + **25 A >= 60 V DC fuse** | Same quick-swap pack & charger as `open-ebike-kit` |
| **Speed Controller** | Unmodified VESC-class FOC controller (>= 60 V rated, UART, active regen brake) | Smooth zero-speed hill torque + active hill-hold brake |
| **Open Safety Brain** | **ESP32** *or* **Raspberry Pi Pico 2 (RP2350)** (MIT C++11 firmware, 1-click browser flash) | Dead-man's grip, 6 km/h cap, 2.5 km/h reverse, watchdog, `$EFC,1` telemetry |
| **Parking Safety** | Mechanical locking brake / wheel chock (mandatory for parked loads) | Electronic hill-hold only holds while powered ON |

---

## Quick Verification (Developers)

```bash
# 1. Run firmware safety & hill-hold unit tests
cd firmware && pio test -e native

# 2. Run Python telemetry & SDG impact calculator tests
cd dashboard && PYTHONPATH=. pytest

# 3. Run browser slope/payload simulator tests & build
cd sim && npm install && npm test && npm run build
```

MIT License — see [`LICENSE`](LICENSE). Part of **OpenSourceAlternativeEnergy** (`https://open-alternative-energy.yamesai.workers.dev/`).
