// SPDX-License-Identifier: MIT
// Incline, payload, wheel-torque, and 48 V battery range physics model for Open Electric Farm Cart.

export type SurfaceType = 'paved' | 'gravel' | 'mud';

export interface CartSimParams {
  payloadKg: number;      // 0..200 kg compost/produce/firewood
  cartEmptyKg: number;    // 25..45 kg steel frame + hub + battery
  slopePct: number;       // 0..25 % grade
  surface: SurfaceType;
  wheelInches: number;    // 16, 20, or 26 in
  motorPowerW: number;    // 500 or 750 W geared hub
  walkSpeedKmh: number;   // 2.0..6.0 km/h (hard capped <= 6.0)
  batteryAh: number;      // 10..20 Ah @ 48 V
  deadmanHeld: boolean;   // Dead-man's squeeze lever state
}

export interface CartSimResult {
  totalMassKg: number;
  slopeDeg: number;
  tractiveForceN: number;
  axleTorqueNm: number;
  mechPowerW: number;
  elecPowerW: number;
  packCurrentA: number;
  canClimb: boolean;
  hillHoldBrakeNm: number;
  rangeKm: number;
  tripsPerCharge200m: number;
  petrolAvoidedLPerCharge: number;
  co2AvoidedKgPerCharge: number;
  statusLabel: string;
  telemetryLine: string;
  curvePoints: Array<{ slopePct: number; watts: number; torqueNm: number }>;
}

export const CART_PRESETS: Record<string, { label: string; params: CartSimParams }> = {
  compost_hill: {
    label: '🌿 120 kg Compost on 12% Dirt Path',
    params: {
      payloadKg: 120,
      cartEmptyKg: 32,
      slopePct: 12,
      surface: 'gravel',
      wheelInches: 16,
      motorPowerW: 750,
      walkSpeedKmh: 4.5,
      batteryAh: 12,
      deadmanHeld: true,
    },
  },
  muddy_orchard: {
    label: '🌧️ 150 kg Harvest in Wet Mud (15% Slope)',
    params: {
      payloadKg: 150,
      cartEmptyKg: 35,
      slopePct: 15,
      surface: 'mud',
      wheelInches: 16,
      motorPowerW: 750,
      walkSpeedKmh: 3.5,
      batteryAh: 15,
      deadmanHeld: true,
    },
  },
  flat_market: {
    label: '🥕 100 kg Market Crates (Flat Gravel)',
    params: {
      payloadKg: 100,
      cartEmptyKg: 30,
      slopePct: 2,
      surface: 'gravel',
      wheelInches: 20,
      motorPowerW: 500,
      walkSpeedKmh: 5.5,
      batteryAh: 10,
      deadmanHeld: true,
    },
  },
  deadman_release: {
    label: '🛑 Safety Test: Dead-Man Released on 18% Hill',
    params: {
      payloadKg: 140,
      cartEmptyKg: 32,
      slopePct: 18,
      surface: 'gravel',
      wheelInches: 16,
      motorPowerW: 750,
      walkSpeedKmh: 4.0,
      batteryAh: 12,
      deadmanHeld: false,
    },
  },
};

const CRR: Record<SurfaceType, number> = {
  paved: 0.015,
  gravel: 0.045,
  mud: 0.095,
};

function xorHex(payload: string): string {
  let x = 0;
  for (let i = 0; i < payload.length; i++) x ^= payload.charCodeAt(i);
  return x.toString(16).toUpperCase().padStart(2, '0');
}

export function runCartSim(params: CartSimParams): CartSimResult {
  const g = 9.81;
  const totalMassKg = params.cartEmptyKg + params.payloadKg;
  const speedKmh = Math.min(6.0, Math.max(0.5, params.walkSpeedKmh));
  const speedMs = speedKmh / 3.6;
  const wheelRadiusM = (params.wheelInches * 0.0254) / 2;
  const crr = CRR[params.surface];

  const calcAtSlope = (sPct: number) => {
    const theta = Math.atan(sPct / 100);
    const fGrade = totalMassKg * g * Math.sin(theta);
    const fRoll = totalMassKg * g * Math.cos(theta) * crr;
    const forceN = Math.max(0, fGrade + fRoll);
    const torqueNm = forceN * wheelRadiusM;
    const mechW = forceN * speedMs;
    const eff = 0.78;
    const elecW = mechW / eff;
    return { theta, forceN, torqueNm, mechW, elecW };
  };

  const cur = calcAtSlope(params.slopePct);
  const slopeDeg = (cur.theta * 180) / Math.PI;
  const maxPeakW = params.motorPowerW * 1.45; // Short hill peak budget
  const canClimb = cur.elecW <= maxPeakW && cur.torqueNm <= (params.motorPowerW >= 750 ? 95 : 70);

  const activeElecW = params.deadmanHeld ? cur.elecW : 0;
  const packCurrentA = activeElecW / 48.0;
  const hillHoldBrakeNm = params.deadmanHeld ? 0 : cur.torqueNm;

  const usableWh = params.batteryAh * 48 * 0.85;
  // Round-trip average (uphill loaded + downhill empty ~55% of uphill load)
  const roundTripAvgW = Math.max(45, cur.elecW * 0.58);
  const hoursPerCharge = usableWh / roundTripAvgW;
  const rangeKm = hoursPerCharge * speedKmh;
  const tripsPerCharge200m = Math.floor((rangeKm * 1000) / 400); // 200 m out + 200 m back
  const petrolAvoidedLPerCharge = hoursPerCharge * 0.55;
  const co2AvoidedKgPerCharge = petrolAvoidedLPerCharge * 2.31;

  const curvePoints: CartSimResult['curvePoints'] = [];
  for (let s = 0; s <= 24; s += 2) {
    const p = calcAtSlope(s);
    curvePoints.push({ slopePct: s, watts: p.elecW, torqueNm: p.torqueNm });
  }

  const state = params.deadmanHeld ? 'FWD' : 'LOCKED';
  const statusLabel = !params.deadmanHeld
    ? 'HILL-HOLD LOCKED'
    : canClimb
      ? 'CLIMBS EASILY'
      : 'OVERLOAD — LOWER LOAD OR USE 16" WHEEL';

  const body = `EFC,1,120000,${state},NONE,F,${(params.deadmanHeld ? speedKmh : 0).toFixed(1)},${packCurrentA.toFixed(1)},${(params.deadmanHeld ? 0 : 16).toFixed(1)},48.2,${slopeDeg.toFixed(1)},${(roundTripAvgW * 0.25).toFixed(1)}`;
  const telemetryLine = `$${body}*${xorHex(body)}`;

  return {
    totalMassKg,
    slopeDeg,
    tractiveForceN: cur.forceN,
    axleTorqueNm: cur.torqueNm,
    mechPowerW: cur.mechW,
    elecPowerW: activeElecW,
    packCurrentA,
    canClimb,
    hillHoldBrakeNm,
    rangeKm,
    tripsPerCharge200m,
    petrolAvoidedLPerCharge,
    co2AvoidedKgPerCharge,
    statusLabel,
    telemetryLine,
    curvePoints,
  };
}
