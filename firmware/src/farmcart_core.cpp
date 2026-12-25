// SPDX-License-Identifier: MIT
// Fail-safe dead-man's grip, anti-lunge start guard, speed-capped drive, and hill-hold brake.

#include "farmcart_core.h"

#include <math.h>
#include <stdio.h>

#include "config.h"

FarmCartController::FarmCartController(const FarmCartConfig& cfg)
    : cfg_(cfg),
      reverse_latched_(false),
      prev_deadman_(false),
      start_high_latched_(false),
      current_cmd_a_(0.0f) {}

FarmCartOutputs FarmCartController::step(const FarmCartInputs& in) {
  const float dt = in.dt_s > 0.0f ? in.dt_s : 0.0f;
  const float speed = in.speed_kmh < 0.0f ? 0.0f : in.speed_kmh;

  // Limit active regen brake if battery is near full (prevent BMS over-voltage trip)
  const float safe_hill_brake = (in.pack_v >= cfg_.max_regen_v) ? 0.0f : cfg_.hill_hold_brake_amps;

  // 1. Tip-over interlock
  if (fabsf(in.tilt_deg) > cfg_.max_tilt_deg) {
    current_cmd_a_ = 0.0f;
    prev_deadman_ = in.deadman_squeezed;
    return {CART_FAULT, CART_FAULT_TILT, reverse_latched_, 0.0f, safe_hill_brake};
  }

  // 2. Throttle wiring fault check
  if (in.throttle_v < THROTTLE_MIN_VALID_V || in.throttle_v > THROTTLE_MAX_VALID_V) {
    current_cmd_a_ = 0.0f;
    prev_deadman_ = in.deadman_squeezed;
    return {CART_FAULT, CART_FAULT_THROTTLE, reverse_latched_, 0.0f, safe_hill_brake};
  }

  // Normalize throttle 0..1
  float norm = (in.throttle_v - THROTTLE_IDLE_V) / (THROTTLE_FULL_V - THROTTLE_IDLE_V);
  if (norm < 0.0f) norm = 0.0f;
  if (norm > 1.0f) norm = 1.0f;

  // 3. Low battery lockout
  if (in.pack_v < cfg_.min_pack_v) {
    current_cmd_a_ = 0.0f;
    prev_deadman_ = in.deadman_squeezed;
    return {CART_FAULT, CART_FAULT_LOW_BATT, reverse_latched_, 0.0f, safe_hill_brake};
  }

  // 4. Only allow changing Forward/Reverse gear when nearly stopped
  if (speed <= cfg_.gear_shift_max_kmh) {
    reverse_latched_ = in.reverse_switch;
  }

  // 5. Dead-man's squeeze lever released => instant stop + active hill-hold brake!
  if (!in.deadman_squeezed) {
    current_cmd_a_ = 0.0f;
    start_high_latched_ = false;
    prev_deadman_ = false;
    return {CART_LOCKED, CART_FAULT_NONE, reverse_latched_, 0.0f, safe_hill_brake};
  }

  // 6. Anti-lunge guard: if operator squeezed dead-man while already holding throttle high
  if (!prev_deadman_ && norm > 0.10f) {
    start_high_latched_ = true;
  }
  prev_deadman_ = true;

  if (start_high_latched_) {
    if (norm <= 0.05f) {
      start_high_latched_ = false;
    } else {
      current_cmd_a_ = 0.0f;
      return {CART_FAULT, CART_FAULT_START_HIGH, reverse_latched_, 0.0f, safe_hill_brake};
    }
  }

  // 7. Compute speed-capped target current with soft taper & ramp
  const float speed_cap = reverse_latched_ ? cfg_.reverse_speed_cap_kmh : cfg_.walk_speed_cap_kmh;
  const float taper_start = speed_cap * 0.78f;
  float speed_scale = 1.0f;
  if (speed >= speed_cap) {
    speed_scale = 0.0f;
  } else if (speed > taper_start && speed_cap > taper_start) {
    speed_scale = (speed_cap - speed) / (speed_cap - taper_start);
  }

  const float max_dir_amps = reverse_latched_ ? (cfg_.max_motor_amps * 0.55f) : cfg_.max_motor_amps;
  const float target_mag = norm * max_dir_amps * speed_scale;
  const float target_signed = reverse_latched_ ? -target_mag : target_mag;

  const float max_delta = cfg_.ramp_amps_per_s * dt;
  const float diff = target_signed - current_cmd_a_;
  if (fabsf(diff) <= max_delta || max_delta <= 0.0f) {
    current_cmd_a_ = target_signed;
  } else {
    current_cmd_a_ += (diff > 0.0f ? max_delta : -max_delta);
  }

  // Hold hill gently when dead-man squeezed but thumb throttle is at zero
  const float brake_a = (norm <= 0.02f && speed > 0.2f) ? (safe_hill_brake * 0.5f) : 0.0f;
  return {reverse_latched_ ? CART_DRIVE_REV : CART_DRIVE_FWD,
          CART_FAULT_NONE,
          reverse_latched_,
          current_cmd_a_,
          brake_a};
}

const char* FarmCartController::state_name(CartState s) {
  switch (s) {
    case CART_LOCKED: return "LOCKED";
    case CART_DRIVE_FWD: return "FWD";
    case CART_DRIVE_REV: return "REV";
    case CART_FAULT: return "FAULT";
  }
  return "UNKNOWN";
}

const char* FarmCartController::fault_name(CartFault f) {
  switch (f) {
    case CART_FAULT_NONE: return "NONE";
    case CART_FAULT_THROTTLE: return "THROTTLE";
    case CART_FAULT_TILT: return "TILT";
    case CART_FAULT_LOW_BATT: return "LOW_BATT";
    case CART_FAULT_START_HIGH: return "START_HIGH";
  }
  return "UNKNOWN";
}

size_t FarmCartController::format_telemetry(char* buf, size_t buf_len, uint32_t ms,
                                            const FarmCartInputs& in, const FarmCartOutputs& out,
                                            float wh_used) {
  if (!buf || buf_len < 32) return 0;
  char payload[200];
  int n = snprintf(payload, sizeof(payload),
                   "EFC,1,%lu,%s,%s,%s,%.1f,%.1f,%.1f,%.1f,%.1f,%.1f",
                   static_cast<unsigned long>(ms), state_name(out.state), fault_name(out.fault),
                   out.reverse_active ? "R" : "F", in.speed_kmh, out.motor_amps, out.brake_amps,
                   in.pack_v, in.tilt_deg, wh_used);
  if (n <= 0) return 0;
  uint8_t x = 0;
  for (int i = 0; i < n && payload[i] != '\0'; ++i) {
    x ^= static_cast<uint8_t>(payload[i]);
  }
  int written = snprintf(buf, buf_len, "$%s*%02X", payload, x);
  return written > 0 ? static_cast<size_t>(written) : 0;
}
