// SPDX-License-Identifier: MIT
// Handlebar Display & Dead-Man Switch Rain Shroud (PETG or ASA outdoor print)

bar_dia = 25.4;
width = 58;
wall = 3.2;

difference() {
  union() {
    cylinder(h=width, d=bar_dia + 2*wall, $fn=48);
    translate([bar_dia/2, -16, 0]) cube([24, 32, width]);
  }
  translate([0, 0, -1]) cylinder(h=width+2, d=bar_dia, $fn=48);
  translate([-bar_dia, -2, -1]) cube([bar_dia, 4, width+2]);
  translate([bar_dia/2 + 4, -12, 4]) cube([22, 24, width - 8]);
}
