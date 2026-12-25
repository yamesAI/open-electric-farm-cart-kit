# Start Here: Complete Beginner's Guide (No Engineering Needed!)

**Tired of pushing heavy wheelbarrows of soil, compost, or firewood uphill? You can electrify a regular steel wheelbarrow in one weekend—even with zero engineering background!**

Even better: this cart uses the **exact same swappable 48 V battery and \$5 brain board** as our Open E-Bike Kit!

> **Important Safety Rule:** Read [SAFETY.md](SAFETY.md) first. These open plans are not certified. Never tape down the dead-man safety lever, always bolt steel torque arms to the axle, and have a local mechanic inspect your frame and 48 V wiring before hauling heavy loads on hills.

---

## Can I Build This With Zero Experience?

- **Time needed:** 1 relaxed weekend (about 5–7 hours total).
- **Tools you need at home:** Wrenches/spanners, hex/Allen keys, Phillips screwdriver, wire cutters, electrical tape, zip ties, wooden test blocks, and a \$10 voltage tester (multimeter).
- **Skill levels used in this guide:**
  - 🟢 **Anyone Can Do This:** Bolting handle controls, 1-click USB flashing, plugging in labeled connectors.
  - 🟡 **Ask a Local Bike / Welding Shop:** Having a neighborhood bike shop or welder bolt the heavy steel torque arms onto the cart fork takes 20 minutes and makes the cart rock-solid!
  - 🔴 **Never DIY Raw Lithium Cells:** Buy a sealed 48 V battery pack with a built-in safety board (BMS) and use a true 60 V+ DC fuse on the red wire.

---

## What Are the 5 Main Pieces? (Plain-English Picture)

![Open-Source 48V Electric Farm & Permaculture Hauling Cart — 5-Piece Overview](docs/images/farmcart-5-pieces-overview.jpg)

1. **High-Torque Motor Wheel (16"–20" Hub + Steel Torque Arm):** A small, strong geared hub wheel that climbs steep garden paths easily, locked to the steel fork with thick torque arms.
2. **Swappable 48 V Sealed Battery:** The same removable battery pack used on our Open E-Bike Kit—tucked safely in a padded weatherproof box under the tray.
3. **60 V+ Red-Wire Fuse & Switch:** A 25 A solar/EV fuse on the red power wire—if anything ever shorts, it breaks instantly.
4. **VESC Speed Controller (Hill-Hold Brake):** Delivers smooth walking-speed pulling power and gently brakes the wheel on hills when you let go.
5. **Dead-Man Squeeze Lever + \$5 Brain + Mini Screen:** You must squeeze the spring lever to move (max 6 km/h walking speed). Let go, and the cart stops right away!

---

## Step-by-Step Visual Cheat Sheet (Print or Save to Phone)

![48V Electric Farm Cart Kit — 4-Step Beginner Safety & Assembly Guide](docs/images/farmcart-step-by-step-guide.jpg)

---

## Step 1: Your 10-Minute "First Win" (1-Click Browser Flash!) 🟢

Program the \$5 brain board at your kitchen table—zero coding needed!

1. Plug your ESP32 or Raspberry Pi Pico 2 into your computer with a USB data cable.
2. Open our **[1-Click Browser Flasher](https://open-alternative-energy.yamesai.workers.dev/#flasher)**:
   - **ESP32:** Click **⚡ 1-Click Flash ESP32** in Chrome/Edge.
   - **Pico 2:** Hold the white `BOOTSEL` button while plugging in USB, then drag-and-drop `open-electric-farm-cart-pico2.uf2`.
3. Plug in the 4-wire OLED screen (`+` to `3.3V`, `-` to `GND`).

> **✋ Stop and Check (30 seconds):** Does the mini screen light up and show `LOCKED` (waiting for dead-man grip)? Unplug USB before wiring!

---

## Step 2: Bolt the Motor Wheel & Steel Torque Arms 🟡

1. Fit the 16"–20" hub motor wheel into your steel wheelbarrow/cart fork.
2. Bolt **thick 6–8 mm steel torque arms** onto BOTH ends of the flat motor axle and tightly onto the steel frame legs. *(Tip: A local welding or bike shop can drill and bolt these in 20 minutes!)*
3. Mount a simple mechanical parking brake or keep a solid wheel chock tied to the frame for parking on hills.

> **✋ Stop and Check:** Spin the wheel by hand—it should turn smoothly without rubbing the fork, and the axle must have ZERO wiggle.

---

## Step 3: Wire With Battery UNPLUGGED! 🔴

**STOP — Order Guard:** Keep the 48 V battery **UNPLUGGED and sitting on a bench across the room** during this entire step!

1. Mount the VESC controller and IP65 electronics box cleanly under the tray (drill cable holes on the **BOTTOM** edge only to keep mud and rain out).
2. Place the **25 A 60 V+ DC fuse** and ON/OFF switch on the **RED (+)** wire within 15 cm of the battery connector.
3. Mount the spring-return **dead-man squeeze lever**, thumb throttle, Forward/Reverse switch, and mini screen on the handle.

---

## Step 4: 📸 30-Second Phone Photo Safety Check (Before Plugging In Battery!)

Snap **one bright overhead photo** of your wired box, fuse, and controller, and paste it into Gemini (or send to a local technician) with this message:

> "I am a beginner building an open-source 48 V electric farm cart and have NOT plugged in the battery yet. Please inspect my photo before I apply power:
> 1. Is the 25 A 60 V+ DC fuse placed cleanly on the RED (+) wire close to the battery plug?
> 2. Are any bare copper wire strands sticking out where they could touch a neighboring terminal?
> 3. Do RED (+) and BLACK (−) wires match `+` and `−` on the 5 V buck converter and VESC controller?
> 4. Are the motor wires safely routed away from the spinning tire?
> Give me a simple PASS or STOP checklist in plain everyday English."

---

## Step 5: Empty Wheel-Off-the-Ground Test (On Wooden Blocks!) 🟡

**Never test on the ground with a load first!** Prop the empty cart securely on solid wooden blocks so the drive wheel spins freely in mid-air.

1. Switch power OFF, plug in the 48 V battery, then switch power ON.
2. Press the thumb throttle **WITHOUT** squeezing the dead-man lever—the wheel **must NOT move!**
3. Squeeze the dead-man lever and press the thumb throttle gently—the wheel should turn smoothly at walking speed.
4. **Release the dead-man lever**—the wheel **must stop immediately** and resist turning by hand (hill-hold active)! Test Reverse gear (`<= 2.5 km/h`) too.
