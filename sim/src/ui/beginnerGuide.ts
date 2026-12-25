// SPDX-License-Identifier: MIT
// Printable "Show This to the Shopkeeper" Cards & Phone Photo Safety Prompt for Farm Cart Kit.

export type SkillTier = 'all' | 'easy' | 'shop' | 'pro';

interface ShopCard {
  id: string;
  tier: Exclude<SkillTier, 'all'>;
  store: string;
  title: string;
  qty: string;
  skillLabel: string;
  clerkScript: string;
  watchOut: string;
  reuseTip: string;
}

export const CART_SHOP_CARDS: ShopCard[] = [
  {
    id: 'frame-torque',
    tier: 'shop',
    store: '🏪 Hardware / Farm Supply / Welding Shop',
    title: 'Heavy Steel Wheelbarrow / Cart Frame + 2× 6–8 mm Steel Torque Arms',
    qty: '1× steel frame + 2× bolted torque arms',
    skillLabel: '🟡 Local Welding / Metal Shop Help',
    clerkScript:
      'Hi, I need 1× heavy-duty steel builder’s wheelbarrow (150–200 kg rating) plus 2× thick 6–8 mm steel torque arms drilled to clamp a flat 10 mm hub motor axle solidly to the steel fork legs.',
    watchOut:
      'NEVER mount a high-torque hub motor on a flimsy plastic frame or without bolted steel torque arms—the axle will twist out on the first hill!',
    reuseTip: 'A used contractor steel wheelbarrow + scrap 6 mm steel flat bar is ideal.',
  },
  {
    id: 'hub-wheel',
    tier: 'shop',
    store: '🏪 Local E-Bike / Cargo Bike Shop',
    title: '48 V 500–750 W Geared Hub Wheel (16"–20") + Dead-Man Lever + Parking Brake',
    qty: '1× 16–20 in hub wheel + NC lever + thumb throttle + FWD/REV switch',
    skillLabel: '🟡 Local Bike Shop Help',
    clerkScript:
      'Hi, I need 1× 48 V 500–750 W geared brushless hub motor laced into a small 16" or 20" heavy-duty tire, 1× normally-closed e-bike lever (used as a hold-to-run dead-man grip), 1× thumb throttle, 1× Forward/Reverse toggle, and a locking parking brake.',
    watchOut:
      'Avoid large 26"–29" bike wheels for heavy farm hauling—a smaller 16"–20" wheel multiplies climbing torque by ~1.4×!',
    reuseTip: 'Salvage a 16"–20" hub wheel from a retired cargo or folding e-bike.',
  },
  {
    id: 'battery-48v',
    tier: 'pro',
    store: '🏪 Local E-Bike / Solar Battery Builder',
    title: 'Swappable 48 V Sealed Battery Pack (10–15 Ah, Shared with E-Bike Kit!)',
    qty: '1× sealed 48 V pack w/ smart BMS + charger',
    skillLabel: '🔴 Sealed Pack ONLY · Never DIY Loose Cells',
    clerkScript:
      'Hi, I need 1× sealed 48 V battery pack (13S Li-ion charging to 54.6 V, or 15S/16S LiFePO4, 10–15 Ah) with a documented smart BMS safety board and matching charger.',
    watchOut:
      'NEVER buy an unlabeled battery without a BMS safety board or try to weld/tape raw lithium cells together at home.',
    reuseTip: 'Share ONE solar-charged 48 V battery pack between your Open E-Bike and Farm Cart!',
  },
  {
    id: 'fuse-wire',
    tier: 'pro',
    store: '🏪 Local Solar / EV Electrical Shop',
    title: '25 A >= 60 V DC Main Fuse + Isolator Switch + 12 AWG Copper Wire + IP65 Box',
    qty: '1× 25 A 60 V+ fuse/holder + isolator + 12 AWG leads + XT60',
    skillLabel: '🔴 Qualified Review Recommended',
    clerkScript:
      'Hi, I need 1× 25 A solar/EV DC fuse rated 60 V DC or higher with inline holder, 1× 60 V+ DC isolator switch, an IP65 outdoor junction box with bottom glands, XT60 plugs, and 2 m of flexible 12 AWG red/black copper wire.',
    watchOut:
      'DO NOT buy a standard 12 V / 32 V car blade fuse—it can arc and fail dangerously on 54.6 V DC!',
    reuseTip: 'Surplus solar combiner fuses and DC disconnects rated >= 60 V DC work cleanly.',
  },
  {
    id: 'vesc-brain',
    tier: 'easy',
    store: '🏪 Electronics / Robotics / Maker Shop',
    title: 'VESC 75 V+ Controller + $5 ESP32 / Pico 2 Brain + OLED + 60 V+ to 5 V Buck',
    qty: '1× VESC 75V+ + 1× ESP32/Pico 2 + 1× OLED + 1× 60V+ buck',
    skillLabel: '🟢 Brain/Screen Easy · 🟡 VESC Setup',
    clerkScript:
      'Hi, I need 1× VESC-compatible motor controller rated 75 V+ (e.g. Flipsky 75100), 1× ESP32 DevKit (with USB & soldered pins) OR Raspberry Pi Pico 2, 1× 1.3" SH1106 I2C OLED, and 1× 48–72 V to 5 V (1 A+) buck converter.',
    watchOut:
      'DO NOT buy a controller or 5 V buck rated under 60 V—hill-hold regen on a full 48 V pack reaches ~55 V!',
    reuseTip: 'Same $5 ESP32/Pico 2 brain & 1-click browser flasher used across all 4 kits!',
  },
];

export const CART_PHOTO_PROMPT = `I am a beginner building an open-source 48 V electric farm cart and have NOT plugged in the battery yet. Please inspect my photo before I apply power:
1. Is the 25 A 60 V+ DC fuse placed cleanly on the RED (+) wire close to the battery plug?
2. Are any bare copper wire strands sticking out where they could touch a neighboring terminal?
3. Do RED (+) and BLACK (-) wires match + and - on the 5 V buck converter and VESC controller?
4. Are the motor wires routed safely away from the spinning tire and pinch points?
Give me a simple PASS or STOP checklist in plain everyday English.`;

export function renderCartShopCards(filter: SkillTier): string {
  const list = filter === 'all' ? CART_SHOP_CARDS : CART_SHOP_CARDS.filter((c) => c.tier === filter);
  return list
    .map(
      (c) => `
      <article class="shop-card">
        <div class="shop-top">
          <span class="store-tag">${c.store}</span>
          <span class="skill-pill skill-${c.tier}">${c.skillLabel}</span>
        </div>
        <h3>${c.title}</h3>
        <div class="qty-line">Qty: <strong>${c.qty}</strong></div>
        <div class="clerk-box">
          <span class="clerk-lbl">🗣️ Show or say to the shopkeeper:</span>
          <p>“${c.clerkScript}”</p>
        </div>
        <div class="dont-buy"><strong>⛔ Watch out:</strong> ${c.watchOut}</div>
        <div class="reuse-tip"><strong>♻️ Reuse / swap tip:</strong> ${c.reuseTip}</div>
        <div class="card-foot no-print">
          <button type="button" class="btn-mini copy-card-btn" data-card-id="${c.id}">📋 Copy Clerk Script</button>
        </div>
      </article>
    `
    )
    .join('');
}
