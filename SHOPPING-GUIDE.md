# Local Shopping Guide — "Show This to the Shopkeeper" Cards (EN / ES / FR)

> Built directly from [`BOM.csv`](BOM.csv) (all 15 items covered). **Start with `[CORE]` items (1–13) first**—and remember, if you already built [`open-ebike-kit`](https://github.com/yamesAI/open-ebike-kit), you can reuse the exact same **48 V sealed battery, charger, VESC controller, and \$5 brain board**!
>
> Print this page or show each card on your phone at real neighborhood stores. Every part is generic and available worldwide—zero proprietary brand lock-in.

![Open-Source 48V Electric Farm & Permaculture Hauling Cart — 5-Piece Overview](docs/images/farmcart-5-pieces-overview.jpg)

## Skill Legend
- 🟢 **Anyone Can Do This:** Basic household tools, 1-click USB flashing, plug-in handlebar controls and mini screen.
- 🟡 **Ask a Local Bike / Welding Shop:** Having a local welder or bike shop cut/bolt the 6–8 mm steel torque arms or fit the 16"–20" hub wheel takes 20 minutes and makes the cart rock-solid.
- 🔴 **Qualified Electrical Review / Never Improvise:** Never assemble raw loose lithium cells at home, never use a 12 V / 32 V automotive blade fuse on 48 V DC (`54.6 V` full), and have a qualified technician verify your 48 V wiring before hauling loads on hills.

---

# Printable "Show This to the Shopkeeper" Quick Cards (EN / ES / FR)

## Card 1 · Neighborhood Hardware, Farm Supply & Welding Shop

### English
> **Hello! I am electrifying a heavy-duty garden cart (48 V, up to 150–200 kg load). I need:**
> 1. One **heavy-duty steel builder's wheelbarrow or welded two-wheel steel cart frame** (150–200 kg load rating).
> 2. Two **thick 6–8 mm steel axle torque arms** drilled to lock a flat 10 mm e-bike motor axle solidly to BOTH steel fork legs *(I have a 1:1 tracing template if you can cut/drill scrap steel bar!)*.
> 3. One **outdoor IP65 weatherproof plastic electrical box** + **PG9 waterproof cable glands** + **2 m of flexible 12 AWG (~3.3 mm²) red & black copper wire** + **XT60 or Anderson power plugs** + heat-shrink tubing + zip ties.
> 4. One **mechanical parking brake or hinged steel wheel chock** so the cart never rolls when powered OFF on a hill.
>
> **❌ DO NOT BUY IF:** The wheelbarrow tray/fork is thin plastic or stamped sheet metal that bends by hand, or someone tries to sell thin slotted washers instead of **6–8 mm bolted steel torque arms**.

### Español (Ferretería / Taller de Soldadura)
> **Hola, estoy electrificando una carretilla agrícola reforzada (48 V, carga de 150–200 kg). Necesito:**
> 1. Una **carretilla de obra de acero reforzado o carro agrícola soldado de dos ruedas** (capacidad 150–200 kg).
> 2. Dos **brazos de torque de acero grueso de 6–8 mm** perforados para fijar un eje plano de motor de 10 mm a AMBAS patas de la horquilla *(tengo una plantilla 1:1 por si puede cortarlos de barra de acero)*.
> 3. Una **caja eléctrica exterior estanca IP65** + **prensaestopas PG9** + **2 m de cable de cobre flexible 12 AWG (~3,3 mm²) rojo y negro** + **conectores XT60 o Anderson** + termorretráctil + cinchos.
> 4. Un **freno de estacionamiento mecánico o cuña metálica sólida para rueda**.
>
> **❌ NO COMPRAR SI:** La carretilla es de plástico delgado o lámina débil, o si ofrecen arandelas delgadas en lugar de **brazos de torque de acero de 6–8 mm atornillados**.

### Français (Quincaillerie / Atelier de Soudure)
> **Bonjour, j'électrifie une brouette de chantier / chariot agricole renforcé (48 V, charge 150–200 kg). Il me faut :**
> 1. Une **brouette de chantier en acier épais ou un chariot de jardin soudé à deux roues** (capacité 150–200 kg).
> 2. Deux **bras de couple en acier épais de 6–8 mm** percés pour bloquer un axe moteur plat de 10 mm sur les DEUX bras de fourche *(j'ai un gabarit 1:1 si vous pouvez les découper dans du fer plat)*.
> 3. Un **boîtier électrique extérieur étanche IP65** + **presse-étoupes PG9** + **2 m de câble cuivre souple 12 AWG (~3,3 mm²) rouge et noir** + **connecteurs XT60 ou Anderson** + gaine thermorétractable + colliers.
> 4. Un **frein de stationnement mécanique ou une cale de roue solide**.
>
> **❌ NE PAS ACHETER SI :** La brouette est en plastique fin ou tôle légère, ou si l'on vous propose de simples rondelles fines au lieu de **bras de couple en acier de 6–8 mm boulonnés**.

---

## Card 2 · Local E-Bike, Mobility & Solar / Battery Shop

### English
> **Hello! I am building a walking-speed 48 V electric farm cart (same battery as an e-bike). I need:**
> 1. One **48 V 500–750 W geared brushless hub motor laced into a small 16" or 20" heavy-duty wheel**.
> 2. One **sealed 48 V battery pack (10–15 Ah, 13S Li-ion 54.6 V max OR 15S/16S LiFePO4)** with a documented **built-in smart BMS** and its matching wall charger.
> 3. One **25 A DC-rated solar/EV fuse rated >= 60 V DC** (MIDI, ANL, or solar cartridge) + inline holder + **2 spare 25 A 60 V+ DC fuses** + one **60 V+ DC isolator / anti-spark switch**.
> 4. Handlebar controls: one **spring-return Normally-Closed (NC) e-bike brake lever** (used as a hold-to-run dead-man grip), one **5 V Hall-effect thumb throttle**, one **weatherproof 2-position Forward/Reverse toggle switch**, and a **locking bicycle parking-brake lever + caliper** (if not using a wheel chock).
> 5. *(Optional off-grid shed charging)* One **100–150 W 12 V solar panel** + programmable **boost MPPT solar charger** set to `54.6 V` CV (for 13S Li-ion).
>
> **❌ DO NOT BUY IF:**
> - The fuse or switch is a **12 V / 32 V automotive blade fuse** (it can arc and stay live on `54.6 V` DC!).
> - The dead-man lever is **Normally-Open (NO)** instead of **Normally-Closed (NC)** fail-safe (an unplugged wire must STOP the cart!).
> - The wheel is a large **26"–29" road bicycle wheel** (loses ~40% hill-climbing torque vs. 16"–20").
> - The battery is made of **unlabeled loose lithium cells** or lacks a documented BMS.

### Español (Tienda de Bicicletas Eléctricas / Solar y Baterías)
> **Hola, estoy armando un carro agrícola eléctrico de 48 V a velocidad de caminata. Necesito:**
> 1. Un **motor de buje con engranes de 48 V y 500–750 W armado en rueda pequeña reforzada de 16" o 20"**.
> 2. Una **batería sellada de 48 V (10–15 Ah, 13S Li-ion de 54,6 V máx. o 15S/16S LiFePO4)** con **BMS inteligente integrado** documentado y su cargador correspondiente.
> 3. Un **fusible CC solar/VE de 25 A clasificado para >= 60 V CC** (tipo MIDI, ANL o cartucho solar) con portafusible + **2 repuestos** + un **interruptor aislador de >= 60 V CC**.
> 4. Controles de manillar: una **palanca de freno de e-bike Normalmente Cerrada (NC) con resorte** (para hombre muerto), un **acelerador de pulgar Hall de 5 V**, un **interruptor estanco Avance/Reversa** y una **palanca de freno con seguro de estacionamiento**.
> 5. *(Opcional carga solar)* Panel solar **12 V de 100–150 W** + **controlador solar MPPT elevador (boost)** programable a `54,6 V` CV.
>
> **❌ NO COMPRAR SI:**
> - Le ofrecen un **fusible de cuchilla automotriz de 12 V / 32 V** (¡puede hacer arco eléctrico a `54,6 V` CC!).
> - El gatillo/palanca de hombre muerto es **Normalmente Abierto (NA/NO)** en vez de **Normalmente Cerrado (NC)** a prueba de fallos.
> - La rueda es grande de **26"–29"** (pierde fuerza en pendientes) o la batería es de **celdas sueltas sin BMS**.

### Français (Magasin Vélo Électrique / Solaire & Batteries)
> **Bonjour, je construis un chariot agricole électrique 48 V à vitesse de marche. Il me faut :**
> 1. Un **moteur-moyeu à engrenages 48 V 500–750 W rayonné sur une petite roue renforcée de 16" ou 20"**.
> 2. Une **batterie scellée 48 V (10–15 Ah, 13S Li-ion 54,6 V max ou 15S/16S LiFePO4)** avec **BMS intelligent intégré** documenté et son chargeur adapté.
> 3. Un **fusible CC solaire/VE 25 A calibré >= 60 V CC** (MIDI, ANL ou cartouche solaire) avec porte-fusible + **2 rechanges** + un **sectionneur >= 60 V CC**.
> 4. Commandes au guidon : un **levier de frein VAE Normalement Fermé (NF/NC) à ressort** (levier homme-mort), une **gâchette au pouce Hall 5 V**, un **interrupteur étanche Avant/Arrière** et un **levier de frein verrouillable de stationnement**.
> 5. *(Option recharge solaire)* Panneau solaire **12 V 100–150 W** + **régulateur solaire MPPT élévateur (boost)** réglable à `54,6 V` CV.
>
> **❌ NE PAS ACHETER SI :**
> - Le fusible est un **fusible automobile à lame 12 V / 32 V** (risque d'arc électrique soutenu sous `54,6 V` CC !).
> - Le levier homme-mort est **Normalement Ouvert (NO)** au lieu de **Normalement Fermé (NF/NC)** à sécurité intrinsèque.
> - La roue fait **26"–29"** (perd trop de couple en côte) ou la batterie est faite de **cellules nues sans BMS**.

---

## Card 3 · Local Electronics / Robotics / Maker Shop

### English
> **Hello! I need the control brain and speed controller for a 48 V electric cart:**
> 1. One **VESC-compatible FOC motor controller rated >= 60 V (75 V+ strongly recommended**, e.g. Flipsky 75100/75200 or MakerX) with UART port and active regenerative braking.
> 2. One **ESP32-WROOM-32 DevKit with USB port and pins already soldered** *(OR one **Raspberry Pi Pico 2 (RP2350)** for easiest USB drag-and-drop)* + **USB data cable** (not charge-only!).
> 3. One **48–72 V to 5 V (>= 1 A) DC-DC step-down buck converter** rated `>= 60 V` DC input.
> 4. One **1.3" SH1106 (or 0.96" SSD1306) 4-wire 3.3 V I2C OLED display**.
>
> **❌ DO NOT BUY IF:**
> - The buck converter is a **12 V / 24 V car USB charger** (it will explode on `54.6 V`!).
> - The speed controller is rated **under 60 V** (regenerative braking on a full 48 V pack spikes near `55 V`!).
> - The ESP32/Pico 2 has **no soldered pins** (unless you own a soldering iron) or the USB cable is **charge-only** (no data wires).

### Español (Tienda de Electrónica / Robótica / Maker)
> **Hola, necesito el controlador y el cerebro electrónico para un carro eléctrico de 48 V:**
> 1. Un **controlador FOC compatible con VESC clasificado para >= 60 V (se recomienda 75 V+**, ej. Flipsky 75100/75200 o MakerX) con puerto UART y freno regenerativo activo.
> 2. Una placa **ESP32-WROOM-32 DevKit con puerto USB y pines ya soldados** *(O una **Raspberry Pi Pico 2 (RP2350)**)* + **cable USB de datos** (no solo carga).
> 3. Un **convertidor reductor CC-CC (buck) de 48–72 V a 5 V (>= 1 A)** clasificado para entrada `>= 60 V` CC.
> 4. Una **pantalla OLED I2C de 3,3 V de 4 pines (SH1106 de 1,3" o SSD1306 de 0,96")**.
>
> **❌ NO COMPRAR SI:** Es un **cargador USB de auto de 12 V / 24 V**, un controlador de **menos de 60 V**, o un cable USB de **solo carga** sin transferencia de datos.

### Français (Magasin d'Électronique / Robotique / Maker)
> **Bonjour, il me faut le contrôleur moteur et la carte de commande pour un chariot électrique 48 V :**
> 1. Un **contrôleur FOC compatible VESC calibré >= 60 V (75 V+ vivement recommandé**, ex. Flipsky 75100/75200 ou MakerX) avec port UART et freinage régénératif actif.
> 2. Une carte **ESP32-WROOM-32 DevKit avec port USB et broches déjà soudées** *(OU une **Raspberry Pi Pico 2 (RP2350)**)* + **câble USB de données** (pas uniquement charge).
> 3. Un **convertisseur abaisseur CC-CC (buck) 48–72 V vers 5 V (>= 1 A)** prévu pour une entrée `>= 60 V` CC.
> 4. Un **écran OLED I2C 3,3 V à 4 fils (SH1106 1,3" ou SSD1306 0,96")**.
>
> **❌ NE PAS ACHETER SI :** C'est un **chargeur USB auto 12 V / 24 V**, un contrôleur **sous 60 V**, ou un câble USB de **charge seule** (sans fils de données).

---

## Card 4 · Local 3D Print Shop (Outdoor Mounts Only — Never Structural!)

### English
> **Hello! Please 3D-print these small outdoor brackets from [`cad/`](cad/) in weatherproof PETG or ASA plastic (100% NOT PLA):**
> 1. `cad/deadman_shroud.scad` — handlebar guard for the dead-man lever & OLED screen (PETG or ASA).
> 2. `cad/battery_cradle_clamp.scad` — non-structural tray/cradle clamp (PETG or ASA).
> 3. *(Optional tracing template ONLY)* `cad/torque_arm_template.scad` — 1:1 flat stencil strictly for tracing onto **6–8 mm real steel** at a metal shop!
>
> **❌ DO NOT BUY IF:** The print shop prints outdoor mounts in **PLA** (warps and melts in summer sun!)—or **EVER** try to use a 3D-printed plastic part as a structural axle torque arm! *(No 3D printer nearby? Bend simple brackets from scrap aluminum strip and old bicycle inner-tube rubber!)*

### Español (Servicio de Impresión 3D)
> **Hola, por favor imprima estos soportes exteriores de [`cad/`](cad/) en PETG o ASA resistente al sol (NUNCA PLA):**
> 1. `cad/deadman_shroud.scad` y `cad/battery_cradle_clamp.scad` en **PETG o ASA**.
> 2. *(Solo plantilla de trazo)* `cad/torque_arm_template.scad` — únicamente como molde 1:1 para cortar **acero real de 6–8 mm** en un taller de soldadura.
>
> **❌ NO COMPRAR SI:** Quieren imprimir piezas exteriores en **PLA** (se derrite al sol). **NUNCA** use un brazo de torque impreso en plástico como pieza estructural.

### Français (Service d'Impression 3D)
> **Bonjour, veuillez imprimer ces supports extérieurs issus de [`cad/`](cad/) en PETG ou ASA résistant aux UV (JAMAIS en PLA) :**
> 1. `cad/deadman_shroud.scad` et `cad/battery_cradle_clamp.scad` en **PETG ou ASA**.
> 2. *(Gabarit de traçage uniquement)* `cad/torque_arm_template.scad` — strictement comme pochoir 1:1 pour découper de l'**acier réel de 6–8 mm** chez un soudeur.
>
> **❌ NE PAS ACHETER SI :** Les pièces extérieures sont imprimées en **PLA** (ramollit au soleil). N'utilisez **JAMAIS** un bras de couple en plastique imprimé comme pièce structurelle.

---

# Detailed Item-by-Item Breakdown (All 15 `BOM.csv` Items)

## 🏪 Hardware, Farm Supply & Welding Shop

### [CORE · BOM #1] Heavy-Duty Steel Wheelbarrow or 2-Wheel Garden Cart Frame (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This *(inspect welds first)*
- **Spec:** Steel tray / tubular steel frame rated `150–200 kg` with sturdy steel fork legs.
- **Anti-Mistake Guard:** Avoid flimsy thin plastic wheelbarrows—steel fork legs are needed to bolt torque arms cleanly.
- **Free / low-cost salvage & reuse:** Used contractor wheelbarrow or scrap agricultural hand-cart frame; any village welder can repair steel frames.

### [CORE · BOM #3] Heavy Steel Axle Torque Arms (Qty: 2 — BOTH Sides!)
- **Skill level:** 🟡 Ask a Local Welding / Metal Shop
- **Spec:** `6–8 mm` thick mild or stainless steel flat bar, double-D slot for flat `10 mm` (M10/M12) e-bike motor axle, bolted solidly to both fork legs with M6/M8 stainless hardware.
- **Anti-Mistake Guard:** CRITICAL SAFETY PART—never rely on thin slotted washers or 3D-printed plastic! High hill torque will twist the axle out of the fork and shear motor cables.
- **Free / low-cost salvage & reuse:** Cut from `6 mm` scrap steel flat bar at any neighborhood welding shop using `cad/torque_arm_template.scad` as a 1:1 paper/plastic stencil.

### [CORE · BOM #11] Mechanical Parking Brake / Wheel Chock (Qty: 1)
- **Skill level:** 🟡 Local Bike Shop Help (if fitting caliper) / 🟢 Wheel Chock
- **Spec:** Bicycle V-brake/disc caliper with a locking parking-brake lever **OR** a bolted/tethered solid steel or hardwood wheel chock.
- **Anti-Mistake Guard:** Electronic VESC hill-hold braking ONLY works while power is ON—always engage a physical parking brake or chock when loading/unloading or turning power OFF on slopes!
- **Free / low-cost salvage & reuse:** Salvage a brake caliper and locking brake lever from an old bicycle or mobility walker.

### [CORE · BOM #12] Weatherproof Electronics Box & 12 AWG Copper Leads (Qty: 1 set)
- **Skill level:** 🟢 Box & Glands · 🔴 Qualified Electrical Review for 48 V Wiring
- **Spec:** IP65 ABS enclosure, PG9 waterproof cable glands, `12 AWG` (`~3.3 mm²`) flexible red/black silicone copper wire, XT60/Anderson connectors, heat-shrink tubing, zip ties.
- **Anti-Mistake Guard:** Mount under the tray shielded from mud and splashes; drill cable holes on the **BOTTOM edge only** so water can never drip in!
- **Free / low-cost salvage & reuse:** Heavy copper wire from scrap UPS units or solar installation offcuts.

---

## 🏪 E-Bike, Mobility & Solar / Battery Shop

### [CORE · BOM #2] 48 V High-Torque Geared Hub Motor Wheel — 16"–20" (Qty: 1)
- **Skill level:** 🟡 Local Bike Shop Help
- **Spec:** `48 V 500–750 W` geared brushless hub motor laced into a `16"` or `20"` utility/fat tire wheel with standard phase + Hall connectors.
- **Anti-Mistake Guard:** Avoid large `26"–29"` bicycle wheels—a smaller `16"–20"` wheel delivers ~1.4× more hill-climbing force at walking speed!
- **Free / low-cost salvage & reuse:** Salvage a `16"–20"` hub wheel from a retired cargo e-bike, mobility scooter, or folding e-bike.

### [CORE · BOM #4] Swappable 48 V Sealed Battery Pack with Smart BMS (Qty: 1)
- **Skill level:** 🔴 Sealed Pack ONLY — Never DIY Raw Cells
- **Spec:** Sealed `48 V` (`13S Li-ion` `54.6 V` max OR `15S/16S LiFePO4`), `10–15 Ah`, with documented internal **smart BMS** safety board and matching wall charger.
- **Anti-Mistake Guard:** NEVER assemble loose lithium cells at home or buy an unlabeled pack without a BMS. Mount inside a padded weatherproof box with quick-release XT60/Anderson plug so you can swap it with `open-ebike-kit` in 30 seconds!
- **Free / low-cost salvage & reuse:** Certified local battery rebuild using graded second-life LiFePO4 cells (return old packs to an authorized lithium recycler—never landfill).

### [CORE · BOM #6] 25 A `>= 60 V` DC Main Fuse & 60 V+ Isolator Switch (Qty: 1 set)
- **Skill level:** 🔴 Qualified Electrical Review Recommended
- **Spec:** `25 A` fuse rated **`>= 60 V DC`** (MIDI, ANL, or solar PV cartridge) + inline holder + 2 spare fuses + `60 V+` DC isolator / anti-spark switch.
- **Anti-Mistake Guard:** Place on the **RED (`+`)** wire within `15 cm` of the battery connector. **NEVER use a standard 12 V / 32 V automotive blade fuse**—it can arc and fail to extinguish on `54.6 V` DC!
- **Free / low-cost salvage & reuse:** Surplus solar PV combiner fuses and DC disconnects (always verify the casing is stamped `>= 60 V DC`).

### [CORE · BOM #8] Spring-Return Dead-Man Squeeze Lever + Thumb Throttle + FWD/REV Switch (Qty: 1 set)
- **Skill level:** 🟢 Anyone Can Do This
- **Spec:** Handlebar spring-return e-bike brake lever with **Normally-Closed (NC)** switch (repurposed as hold-to-run dead-man grip) + standard `5 V` Hall-effect thumb throttle + weatherproof 2-position Forward/Reverse toggle switch.
- **Anti-Mistake Guard:** CRITICAL SAFETY—never tape down the dead-man lever and never substitute a Normally-Open (NO) trigger that fails silently if a wire pulls out! Releasing the grip must immediately cut throttle and apply hill-hold brake.
- **Free / low-cost salvage & reuse:** Salvage brake lever and thumb throttle from a retired e-bike or electric scooter.

### [OPTIONAL-SOLAR · BOM #15] 100–150 W Solar Panel + Boost MPPT Charger (Qty: 1 set)
- **Skill level:** 🟡 Local Solar Shop Help *(skip until your core cart works!)*
- **Spec:** `12 V 100–150 W` solar panel + programmable **boost MPPT** solar charge controller set to `54.6 V` CV (for 13S Li-ion) mounted at your garden shed/barn.
- **Anti-Mistake Guard:** Verify the boost MPPT's cutoff voltage matches your exact pack chemistry (`54.6 V` for 13S Li-ion; check spec for 15S/16S LiFePO4) before connecting!
- **Free / low-cost salvage & reuse:** Same optional solar charging station used in `open-ebike-kit`; surplus off-grid panels and MPPT gear work great.

---

## 🏪 Electronics / Robotics / Maker Shop

### [CORE · BOM #5] VESC-Class FOC Speed Controller `>= 60 V` (Qty: 1)
- **Skill level:** 🟡 VESC Tool Setup *(verified wheel-off-the-ground)*
- **Spec:** Unmodified VESC 6-compatible FOC controller rated **`>= 60 V` (`75–84 V` recommended**, e.g. Flipsky 75100/75200 or MakerX) with UART port and active regenerative/hill-hold braking.
- **Anti-Mistake Guard:** Never use a controller rated under `60 V`—regenerative braking downhill on a full `54.6 V` pack can spike past `55 V` and burn out lower-rated MOSFETs.
- **Free / low-cost salvage & reuse:** Reuse from an electric skateboard, e-scooter, or `open-ebike-kit` spare.

### [CORE · BOM #7] ESP32 DevKit Brain Board (Qty: 1) — *OR* [ALTERNATIVE · BOM #14] Raspberry Pi Pico 2 (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This *(1-click browser flash / USB drag-and-drop!)*
- **Spec:** `ESP32-WROOM-32 DevKit` (3.3 V logic, USB port, pre-soldered pins) **OR** official `Raspberry Pi Pico 2 (RP2350)` drop-in alternative (hold `BOOTSEL` and drag-and-drop `.uf2` with zero drivers).
- **Anti-Mistake Guard:** Make sure pins are already soldered and your USB cable carries **data** (not a cheap charge-only phone cord).
- **Free / low-cost salvage & reuse:** Same \$5–\$7 brain board family used across all OpenSourceAlternativeEnergy kits; reuse from prior STEM/maker projects.

### [CORE · BOM #9] `60 V+` to `5 V` DC-DC Buck Converter (Qty: 1)
- **Skill level:** 🟢 Plug-In · 🔴 Verify Polarity With Multimeter
- **Spec:** Isolated or non-isolated `48–72 V` to `5 V` (`>= 1 A`) DC-DC step-down converter rated `>= 60 V` DC input.
- **Anti-Mistake Guard:** **NEVER use a 12 V / 24 V car USB adapter**—it will fry immediately on a 48 V pack!
- **Free / low-cost salvage & reuse:** Salvage a 48 V telecom/PoE or e-scooter 48 V-to-5 V converter.

### [CORE · BOM #10] 1.3" I2C OLED Display (Qty: 1)
- **Skill level:** 🟢 Anyone Can Do This
- **Spec:** Generic `1.3"` `SH1106` (128×64) or `0.96"` `SSD1306` 4-wire `3.3 V` I2C OLED screen.
- **Anti-Mistake Guard:** Connect strictly to `3.3 V` and `GND` (check the pin order printed on your exact screen—some swap `VCC` and `GND`!).
- **Free / low-cost salvage & reuse:** Salvage from an old 3D printer or maker project.

---

## 🏪 3D Print Shop (Or Zero-3D-Printer Scrap-Aluminum Alternative)

### [CORE · BOM #13] Outdoor PETG/ASA Handlebar Guard & Cradle Clamps (Qty: 1 set)
- **Skill level:** 🟢 Anyone Can Do This
- **Spec:** Parametric OpenSCAD prints from [`cad/`](cad/) (`deadman_shroud.scad`, `battery_cradle_clamp.scad`) printed in **PETG or ASA**.
- **Anti-Mistake Guard:** **NEVER print outdoor mounts in PLA** (melts in hot sun) and **NEVER print structural axle torque arms in plastic** (`torque_arm_template.scad` is strictly a 1:1 tracing stencil for real `6–8 mm` steel!).
- **Free / low-cost salvage & reuse:** No 3D printer? Bend simple handlebar/box brackets from scrap aluminum strip lined with old bicycle inner-tube rubber.
