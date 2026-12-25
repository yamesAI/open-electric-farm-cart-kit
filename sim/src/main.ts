// SPDX-License-Identifier: MIT
import './style.css';
import {
  CART_PRESETS,
  runCartSim,
  type CartSimParams,
  type CartSimResult,
  type SurfaceType,
} from './sim/cartModel.ts';
import {
  CART_PHOTO_PROMPT,
  CART_SHOP_CARDS,
  renderCartShopCards,
  type SkillTier,
} from './ui/beginnerGuide.ts';
import { renderCartHillSvg } from './ui/liveVisual.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

let params: CartSimParams = { ...CART_PRESETS.compost_hill.params };
let skillFilter: SkillTier = 'all';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch { return false; }
}

function drawTorqueChart(res: CartSimResult) {
  const canvas = $<HTMLCanvasElement>('chart-slope');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(300, Math.round(canvas.getBoundingClientRect().width));
  const h = 215;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cs = getComputedStyle(document.documentElement);
  const bg = cs.getPropertyValue('--surface').trim() || '#fff';
  const border = cs.getPropertyValue('--border').trim() || '#cbd5e1';
  const muted = cs.getPropertyValue('--muted').trim() || '#64748b';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const pad = { l: 48, r: 18, t: 18, b: 30 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const maxW = Math.max(1200, ...res.curvePoints.map((p) => p.watts)) * 1.1;

  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = muted;

  for (const frac of [0, 0.25, 0.5, 0.75, 1]) {
    const y = pad.t + ph * (1 - frac);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(`${Math.round(maxW * frac)}W`, 4, y + 4);
  }

  // Motor peak budget line
  const peakW = params.motorPowerW * 1.45;
  const yPeak = pad.t + ph * (1 - Math.min(1, peakW / maxW));
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#d94848';
  ctx.beginPath();
  ctx.moveTo(pad.l, yPeak);
  ctx.lineTo(w - pad.r, yPeak);
  ctx.stroke();
  ctx.restore();

  // Power vs slope curve
  ctx.strokeStyle = '#2e7d32';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  res.curvePoints.forEach((pt, idx) => {
    const x = pad.l + (pt.slopePct / 24) * pw;
    const y = pad.t + ph * (1 - Math.min(1, pt.watts / maxW));
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Current operating point marker
  const cx = pad.l + (Math.min(24, params.slopePct) / 24) * pw;
  const cy = pad.t + ph * (1 - Math.min(1, (res.elecPowerW || 0) / maxW));
  ctx.fillStyle = params.deadmanHeld ? '#d94848' : '#7c3aed';
  ctx.beginPath();
  ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = muted;
  for (let s = 0; s <= 24; s += 4) {
    const x = pad.l + (s / 24) * pw;
    ctx.fillText(`${s}%`, x - 8, h - 8);
  }
}

function syncInputs() {
  $<HTMLInputElement>('in-payload').value = String(params.payloadKg);
  $<HTMLOutputElement>('out-payload').textContent = `${params.payloadKg} kg`;
  $<HTMLInputElement>('in-slope').value = String(params.slopePct);
  $<HTMLOutputElement>('out-slope').textContent = `${params.slopePct}%`;
  $<HTMLInputElement>('in-speed').value = String(params.walkSpeedKmh);
  $<HTMLOutputElement>('out-speed').textContent = `${params.walkSpeedKmh.toFixed(1)} km/h`;
  $<HTMLInputElement>('in-batt').value = String(params.batteryAh);
  $<HTMLOutputElement>('out-batt').textContent = `${params.batteryAh} Ah`;
  $<HTMLSelectElement>('in-surface').value = params.surface;
  $<HTMLSelectElement>('in-wheel').value = String(params.wheelInches);
  $<HTMLSelectElement>('in-motor').value = String(params.motorPowerW);
  $<HTMLInputElement>('in-deadman').checked = params.deadmanHeld;
}

function renderAll() {
  const res = runCartSim(params);
  $<HTMLElement>('kpi-status').textContent = res.statusLabel;
  $<HTMLElement>('kpi-status').style.color = !params.deadmanHeld
    ? '#7c3aed'
    : res.canClimb
      ? 'var(--ok)'
      : 'var(--coral)';
  $<HTMLElement>('kpi-status-sub').textContent = `${res.totalMassKg} kg total on ${res.slopeDeg.toFixed(1)}° slope`;

  $<HTMLElement>('kpi-power').textContent = `${Math.round(res.elecPowerW)} W`;
  $<HTMLElement>('kpi-power-sub').textContent = `${res.packCurrentA.toFixed(1)} A @ 48 V (${res.axleTorqueNm.toFixed(0)} N·m axle)`;

  $<HTMLElement>('kpi-range').textContent = `${res.tripsPerCharge200m} trips`;
  $<HTMLElement>('kpi-range-sub').textContent = `~${res.rangeKm.toFixed(1)} km (400 m round-trips/charge)`;

  $<HTMLElement>('kpi-co2').textContent = `${res.co2AvoidedKgPerCharge.toFixed(1)} kg CO₂`;
  $<HTMLElement>('kpi-co2-sub').textContent = `~${res.petrolAvoidedLPerCharge.toFixed(1)} L gas avoided (est.)`;

  $<HTMLElement>('telem-sample').textContent = res.telemetryLine;
  const svgHost = document.getElementById('live-cart-svg');
  if (svgHost) svgHost.innerHTML = renderCartHillSvg(params, res);
  drawTorqueChart(res);
}

function renderShop() {
  const host = $<HTMLElement>('shopkeeper-cards-host');
  host.innerHTML = renderCartShopCards(skillFilter);
  host.querySelectorAll<HTMLButtonElement>('.copy-card-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const card = CART_SHOP_CARDS.find((c) => c.id === btn.dataset.cardId);
      if (!card) return;
      const ok = await copyText(`${card.title} (${card.qty})\n${card.clerkScript}\nWatch out: ${card.watchOut}`);
      const prev = btn.textContent;
      btn.textContent = ok ? '✅ Copied!' : 'Copy failed';
      setTimeout(() => { btn.textContent = prev; }, 1800);
    });
  });
}

