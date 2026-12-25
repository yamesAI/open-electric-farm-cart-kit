// SPDX-License-Identifier: MIT
// Drill/cut template for 6-8 mm HEAVY STEEL Torque Arm (DO NOT print structural torque arm in plastic!)
// Print in PLA/PETG strictly as a 1:1 paper/plastic tracing template for a local metal/welding shop.

axle_dia = 14.0;
axle_flat = 10.0;
arm_len = 85.0;
arm_w = 28.0;
plate_t = 6.0;
bolt_d = 8.4; // M8 anchor bolts

difference() {
  hull() {
    cylinder(h=plate_t, d=arm_w, $fn=48);
    translate([arm_len, 0, 0]) cylinder(h=plate_t, d=22, $fn=48);
  }
  // Double-D flat axle slot
  translate([0, 0, -1]) intersection() {
    cylinder(h=plate_t+2, d=axle_dia, $fn=48);
    cube([axle_dia+2, axle_flat, plate_t+4], center=true);
  }
  // Fork anchor bolt holes
  for (x = [48, 75]) {
    translate([x, 0, -1]) cylinder(h=plate_t+2, d=bolt_d, $fn=28);
  }
}
