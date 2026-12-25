# Wiring & Pinout Guide (`docs/WIRING.md`)

> Read [`SAFETY.md`](../SAFETY.md) first. Keep the 48 V battery **UNPLUGGED** while wiring. Fit the **25 A >= 60 V DC fuse** on the RED (`+`) lead within 15 cm of the battery connector.

![48V Electric Farm Cart Kit — 4-Step Wiring & Safety Guide](images/farmcart-step-by-step-guide.jpg)

```mermaid
flowchart LR
  BAT["48 V Sealed Battery (Smart BMS)"] -->|"RED (+) via 25 A >= 60 V DC Fuse + Isolator"| VESC["VESC 75 V+ Controller"]
  BAT -->|"RED (+) via Fuse"| BUCK["60 V+ -> 5 V DC-DC Buck"]
  VESC -->|"3x Phase + Hall"| HUB["16-20 in Geared Hub Motor (+ Steel Torque Arms)"]
  BUCK -->|"5 V Regulated"| MCU["ESP32 / Pico 2 Brain (3.3 V)"]
  MCU <-->|"UART 115200 (500 ms WDT)"| VESC
  GRIP["Dead-Man Squeeze Lever + Thumb Throttle + FWD/REV"] --> MCU
  OLED["1.3 in I2C OLED"] --> MCU
```

| Signal | ESP32 GPIO | Pico 2 GP | Safety Note |
|---|---|---|---|
| **Dead-Man Squeeze Lever** | `GPIO 16` | `GP14` | `INPUT_PULLUP`; LOW = squeezed; unplugged = `LOCKED` |
| **Forward / Reverse Switch** | `GPIO 17` | `GP15` | Only changes gear when speed < 0.5 km/h |
| **Thumb Throttle ADC** | `GPIO 34` | `GP26` | Faults if < 0.3 V or > 3.25 V |
| **Tilt Tip-Over Switch (Opt.)** | `GPIO 18` | `GP16` | Active-LOW normal; open > 35° cuts motor |
| **VESC UART TX / RX** | `GPIO 25 / 26` | `GP0 / GP1` | 115200 baud; 500 ms VESC timeout |
| **I2C OLED** | `SDA=21, SCL=22` | `SDA=GP4, SCL=GP5` | 3.3 V logic |
