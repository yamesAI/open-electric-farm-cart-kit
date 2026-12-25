# SPDX-License-Identifier: MIT
from farmcart import FarmCartSession, parse_efc_line, xor_checksum


def _make_line(ms: int, state: str = "FWD", speed: float = 4.5, wh: float = 120.0) -> str:
    body = f"EFC,1,{ms},{state},NONE,F,{speed:.1f},14.0,0.0,48.2,8.0,{wh:.1f}"
    return f"${body}*{xor_checksum(body)}"


def test_parse_valid_efc_line():
    f = parse_efc_line(_make_line(10000, "FWD", 5.0, 50.0))
    assert f is not None
    assert f.state == "FWD"
    assert f.speed_kmh == 5.0
    assert f.wh_used == 50.0


def test_reject_bad_checksum():
    bad = _make_line(10000)[:-2] + "00"
    if parse_efc_line(bad) is not None:
        bad = _make_line(10000)[:-2] + "FF"
    assert parse_efc_line(bad) is None


def test_sdg_summary_estimates_petrol_and_co2():
    sess = FarmCartSession(sample_interval_s=360.0)  # 6-min samples -> 10 samples = 1.0 active hour
    for i in range(10):
        assert sess.add_line(_make_line(i * 1000, "FWD", 4.0, 180.0))
    s = sess.sdg_summary()
    assert s["schema"] == "sdg-impact-v1"
    assert s["verified"] is False
    assert s["active_hauling_hours"] == 1.0
    assert s["distance_km"] == 4.0
    assert s["petrol_avoided_l_est"] == 0.55
    assert s["co2_avoided_kg_est"] > 1.2
