# Start Here: Complete Beginner's Guide (No Engineering Needed!)

**Tired of pushing heavy wheelbarrows of soil, compost, or firewood uphill? You can electrify a regular steel wheelbarrow in one weekend—even with zero engineering background!**

Even better: this cart uses the **exact same swappable 48 V battery and \$5 brain board** as our Open E-Bike Kit!

> **Important Safety Rule:** Read [SAFETY.md](SAFETY.md) ([Español](SAFETY.es.md) · [Français](SAFETY.fr.md)) first. These open plans are not certified. Never tape down the dead-man safety lever, always bolt `6–8 mm` steel torque arms to both sides of the axle, and have a local mechanic inspect your frame and 48 V wiring before hauling heavy loads on hills.

---

## Can I Build This With Zero Experience?

- **Time needed:** 1 relaxed weekend (about 5–7 hours total).
- **Tools you need at home:** Wrenches/spanners, hex/Allen keys, Phillips screwdriver, wire cutters, electrical tape, zip ties, solid wooden test blocks, and a \$10 voltage tester (multimeter).
- **Skill levels used in this guide:**
  - 🟢 **Anyone Can Do This:** Bolting handle controls, 1-click USB flashing, plugging in labeled connectors.
  - 🟡 **Ask a Local Bike / Welding Shop:** Having a neighborhood bike shop or welder cut and bolt the heavy steel torque arms onto the cart fork takes 20 minutes and makes the cart rock-solid!
  - 🔴 **Never DIY Raw Lithium Cells:** Buy a sealed 48 V battery pack with a built-in **BMS** *(battery safety board)* and fit a true `>= 60 V` **DC** *(battery-style direct current)* fuse on the red wire.

---

## What Are the 5 Main Pieces? (Plain-English Picture)

![Open-Source 48V Electric Farm & Permaculture Hauling Cart — 5-Piece Overview](docs/images/farmcart-5-pieces-overview.jpg)

1. **High-Torque Motor Wheel (16"–20" Hub + Steel Torque Arms):** A small, strong geared hub wheel that climbs steep garden paths easily, locked to the steel fork with thick `6–8 mm` steel torque arms on both sides.
2. **Swappable 48 V Sealed Battery:** The same removable battery pack (with internal BMS safety board) used on our Open E-Bike Kit—tucked safely in a padded weatherproof box under the tray.
3. **60 V+ Red-Wire Fuse & Switch:** A `25 A` solar/EV fuse rated `>= 60 V` DC on the red power wire—if anything ever shorts, it breaks cleanly without arcing.
4. **VESC Speed Controller *(open-source motor speed controller)*:** Delivers smooth walking-speed pulling power and gently brakes the wheel on hills (*hill-hold*) the moment you let go.
5. **Dead-Man Squeeze Lever + \$5 Brain + Mini Screen:** You must squeeze the spring **NC** *(normally-closed fail-safe)* lever to move (capped at `6.0 km/h` forward, `2.5 km/h` reverse). Let go—or unplug a wire—and the cart stops right away!

---

## Step-by-Step Visual Cheat Sheet (Print or Save to Phone)

![48V Electric Farm Cart Kit — 4-Step Beginner Safety & Assembly Guide](docs/images/farmcart-step-by-step-guide.jpg)

---

## Step 0: Where Do I Buy Parts?

Do **not** stress over the technical spreadsheet yet.
Open **[SHOPPING-GUIDE.md](SHOPPING-GUIDE.md)** on your phone or print the **English / Español / Français** cards!

- Every part is grouped by **which real neighborhood store to visit** (hardware/welding shop, e-bike/solar battery shop, electronics shop, 3D print shop).
- Each card includes an exact **"Show This to the Shopkeeper"** script and a **`❌ DO NOT BUY IF`** mistake guard.
- **Start with `[CORE]` items first.** Skip the optional shed solar panel until your cart runs smoothly!

---

## Step 1: Your 10-Minute "First Win" (1-Click Browser Flash!) 🟢

Program the \$5 brain board at your kitchen table—zero coding needed!

