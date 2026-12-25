# Safety Rules (`SAFETY.md`)

> **Important Notice:** `open-electric-farm-cart-kit` provides **free, MIT-licensed open plans only**—**not certified** (no CE Machinery Directive, ANSI, UL, or occupational equipment certification). Carrying 100–200 kg loads on steep hills carries serious pinch, crush, and runaway-load hazards. Have a qualified mechanic/technician review your frame, torque arms, brakes, and 48 V wiring before loading or operating on slopes.

---

## 1. Mandatory Mechanical & Slope Safety Rules

1. **Bolt Heavy Steel Torque Arms on BOTH Sides of the Motor Axle:** A high-torque 500–750 W hub motor climbing a steep hill with 150 kg of compost will twist a standard bicycle axle right out of thin dropouts and shred motor cables. Always bolt **6–8 mm steel torque arms** securely to the steel fork legs.
2. **Hold-to-Run Dead-Man's Squeeze Lever (Never Tape It Down!):** The cart must ONLY move while the operator actively squeezes the spring-return dead-man lever. Never tie, tape, or bypass this lever—releasing it must immediately cut throttle and trigger hill-hold braking.
3. **Hard Walking-Speed Caps:** Keep firmware limits at **<= 6.0 km/h forward** and **<= 2.5 km/h reverse**. Never stand directly downhill of a heavily loaded cart on a steep slope!
4. **Always Use a Mechanical Parking Brake or Wheel Chock When Parked:** Electronic VESC hill-hold braking requires battery power. Whenever you let go to load/unload on a hill—or turn power OFF—engage the physical mechanical brake or place a solid wheel chock.
5. **Load Balance & Tip-Over Guard:** Keep heavy bags/crates centered low over the drive axle. Optional tip-over tilt switch/IMU cuts motor output if tilt exceeds `35°`.

---

## 2. 48 V Battery & DC Electrical Safety Rules

1. **Never Build a Raw Lithium Battery Pack at Home:** Buy a sealed 48 V pack (13S Li-ion or 15S/16S LiFePO4) with a documented **smart BMS** safety board and matching charger.
2. **Use a >= 60 V DC-Rated Fuse (25 A) on the RED (`+`) Wire:** Place within 15 cm of the battery connector. **NEVER use a standard 12 V / 32 V automotive blade fuse**—it can arc and stay conductive on 54.6 V DC!
3. **Controller & Buck Converter >= 60 V Input Rating:** A full 13S 48 V pack sits at **54.6 V** (higher under regen braking!). Both the VESC controller and the 5 V step-down buck converter MUST be rated **>= 60 V DC** (75 V+ recommended for VESC regenerative hill braking!).
4. **Regen Over-Voltage Guard:** Never use strong regenerative braking downhill with a 100% full battery—the BMS may disconnect to prevent overcharge. Configure VESC regen voltage limit safely below the pack BMS max (`<= 54.2 V` for 13S Li-ion).
5. **Wire With Battery Completely Unplugged:** Keep the battery disconnected across the room while wiring, and run the **Empty Wheel-Off-the-Ground Test** on wooden blocks before ever loading the cart!
