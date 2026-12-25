// SPDX-License-Identifier: MIT
// Interactive tilting hill-slope & force-vector farm cart cutaway SVG for Kit 04.

import type { CartSimParams, CartSimResult } from '../sim/cartModel.ts';

export function renderCartHillSvg(params: CartSimParams, res: CartSimResult): string {
  const angleDeg = Math.min(20, Math.max(0, res.slopeDeg));
  const payloadRatio = Math.min(1, Math.max(0.05, params.payloadKg / 200));
  const pileH = 8 + payloadRatio * 26;
  const wheelR = params.wheelInches === 16 ? 19 : params.wheelInches === 20 ? 22 : 25;
  const statusColor = !params.deadmanHeld ? '#7c3aed' : res.canClimb ? '#16a34a' : '#dc2626';
  const surfaceColor = params.surface === 'mud' ? '#78350f' : params.surface === 'gravel' ? '#64748b' : '#334155';
  const driveArrowLen = Math.min(95, Math.max(24, (res.tractiveForceN / 450) * 90));
  const gravN = Math.round(res.totalMassKg * 9.81 * Math.sin((res.slopeDeg * Math.PI) / 180));

  return `
  <div class="live-svg-wrap" style="background:var(--surface-alt); border:1px solid var(--border); border-radius:14px; padding:0.85rem 1rem; margin-bottom:1rem;">
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem; font-size:0.84rem;">
      <strong>🚜 Live Hill-Grade &amp; Force-Vector Cutaway (${params.slopePct}% Grade · ${res.slopeDeg.toFixed(1)}°)</strong>
      <span style="color:${statusColor}; font-weight:800;">${!params.deadmanHeld ? '🛑 DEAD-MAN RELEASED (HILL-HOLD)' : res.canClimb ? '✅ CLIMBING SMOOTHLY' : '⚠️ MOTOR / TORQUE LIMIT EXCEEDED'}</span>
    </div>
    <svg viewBox="0 0 560 195" width="100%" role="img" aria-label="Interactive tilting 48V electric farm cart on hill slope showing compost load and torque forces">
      <!-- Sky subtle grid -->
      <rect x="0" y="0" width="560" height="195" rx="10" fill="var(--surface)" />
      <!-- Reference flat horizontal baseline -->
      <line x1="26" y1="162" x2="534" y2="162" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="5 5" />
      <text x="530" y="177" text-anchor="end" font-size="9.5" fill="currentColor" opacity="0.6">0% Flat Ground Reference · Surface: ${params.surface.toUpperCase()}</text>

      <!-- Rotating hill + wheelbarrow group anchored around bottom-left -->
      <g transform="translate(80, 154) rotate(${(-angleDeg).toFixed(1)})">
        <!-- Hill surface -->
        <rect x="-40" y="0" width="470" height="22" rx="4" fill="${surfaceColor}" opacity="0.22" />
        <line x1="-40" y1="0" x2="430" y2="0" stroke="${surfaceColor}" stroke-width="4" />

        <!-- Steel wheelbarrow tray & handles (facing RIGHT uphill) -->
        <!-- Rear support legs -->
        <path d="M126 -16 L138 -3 L152 -3 L148 -28" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round" />
        <!-- Handlebar & dead-man grip -->
        <line x1="78" y1="-54" x2="215" y2="-28" stroke="#334155" stroke-width="5" stroke-linecap="round" />
        <circle cx="84" cy="-53" r="6" fill="${params.deadmanHeld ? '#16a34a' : '#7c3aed'}" />
        <text x="72" y="-65" text-anchor="middle" font-size="9" font-weight="800" fill="${params.deadmanHeld ? '#16a34a' : '#7c3aed'}">${params.deadmanHeld ? 'GRIP ON' : 'RELEASED'}</text>

        <!-- Swappable 48V Sealed Battery under tray -->
        <rect x="148" y="-32" width="44" height="17" rx="4" fill="#0f766e" stroke="#134e4a" stroke-width="1.5" />
        <text x="170" y="-20" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">48V ${params.batteryAh}Ah</text>

        <!-- Compost / harvest payload mound -->
        <path d="M138 -48 Q185 ${(-48 - pileH * 1.4).toFixed(1)} 234 -48 Z" fill="#65a30d" opacity="0.82" />
        <text x="186" y="${(-52 - pileH * 0.45).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1a2e05">${params.payloadKg} kg</text>

        <!-- Steel tray -->
        <polygon points="128,-48 242,-48 228,-22 140,-28" fill="#475569" stroke="#1e293b" stroke-width="2" />

        <!-- High-torque front hub wheel + bolted steel torque arm -->
        <circle cx="242" cy="${(-wheelR).toFixed(1)}" r="${wheelR}" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        <circle cx="242" cy="${(-wheelR).toFixed(1)}" r="${(wheelR * 0.48).toFixed(1)}" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2" />
        <line x1="215" y1="-28" x2="242" y2="${(-wheelR).toFixed(1)}" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" />

        <!-- Forward motor thrust arrow -->
        <line x1="268" y1="${(-wheelR).toFixed(1)}" x2="${(268 + driveArrowLen).toFixed(1)}" y2="${(-wheelR).toFixed(1)}" stroke="${statusColor}" stroke-width="4" stroke-linecap="round" />
        <polygon points="${(268 + driveArrowLen).toFixed(1)},${(-wheelR - 6).toFixed(1)} ${(280 + driveArrowLen).toFixed(1)},${(-wheelR).toFixed(1)} ${(268 + driveArrowLen).toFixed(1)},${(-wheelR + 6).toFixed(1)}" fill="${statusColor}" />
        <text x="${(272 + driveArrowLen * 0.5).toFixed(1)}" y="${(-wheelR - 11).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${statusColor}">${res.axleTorqueNm.toFixed(0)} N·m (${res.elecPowerW.toFixed(0)} W)</text>
      </g>

      <!-- Live callout badges top-right -->
      <rect x="394" y="12" width="152" height="62" rx="9" fill="var(--surface-alt)" stroke="currentColor" stroke-opacity="0.2" />
      <text x="404" y="29" font-size="9.5" font-weight="800" fill="currentColor">Wheel: ${params.wheelInches}" (${params.motorPowerW} W)</text>
      <text x="404" y="45" font-size="9.5" fill="currentColor" opacity="0.8">Gravity Pull: ${gravN} N</text>
      <text x="404" y="61" font-size="9.5" fill="currentColor" opacity="0.8">Speed: ${params.walkSpeedKmh.toFixed(1)} km/h (cap 6)</text>
    </svg>
  </div>`;
}
