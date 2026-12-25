# Where to Buy Parts & "Show This to the Shopkeeper" Guide

> Built from [`BOM.csv`](BOM.csv). **Start with `[CORE]` items only**—and remember, if you already built `open-ebike-kit`, you can reuse the exact same **48 V sealed battery, charger, VESC, and \$5 brain board**!

![Open-Source 48V Electric Farm & Permaculture Hauling Cart — 5-Piece Overview](docs/images/farmcart-5-pieces-overview.jpg)

## 🏪 Local Hardware / Farm Supply / Welding Shop

### [CORE] Heavy-Duty Steel Wheelbarrow / Cart Frame + 2× Steel Torque Arms
- **Skill level:** 🟡 Ask a Local Welding / Metal Shop for Torque Arms
- **Show/say to the shopkeeper:** *"Hi, I need **1× heavy-duty steel builder's wheelbarrow or welded two-wheel garden cart** (150–200 kg rating) plus **2× thick 6–8 mm steel torque arms** drilled to lock a flat 10 mm e-bike motor axle tightly to the fork legs."*
- **Watch out (Anti-Mistake Guard):** NEVER mount a high-torque hub motor on a flimsy plastic wheelbarrow or without thick steel torque arms—the axle will twist out on the first hill!

### [CORE] 25 A 60 V+ DC Main Fuse + Isolator Switch + IP65 Box & 12 AWG Wire
- **Skill level:** 🔴 Qualified Electrical Review Recommended
- **Show/say to the shopkeeper:** *"Hi, I need **1× 25 A DC-rated solar/EV fuse (rated 60 V DC or higher)** with inline holder, **1× 60 V+ DC isolator switch**, an IP65 weatherproof box with bottom cable glands, XT60 plugs, and 2 m of flexible 12 AWG (3.3 mm²) red & black copper wire."*
- **Watch out (Anti-Mistake Guard):** DO NOT buy a standard 12 V / 32 V car blade fuse—it can arc on 48 V DC!

---

## 🏪 Local E-Bike / Mobility Scooter / Solar Battery Shop

### [CORE] 48 V 500–750 W Geared Hub Wheel (16"–20") + Handlebar Controls + Parking Brake
- **Skill level:** 🟡 Local Bike Shop Help
- **Show/say to the shopkeeper:** *"Hi, I need **1× 48 V 500–750 W geared brushless hub motor laced into a small 16" or 20" heavy-duty tire**, **1× normally-closed e-bike brake lever** (for our dead-man grip), **1× 5 V Hall thumb throttle**, **1× Forward/Reverse toggle**, and a **locking mechanical parking brake**."*
- **Watch out (Anti-Mistake Guard):** Avoid large 26"–29" bike wheels for heavy farm carts—a smaller 16"–20" wheel gives ~1.4× more hill-climbing torque at walking speed!

### [CORE] Swappable 48 V Sealed Battery Pack (10–15 Ah) with Built-In Smart BMS
- **Skill level:** 🔴 Sealed Pack ONLY — Never DIY Raw Cells
- **Show/say to the shopkeeper:** *"Hi, I need **1× sealed 48 V (13S Li-ion or 15S/16S LiFePO4, 10–15 Ah) e-bike/solar battery pack** with a documented smart BMS safety board and matching charger."*
- **Watch out (Anti-Mistake Guard):** NEVER buy an unlabeled pack without a BMS or assemble raw lithium cells at home.

---

## 🏪 Local Electronics / Robotics / Maker Shop

### [CORE] VESC 75 V+ Controller + ESP32/Pico 2 Brain + OLED + 60 V+ to 5 V Buck Converter
- **Skill level:** 🟢 Brain & Screen · 🟡 VESC Controller Setup
- **Show/say to the shopkeeper:** *"Hi, I need **1× VESC-compatible motor controller rated 75 V+** (such as Flipsky 75100), **1× ESP32 DevKit (with USB & pins soldered) OR Raspberry Pi Pico 2**, **1× 1.3" SH1106 I2C OLED screen**, and **1× 48–72 V to 5 V (1 A+) DC-DC buck converter**."*
- **Watch out (Anti-Mistake Guard):** DO NOT use a 12 V/24 V car USB charger or a controller rated under 60 V—regenerative hill braking on a full 48 V battery spikes close to 55 V!
