// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import test from 'node:test';
import { CART_PRESETS, runCartSim } from './cartModel.ts';

test('smaller 16-inch wheel requires less axle torque than 26-inch wheel for identical hill', () => {
  const w16 = runCartSim({ ...CART_PRESETS.compost_hill.params, wheelInches: 16 });
  const w26 = runCartSim({ ...CART_PRESETS.compost_hill.params, wheelInches: 26 });
  assert.ok(w16.axleTorqueNm < w26.axleTorqueNm * 0.7);
});

test('releasing dead-man lever cuts electrical drive to zero and engages hill-hold', () => {
  const res = runCartSim(CART_PRESETS.deadman_release.params);
  assert.equal(res.elecPowerW, 0);
  assert.equal(res.packCurrentA, 0);
  assert.ok(res.hillHoldBrakeNm > 20);
  assert.equal(res.statusLabel, 'HILL-HOLD LOCKED');
});

test('muddy terrain draws more power than gravel for identical payload and slope', () => {
  const gravel = runCartSim({ ...CART_PRESETS.compost_hill.params, surface: 'gravel' });
  const mud = runCartSim({ ...CART_PRESETS.compost_hill.params, surface: 'mud' });
  assert.ok(mud.elecPowerW > gravel.elecPowerW);
});

test('telemetry frame begins with $EFC,1 and includes hex XOR checksum', () => {
  const res = runCartSim(CART_PRESETS.compost_hill.params);
  assert.ok(res.telemetryLine.startsWith('$EFC,1,'));
  assert.match(res.telemetryLine, /\*[0-9A-F]{2}$/);
});