**Parts needed right now:** 1× ESP32 (or Raspberry Pi Pico 2) brain board, 1× mini 4-wire **OLED** *(tiny bright mini screen)*, 1× USB data cable *(not charge-only!)*
**Tools needed right now:** Any computer with Chrome or Edge browser

1. Plug your ESP32 or Raspberry Pi Pico 2 into your computer with a USB data cable.
2. Open our **[1-Click Browser Flasher](https://open-alternative-energy.yamesai.workers.dev/#flasher)**:
   - **ESP32 (ESP Web Tools):** Click **⚡ 1-Click Flash ESP32** in Chrome/Edge.
   - **Pico 2 (Drag-and-Drop):** Hold the tiny white `BOOTSEL` button while plugging in USB, then drag-and-drop `open-electric-farm-cart-pico2.uf2` onto the drive that pops up.
3. Plug in the 4-wire OLED screen (`+` to `3.3V`, `-` to `GND`).

> **✋ Stop and Check (30 seconds):** Does the mini screen light up and show `LOCKED` (waiting for the dead-man squeeze lever)? If yes, celebrate—you just programmed the cart's safety brain! Unplug USB before wiring.

---

## Step 2: Bolt the Motor Wheel & Steel Torque Arms 🟡

**Parts needed right now:** Steel wheelbarrow/cart frame, 16"–20" hub motor wheel, 2× `6–8 mm` steel torque arms, mechanical parking brake or wheel chock
**Tools needed right now:** Wrenches, hex/Allen keys

1. Fit the `16"–20"` hub motor wheel into your steel wheelbarrow/cart fork.
2. Bolt **thick `6–8 mm` steel torque arms** onto **BOTH** ends of the flat motor axle and tightly onto the steel frame legs. *(Tip: Bring `cad/torque_arm_template.scad` to a local welding or bike shop—they can cut and bolt steel arms in 20 minutes!)*
3. Mount a simple mechanical locking parking brake or keep a solid wheel chock tied to the frame for parking on hills.

> **✋ Stop and Check (30 seconds):** Spin the wheel by hand—it should turn smoothly without rubbing the fork, and the motor axle must have **ZERO wiggle** when you try to twist it with a wrench.

---

## Step 3: Wire With Battery UNPLUGGED! 🔴

**STOP — Order Guard:** Keep the 48 V battery **UNPLUGGED and sitting on a bench across the room** during this entire step!

**Parts needed right now:** **IP65** *(dust-tight, rain-splash-proof)* electronics box, VESC controller (`>= 60 V`, `75 V+` recommended), `25 A` `>= 60 V` DC fuse + switch, `60 V+ -> 5 V` **buck converter** *(voltage step-down box)*, dead-man lever, thumb throttle, Forward/Reverse switch, `12 AWG` wire
**Tools needed right now:** Screwdriver, wire cutters, electrical tape, zip ties, \$10 voltage tester (multimeter)

1. Mount the VESC controller and IP65 electronics box cleanly under the tray (drill cable holes on the **BOTTOM** edge only to keep mud and rain out).
2. Place the **`25 A` `>= 60 V` DC fuse** and ON/OFF isolator switch on the **RED (`+`)** wire within `15 cm` of the battery connector. *(Never use a 12 V / 32 V car blade fuse!)*
3. Mount the spring-return **dead-man squeeze lever**, thumb throttle, Forward/Reverse switch, and mini OLED screen on the handle. Route motor wires safely away from the spinning tire with zip ties.

> **✋ Stop and Check (30 seconds):**
> - Gently tug every screw-terminal wire and connector—nothing should pull loose.
> - Confirm every **RED (`+`)** wire goes only to `+` and every **BLACK (`−`)** wire goes only to `−` on both the VESC and the `60 V+ -> 5 V` buck converter.

---

## Step 4: 📸 30-Second Phone Photo Safety Check (Before Plugging In Battery!)

Snap **one bright overhead photo** of your wired box, fuse, and controller, and paste it into Gemini (or send to a local technician) with this exact message:

> "I am a beginner building an open-source 48 V electric farm cart and have NOT plugged in the battery yet. Please inspect my photo before I apply power:
> 1. Is the 25 A 60 V+ DC fuse placed cleanly on the RED (+) wire close to the battery plug (and NOT a 12 V car blade fuse)?
> 2. Are any bare copper wire strands sticking out where they could touch a neighboring terminal?
> 3. Do RED (+) and BLACK (−) wires match `+` and `−` on the 60 V+ to 5 V buck converter and VESC controller?
> 4. Are the motor wires safely routed away from the spinning tire?
> Give me a simple PASS or STOP checklist in plain everyday English."

---

## Step 5: Empty Wheel-Off-the-Ground Test (On Wooden Blocks!) 🟡

**Never test on the ground with a load first!** Prop the empty cart securely on solid wooden blocks so the drive wheel spins freely in mid-air.

1. Switch power OFF, plug in the 48 V battery, then switch power ON.
2. Press the thumb throttle **WITHOUT** squeezing the dead-man lever—the wheel **must NOT move!**
3. Squeeze the dead-man lever and press the thumb throttle gently—the wheel should turn smoothly forward at walking speed (`<= 6.0 km/h`).
4. **Release the dead-man lever**—the wheel **must stop immediately** and resist turning by hand (hill-hold active)!
5. With the wheel fully stopped, flip to Reverse and confirm slow walking reverse (`<= 2.5 km/h`).

> **✋ Stop and Check (30 seconds):** Did the wheel stay completely stopped without the dead-man lever, spin the right direction in Forward, and brake immediately when you let go? Only now is the cart ready for a gentle empty roll test on flat ground!

---

## Plain-English Troubleshooting ("If Something Goes Wrong")

| What You See | Likely Cause | Simple 1-Line Fix |
|---|---|---|
| **Dead-man lever squeezed, but cart won't move** | Screen shows `LOCKED` (loose/wrong lever switch) or throttle fault (`< 0.3 V` / `> 3.25 V`) | Check that your dead-man lever is wired **Normally-Closed (NC)** and firmly plugged in, and verify the 3 thumb-throttle wires aren't loose or swapped. |
| **Mini screen stays completely blank / dark** | Main switch OFF, blown `25 A` fuse, or loose `5 V` buck converter wire | Switch power OFF, unplug the battery, check the `25 A` `>= 60 V` DC fuse, and verify `+`/`−` wires on the `60 V+ -> 5 V` step-down box and OLED screen. |
| **Wheel spins backward when Forward (`FWD`) is selected** | Motor spin direction reversed in VESC controller | Run the motor direction flip (**Invert Motor Direction**) in VESC Tool with the wheel propped safely off the ground—do not force-swap Forward/Reverse while moving! |
| **Buzzer beeping or motor cuts out on a steep slope** | Optional tip-over tilt sensor tripped (`> 35°`) **OR** downhill regen spiked a 100% full battery (`> 54.2 V`) | Level the cart and release/re-squeeze the dead-man lever to reset; on steep downhills with a 100% full pack, rely on your mechanical brake until the battery drops below ~95%. |
| **Battery is not charging** | Charger/battery plug loose, wrong charger voltage, or optional solar **MPPT** *(solar charge booster)* set wrong | Confirm the charger matches your exact pack (`54.6 V` for 13S Li-ion) and the battery's internal BMS hasn't tripped; if using solar, verify panel sunlight and boost MPPT voltage (`54.6 V` CV). |
| **Speed feels stuck at a slow crawl (`<= 2.5 km/h`)** | Reverse switch is flipped ON **OR** battery is nearly empty (`< 41.0 V` power roll-back) | Come to a complete stop (`< 0.5 km/h`), flip the gear switch to `FWD`, and check battery voltage on the screen—recharge if near `41 V` or below. |
| **Cart rolls downhill when parked / powered OFF** | Electronic hill-hold only holds while power is ON | Always engage the **mechanical locking parking brake** or slide a solid **wheel chock** under the tire whenever you park or turn power OFF! |

*Ready for VESC Tool settings, wiring pinouts, or compiling firmware from source? See [BUILD-GUIDE.md](BUILD-GUIDE.md) ([ES](BUILD-GUIDE.es.md) · [FR](BUILD-GUIDE.fr.md)) and [docs/WIRING.md](docs/WIRING.md).*
