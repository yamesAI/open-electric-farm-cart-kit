// SPDX-License-Identifier: MIT
// Arduino entrypoint for ESP32 / Raspberry Pi Pico 2 (excluded during native unit tests).
#ifndef UNIT_TEST

#include <Arduino.h>
#if defined(ARDUINO_ARCH_ESP32)
  #include <esp_task_wdt.h>
#endif

#include "config.h"
#include "farmcart_core.h"

static const FarmCartConfig kCfg = {
    WALK_SPEED_CAP_KMH, REVERSE_SPEED_CAP_KMH, GEAR_SHIFT_MAX_KMH,
    MAX_MOTOR_AMPS,     HILL_HOLD_BRAKE_AMPS,  RAMP_AMPS_PER_S,
    MAX_TILT_DEG,       MIN_PACK_V,            MAX_REGEN_V,
};

static FarmCartController g_ctrl(kCfg);
static uint32_t g_last_ms = 0;

void setup() {
  Serial.begin(TELEM_BAUD);
#if defined(ARDUINO_ARCH_ESP32)
  {
    esp_task_wdt_config_t wdt = {
      .timeout_ms = 5000,
      .idle_core_mask = 0,
      .trigger_panic = true,
    };
    if (esp_task_wdt_reconfigure(&wdt) != ESP_OK) esp_task_wdt_init(&wdt);
    esp_task_wdt_add(nullptr);
  }
#elif defined(ARDUINO_ARCH_RP2040)
  rp2040.wdt_begin(5000);
#endif
  g_last_ms = millis();
}

void loop() {
#if defined(ARDUINO_ARCH_ESP32)
  esp_task_wdt_reset();
#elif defined(ARDUINO_ARCH_RP2040)
  rp2040.wdt_reset();
#endif
  const uint32_t now = millis();
  if (now - g_last_ms < 100) return;
  const float dt_s = (now - g_last_ms) / 1000.0f;
  g_last_ms = now;

  // Safe idle default until board pins/VESC UART are connected per docs/WIRING.md
  FarmCartInputs in = {false, false, THROTTLE_IDLE_V, 0.0f, 48.0f, 0.0f, dt_s};
  FarmCartOutputs out = g_ctrl.step(in);

  static uint32_t last_log = 0;
  if (now - last_log >= 1000) {
    last_log = now;
    char line[220];
    if (FarmCartController::format_telemetry(line, sizeof(line), now, in, out, 0.0f) > 0) {
      Serial.println(line);
    }
  }
}

#endif
