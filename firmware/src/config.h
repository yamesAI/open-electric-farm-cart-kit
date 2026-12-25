// SPDX-License-Identifier: MIT
// Safety & speed limits for Open 48 V Electric Farm & Permaculture Cart Kit
#pragma once

#define TELEM_BAUD 115200
#define WALK_SPEED_CAP_KMH 6.0f       // Hard forward walking speed cap
#define REVERSE_SPEED_CAP_KMH 2.5f    // Hard reverse walking speed cap
#define GEAR_SHIFT_MAX_KMH 0.5f       // Only switch FWD/REV when stopped
#define MAX_MOTOR_AMPS 30.0f          // Peak hub motor phase current
#define HILL_HOLD_BRAKE_AMPS 16.0f    // Active electromagnetic brake on release
#define RAMP_AMPS_PER_S 18.0f         // Smooth torque ramp to prevent jerky starts
#define MAX_TILT_DEG 35.0f            // Tip-over cutoff threshold
#define MIN_PACK_V 39.0f              // 13S Li-ion low-voltage cutoff
#define MAX_REGEN_V 54.2f             // Avoid BMS over-voltage trip on full pack
#define THROTTLE_MIN_VALID_V 0.30f    // Below => disconnected/shorted throttle fault
#define THROTTLE_MAX_VALID_V 3.25f    // Above => shorted-high throttle fault
#define THROTTLE_IDLE_V 0.85f
#define THROTTLE_FULL_V 2.95f
