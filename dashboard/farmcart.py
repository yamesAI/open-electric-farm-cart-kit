# SPDX-License-Identifier: MIT
"""Parser for $EFC,1 Electric Farm Cart telemetry frames and sdg-impact-v1 summary."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, List, Optional


@dataclass(frozen=True)
class FarmCartFrame:
    ms: int
    state: str
    fault: str
    gear: str
    speed_kmh: float
    motor_a: float
    brake_a: float
    pack_v: float
    slope_deg: float
    wh_used: float


def xor_checksum(payload: str) -> str:
    acc = 0
    for ch in payload.encode("ascii"):
        acc ^= ch
    return f"{acc:02X}"


def parse_efc_line(line: str) -> Optional[FarmCartFrame]:
    raw = line.strip()
    if not raw.startswith("$EFC,1,") or "*" not in raw:
        return None
    body, given_cs = raw[1:].rsplit("*", 1)
    if len(given_cs) != 2 or xor_checksum(body) != given_cs.upper():
        return None
    parts = body.split(",")
    if len(parts) != 12:
        return None
    try:
        return FarmCartFrame(
            ms=int(parts[2]),
            state=parts[3],
            fault=parts[4],
            gear=parts[5],
            speed_kmh=float(parts[6]),
            motor_a=float(parts[7]),
            brake_a=float(parts[8]),
            pack_v=float(parts[9]),
            slope_deg=float(parts[10]),
            wh_used=float(parts[11]),
        )
    except ValueError:
        return None


class FarmCartSession:
    """Aggregates $EFC,1 hauling samples into sdg-impact-v1 (verified: false)."""

    def __init__(
        self,
        petrol_liters_per_hour_baseline: float = 0.55,
        petrol_kg_co2_per_liter: float = 2.31,
        sample_interval_s: float = 1.0,
    ) -> None:
        self.petrol_liters_per_hour_baseline = petrol_liters_per_hour_baseline
        self.petrol_kg_co2_per_liter = petrol_kg_co2_per_liter
        self.sample_interval_s = sample_interval_s
        self.frames: List[FarmCartFrame] = []

    def add_line(self, line: str) -> bool:
        frame = parse_efc_line(line)
        if frame is None:
            return False
        self.frames.append(frame)
        return True

    def sdg_summary(self) -> dict[str, Any]:
        if not self.frames:
            return {
                "schema": "sdg-impact-v1",
                "kit": "open-electric-farm-cart-kit",
                "verified": False,
                "source": "modeled_estimate",
                "sdgs": ["SDG2", "SDG7", "SDG8", "SDG13"],
                "active_hauling_hours": 0.0,
                "distance_km": 0.0,
                "energy_wh": 0.0,
                "petrol_avoided_l_est": 0.0,
                "co2_avoided_kg_est": 0.0,
                "assumptions": {
                    "baseline_petrol_l_per_hr": self.petrol_liters_per_hour_baseline,
                    "note": "Modeled estimate replacing a small 2-stroke gas mini-dumper; not a verified credit.",
                },
            }

        active_frames = [f for f in self.frames if f.state in ("FWD", "REV")]
        active_h = (len(active_frames) * self.sample_interval_s) / 3600.0
        dist_km = sum(f.speed_kmh * (self.sample_interval_s / 3600.0) for f in active_frames)
        energy_wh = max(f.wh_used for f in self.frames)
        petrol_l = active_h * self.petrol_liters_per_hour_baseline
        co2_kg = petrol_l * self.petrol_kg_co2_per_liter

        return {
            "schema": "sdg-impact-v1",
            "kit": "open-electric-farm-cart-kit",
            "verified": False,
            "source": "modeled_estimate",
            "sdgs": ["SDG2", "SDG7", "SDG8", "SDG13"],
            "active_hauling_hours": round(active_h, 3),
            "distance_km": round(dist_km, 3),
            "energy_wh": round(energy_wh, 1),
            "petrol_avoided_l_est": round(petrol_l, 3),
            "co2_avoided_kg_est": round(co2_kg, 3),
            "assumptions": {
                "baseline_petrol_l_per_hr": self.petrol_liters_per_hour_baseline,
                "note": "Modeled estimate replacing a small 2-stroke gas mini-dumper; not a verified credit.",
            },
        }
