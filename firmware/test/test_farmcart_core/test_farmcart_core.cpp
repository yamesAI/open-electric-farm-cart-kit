// SPDX-License-Identifier: MIT
// Native Unity unit tests for Open 48 V Electric Farm Cart safety & hill-hold logic.

#include <string.h>
#include <unity.h>

#include "config.h"
#include "farmcart_core.h"

static FarmCartConfig make_cfg() {
  FarmCartConfig c;
  c.walk_speed_cap_kmh = WALK_SPEED_CAP_KMH;
  c.reverse_speed_cap_kmh = REVERSE_SPEED_CAP_KMH;
  c.gear_shift_max_kmh = GEAR_SHIFT_MAX_KMH;
  c.max_motor_amps = MAX_MOTOR_AMPS;
  c.hill_hold_brake_amps = HILL_HOLD_BRAKE_AMPS;
  c.ramp_amps_per_s = RAMP_AMPS_PER_S;
  c.max_tilt_deg = MAX_TILT_DEG;
  c.min_pack_v = MIN_PACK_V;
  c.max_regen_v = MAX_REGEN_V;
  return c;
}

static FarmCartInputs make_in(bool deadman, float throttle_v, float speed_kmh) {
  FarmCartInputs in;
  in.deadman_squeezed = deadman;
  in.reverse_switch = false;
  in.throttle_v = throttle_v;
  in.speed_kmh = speed_kmh;
  in.pack_v = 48.0f;
  in.tilt_deg = 0.0f;
  in.dt_s = 1.0f;
  return in;
}

void test_deadman_release_locks_motor_and_engages_hill_hold() {
  FarmCartController ctrl(make_cfg());
  FarmCartOutputs locked = ctrl.step(make_in(false, 2.5f, 0.0f));
  TEST_ASSERT_EQUAL(CART_LOCKED, locked.state);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, locked.motor_amps);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, HILL_HOLD_BRAKE_AMPS, locked.brake_amps);
}

void test_anti_lunge_blocks_squeeze_with_throttle_held() {
  FarmCartController ctrl(make_cfg());
  FarmCartOutputs blocked = ctrl.step(make_in(true, 2.5f, 0.0f));
  TEST_ASSERT_EQUAL(CART_FAULT, blocked.state);
  TEST_ASSERT_EQUAL(CART_FAULT_START_HIGH, blocked.fault);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, blocked.motor_amps);

  // Release throttle to idle -> clears anti-lunge latch
  ctrl.step(make_in(true, THROTTLE_IDLE_V, 0.0f));
  FarmCartOutputs ok = ctrl.step(make_in(true, 2.5f, 1.0f));
  TEST_ASSERT_EQUAL(CART_DRIVE_FWD, ok.state);
  TEST_ASSERT_TRUE(ok.motor_amps > 5.0f);
}

void test_walking_speed_cap_cuts_drive_at_6_kmh() {
  FarmCartController ctrl(make_cfg());
  ctrl.step(make_in(true, THROTTLE_IDLE_V, 0.0f));
  FarmCartOutputs fast = ctrl.step(make_in(true, THROTTLE_FULL_V, 6.2f));
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, fast.motor_amps);
}

void test_reverse_gear_only_shifts_when_stopped_and_caps_at_2_5_kmh() {
  FarmCartController ctrl(make_cfg());
  ctrl.step(make_in(true, THROTTLE_IDLE_V, 0.0f));

  // Moving forward at 3 km/h -> flipping reverse switch must NOT reverse mid-roll
  FarmCartInputs mid_roll = make_in(true, 2.0f, 3.0f);
  mid_roll.reverse_switch = true;
  FarmCartOutputs o1 = ctrl.step(mid_roll);
  TEST_ASSERT_FALSE(o1.reverse_active);

  // Stopped -> reverse engages cleanly and outputs negative amps
  FarmCartInputs stopped = make_in(true, THROTTLE_IDLE_V, 0.0f);
  stopped.reverse_switch = true;
  ctrl.step(stopped);
  stopped.throttle_v = 2.5f;
  FarmCartOutputs rev = ctrl.step(stopped);
  TEST_ASSERT_TRUE(rev.reverse_active);
  TEST_ASSERT_TRUE(rev.motor_amps < -2.0f);

  // Above 2.5 km/h in reverse -> cut drive
  stopped.speed_kmh = 2.7f;
  stopped.dt_s = 2.0f;
  FarmCartOutputs rev_cap = ctrl.step(stopped);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, rev_cap.motor_amps);
}

void test_tilt_throttle_and_regen_overvoltage_guards() {
  FarmCartController ctrl(make_cfg());
  FarmCartInputs tipped = make_in(true, THROTTLE_IDLE_V, 0.0f);
  tipped.tilt_deg = 40.0f;
  FarmCartOutputs o_tilt = ctrl.step(tipped);
  TEST_ASSERT_EQUAL(CART_FAULT_TILT, o_tilt.fault);

  FarmCartInputs open_thr = make_in(true, 0.05f, 0.0f);
  FarmCartOutputs o_thr = ctrl.step(open_thr);
  TEST_ASSERT_EQUAL(CART_FAULT_THROTTLE, o_thr.fault);

  // Full 54.6 V battery suppresses regen brake to avoid BMS trip
  FarmCartInputs full_batt = make_in(false, THROTTLE_IDLE_V, 1.0f);
  full_batt.pack_v = 54.6f;
  FarmCartOutputs o_full = ctrl.step(full_batt);
  TEST_ASSERT_FLOAT_WITHIN(0.01f, 0.0f, o_full.brake_amps);
}

void test_efc_telemetry_checksum() {
  FarmCartInputs in = make_in(false, THROTTLE_IDLE_V, 0.0f);
  FarmCartOutputs out = {CART_LOCKED, CART_FAULT_NONE, false, 0.0f, 16.0f};
  char buf[220];
  size_t len = FarmCartController::format_telemetry(buf, sizeof(buf), 5000, in, out, 42.5f);
  TEST_ASSERT_TRUE(len > 20);
  TEST_ASSERT_NOT_NULL(strstr(buf, "$EFC,1,5000,LOCKED,NONE,F,"));
  TEST_ASSERT_NOT_NULL(strchr(buf, '*'));
}

int main() {
  UNITY_BEGIN();
  RUN_TEST(test_deadman_release_locks_motor_and_engages_hill_hold);
  RUN_TEST(test_anti_lunge_blocks_squeeze_with_throttle_held);
  RUN_TEST(test_walking_speed_cap_cuts_drive_at_6_kmh);
  RUN_TEST(test_reverse_gear_only_shifts_when_stopped_and_caps_at_2_5_kmh);
  RUN_TEST(test_tilt_throttle_and_regen_overvoltage_guards);
  RUN_TEST(test_efc_telemetry_checksum);
  return UNITY_END();
}
