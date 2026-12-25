// SPDX-License-Identifier: MIT
// Portable C++11 fail-safe controller for Open 48 V Electric Farm Cart Kit.
#pragma once

#include <stddef.h>
#include <stdint.h>

enum CartState {
  CART_LOCKED = 0,     // Dead-man lever released -> hill-hold brake active
  CART_DRIVE_FWD = 1,  // Active forward walking drive (<= 6 km/h)
  CART_DRIVE_REV = 2,  // Active reverse walking drive (<= 2.5 km/h)
  CART_FAULT = 3       // Safety lockout (throttle fault, tip-over, low battery)
};

enum CartFault {
  CART_FAULT_NONE = 0,
  CART_FAULT_THROTTLE = 1,
  CART_FAULT_TILT = 2,
  CART_FAULT_LOW_BATT = 3,
  CART_FAULT_START_HIGH = 4  // Throttle held while squeezing dead-man (anti-lunge!)
};

struct FarmCartConfig {
  float walk_speed_cap_kmh;
  float reverse_speed_cap_kmh;
  float gear_shift_max_kmh;
  float max_motor_amps;
  float hill_hold_brake_amps;
  float ramp_amps_per_s;
  float max_tilt_deg;
  float min_pack_v;
  float max_regen_v;
};

struct FarmCartInputs {
  bool deadman_squeezed;  // Must be true to drive; false => instant stop + hill-hold
  bool reverse_switch;    // Operator gear switch
  float throttle_v;       // Raw Hall throttle voltage (0..3.3 V)
  float speed_kmh;        // Wheel speed magnitude (>= 0)
  float pack_v;           // 48 V battery voltage
  float tilt_deg;         // Absolute cart roll/pitch tilt angle (deg)
  float dt_s;             // Step time in seconds
};

struct FarmCartOutputs {
  CartState state;
  CartFault fault;
  bool reverse_active;
  float motor_amps;       // Signed: + forward, - reverse, 0 stopped
  float brake_amps;       // Active VESC hill-hold / regen brake current (>= 0)
};

class FarmCartController {
 public:
  explicit FarmCartController(const FarmCartConfig& cfg);
  FarmCartOutputs step(const FarmCartInputs& in);

  static const char* state_name(CartState s);
  static const char* fault_name(CartFault f);
  static size_t format_telemetry(char* buf, size_t buf_len, uint32_t ms,
                                 const FarmCartInputs& in, const FarmCartOutputs& out,
                                 float wh_used);

 private:
  FarmCartConfig cfg_;
  bool reverse_latched_;
  bool prev_deadman_;
  bool start_high_latched_;
  float current_cmd_a_;
};
