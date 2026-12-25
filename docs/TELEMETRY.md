# Open Telemetry & SDG Impact Schema (`docs/TELEMETRY.md`)

`$EFC,1` (Electric Farm Cart v1) serial/CSV frame format:

```text
$EFC,1,<ms>,<state>,<fault>,<gear>,<speed_kmh>,<motor_a>,<brake_a>,<pack_v>,<slope_deg>,<wh_used>*<xor_hex>
```

Outputs open `sdg-impact-v1` JSON via [`dashboard/farmcart.py`](../dashboard/farmcart.py) (`verified: false`, `source: "modeled_estimate"`): tracks hauling distance (`km`), energy used (`Wh`), estimated 2-stroke gas mini-dumper fuel & CO₂ avoided (`SDG 7`, `SDG 13`), and heavy manual hauling hours assisted (`SDG 2`, `SDG 8`).
