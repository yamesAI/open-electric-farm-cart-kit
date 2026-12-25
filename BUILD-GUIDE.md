# Technical Build & Commissioning Guide (`BUILD-GUIDE.md`)

> New to electronics? Start with [`START-HERE.md`](START-HERE.md) and [`SHOPPING-GUIDE.md`](SHOPPING-GUIDE.md). Always read [`SAFETY.md`](SAFETY.md) first.

## 1. Power & Control Architecture
- **Battery & Protection:** Sealed 48 V pack (`13S Li-ion` 54.6 V max or `15S/16S LiFePO4`) -> **25 A >= 60 V DC fuse** on RED (`+`) -> 60 V+ DC isolator -> VESC 75 V+ controller & isolated `60 V+ -> 5 V` DC-DC buck converter.
- **Safety Brain (`ESP32` or `Raspberry Pi Pico 2`):**
  - Reads **Dead-Man's Squeeze Lever** (`PIN_DEADMAN`, wired fail-safe active-LOW with `INPUT_PULLUP` — unplugged wire = `LOCKED`!).
  - Reads **Thumb Throttle** (`ADC` 0.8–3.2 V, checked for wire-disconnect fault `< 0.3 V` or `> 3.25 V`).
  - Reads **Forward / Reverse Switch** (gear changes allowed ONLY when stopped `< 0.5 km/h` so operators cannot slam into reverse downhill!).
  - Reads optional **Tip-Over Tilt Sensor** (`> 35°` tilt locks motor OFF).
  - Commands VESC over UART: enforces **<= 6.0 km/h forward**, **<= 2.5 km/h reverse**, soft ramp (`12 A/s`), and **active electromagnetic hill-hold brake current** whenever the dead-man lever is released!

## 2. VESC Tool Settings (Verify on Hardware)
- **Motor Current Max:** `35 A` (adjust for hub thermal limits)
- **Motor Brake / Hill-Hold Current:** `15–20 A`
- **Battery Max Regen Current:** `-8 A` (keep gentle to avoid BMS over-voltage trip on steep hills)
- **Battery Voltage Cutoff Start / End:** `41.0 V / 39.0 V` (13S Li-ion)
- **Max Battery Voltage (Regen Guard):** `54.2 V` (13S Li-ion)
- **App Timeout:** `500 ms` (VESC automatically stops if MCU UART goes silent)

## 3. Compiling & Testing Firmware (Developers)
```bash
cd firmware
pio test -e native
pio run -e esp32dev -t upload
# Or Pico 2:
pio run -e pico2
```
*(Beginners can flash `v1.0.0` in 1 click at `https://open-alternative-energy.yamesai.workers.dev/#flasher`.)*