function bindEvents() {
  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset!;
      if (!CART_PRESETS[key]) return;
      params = { ...CART_PRESETS[key].params };
      document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      syncInputs();
      renderAll();
    });
  });

  const bindNum = (id: string, key: keyof CartSimParams) => {
    $<HTMLInputElement>(id).addEventListener('input', (e) => {
      (params[key] as number) = Number((e.target as HTMLInputElement).value);
      syncInputs();
      renderAll();
    });
  };
  bindNum('in-payload', 'payloadKg');
  bindNum('in-slope', 'slopePct');
  bindNum('in-speed', 'walkSpeedKmh');
  bindNum('in-batt', 'batteryAh');

  $<HTMLSelectElement>('in-surface').addEventListener('change', (e) => {
    params.surface = (e.target as HTMLSelectElement).value as SurfaceType;
    renderAll();
  });
  $<HTMLSelectElement>('in-wheel').addEventListener('change', (e) => {
    params.wheelInches = Number((e.target as HTMLSelectElement).value);
    renderAll();
  });
  $<HTMLSelectElement>('in-motor').addEventListener('change', (e) => {
    params.motorPowerW = Number((e.target as HTMLSelectElement).value);
    renderAll();
  });
  $<HTMLInputElement>('in-deadman').addEventListener('change', (e) => {
    params.deadmanHeld = (e.target as HTMLInputElement).checked;
    renderAll();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      skillFilter = (btn.dataset.skillFilter as SkillTier) || 'all';
      document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderShop();
    });
  });

  $<HTMLButtonElement>('btn-print-cards').addEventListener('click', () => window.print());
  $<HTMLButtonElement>('btn-copy-photo-prompt').addEventListener('click', async () => {
    const btn = $<HTMLButtonElement>('btn-copy-photo-prompt');
    const ok = await copyText(CART_PHOTO_PROMPT);
    const prev = btn.textContent;
    btn.textContent = ok ? '✅ Copied! Paste with your wiring photo into Gemini' : 'Copy failed';
    setTimeout(() => { btn.textContent = prev; }, 2800);
  });
  $<HTMLButtonElement>('btn-theme').addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    renderAll();
  });
  window.addEventListener('resize', () => renderAll());
}

syncInputs();
renderAll();
renderShop();
bindEvents();
