// SPDX-License-Identifier: MIT
// Under-Tray Quick-Swap 48 V Battery Box Rail Clamp (PETG/ASA)

tube_dia = 28.0;
clamp_w = 30.0;
thick = 5.0;

difference() {
  union() {
    cylinder(h=clamp_w, d=tube_dia + 2*thick, $fn=48);
    translate([0, -tube_dia/2 - 14, 0]) cube([22, 24, clamp_w]);
  }
  translate([0, 0, -1]) cylinder(h=clamp_w+2, d=tube_dia, $fn=48);
  translate([12, -tube_dia/2 - 8, clamp_w/2]) rotate([0, 90, 0])
    cylinder(h=30, d=6.4, center=true, $fn=24);
}
