// Corner storage wall: voice booth | gear cabinet | hidden litter + shelves.
// Built as a flat-pack: everything is cut, finished and pre-assembled into panels at home,
// driven to the apartment, and put together there with a drill/driver.
// Axes (inches): x = left-to-right facing the unit, y = up from the floor, z = depth, 0 at the BACK wall.
// The left end (x = 0) and the back (z = 0) are against the room walls.

// ---- the numbers still to be confirmed: change here and everything follows ----
// NOTE: the step text below quotes measurements for H = 84 and BW = 36. If either changes, re-check the text.
const H = 84;       // overall height. TBD: measure the apartment ceiling (needs H + 12" for the vent ducts on top)
const BW = 36;      // booth outside width. TBD: tape-out test for sitting room. Gear cabinet gets the rest.
const PW = 4.5;     // anchor post between the tower cabinet and the rower cabinet
const GR = BW + 15 + PW + 21.75; // right edge of the gym section: tower cabinet 15", post 4 1/2", rower cabinet 21 3/4"
const X2 = GR;      // where the litter/shelf unit starts
const XR = X2 + 23.875; // right end: 101 1/8" overall, inside the 103" available
const D = 48;       // overall depth

const FL = 2.25;            // booth floor surface (2x4 sleepers on the flat + 3/4" deck)
const WT = H - 4;           // top of booth walls (ceiling frame 3 1/2" + skin above)
const STUD = WT - FL - 3;   // stud length between plates
const OUT = WT - FL;        // outer skin height
const INN = OUT - 0.5;      // inner skin height (tucks under the inner ceiling skin)
const O = 0.4375;           // 7/16" OSB on the faces nobody sees

// Step numbers. S = made or first fitted at home; A = installed at the apartment.
const S = { gear: 4, unit: 5, door: 6, floor: 8, frames: 9, skins: 10, ceil: 11, insul: 12, clad: 13, test: 14 };
const A = { floor: 16, walls: 17, ceil: 18, inner: 19, door: 20, services: 21, desk: 22, gear: 23, unit: 24, join: 25, doors: 26 };

const parts = [];
let unit = 'Voice booth', asm = null; // asm = the labelled, pre-built panel a part travels in
const add = (step, at, name, mat, size, pos) => parts.push({ name, mat, size, pos, step, at, group: unit, asm });
const ref = (step, at, name, note, color, size, pos) => parts.push({ name, ref: true, note, color, size, pos, step, at, group: unit, asm });

// ---------- VOICE BOOTH (x 0..BW) ----------
asm = 'Panel F: floor platform';
for (const z of [0, 11.125, 22.25, 33.375, 44.5]) add(S.floor, A.floor, 'Floor sleeper', '2x4', [BW, 1.5, 3.5], [0, 0, z]);
add(S.floor, A.floor, 'Booth floor deck', 'ply3/4', [BW, 0.75, D], [0, 1.5, 0]);

asm = 'Panel A: back wall';
for (const y of [FL, WT - 1.5]) add(S.frames, A.walls, 'Long wall plate', '2x4', [BW, 1.5, 3.5], [0, y, 0.5]);
// studs at 1" and 33 1/2" take the side-wall joining screws; 4 1/2" and 30" back the edges of the inner skin
for (const x of [1, 4.5, BW / 2 - 0.75, BW - 6, BW - 2.5]) add(S.frames, A.walls, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 0.5]);
add(S.skins, A.walls, 'Back wall outer skin', 'osb7/16', [BW, OUT, O], [0, FL, 0.5 - O]);

for (const [name, x, skinX] of [['Panel B: left wall', 0.5, 0.5 - O], ['Panel C: right wall', BW - 4, BW - 0.5]]) {
  asm = name;
  for (const y of [FL, WT - 1.5]) add(S.frames, A.walls, 'Side wall plate', '2x4', [3.5, 1.5, 39.75], [x, y, 4]);
  for (const z of [4, 23.125, 42.25]) add(S.frames, A.walls, 'Wall stud', '2x4', [3.5, STUD, 1.5], [x, FL + 1.5, z]);
  add(S.skins, A.walls, 'Side wall outer skin', 'osb7/16', [O, OUT, 39.75], [skinX, FL, 4]);
}

asm = 'Panel D: front frame';
add(S.frames, A.walls, 'Long wall plate', '2x4', [BW, 1.5, 3.5], [0, WT - 1.5, 43.75]);
for (const x of [0, BW - 4.5]) add(S.frames, A.walls, 'Door-side bottom plate', '2x4', [4.5, 1.5, 3.5], [x, FL, 43.75]);
for (const x of [0, 3, BW - 4.5, BW - 3, BW - 1.5]) add(S.frames, A.walls, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 43.75]);
for (const x of [0, BW - 4.5]) add(S.skins, A.walls, 'Booth face stile', 'birch3/4', [4.5, OUT, 0.75], [x, FL, 47.25]);
add(S.skins, A.walls, 'Booth anchor strip', 'birch3/4', [4.5, OUT, 0.75], [BW - 4.5, FL, D]); // doubles the right stile for the band rail
add(S.skins, A.walls, 'Booth face header', 'birch3/4', [BW - 9, 1.5, 0.75], [4.5, WT - 1.5, 47.25]);

asm = 'Panel E: ceiling';
for (const z of [0, 46.5]) add(S.ceil, A.ceil, 'Ceiling rim', '2x4', [BW, 3.5, 1.5], [0, WT, z]);
for (let i = 0; i < 4; i++) add(S.ceil, A.ceil, 'Ceiling joist', '2x4', [1.5, 3.5, 45], [i * (BW - 1.5) / 3, WT, 1.5]);
add(S.ceil, A.ceil, 'Ceiling top skin', 'osb7/16', [BW, O, 47.875], [0, WT + 3.5, 0.125]);

asm = null; // loose, labelled parts
add(S.test, A.inner, 'Ceiling inner skin', 'ply1/2', [BW - 8, 0.5, 39.75], [4, WT - 0.5, 4]);
add(S.test, A.inner, 'Back wall inner skin', 'ply1/2', [BW - 8, INN, 0.5], [4, FL, 4]);
for (const x of [4, BW - 4.5]) add(S.test, A.inner, 'Side wall inner skin', 'ply1/2', [0.5, INN, 39.25], [x, FL, 4.5]);

for (const x of [4.5, BW - 5.25]) add(S.test, A.door, 'Door stop, side', '1x2', [0.75, OUT - 1.5, 1.5], [x, FL, 45]);
add(S.test, A.door, 'Door stop, top', '1x2', [BW - 10.5, 0.75, 1.5], [5.25, WT - 2.25, 45]);
asm = 'Panel G: booth door';
add(S.door, A.door, 'Booth door inner layer', 'ply3/4', [BW - 9.25, OUT - 1.75, 0.75], [4.625, FL + 0.125, 46.5]);
add(S.door, A.door, 'Booth door outer layer', 'birch3/4', [BW - 9.25, OUT - 1.75, 0.75], [4.625, FL + 0.125, 47.25]);
ref(S.door, A.door, 'Door window', 'Cutout 10" x 14" through both door layers, 1/4" acrylic pane on each face', '#9cc4d8', [10, 14, 2.6], [BW / 2 - 5, 54, 46.4]);
asm = null;

ref(S.ceil, A.services, 'Air intake port', '4" hole through the ceiling panel, insulated flex duct above', '#444', [4, 6.5, 4], [BW / 2 - 2, WT - 1.5, 8]);
ref(S.ceil, A.services, 'Air exhaust port', '4" hole through the ceiling panel to the inline fan', '#444', [4, 6.5, 4], [BW / 2 - 2, WT - 1.5, 36]);
ref(S.insul, A.services, 'Cable port', '2" hole through the right wall into the gear cabinet, just above the sitting desk. TBD: move to suit the outlet', '#444', [5.5, 2.5, 2.5], [BW - 5, 33, 8]);

// Desk heights are measured from the BOOTH floor (2 1/4" above the room floor): 29" sitting, 42" standing.
for (const y of [FL + 26.75, FL + 39.75]) for (const x of [4.5, BW - 5.25]) add(S.test, A.desk, 'Desk cleat', '1x2', [0.75, 1.5, 14], [x, y, 4.5]);
add(S.test, A.desk, 'Booth desk', 'birch3/4', [BW - 9, 0.75, 14], [4.5, FL + 28.25, 4.5]);

// ---------- GEAR CABINETS (x BW..GR): tower cabinet | anchor post | rower cabinet ----------
// Two separate boxes with a solid post sandwiched between them. The post and the booth's right stile each carry a
// band anchor rail, 19 1/2" apart, either side of the narrow tower door.
// The boxes are 49 1/4" deep, 1 1/4" proud of their neighbours: the 47" deep tower needs it, and the sides use a full 48" sheet width.
unit = 'Gear cabinet';
const GX = BW + 0.75;       // inside face of the tower cabinet's left side
const TB = 13.5;            // tower bay width: 10 1/2" tray floor + two 3/4" lips + two 3/4" slides
const PX = GX + TB + 0.75;  // left face of the anchor post
const RL = PX + PW;         // left face of the rower cabinet
const RX = RL + 0.75, RW = GR - 0.75 - RX; // rower bay, 20 1/4" clear
const GF = 48.5;            // front edge of the sides; doors sit in front of this
const SH = 66;              // underside of the fixed shelves (tower on its tray tops out at 63 3/4")
// the backs cover the back edges of everything, so they screw straight into them
add(S.gear, A.gear, 'Tower cabinet back', 'birch1/2', [PX - BW, H, 0.5], [BW, 0, 0]);
add(S.gear, A.gear, 'Rower cabinet back', 'birch1/2', [GR - RL, H, 0.5], [RL, 0, 0]);
for (const x of [BW, PX - 0.75, RL, GR - 0.75]) add(S.gear, A.gear, 'Gear cabinet side', 'ply3/4', [0.75, H, 48], [x, 0, 0.5]);
add(S.gear, A.gear, 'Tower cabinet top', 'ply3/4', [TB, 0.75, 48], [GX, H - 0.75, 0.5]);
add(S.gear, A.gear, 'Tower cabinet shelf', 'birch3/4', [TB, 0.75, 48], [GX, SH, 0.5]);
add(S.gear, A.gear, 'Tower bay floor', 'ply3/4', [TB, 0.75, 48], [GX, 0, 0.5]);
// rower cabinet: no floor (the rower rolls in on its own wheels), a fixed shelf and two shelves on pins above it
add(S.gear, A.gear, 'Rower cabinet top', 'ply3/4', [RW, 0.75, 48], [RX, H - 0.75, 0.5]);
add(S.gear, A.gear, 'Rower cabinet shelf', 'birch3/4', [RW, 0.75, 48], [RX, SH, 0.5]);
for (const y of [44, 55]) add(S.gear, A.gear, 'Adjustable shelf', 'birch3/4', [RW - 0.125, 0.75, 24], [RX + 0.0625, y, 22.5]);
// tower tray, pre-built: floor + two side lips that carry the slides + thin end lips
asm = 'Tower tray';
add(S.gear, A.gear, 'Tray floor', 'ply3/4', [10.5, 0.75, 47.25], [GX + 1.5, 1, 0.875]);
for (const x of [GX + 0.75, GX + 12]) add(S.gear, A.gear, 'Tray side lip', 'ply3/4', [0.75, 3.5, 47.25], [x, 1, 0.875]);
for (const z of [0.625, 48.125]) add(S.gear, A.gear, 'Tray end lip', 'ply1/4', [12, 3.5, 0.25], [GX + 0.75, 1, z]);
asm = null;
for (const x of [GX, GX + 12.75]) ref(S.gear, A.gear, 'Drawer slide', '44" heavy-duty full-extension slide, 3/4" thick, centred 2 3/4" above the room floor', '#8d949a', [0.75, 2, 44], [x, 1.75, 2.5]);
ref(A.doors, null, 'Pull-up tower (collapsed)', 'Your tower: 10" wide x 47" deep x 62" tall, 30 to 40 lb, standing on the tray', '#6f7f8f', [10, 62, 47], [GX + 1.75, 1.75, 1]);
// doors: each covers its own cabinet, 1/8" clear of the booth stile, the post and the shelf unit
add(S.gear, A.doors, 'Tower bay door', 'birch3/4', [PX - 0.0625 - (BW + 0.125), H - 0.625, 0.75], [BW + 0.125, 0.5, GF]);
add(S.gear, A.doors, 'Rower bay door', 'birch3/4', [GR - 0.125 - (RL + 0.125), H - 0.625, 0.75], [RL + 0.125, 0.5, GF]);
// Anchor post: three 2x4s glued into a solid 4 1/2" x 3 1/2" post with a doubled birch face, screwed to from inside both cabinets.
asm = 'Anchor post';
for (const x of [PX, PX + 1.5, PX + 3]) add(S.gear, A.gear, 'Anchor post stud', '2x4', [1.5, H, 3.5], [x, 0, GF - 3.5]);
for (const z of [GF, GF + 0.75]) add(S.gear, A.gear, 'Anchor post face', 'birch3/4', [PW, H, 0.75], [PX, 0, z]);
asm = 'Rear spacer'; // same pack-out at the back, so the two cabinets are tied front and back
for (const x of [PX, PX + 1.5, PX + 3]) add(S.gear, A.gear, 'Rear spacer stud', '2x4', [1.5, H, 3.5], [x, 0, 0]);
asm = null;
// ponytail: the 4 1/2" slot between the cabinets is open at the top (84" up, out of sight); add a cap strip if dust matters
// ponytail: rails drawn 2" x 72" from 8" up, centred on the middle stud; real size and hole pattern TBD
ref(A.doors, null, 'Band anchor rail', 'Muscle-Kik wall anchor rail on the anchor post, 19 1/2" centre to centre from the other. TBD: confirm its length, width and hole spacing', '#1f1f1f', [2, 72, 1.25], [PX + 1.25, 8, GF + 1.5]);
unit = 'Voice booth';
ref(A.doors, null, 'Band anchor rail', 'Muscle-Kik wall anchor rail on the right-hand booth stile. TBD: confirm its length, width and hole spacing', '#1f1f1f', [2, 72, 1.25], [BW - 3.25, 8, D + 0.75]);

// ---------- LITTER + SHELF UNIT (x X2..XR), opens toward the right end ----------
unit = 'Litter + shelf unit';
const UD = XR - X2; // 23 7/8"
const UH = 52;      // this unit stops at 52": there is a wall thermostat above it
// the spine (the unit's back, against the gear cabinet) covers the edges of everything else
add(S.unit, A.unit, 'Shelf unit spine', 'birch1/2', [0.5, UH, D], [X2, 0, 0]);
add(S.unit, A.unit, 'Shelf unit back end panel', 'ply3/4', [UD - 0.5, UH, 0.75], [X2 + 0.5, 0, 0]);
add(S.unit, A.unit, 'Shelf unit front end panel', 'birch3/4', [UD - 0.5, UH, 0.75], [X2 + 0.5, 0, 47.25]);
add(S.unit, A.unit, 'Shelf unit top', 'birch3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, UH - 0.75, 0.75]); // visible at this height, so birch
add(S.unit, A.unit, 'Litter bay floor', 'ply3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, 0, 0.75]);
const LC = 38.625; // underside of the one shelf above the litter bay; the doors run right up to it
add(S.unit, A.unit, 'Litter bay ceiling', 'birch3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, LC, 0.75]); // this is the open shelf
add(S.unit, A.unit, 'Shelf divider', 'birch3/4', [UD - 0.5, UH - 0.75 - (LC + 0.75), 0.75], [X2 + 0.5, LC + 0.75, 23.625]); // props the top mid-span
for (const z of [0.875, 24.0625]) add(S.unit, A.doors, 'Litter bay door', 'birch3/4', [0.75, LC - 1, 23.0625], [XR - 0.75, 0.875, z]);
ref(S.unit, A.doors, 'Cat entry', 'Cutout 8" wide x 9" tall in the rear litter door, 2" up from its bottom edge', '#333', [1.8, 9, 8], [XR - 0.825, 2.875, 8]);
// Litter box on a pull-out tray in the front part of the bay. It slides out toward the open (right) end on 20" slides:
// one slide on the front end panel, the other on a rail screwed to the bay floor. The rear 18 3/4" stays a landing for the cats.
add(S.unit, A.unit, 'Litter tray rail', 'ply3/4', [22, 3.5, 0.75], [X2 + 0.5, 0.75, 19.5]);
asm = 'Litter tray';
const TX = XR - 1 - 20; // tray sits 1/4" behind the doors
add(S.unit, A.unit, 'Litter tray floor', 'ply3/4', [20, 0.75, 24.5], [TX, 1, 21.5]);
for (const z of [20.75, 46]) add(S.unit, A.unit, 'Litter tray side lip', 'ply3/4', [20, 3, 0.75], [TX, 1, z]);
for (const x of [TX, TX + 19.25]) add(S.unit, A.unit, 'Litter tray end lip', 'ply3/4', [0.75, 2.25, 24.5], [x, 1.75, 21.5]);
asm = null;
for (const z of [20.25, 46.75]) ref(S.unit, A.unit, 'Drawer slide', '20" full-extension side-mount slide, 1/2" thick', '#8d949a', [20, 1.8, 0.5], [TX, 1.6, z]);
ref(A.doors, null, 'Litter box', 'Your 16" x 24" box on the pull-out tray. The tray is 18 1/2" x 24 1/2" inside its lips; the bay is 37 7/8" tall inside', '#8fa3ad', [16, 8, 24], [TX + 2, 1.75, 21.75]);

// Hidden drawer: the open shelf has an apron under the top on both halves. The rear one is fixed; the front one is the
// face of a shallow drawer on wooden runners, held shut by a magnetic child-safety lock and pushed out by a spring latch.
add(S.unit, A.unit, 'Shelf apron', 'birch3/4', [0.75, 3.75, 22.875], [XR - 0.75, UH - 4.5, 0.75]);
for (const z of [24.375, 45.75]) add(S.unit, A.unit, 'Hidden drawer runner', '1x2', [21, 0.75, 1.5], [XR - 21.75, UH - 4.5, z]);
asm = 'Hidden drawer';
add(S.unit, A.unit, 'Hidden drawer face', 'birch3/4', [0.75, 3.75, 22.75], [XR - 0.75, UH - 4.5625, 24.4375]);
add(S.unit, A.unit, 'Hidden drawer bottom', 'ply1/2', [21, 0.5, 22.5], [XR - 21.75, UH - 3.75, 24.5625]);
for (const z of [24.5625, 46.5625]) add(S.unit, A.unit, 'Hidden drawer side', 'ply1/2', [21, 2.25, 0.5], [XR - 21.75, UH - 3.25, z]);
for (const x of [XR - 21.75, XR - 1.25]) add(S.unit, A.unit, 'Hidden drawer end', 'ply1/2', [0.5, 2.25, 21.5], [x, UH - 3.25, 25.0625]);
asm = null;

// ---------- SLAT PANELS on every face that looks into the room (bought panels, cut to size) ----------
// Oak acoustic slat panels on black felt (likely from Costco). Sized here as 25.2" wide x 0.78" thick in 47.24" pieces,
// the size of the Slatpanel product first looked at. TBD: re-check against the panels actually bought. Screwed through the felt into the plywood behind,
// so hooks and small shelves can be screwed on anywhere between slats. Kept back from hinge edges so doors can swing.
const SL = 0.78, OAK = '#d9bf93', FELT = '#1d1d1d';
const slat = (at, what, size, pos) => { ref(S.clad, at, 'Slat panel', 'Oak acoustic slat panel on black felt, 0.78" thick: ' + what, FELT, size, pos); parts[parts.length - 1].slats = OAK; };
unit = 'Voice booth';
slat(A.walls, 'left booth stile, 3 1/2" x 77 3/4" (stops 1" short of the door for the hinges)', [3.5, OUT, SL], [0, FL, D]);
slat(A.door, 'booth door, 24" x 76", 1" in from the hinge edge', [24, OUT - 1.75, SL], [5.625, FL + 0.125, D]);
slat(A.walls, 'above the booth door, 27" x 1 1/2", on the birch header', [BW - 9, 1.5, SL], [4.5, WT - 1.5, D]);
slat(A.ceil, 'booth ceiling edge, 36" x 4", on the front of Panel E', [BW, H - WT, SL], [0, WT, D]);
unit = 'Gear cabinet';
slat(A.doors, 'tower door, 13 13/16" x 83 3/8", 1" in from the hinge edge', [PX - 0.0625 - (BW + 1.125), H - 0.625, SL], [BW + 1.125, 0.5, GF + 0.75]);
slat(A.doors, 'rower door, 20 3/4" x 83 3/8", 3/4" in from the hinge edge', [GR - 0.875 - (RL + 0.125), H - 0.625, SL], [RL + 0.125, 0.5, GF + 0.75]);
unit = 'Litter + shelf unit';
slat(A.unit, 'shelf-unit front, 23 7/8" x 52"', [UD, UH, SL], [X2, 0, D]);
unit = 'Gear cabinet'; // its right side shows above the low shelf unit
slat(A.gear, 'rower cabinet right side above the shelf unit, 47" x 32"', [SL, H - UH, 47], [GR, UH, 0.5]);
unit = 'Litter + shelf unit';
slat(A.doors, 'rear litter door, 22 13/16" x 37 5/8", 1/4" in from the hinge edge', [SL, LC - 1, 22.8125], [XR, 0.875, 1.125]);
slat(A.doors, 'front litter door, 22 13/16" x 37 5/8", 1/4" in from the hinge edge', [SL, LC - 1, 22.8125], [XR, 0.875, 24.0625]);

// The gear cabinet is 1 1/4" deeper than its neighbours, so the booth and shelf unit stand 1 1/4" further
// off the long wall. Nothing is recut and all three fronts finish in one plane.
const GO = GF + 0.75 - D;
for (const p of parts) if (p.group !== 'Gear cabinet') p.pos[2] += GO;

const HOME = 'Part 1: at home. Cut, finish and pre-build', APT = 'Part 2: at the apartment. Assemble';
// What opens when you click it in the 3D view. Hinges are [x, z] of the pivot (final positions, after the shift above).
const moves = {
  boothDoor: { hinge: [4.625, D + GO], deg: -90 },
  towerDoor: { hinge: [BW + 0.125, GF + 0.75], deg: -90 },
  rowerDoor: { hinge: [GR - 0.125, GF + 0.75], deg: 90 },
  towerTray: { slide: [0, 0, 44], needs: 'towerDoor' },
  litterRear: { hinge: [XR, 0.875 + GO], deg: 90 },
  litterFront: { hinge: [XR, 47.125 + GO], deg: -90 },
  litterTray: { slide: [20, 0, 0], needs: 'litterFront' }, // ponytail: really needs both litter doors open; one `needs` is enough to show it
  hiddenDrawer: { slide: [14, 0, 0] },
};
const mv = (key, test) => parts.forEach(p => { if (test(p)) p.move = key; });
const note = text => p => (p.note || '').includes(text);
mv('boothDoor', p => p.asm === 'Panel G: booth door' || note(': booth door,')(p));
mv('towerDoor', p => p.name === 'Tower bay door' || note(': tower door,')(p));
mv('rowerDoor', p => p.name === 'Rower bay door' || note(': rower door,')(p));
mv('towerTray', p => p.asm === 'Tower tray' || p.name === 'Pull-up tower (collapsed)');
mv('litterRear', p => (p.name === 'Litter bay door' && p.pos[2] < 10) || p.name === 'Cat entry' || note('rear litter door')(p));
mv('litterFront', p => (p.name === 'Litter bay door' && p.pos[2] > 10) || note('front litter door')(p));
mv('litterTray', p => p.asm === 'Litter tray' || p.name === 'Litter box');
mv('hiddenDrawer', p => p.asm === 'Hidden drawer');
for (const p of parts) if (p.name === 'Drawer slide') p.opens = p.group === 'Gear cabinet' ? 'towerTray' : 'litterTray'; // clicking a slide pulls its tray

globalThis.PROJECT = {
  moves,
  name: 'Studio Wall: Booth, Gear Cabinet, Litter + Shelves',
  description: 'Corner unit, 101 1/8 in long x 50 in deep x 7 ft tall, in light birch with wood slat acoustic panels on every face that looks into the room. Left: insulated voice booth with a sealed door. Middle: a narrow gym cabinet with a pull-out tray for the collapsed pull-up tower, and a second cabinet with a floor-level bay for the folded rower and adjustable shelves above. Two band anchor rails stand 19 1/2 in apart either side of the narrow tower door: one on the reinforced right-hand booth stile, one on a solid post between the two gym cabinets. Right: hidden litter bay behind tall doors with the litter box on a pull-out tray and one open shelf above, facing the right end, with a hidden drawer under the top that opens with a magnetic key; this unit is only 52 in tall, to stay below a wall thermostat. It is a flat-pack: everything is cut, finished, pre-built into labelled panels and test-assembled at home, then driven to the apartment and put together with a drill/driver. Nothing is glued between panels or fastened to the walls, so it comes apart the same way.',
  parts,
  walls: ['back', 'left'], // room walls it stands against, drawn in the Realistic 3D style
  steps: [
    // ============================== PART 1: AT HOME ==============================
    { phase: HOME, title: 'Confirm the numbers and the move', tools: ['Tape measure', 'Painter\'s tape', 'Notepad'],
      text: 'Everything is cut to these numbers, so settle them before buying wood. Do this at the apartment.',
      do: [
        `Measure floor to ceiling in the corner, in three places. You need at least 96": the unit is 84" tall and the duct and fan on top of the booth need about 12" more.`,
        `Tape the booth interior on the floor: 27" wide by 39 1/4" deep. Put your chair and mic stand inside the tape and sit, stand and turn around. Tape the door swing too: the door is 26 3/4" wide and opens outward toward the side wall.`,
        `Tape the full footprint: 101 1/8" along the long wall by 50" out from it, plus the baseboard thickness and 1/4". Check nothing is in the way (vents, radiators, window trim, switches).`,
        `Find the outlets on both walls inside the footprint and write down each one's distance from the corner and height. The booth's cable port and the cord route depend on this.`,
        `Measure the baseboard thickness. Every unit sits that far off the wall, so the real footprint is that much bigger.`,
        `Measure the route in: every doorway width and height, stair turns, elevator depth. The largest pieces are the four gear cabinet sides (84" x 48" x 3/4") and the booth wall panels (up to 39 3/4" x 77 3/4" x 4", about 70 to 90 lb).`,
        `Book the vehicle: you need a flat cargo space at least 7 ft x 4 ft (pickup, cargo van or rented trailer).`,
      ],
      check: ['Ceiling is 96" or more.', 'You are happy with the taped booth size, sitting and standing.', 'An 84" x 48" panel can make every turn on the way in.', 'The thermostat is more than 52" above the floor, and you know how far it is from the corner.'],
      tip: 'If the height or booth width has to change, tell me before cutting and I will regenerate the plans. Standing headroom in the booth is about 75" once the 2" ceiling panel is up.' },

    { phase: HOME, title: 'Buy, check and stage the materials', tools: ['Buy List', 'Tape measure', 'Straightedge'],
      text: 'Use the Buy List page. Buying it all at once lets the wood settle to your shop before you cut.',
      do: [
        `Pick 2x4s by sighting down each one: reject any with a twist, a bow over 1/4" or loose knots. Buy two more than the list as spares.`,
        `Check each plywood sheet is flat and the birch faces are free of patches and dents. The birch faces are the ones the room sees.`,
        `Have the store cut nothing: you need full sheets for the 84" parts.`,
        `Stack sheets flat on three 2x4s laid across the floor, birch faces together. Stand nothing on edge for more than a day.`,
        `Leave everything in the shop for 48 hours before cutting.`,
        `Sort the hardware into one box per group on the Buy List so nothing gets used for the wrong job.`,
      ],
      check: ['Every line on the Buy List is ticked.', 'Sheets are stacked flat and off the floor.'] },

    { phase: HOME, title: 'Cut every part and label it', tools: ['Table saw', 'Circular saw with a straightedge guide', 'Miter saw', 'Tape measure', 'Square', 'Painter\'s tape and marker'],
      text: 'Follow the Cut List and the cutting diagrams, one material at a time. Every part gets a name label the moment it is cut.',
      do: [
        `Set up two sawhorses with a sheet of rigid foam or sacrificial 2x4s on top so a full plywood sheet is supported on both sides of every cut.`,
        `Break each sheet down with the circular saw and straightedge, cutting each part 1/4" oversize. Several parts are a full 48" wide and keep both factory edges (the shelf-unit spine, the gear cabinet sides, tops, shelves and tower bay floor), so check the diagram before the first cut on each sheet.`,
        `Trim every plywood part to its exact size on the table saw. Cut matching parts (the four gear cabinet sides, the two shelf-unit end panels) with the same fence setting, one after the other.`,
        `Check each large part for square by measuring both diagonals. They should match within 1/16".`,
        `Cut the 2x4s on the miter saw. Trim 1/2" off one end of each board first to get a clean square end. Use a stop block: all 16 wall studs at 74 3/4", four side plates at 39 3/4", ten pieces at 36" (five floor sleepers, three long wall plates, two ceiling rims), four ceiling joists at 45", two bottom plates at 4 1/2". Then six at 84" (three for the anchor post, three for its rear spacer): pick the straightest boards for the post.`,
        `Cut the 1x2s: two door stops at 76 1/4", one at 25 1/2", four desk cleats at 14".`,
        `Label each part with painter's tape on a face that will be hidden: its name from the Cut List, and for booth parts the panel letter (A back, B left, C right, D front, E ceiling, F floor, G door).`,
        `Stack parts by unit: booth, gear cabinet, shelf unit.`,
      ],
      check: ['Count every line of the Cut List against your stacks.', 'The four gear cabinet sides are identical; so are the two shelf-unit end panels.'],
      tip: 'Cut birch with the good face up on the table saw and good face down with a circular saw, using a fine-tooth plywood blade, so the veneer does not chip.' },

    { phase: HOME, title: 'Machine and test-fit the gear cabinets and the anchor post', tools: ['Pocket-hole jig', 'Drill/driver', '1/8" and 1/4" drill bits', '35 mm Forstner bit', 'Hole saw, 2"', 'Forstner or spade bit, 1 1/2"', 'Square', 'Level', 'Clamps', 'Wood glue', 'Pencil'],
      text: 'All drilling happens now, before finishing, so the finish is never chipped. The gym section is two separate boxes with a solid post between them: the TOWER cabinet (15" wide, for the pull-up tower on a pull-out tray), the ANCHOR POST (4 1/2" wide, carries one band rail) and the ROWER cabinet (21 3/4" wide, no floor so the rower rolls straight in). Together they are 41 1/4" wide, 84" tall and 49 1/4" deep with the doors on: 1 1/4" deeper than the booth and shelf unit, because the tower is 47" deep. All four sides are identical 84" x 48" panels until they are drilled, so label each one as you go: T-LEFT, T-RIGHT, R-LEFT, R-RIGHT.',
      do: [
        `Pocket holes, jig and collar set for 3/4" material, five along each 48" edge (2" from each end and three spaced evenly between), on the upper face of: the tower cabinet TOP, SHELF and BAY FLOOR (each 48" x 13 1/2") and the rower cabinet TOP and SHELF (each 48" x 20 1/4").`,
        `On the inside face of all four SIDES, draw a line across 66" up from the bottom: the underside of the fixed shelf sits on this line.`,
        `Shelf-pin holes: on the inside faces of R-LEFT and R-RIGHT, drill two columns of 1/4" holes, 3/8" deep, 4" and 22" back from the front edge, every 2" from 36" to 62" up from the bottom. Clamp a strip of pegboard on as a drilling guide and wrap tape round the bit as a depth stop.`,
        `Hinge cups: on the back face of each DOOR, bore five 35 mm cups, 1/2" deep, centred 7/8" in from the hinge edge, at 6", 24 5/8", 43 3/16", 61 3/4" and 80 3/8" up from the bottom of the door. Five hinges per door, because each door carries about 35 lb of slat panel. The narrow tower door (14 13/16" wide) is hinged on its left edge; the rower door (21 1/2" wide) on its right edge.`,
        `Hinge plates: on the inside face of T-LEFT and of R-RIGHT, screw the five mounting plates on a line 1 1/2" back from the front edge, centred 6 1/2", 25 1/8", 43 11/16", 62 1/4" and 80 7/8" up from the floor (the doors hang 1/2" off the floor; the lowest plate sits above the tray slide).`,
        `Cable holes: in T-LEFT (the side against the booth), drill a 2" hole centred 34 1/4" up from the bottom and 10" in from the back edge. It lines up with the booth's cable port. In the tower cabinet BACK (15" x 84"), drill a 2" hole about 70" up and centred side to side, so the cord drops down behind the cabinet to the outlet and never crosses the tray.`,
        `Build the tower tray: glue and screw the two side lips (3 1/2" x 47 1/4") to the long edges of the tray floor (10 1/2" x 47 1/4"), bottom edges flush, with six pre-drilled 1 5/8" screws per side. Glue the two 1/4" end lips (12" x 3 1/2") across the ends and fix each with four 1 1/4" screws into the ends of the side lips and floor. The tray is 12" wide, 47 3/4" long and 47 1/4" inside.`,
        `Drill a 1 1/2" finger hole through the tray's front end lip, centred side to side and 2 1/4" up from the bottom edge. Sand it smooth.`,
        `Test-fit the tower cabinet lying down: lay T-LEFT flat, inside face up. Stand the bay floor on it flush with the bottom end, the shelf with its underside on the 66" line and the top flush with the top end, pocket holes facing up the cabinet, all flush with the front and back edges. Drive five pocket screws into each. Lay T-RIGHT on top, line it up and drive the other fifteen.`,
        `Test-fit the rower cabinet the same way: R-LEFT flat, the shelf on the 66" line and the top flush with the top end, five pocket screws each, then R-RIGHT on top and ten more. It has no floor, so clamp a scrap 20 1/4" long between the bottom ends of the sides to hold them parallel until the back is on.`,
        `Backs: lay each back (15" x 84" and 21 3/4" x 84") on its cabinet, flush all round. Pre-drill with the 1/8" bit and drive a 1 1/4" screw every 8", 3/8" in from the edge, into the back edges of both sides, plus two into each top, shelf and floor on the tower cabinet and three into each on the rower cabinet.`,
        `Stand both cabinets up with a helper. The tower cabinet is narrow and tall: do not leave it standing on its own.`,
        `Slides: pull the two halves of each slide apart. Screw the cabinet halves to the inside of T-LEFT and T-RIGHT, level, centred 2 3/4" above the ground (2" above the tower bay floor), front ends 1/4" back from the front edge. Screw the tray halves along the outside of the tray's side lips, centred 1 3/4" up from the tray's underside, front ends flush with the front of the side lips.`,
        `Slide the tray in until both slides click. It should hang 1/4" clear of the bay floor, run without rubbing and pull out 44".`,
        `Stand the collapsed tower on the tray and run it in and out. It should clear the shelf above by about 2" and the tray's front should sit just behind the front edges of the sides, so the door closes.`,
        `Build the anchor post: glue and screw three 84" 2x4s face to face into a post 4 1/2" wide x 3 1/2" deep, with a 3" screw every 12" from both sides. Glue and clamp the two anchor post faces (4 1/2" x 84" birch), one on top of the other, onto its 4 1/2" front. Build the rear spacer the same way from the other three 84" 2x4s, without a face.`,
        `Sandwich them: clamp the post between the two cabinets, the front of its 2x4s flush with the front edges of the sides, and the rear spacer between them at the back, flush with the backs. From inside the tower cabinet, pre-drill and drive twelve 3" screws through T-RIGHT into the post, staggered, about every 7" and all above the slide, and six into the spacer. Do the same from inside the rower cabinet through R-LEFT.`,
        `Push eight shelf pins into the rower cabinet and try both adjustable shelves (20 1/8" x 24").`,
        `Clip on both doors and adjust the hinges until the gaps are an even 1/8" all round. Each door covers its own cabinet; the post's birch face stands 3/4" proud of the bare doors and will be level with their slat panels.`,
        `Swing test: clamp a scrap of 3/4" plywood to the outside of T-LEFT, standing 1 1/2" proud of the front edge, as a stand-in for the booth stile. Open the tower door: it must reach 90° without its hinge edge touching the scrap, and the tray must slide out past it. If it binds, plane 1/8" off the hinge edge of the door.`,
        `Mark the pull positions: 40" up from the bottom of each door, 2" in from the edge next to the post. Drill the pull holes.`,
        `Number the joints in pencil on hidden faces. Unclip the doors, release the tray, unscrew the post and spacer and take both cabinets apart. Leave the hinge plates and the slide halves screwed on. The tray, the post and the spacer each stay in one piece.`,
      ],
      check: ['The tower cabinet measures 15" wide and the rower cabinet 21 3/4" wide, top and bottom, front and back.', 'Diagonals of each back match within 1/8".', 'The tower bay is 13 1/2" wide at the front and the back, so the slides do not bind.', 'The tray runs freely with the tower on it.', 'With the post clamped in, the three pieces measure 41 1/4" across the front.', 'Doors close flat and do not rub the post or the floor.'],
      hardware: '50 pocket screws 1 1/4", about 64 wood screws #8 x 1 1/4", 12 wood screws #8 x 1 5/8", 10 full-overlay hinges with plates, 1 pair of 44" slides with their screws, 8 shelf pins, about 64 construction screws #9 x 3" (28 to build the post and spacer, 36 to fix them), wood glue',
      tip: 'If your rower is wider than 20" when folded, tell me before cutting: there are 1 7/8" of floor width left to widen its cabinet.' },

    { phase: HOME, title: 'Machine and test-fit the litter + shelf unit', tools: ['Pocket-hole jig', 'Drill/driver', '1/8" drill bit', '35 mm Forstner bit', 'Jigsaw', 'Router with round-over bit', 'Square', 'Level', 'Clamps', 'Wood glue', 'Pencil'],
      text: 'This unit is 23 7/8" wide (as seen from the front of the system), 48" deep and only 52" tall, so it stays below the wall thermostat, and it opens toward the right end. Its two 52" "end panels" are the front (birch, faces the room) and the back (plain plywood, against the wall). The "spine" is the 48" x 52" panel that closes the side that faces the gear cabinet. Inside there is one tall litter bay behind two doors, with the litter box on a pull-out tray; above the doors is one open shelf, and the top is a usable surface.',
      do: [
        `Pocket holes, all on faces that will not be seen: five along each 23 3/8" end of the TOP (underside), the LITTER BAY FLOOR (underside) and the LITTER BAY CEILING (upper face, which is the floor of the open shelf: plug these holes or accept them under whatever sits there); four along the top end and four along the bottom end of the DIVIDER (11 7/8" tall, on one face).`,
        `On the inside face of both end panels, mark from the bottom: a line at 3/4" (top of the bay floor), 38 5/8" (underside of the bay ceiling) and 51 1/4" (underside of the top).`,
        `Cat entry: in the REAR litter door (the one that hangs nearest the wall, hinged on the edge nearest the wall), mark an opening 8" wide by 9" tall, 2" up from the bottom edge and starting 7 1/8" in from the hinge edge. Drill a 1/2" hole inside each corner, cut between them with the jigsaw, round over both faces with the router and sand smooth.`,
        `Hinge cups: on the back face of each litter door (23 1/16" x 37 5/8"), bore three 35 mm cups, 1/2" deep, centred 7/8" in from the hinge edge, at 6", 18 13/16" and 31 5/8" up from the bottom. The lowest is at 6" so its plate clears the tray slide. Each door is hinged on its outer edge (rear door on the wall side, front door on the room side).`,
        `Build the litter tray: glue and screw the two side lips (20" x 3") to the 20" edges of the tray floor (20" x 24 1/2"), bottoms flush, with four pre-drilled 1 5/8" screws each. Stand the two end lips (24 1/2" x 2 1/4") on top of the floor between the side lips, flush with its ends, and fix each with glue, three 1 5/8" screws up through the floor and one through each side lip. The tray is 26" wide, 20" front to back and 18 1/2" x 24 1/2" inside.`,
        `Test-fit the carcass: lay the back end panel flat, inside face up. Stand the bay floor on it at the bottom, the bay ceiling with its underside on the 38 5/8" line and the top with its underside on the 51 1/4" line, each flush with both long edges of the panel. Drive the pocket screws.`,
        `Stand the divider between the bay ceiling and the top, centred (22 7/8" from each end panel), and drive its eight pocket screws.`,
        `Lay the front end panel on top, line everything up to its marks and drive the pocket screws for the top, bay floor and bay ceiling.`,
        `Stand the unit up with a helper and hold the spine against its closed side, flush all round. Pre-drill with the 1/8" bit and drive a 1 1/4" screw every 8", 3/8" in from the edge, into both end panels and the top, then along the edges of the bay floor, bay ceiling and divider.`,
        `Tray rail: stand the rail (22" x 3 1/2") on edge on the bay floor, running from the spine toward the doors, with its face 27" from the inside of the FRONT end panel (check 27" at both ends). Fix it with four 1 5/8" screws up through the bay floor and two 1 1/4" screws through the spine into its end.`,
        `Slides: pull each 20" slide apart. Screw one cabinet half to the inside of the front end panel and the other to the rail, facing each other, level, centred 2 1/2" above the bay floor's upper face, front ends 3/8" behind the front edges of the end panels. Screw the tray halves along the outside of the tray's side lips, centred 1 1/2" up from the tray's underside, front ends flush with the front of the tray.`,
        `Slide the tray in until both slides click. It should hang 1/4" above the bay floor, run freely and pull out 20". Put the litter box on it and run it in and out.`,
        `Mount the inset hinge plates inside the end panels, hang both litter doors in the opening below the bay ceiling and adjust for 1/8" gaps all round. Open both doors and check the tray slides out between them.`,
        `Hidden drawer, runners: screw the two runners (21" x 1 1/2" x 3/4", lying flat) inside the front half of the open shelf, one against the front end panel and one against the divider, top faces 3 3/4" below the underside of the top, front ends 3/4" back from the open edge. Three 1 1/4" screws each.`,
        `Hidden drawer, box: glue and screw the two sides (21" x 2 1/4") and the two ends (21 1/2" x 2 1/4") on top of the bottom (21" x 22 1/2"), ends between the sides, with pre-drilled 1 1/4" screws up through the bottom, three per piece. Glue the face (22 3/4" x 3 3/4" birch) to the front end, overhanging 1/8" each side and 9/16" below the bottom, and fix it from inside the box with four black 1" screws. It has no pull: that is the point.`,
        `Fixed twin: pocket-screw the shelf apron (22 7/8" x 3 3/4") under the top across the REAR half of the open shelf, flush with the open edge, two pocket screws at each end. Both halves now look like the same fixed rail.`,
        `Lock and spring: screw the magnetic lock's latch inside the drawer on its back end, and its catch to the underside of the top, following the lock's template, so the latch hooks when the drawer is shut. Screw the push-out spring latch to the spine behind the drawer so it is compressed about 1/2" when the drawer is shut. Mark, in a way only you will recognise, the spot on TOP of the unit directly above the latch.`,
        `Test it: hold the magnetic key on that spot and the drawer should pop out about 1/2". Push it shut and it should lock with an even 1/16" gap round the face.`,
        `Mark pull positions on the litter doors (18" up from the bottom, 2" in from the meeting edge) and drill. Number the joints, release the tray, then take the whole unit apart. Leave the hinge plates, the rail, the slide halves, the drawer runners, the lock catch and the spring latch on. The tray and the hidden drawer each stay in one piece.`,
      ],
      check: ['The unit stands without rocking, both end panels are plumb and it is 52" tall.', 'The tray runs freely with the litter box on it and the doors close in front of it.', 'Litter doors close flush with the front edges and do not rub.'],
      hardware: 'about 38 pocket screws 1 1/4", about 40 wood screws #8 x 1 1/4", 18 wood screws #8 x 1 5/8", 6 inset hinges with plates, 1 pair of 20" slides with their screws, wood glue; for the hidden drawer: 4 more pocket screws, 18 more wood screws #8 x 1 1/4", 4 black screws #8 x 1", the magnetic lock and key, the push-out latch',
      tip: 'Both doors have to be open to pull the tray out: the 24" box is wider than one door.' },

    { phase: HOME, title: 'Build Panel G, the booth door', tools: ['Wood glue and a roller', 'Clamps and weights', 'Jigsaw', 'Router with rabbet bit', 'Chisel', 'Drill/driver', 'Hole saw 2 1/8" and spade bit 1" (door latch kit)'],
      text: 'The door is two 26 3/4" x 76" layers glued into one 1 1/2" slab: birch outside, plain plywood inside. Mass is what blocks sound.',
      do: [
        `Lay the plain plywood layer on a flat surface. Roll an even coat of wood glue over the whole face. Lay the birch layer on top, good face up, edges flush all round.`,
        `Drive four temporary 1 1/4" screws from the plain side, inside the area that will become the window, to stop the layers sliding. Clamp all round the edges and weight the middle. Leave overnight. Remove the screws.`,
        `Plane or sand the four edges flush. Plane a slight bevel (about 3 degrees) on the latch edge, sloping toward the inside face, so the door clears the frame as it swings.`,
        `Window: mark a 10" wide by 14" tall opening, centred side to side (8 3/8" from each edge), with its bottom edge 51 5/8" up from the bottom of the door. Drill a starter hole in each corner and cut it out with the jigsaw. Sand the cut edges.`,
        `Rout a rabbet 1/2" wide and 1/4" deep around the window opening on BOTH faces. Square the corners with the chisel. Each rabbet takes an 11" x 15" acrylic pane; do not fit the panes until after finishing.`,
        `Hinges: on the LEFT edge of the door (looking at the birch face), mark four 4" hinges with their tops 7", 26 3/8", 45 5/8" and 65" down from the top of the door. Four, because the finished door with its slat panel weighs about 100 lb. Chisel each mortise to the thickness of the hinge leaf, with the hinge barrel on the birch side. Screw the hinges on.`,
        `Latch: on the RIGHT edge, 36" up from the bottom, bore the latch with the kit's template: a 2 1/8" hole through the face centred 2 3/8" from the edge, and a 1" hole into the edge. Test-fit the lever set, then remove it for finishing.`,
        `Cut the acrylic into two 11" x 15" panes: score deeply ten times with a utility knife along a straightedge and snap over a table edge, or cut with a fine-tooth blade. Leave the protective film on.`,
        `Cut the door sweep to 26 3/4".`,
      ],
      check: ['The slab is flat: a straightedge laid corner to corner shows no gap over 1/8".', 'Both acrylic panes drop into their rabbets with a little play.'],
      hardware: 'wood glue, 4 ball-bearing hinges, lever set, acrylic sheet, door sweep',
      tip: 'The door weighs about 65 lb now and about 100 lb once its slat panel is on. Carry it on edge with two people.' },

    { phase: HOME, title: 'Edge-band, sand and finish', tools: ['Household iron', 'Edge-banding trimmer or sharp chisel', 'Sander with 120 and 220 discs', 'Vacuum and damp cloth', 'Applicator pad or foam brushes'],
      text: 'Finish every part flat on sawhorses now. It is far easier than finishing an assembled unit, and the finish gets two days to harden while you build the booth panels.',
      do: [
        `Iron birch edge banding onto every edge that will show: all four edges of the two gear cabinet doors (tower door and rower door), the two litter doors and the booth door; the top edges of both shelf-unit end panels and the right-hand edge of its top (they show now the unit is only 52" tall); the right-hand (open-side) edges of the shelf-unit front end panel, the divider and the litter bay ceiling; the front edge of the gear cabinet shelf; both long edges of the booth anchor strip and the two anchor post faces; the front edges of the four gear cabinet sides and the two adjustable shelves; the front edge of the shelf-unit spine (trim the 3/4" banding down to 1/2"); the two long edges of each booth face stile and the lower edge of the booth face header; the front edge of the booth desk.`,
        `Run the iron (cotton setting, no steam) slowly along the banding, then press it down with a wood block while it cools. Trim the overhang flush and ease the corners with 220 grit.`,
        `Sand every face that will be seen with 120 then 220 grit, with the grain. Vacuum, then wipe with a barely damp cloth.`,
        `Brush or pad on the water-based clear satin polyurethane. Three coats on outside faces, door faces, shelves and the desk; two coats on inside faces of the cabinets. Sand lightly with 220 between coats once dry (about 2 hours).`,
        `Finish the top of the shelf unit with three coats on its upper face: it is a surface you will use. Give the litter tray and its rail three coats all over so they wipe clean. Also finish the inside faces of the plain plywood parts that you will see with the doors open: all four gear cabinet sides, the tower bay floor, the tower tray and the underside of the gear cabinet top.`,
        `Leave the BACK faces of the two booth face stiles and the header bare: they get glued to the frame. Also leave bare the faces that glue together on the booth anchor strip and the two anchor post faces.`,
        `Seal the cut edges of the cat entry and the window opening with two coats.`,
        `When the door is dry, peel the film and bed one acrylic pane in a thin bead of clear silicone in each rabbet. Refit the lever set. Screw the sweep to the bottom of the INSIDE face so its seal hangs 1/8" below the door.`,
        `Screw the four pulls to the cabinet and litter doors.`,
        `Stick eight vinyl tiles to the top face of the litter bay floor, two rows of four, and trim the overhang with a utility knife.`,
        `Leave everything to cure for two days before stacking face to face.`,
      ],
      check: ['No raw plywood edge will be visible on the finished unit.', 'Finish feels smooth, with no drips on edges.'],
      hardware: 'edge banding, polyurethane, sanding discs, silicone, 4 pulls, 8 vinyl tiles',
      tip: 'Water-based poly keeps birch pale; oil-based finishes turn it amber.' },

    { phase: HOME, title: 'Build Panel F, the booth floor platform', tools: ['Drill/driver', 'Square', 'Tape measure'],
      text: 'A 36" x 48" platform, 2 1/4" high. The whole booth stands on it, and the rubber pads keep vibration out of the building floor.',
      do: [
        `Lay the five 36" sleepers flat (3 1/2" face down), parallel, with their back edges at 0", 11 1/8", 22 1/4", 33 3/8" and 44 1/2" from the back. The first and last are flush with the back and front of the platform.`,
        `Lay the 36" x 48" deck on top, flush with the sleeper ends on both sides and with the outer sleepers front and back.`,
        `Screw the deck down with 1 5/8" screws every 8" along each sleeper (five per sleeper, 25 in all), heads just below the surface.`,
        `Flip it over. Stick an anti-vibration pad under each end and the middle of every sleeper (15 pads).`,
        `Flip it back and write "F" and "BACK" along the back edge of the deck.`,
      ],
      check: ['Platform is 36" x 48" and square (diagonals both 60").', 'No screw head stands proud.'],
      hardware: '25 wood screws #8 x 1 5/8", 15 anti-vibration pads' },

    { phase: HOME, title: 'Frame Panels A, B, C and D (the booth walls)', tools: ['Drill/driver', '1/8" drill bit', 'Square', 'Clamps', 'Tape measure'],
      text: 'Four frames, each 77 3/4" tall, built flat on the floor. Pre-drill every screw through the plate with the 1/8" bit so the plates do not split, and use two 3" screws into each stud end.',
      do: [
        `Panel A, back wall (36" wide): lay two 36" plates on edge, 74 3/4" apart. Fit five studs between them with their left edges at 1", 4 1/2", 17 1/4", 30" and 33 1/2" from the left end. Studs stand with the 1 1/2" edge up, flush with both faces of the plates. Screw through the plates into each stud end.`,
        `Panels B and C, side walls (39 3/4" wide, two the same): two 39 3/4" plates with three studs each: one flush with each end and one centred (its edge 19 1/8" from the end).`,
        `Panel D, front frame (36" wide): one 36" top plate. At the bottom, a 4 1/2" plate at each end. Each short plate carries two studs: one flush with its outer end and one flush with its inner end. That leaves a door opening exactly 27" wide with no plate across the floor. On the RIGHT-hand plate (the gym cabinet side) fit a third stud tight between the other two, so the band anchor rail has solid wood behind its centre.`,
        `Screw a scrap board across the bottom of D's door opening, on the back face, so the opening stays 27" until D is installed.`,
        `Check each frame: both diagonals within 1/8", and exactly 77 3/4" tall.`,
        `Write the panel letter on each frame's top plate.`,
      ],
      check: ['A and D are 36" wide; B and C are 39 3/4" wide; all four are 77 3/4" tall.', 'D\'s door opening is 27" at top, middle and bottom.'],
      hardware: 'about 64 construction screws #9 x 3"',
      tip: 'The picture shows the frames standing where they end up. Build them lying flat.' },

    { phase: HOME, view: 'back', title: 'Skin the outside of A, B and C; fit the birch face to D', tools: ['Drill/driver', 'Caulk gun', 'Clamps, at least 8', 'Chalk line or straightedge'],
      text: 'The OSB skins go on the faces nobody will see (against the room walls and the gear cabinet). They make each frame a rigid, airtight panel.',
      do: [
        `Lay frame A flat. Run a continuous bead of acoustic sealant along the top of every plate and stud.`,
        `Lay the 36" x 77 3/4" OSB skin on, flush with the frame on all four sides. Snap lines over the studs and drive 1 5/8" screws every 8" into the plates and every stud.`,
        `Repeat for B and C with the 39 3/4" x 77 3/4" skins. B and C are identical at this point; either can be the left or right wall until the cable hole is drilled in C.`,
        `Frame D gets its birch face glued on, so no fixings show. Lay D flat, front face up. Dry-fit first: each finished stile (4 1/2" x 77 3/4") covers one pair of studs, flush with the outer edge of the frame, the bottom, and the edge of the door opening. The header (27" x 1 1/2") lies on the top plate between the stiles.`,
        `Spread wood glue on the front faces of the studs and the top plate. Lay the stiles and header in place, bare faces down. Clamp every 8" with a scrap of wood under each clamp jaw to protect the finish. Wipe off squeezed-out glue with a damp cloth straight away.`,
        `Glue and clamp the booth anchor strip (4 1/2" x 77 3/4") on top of the RIGHT-hand stile, edges flush. This doubled birch face over three studs is what one band anchor rail bolts to, and it takes the place of a slat panel on this stile.`,
        `Leave D clamped for an hour and flat overnight before moving it.`,
        `Write each panel's letter and an "UP" arrow on the OSB.`,
      ],
      check: ['OSB is flush on all four sides of A, B and C.', 'The door opening in D is still 27" wide between the stiles.'],
      hardware: 'about 150 wood screws #8 x 1 5/8", 1 tube acoustic sealant, wood glue' },

    { phase: HOME, title: 'Build Panel E, the booth ceiling', tools: ['Drill/driver', '1/8" drill bit', 'Hole saw, 4 1/4"', 'Square'],
      text: 'A 36" x 48" frame, 3 1/2" deep, with OSB on top. The two holes are for the ventilation ducts.',
      do: [
        `Lay the two 36" rims on edge, 45" apart. Fit the four 45" joists between them with their left edges at 0", 11 1/2", 23" and 34 1/2" from the left end. Two 3" screws through the rim into each joist end.`,
        `Check the frame is 36" x 48" and square.`,
        `Screw the OSB top skin (36" x 47 7/8") on with 1 5/8" screws every 8", flush with the front and both sides. It stops 1/8" short at the back.`,
        `Mark the vent holes on the OSB, measuring from the LEFT side and the BACK edge of the frame: both centred 18" from the left (the middle of the panel); the intake 10" from the back and the exhaust 38" from the back. Both fall between the two middle joists.`,
        `Cut both with the 4 1/4" hole saw.`,
        `Write "E" and "FRONT" on the OSB.`,
      ],
      check: ['Neither hole touches a joist.', 'Both holes are on the centre line: intake near the back, exhaust near the front.'],
      hardware: '16 construction screws #9 x 3", about 35 wood screws #8 x 1 5/8"' },

    { phase: HOME, title: 'Insulate panels A, B, C and E', tools: ['Insulation knife or old bread knife', 'Straightedge', 'Hole saw, 2"', 'Dust mask, gloves, long sleeves, safety glasses'],
      text: 'Do this outdoors or in the garage so no mineral wool dust ever reaches the apartment. The batts stay in by friction.',
      do: [
        `Lay each panel OSB-down. Measure each cavity and cut the batts 1/2" wider than the gap so they press in snugly. Fill every cavity in A, B, C and E to the full 3 1/2" depth with no gaps at the ends.`,
        `In E, cut the batts neatly around the two vent holes.`,
        `Cable port: in panel C (right wall), drill a 2" hole through the OSB, centred 32" up from the bottom of the panel and 5 1/4" from its back end. This is just above the sitting desk and misses every stud. Part the insulation behind it.`,
        `Vacuum the panels and the floor. Leave the panels unwrapped for the test assembly.`,
      ],
      check: ['No cavity has a visible gap.', 'The cable hole is in panel C, not B.'],
      hardware: '2 bags mineral wool' },

    { phase: HOME, title: 'Fit the slat panels to every outward face', tools: ['Table saw with a fine-tooth blade', 'Miter saw or circular saw with a square', 'Jigsaw', 'Utility knife', 'Drill/driver', 'Tape measure', 'Square'],
      text: 'Oak slat panels cover the booth front, the gym cabinet doors, the shelf-unit front and the litter doors. This cutting plan is written for pieces 47 1/4" long x 25.2" wide x 0.78" thick (five 8 ft panels cut in half, or ten 4 ft panels), called "halves" below; it uses eleven of twelve (six 8 ft panels). Measure the panels you actually buy first: if their width, thickness or length is different, tell me and I will redo these cuts. Every tall face is one lower piece plus one upper piece, and the joint between them is set at the same height on every face: 47 1/4" above the room floor, so it reads as one line across the whole front. Each piece is screwed through the felt into the plywood behind it, so it comes off again.',
      do: [
        `Rip four halves to width for the LOWER pieces, slats up, on the table saw: half 1 to 23 7/8" (shelf-unit front); half 2 to 20 3/4" (rower door); half 3 to 13 13/16" (tower door), then from what is left a 3 1/2" strip (left booth stile); half 4 to 24" (booth door).`,
        `Rip three more halves the same way as halves 2, 3 and 4 for the UPPER pieces. Keep each upper piece with its lower piece and mark both so the slats line up across the joint.`,
        `Cut the lower pieces to length, trimming the BOTTOM end: shelf-unit front stays at the full 47 1/4"; both gym doors 46 3/4"; the booth stile strip 45"; booth door 44 7/8".`,
        `Cut the upper pieces to length, trimming the TOP end: both gym doors 36 5/8"; the booth stile strip 32 3/4"; booth door 31 1/8".`,
        `Half 8: rip to 23 7/8", then cut a 4 3/4" length (the upper piece of the shelf-unit front, which is only 52" tall) and a 32" length ripped down to 23 1/2" (rower cabinet side).`,
        `Half 9: rip to 23 1/2" and cut a 32" length (the second rower cabinet side piece).`,
        `From halves 10 and 11 cut the two litter door pieces: 22 13/16" wide x 37 5/8" long. One half is left over: use it for the next step.`,
        `Above the booth door: from the leftover half, cut across the slats to get two strips 4" long and one strip 1 1/2" long, each the full 25.2" wide. Rip one 4" strip to 10 13/16" wide and cut a 1 13/16" wide piece from the offcut of the 1 1/2" strip.`,
        `Screw the 1 1/2" pieces (25.2" + 1 13/16" = 27") to the birch header of Panel D, between the stile panels. Screw the 4" pieces (25.2" + 10 13/16" = 36") along the front rim of ceiling Panel E, bottom edge flush with the bottom of the rim, so they cover the 2x4 and the edge of the OSB. Start both rows from the left so their slats line up with each other.`,
        `Rower cabinet right side (R-RIGHT): the top 32" of its OUTSIDE face shows above the low shelf unit. Screw the two 23 1/2" pieces side by side onto it, flush with the top and back edges, stopping 1" short of the front edge.`,
        `Where a rip leaves a part-width slat on an edge, put that edge on the hinge side or against a neighbour, and the full slat on the edge people see.`,
        `Booth door: lay the lower and upper pieces on the birch face, 1" in from the hinge edge and 1 3/4" in from the latch edge, bottom flush with the bottom of the door, joint tight. In the upper piece cut a 12" x 16" opening centred on the window. In the lower piece cut a notch 3" wide by 4 1/2" tall in the latch-side edge, centred 36" up from the bottom of the door, so the lever mounts on the birch as before.`,
        `Screw the door pieces on with black 1" screws through the felt, between slats: a row of three screws every 12" up each piece, plus a row 1" each side of the joint. Stop the screws flush with the felt; do not crush it.`,
        `Booth stiles (on Panel D): the right-hand stile already has its solid birch anchor strip and gets no slats. Screw the 3 1/2" pieces to the left-hand (hinge-side) stile, flush with its outer edge, leaving 1" of bare birch beside the door opening for the hinges. One screw every 12", staggered.`,
        `Gym cabinet doors: screw each pair of pieces to the front of its door, flush top and bottom and flush with the edge next to the post. They stop 1" short of the hinge edge on the tower door and 3/4" short on the rower door. Re-drill the pull holes through the panel from the back and refit the pulls with the longer screws (they now pass through 1 1/2").`,
        `Shelf-unit front end panel: the slat pieces are 23 7/8" wide, 1/2" wider than the end panel, to cover the edge of the spine. Screw them on flush with the open (right-hand) edge, overhanging 1/2" on the gear cabinet side.`,
        `Litter doors: screw a piece to each, flush with the top, bottom and meeting edge, 1/4" short of the hinge edge. On the rear door, cut the cat entry through the slat piece from the back with the jigsaw, following the hole in the door.`,
        `Vacuum the felt. Stack clad parts slat to slat with a blanket between.`,
      ],
      check: ['Every slat runs vertically and lines up across the joint.', 'With Panel E on, the slats run unbroken from the floor to the top of the booth on both sides of the door, and the band above the door clears the top of the door by 1/8".', 'With the parts stood side by side, every joint is 47 1/4" above the floor (allow for the booth parts sitting 2 1/4" up on the platform).', 'No screw point has come through the back of a 3/4" door.', 'The booth lever and both window panes are still on bare birch.'],
      hardware: '12 slat panel halves (six 8 ft panels, one half spare), about 180 black screws #8 x 1", 4 longer pull screws',
      tip: 'The slats stop short of every hinge edge on purpose. A thick door swings its hinge-side corner toward its neighbour, and slats there would bind. The maker says a cut slat edge is the same colour all the way through, so cut edges need no touch-up.' },

    { phase: HOME, cutaway: true, title: 'Test-assemble the booth, pre-drill everything, then take it apart', tools: ['Drill/driver', '1/8" drill bit', 'Level', 'Step ladder', 'Clamps', 'A helper', 'Marker', 'Phone camera'],
      text: `This is what makes apartment day feel like assembling flat-pack furniture: every screw gets its own hole now. Build on a flat garage floor or driveway. Use NO sealant.`,
      do: [
        `Build the shell exactly as Part 2, steps ${A.floor} to ${A.ceil}: floor F, wall A, walls B and C, front frame D, ceiling E. Drive every screw those steps call for.`,
        `Inner skins, as step ${A.inner}: hold the ceiling inner skin up against the joists (a helper or a 2x4 prop) and screw it on; then the back inner skin; then the two side inner skins. Trim any that are tight. From above, run the 4 1/4" hole saw down through both vent holes to cut the ceiling inner skin. From outside, run the 2" hole saw through the cable port to cut the right-hand side skin.`,
        `Door stops and door, as step ${A.door}: screw on the three stops and the weatherstrip, hang the door, and mark and fit the latch strike. Start with the stops' front faces 1 1/2" back from the birch face, then move them back about 1/8" more, until the door closes flush with the birch face and latches with the weatherstrip lightly squeezed all round.`,
        `Desk, as step ${A.desk}: mark and screw on the four cleats (pre-drill the cleats with the 1/8" bit) and try the desk at both heights. The desk is cut to the full 27" width of the booth: plane or sand its ends until it lifts in and out easily, about 1/16" clear each side, then touch up the finish on those ends.`,
        `Take a photo of every stage and every corner.`,
        `Number every joint in marker on both pieces where it will be hidden (for example "B-top to A" on both).`,
        `Take it apart in reverse order. Leave the hinges on the door and the cleats and weatherstrip off. Keep each stage's screws together for bagging in the next step.`,
      ],
      check: ['The door swings freely, latches, and grips a strip of paper all the way round.', 'With the door wide open, its slat panel does not touch the slats on the left stile.', 'The assembled booth is 36" wide, 48" deep and 84" tall.', 'Every screw hole made in this step is marked or obvious.'],
      tip: 'Anything that does not fit now would not have fitted in the apartment either. Fix it here, where the saws are.' },

    { phase: HOME, title: 'Bag the hardware, wrap and load', tools: ['Stretch wrap', 'Moving blankets', 'Ratchet straps', 'Zip bags and marker'],
      text: 'One bag of fixings per apartment step, numbered to match, is the difference between a calm afternoon and a hunt through boxes.',
      do: [
        `Fill and label the bags using the "Hardware" line under each Part 2 step: bags ${A.floor} to ${A.doors}.`,
        `Stretch-wrap panels A, B, C and E all the way round so the insulation stays in and stays clean.`,
        `Wrap the door in a blanket. Stack finished birch parts face to face with a blanket between each pair.`,
        `Tape the desk cleats, door stops and other small parts into one labelled bundle per unit.`,
        `Load the big flat pieces first, flat or on their long edge against the vehicle wall: gear cabinet sides, wall panels, ceiling, floor. Strap them.`,
        `Tick the load list: panels A, B, C, D, E, F, G; 4 inner skins; 3 door stops; 4 cleats; desk; 15 gear cabinet parts plus the tower tray, the anchor post and the rear spacer; both band anchor rails; 10 shelf-unit parts plus the litter tray and the hidden drawer; fan, duct, collars, clamps, grilles; light, power strip, cord; acoustic panels and mat; hardware bags; sealant, adhesive and caulk gun; shims and felt pads; level, drill/driver and bits, step ladder, utility knife, tape measure.`,
      ],
      check: ['Every bag is numbered.', 'Nothing finished is touching bare OSB or a strap.'],
      tip: 'Wall panels are roughly 70 to 90 lb each and the door about 100 lb: two people for every lift.' },

    // ============================== PART 2: AT THE APARTMENT ==============================
    { phase: APT, site: true, title: 'Place floor platform F in the corner', tools: ['Level', 'Shims', 'Tape measure'],
      text: 'Protect the room floor with blankets while carrying. Everything else is positioned from this platform, so take time to get it level.',
      do: [
        `Set Panel F in the corner with "BACK" along the long wall.`,
        `Hold it off the SIDE wall by the baseboard thickness plus 1/4", and off the LONG wall by the baseboard thickness plus 1 1/2". The extra 1 1/4" at the back lines the booth's front up with the deeper gym cabinet. The booth must not touch the room walls anywhere: contact carries sound.`,
        `Lay the level on the deck front to back, then side to side. Slip shims under the rubber pads until the bubble is centred both ways.`,
        `Push down on each corner: nothing should rock.`,
      ],
      check: ['Level both ways.', 'Gap to the long wall is 1 1/4" bigger than the gap to the side wall, and even along its length.'],
      hardware: 'shims' },

    { phase: APT, site: true, title: 'Stand walls A, B, C and front frame D', tools: ['Drill/driver', 'Caulk gun', 'Level', 'Utility knife', 'A helper'],
      text: 'Unwrap the panels. Every screw goes into a hole from the test build, so match your numbered marks. OSB faces go outward.',
      do: [
        `Run a bead of acoustic sealant on the deck along the back edge. Stand panel A on it, OSB toward the long wall, flush with the back edge and both sides of the platform. Have your helper hold it plumb.`,
        `Pull the insulation back from A's bottom plate and drive four 3" screws down through the plate into the deck. Push the insulation back.`,
        `Run sealant up the face of A where B will meet it and along the deck. Stand panel B (left wall) with its back end against A and its OSB flush with the left side of the platform.`,
        `From inside B's rear cavity, drive four 3" screws through B's end stud into A, at about 8", 30", 52" and 74" up. Drive four 3" screws down through B's bottom plate into the deck.`,
        `Repeat for panel C on the right.`,
        `Run sealant on the front ends of B and C and along the front of the deck. Stand panel D across the front, birch facing the room, flush with the platform front and sides.`,
        `From inside B's and C's front cavities, drive four 3" screws through each end stud into D. Drive two 3" screws down through each of D's short bottom plates into the deck.`,
        `Unscrew the scrap from D's door opening.`,
        `Wipe off any sealant that squeezed out where it will show. Tuck all the insulation back into place.`,
      ],
      check: ['Each wall is plumb.', 'Door opening measures 27" wide at top and bottom, and its diagonals match within 1/8".', 'Tops of all four walls are level with each other.'],
      hardware: '32 construction screws #9 x 3", 1 tube acoustic sealant' },

    { phase: APT, site: true, title: 'Lift on ceiling E', tools: ['Drill/driver', 'Step ladder', 'Caulk gun', 'A helper'],
      do: [
        `Run a bead of acoustic sealant along the top of all four walls.`,
        `With your helper, lift Panel E on, OSB up, "FRONT" toward the room. The intake hole ends up near the back, the exhaust near the door. Set it flush with the walls on all sides.`,
        `From inside the booth, pull back the insulation and drive 3" screws UP through the wall top plates using the test-build holes: four through A's plate, one into each joist, about 1" back from the plate's inside edge; three through each side plate, 1/2" in from its OUTER edge (the outer joist only covers that strip); four through D's plate, one into each joist, about 1 1/2" forward of the plate's inside edge.`,
        `Push the insulation back up into the wall tops.`,
      ],
      check: ['Ceiling is flush with the walls all round.', 'Intake hole at the back, exhaust hole at the front.'],
      hardware: '14 construction screws #9 x 3", sealant from the same tube' },

    { phase: APT, site: true, cutaway: true, title: 'Close up the inside with the inner skins', tools: ['Drill/driver', 'Caulk gun', 'A helper or a 2x4 prop'],
      text: 'Four plywood skins, already cut, drilled and holed. Order matters: the ceiling goes up first and the wall skins hold its edges.',
      do: [
        `Ceiling inner skin (39 3/4" x 28"): lift it against the joists, holes lined up with the vent holes, and drive 1 5/8" screws every 8" into the two middle joists.`,
        `Back wall inner skin (77 1/4" x 28"): stand it against wall A, tight up under the ceiling skin. Screw every 8" into the top and bottom plates and the three studs behind it (centre and both edges).`,
        `Side wall inner skins (77 1/4" x 39 1/4"): the one with the 2" cable hole goes on the RIGHT. Stand each against its wall, tight to the back skin and up under the ceiling skin. Screw every 8" into the plates and all three studs.`,
        `Run a neat bead of acoustic sealant along every inside corner: the four wall corners, around the ceiling and around the floor. Smooth it with a wet finger.`,
      ],
      check: ['No daylight or gap at any corner.', 'Cable hole lines up through the right wall; vent holes line up through the ceiling.'],
      hardware: 'about 130 wood screws #8 x 1 5/8", 1 tube acoustic sealant' },

    { phase: APT, site: true, title: 'Fit the door stops and hang door G', tools: ['Drill/driver', 'Scissors', 'A helper'],
      do: [
        `Screw the two side stops (76 1/4") to the sides of the door opening and the top stop (25 1/2") across the top, using the test-build holes: their front faces sit about 1 5/8" back from the birch face. Use 1 1/4" screws every 10".`,
        `Stick the D-profile weatherstrip to the front face of all three stops in one continuous run, mitred at the top corners.`,
        `Stand the door in the opening on two 1/8" shims, hinges on the LEFT (side-wall side), birch face out.`,
        `Screw the hinges to the left side of the opening in their test-build holes. In each hinge, replace one short screw with a 3" screw so it bites into the wall stud.`,
        `Screw the latch strike to the right side of the opening.`,
        `Close the door on a strip of paper at six places around the edge. It should grip everywhere. If it slides free, move that stop forward slightly.`,
        `Check the sweep brushes the deck along its whole length.`,
      ],
      check: ['Door opens fully against the side wall and closes with one push.', 'Paper test passes all round.'],
      hardware: 'about 19 wood screws #8 x 1 1/4", 4 construction screws #9 x 3", weatherstrip, latch strike and its screws' },

    { phase: APT, site: true, title: 'Fan, ducts, light and power', tools: ['Drill/driver', 'Step ladder', 'Utility knife', 'Foil tape'],
      text: 'Air comes in at the back, crosses the booth and leaves above the door. The long insulated ducts are what stop sound travelling through the vents.',
      do: [
        `From the top of the booth, press a 4" starting collar into each ceiling hole, bend its tabs flat against the OSB and seal round it with foil tape.`,
        `Cut the insulated duct into two 6 ft lengths.`,
        `Exhaust (front hole): clamp one duct to the collar, lay it in a loose curve across the top of the booth and clamp the other end to the fan's inlet. Stand the fan on a folded offcut of acoustic panel so it cannot buzz against the OSB, with its outlet pointing into the room.`,
        `Intake (back hole): clamp the second duct to the collar and lay it in an S across the booth top, open end toward the room. Tape both ducts down loosely so they cannot slide off.`,
        `Inside the booth, screw a vent grille over each ceiling hole.`,
        `Screw the LED light bar to the ceiling, running front to back, 1" in from the left wall. Clip its cord along the ceiling edge and down the back-right corner.`,
        `Screw the power strip upright to the right wall just above the cable port (about 34" to 40" above the booth floor), behind where the desk sits. Plug in the light.`,
        `Feed the power strip's cord, the fan's speed-controller cable if you want it inside, and your mic and USB cables through the 2" port into the gear cabinet. The cord continues out through the hole in the gear cabinet back to the wall outlet (use the extension cord if needed). Plug the fan into the same strip or directly into the wall.`,
        `Pack duct-seal putty tightly round the cables on both sides of the port.`,
      ],
      check: ['With the door shut and the fan on low, you can feel air at both grilles.', 'No cable is pinched; nothing rattles on top of the booth.'],
      hardware: '2 collars, 4 duct clamps, 2 grilles, foil tape, fan, duct, light bar, power strip, extension cord, duct-seal putty',
      tip: 'Run the fan on its lowest speed while recording.' },

    { phase: APT, site: true, cutaway: true, title: 'Desk cleats, desk and acoustic panels', tools: ['Drill/driver', 'Level', 'Caulk gun', 'Long sharp knife and straightedge', 'Tape measure'],
      text: 'All heights here are measured from the BOOTH floor. The desk is loose: it rests on a pair of cleats and lifts between sitting height (29") and standing height (42").',
      do: [
        `Screw the four 14" cleats to the side walls in their test-build holes, back ends tight against the back wall: the lower pair with their tops 28 1/4" above the booth floor, the upper pair with their tops 41 1/4". Four 1 5/8" screws each.`,
        `Rest the desk on the lower pair and check it with the level. It should lift out and drop onto the upper pair without binding.`,
        `Back wall: cut one acoustic panel to 24" x 33". Glue it centred on the back wall with its bottom edge 44" above the booth floor (top just under the ceiling).`,
        `Side walls, back zone: cut one panel into two strips 12" x 33". Glue one on each side wall above the upper cleats, bottom edge at 44", tight against the back-wall panel.`,
        `Side walls, front zone: glue one full 24" x 48" panel upright on each side wall, bottom edge 29" above the booth floor, its front edge 1/4" behind the front end of the wall.`,
        `Ceiling: cut one panel to 20" x 21". Glue it between the two vent grilles, tight against the right-hand wall panel, leaving the strip along the left for the light bar.`,
        `Door: glue one full panel to the inside face of the door, centred side to side, bottom edge 2" up from the bottom of the door. Its top stops just under the window. Cut a 4" square notch around the lever.`,
        `For each panel: a zigzag of construction adhesive on the back, press on, hold for a minute. Use the offcuts as you like around the window.`,
        `Lay the rubber-backed mat on the floor.`,
      ],
      check: ['Desk sits level and steady at both heights.', 'The door still closes and latches with its panel on.'],
      hardware: '16 wood screws #8 x 1 5/8", 6 acoustic panels, 2 tubes construction adhesive, floor mat' },

    { phase: APT, site: true, title: 'Assemble the gear cabinets and the anchor post', tools: ['Drill/driver', 'Clamps', 'Square', 'Moving blanket', 'A helper'],
      text: 'Build each cabinet lying on its side on a blanket, in the open floor in front of where it goes, then stand them up and sandwich the post between them. Everything follows your labels, pencil lines and test-build holes.',
      do: [
        `Tower cabinet: lay T-LEFT (the side with the hinge plates, a slide and the 2" cable hole) flat, inside face up. Stand the bay floor at the bottom end, the shelf on the 66" line and the top at the top end, flush front and back. Drive five 1 1/4" pocket screws into each.`,
        `Lay T-RIGHT on top, slide facing in, and drive the other fifteen pocket screws.`,
        `Lay the tower cabinet back on, finished face inward, cable hole toward the top, and drive the 1 1/4" screws into their test-build holes.`,
        `Rower cabinet: lay R-LEFT flat, inside face up. Stand the shelf on the 66" line and the top at the top end, drive five pocket screws each, lay R-RIGHT (hinge plates) on top and drive ten more. Screw its back on the same way.`,
        `Stick a felt pad under each end of all four sides, under the tower bay floor, and under the post and the spacer.`,
        `With your helper, stand the tower cabinet up beside the booth, T-LEFT against the booth. Hold it: it is narrow and tall until it is joined.`,
        `Stand the anchor post against the outside of T-RIGHT, birch face forward, the front of its 2x4s flush with the front edge of the side. From inside the tower cabinet, drive the twelve 3" screws into their test holes. Fix the rear spacer at the back the same way with six.`,
        `Stand the rower cabinet against the other side of the post and spacer. From inside it, drive twelve 3" screws through R-LEFT into the post and six into the spacer.`,
        `Slide the tower tray onto its slides, finger hole at the front, until both sides click. Check it runs out and back.`,
        `Push the eight shelf pins in and drop in the two adjustable shelves. Move them once the rower is in: they only need to clear it.`,
      ],
      check: ['The three pieces measure 41 1/4" across the front and their front edges are in line.', 'Hinge plates are at the front of T-LEFT and R-RIGHT.', 'The tray pulls out 44" and closes fully.'],
      hardware: '50 pocket screws 1 1/4", about 56 wood screws #8 x 1 1/4", 36 construction screws #9 x 3", 8 shelf pins, felt pads',
      tip: 'The rower cabinet has no floor on purpose: the rower is heavy, so it rolls in on its own wheels instead of riding on a slide.' },

    { phase: APT, site: true, title: 'Assemble the litter + shelf unit', tools: ['Drill/driver', 'Clamps', 'Square', 'Moving blanket', 'A helper'],
      text: 'Build it lying on its back on a blanket, in the open floor in front of where it goes, then stand it up. Everything follows your pencil lines and test-build holes.',
      do: [
        `Lay the back end panel (plain plywood) flat on the blanket, lines up.`,
        `Stand the litter bay floor (vinyl side toward the bay, rail on it) at the bottom end, the litter bay ceiling with its underside on the 38 5/8" line and the top with its underside on the 51 1/4" line, each flush with both long edges of the panel. Drive five pocket screws into each.`,
        `Stand the divider between the bay ceiling and the top, centred, and drive its eight pocket screws.`,
        `Lay the front end panel (birch, slat side up) on top. Line up the top, bay floor and bay ceiling with its lines and drive their pocket screws.`,
        `With your helper, stand the unit upright with its open side facing right and its spine side facing the gear cabinet.`,
        `Hold the spine against the closed side, finished face inward, flush all round, and drive the 1 1/4" screws into their test-build holes: every 8" into both end panels and the top, along the bay floor, bay ceiling and divider, and two into the end of the tray rail.`,
        `Pocket-screw the shelf apron back under the top across the rear half of the open shelf.`,
        `Slide the litter tray onto its slides until both sides click. Check it runs out and back.`,
        `Push the hidden drawer in on its runners until it locks. Open it once with the magnetic key to prove it, and keep the key somewhere that is not on the unit.`,
      ],
      check: ['Unit stands plumb and does not rock.', 'The tray pulls out 20" and closes fully.'],
      hardware: 'about 38 pocket screws 1 1/4", about 40 wood screws #8 x 1 1/4"' },

    { phase: APT, site: true, title: 'Line up the three units and join them', tools: ['Drill/driver', '1/4" drill bit', 'Level', 'Shims', 'Clamps'],
      do: [
        `Slide the joined gear cabinets against the booth's right wall, its back the baseboard thickness plus 1/4" off the long wall: that is 1 1/4" closer to the wall than the booth. Slide the shelf unit against the rower cabinet, the same distance off the wall as the booth.`,
        `Set the fronts: lay a straightedge across all three. The slat faces of the booth stiles, the gym cabinet doors and the shelf-unit front should sit in one plane. Nudge the gear cabinets or shelf unit forward or back until they do.`,
        `Shim under the gear cabinet sides and the shelf unit until both are plumb. The gear cabinet's top is level with the booth; the shelf unit is 52" tall and stops below the thermostat.`,
        `Booth to tower cabinet: from inside the tower cabinet, drive four 3" screws through T-LEFT into the booth's wall studs, which are centred 25 1/8" and 44 1/4" from the back of the cabinet. Two screws in each stud, about 20" and 60" up.`,
        `Rower cabinet to shelf unit: clamp R-RIGHT to the shelf unit's spine. Drill six 1/4" holes through both, in two columns 6" from the front and 6" from the back of the spine, at 12", 32" and 46" up. Fit the connector bolts with their cap nuts and tighten.`,
        `Check the cable holes line up between booth and cabinet.`,
      ],
      check: ['All three slat fronts are in one plane.', 'Nothing is fastened to the room walls.'],
      hardware: '4 construction screws #9 x 3", 6 connector bolts with cap nuts, shims' },

    { phase: APT, site: true, title: 'Hang the cabinet doors', tools: ['Screwdriver'],
      do: [
        `Clip the two gear cabinet doors onto their hinge plates: the narrow tower door on the left, the rower door on the right.`,
        `Screw the hook rail to the inside of the rower door, about 60" up, for bands, straps and handles.`,
        `Band anchor rails: hold one rail centred on the solid birch strip of the booth's right-hand stile and the other centred on the anchor post, both plumb and at the same height off the floor. Centred like this they are 19 1/2" apart, either side of the tower door. Mark every mounting hole. Pre-drill 3/16" pilot holes 4" deep and drive a 5/16" x 4 1/2" lag screw with a washer through every hole. Each lag passes through 1 1/2" of birch into solid 2x4.`,
        `Pull the tray out, stand the collapsed tower on it and slide it home. Roll the rower into its cabinet. Keep the tower door shut whenever bands are hooked to the rails.`,
        `Clip the two litter doors on: the one with the cat entry hangs nearest the wall.`,
        `Adjust the hinge screws until every gap is an even 1/8" and the doors close flat. One screw moves the door side to side, one in and out, one up and down.`,
        `Open both litter doors, pull the tray out and set the litter box on it sideways (its 24" side running front to back of the room). Slide it home. The rear part of the bay stays clear as a landing for the cats.`,
      ],
      check: ['Pull hard on each band rail at chest height with a helper watching the top of the unit: nothing moves, creaks or rocks.', 'All four doors open fully and stay closed.', 'No door\'s slat panel rubs its neighbour as it opens. If one does, unscrew that panel and trim 1/4" off its hinge-side edge.', 'A cat-sized hand passes through the entry without catching.'],
      hardware: 'hook rail and its screws; 2 band anchor rails and their lag screws; magnetic catches if needed',
      tip: 'If a tall gear door does not close flat, add a magnetic catch at the top and bottom. To hang things on the slat fronts, drive a screw through the felt between two slats: there is plywood behind every panel. Keep loads on the doors light. The band rails are for band work only: the unit is not fastened to the building, so do not hang or lean your full body weight from the top of a rail.' },

    { phase: APT, site: true, title: 'Final checks', tools: ['Level'],
      do: [
        `Stand in the booth with the door shut, fan on low, and record 30 seconds of silence. Listen back for fan noise or rattles and re-seat anything that buzzes.`,
        `Re-check all three units are plumb once the shelves are loaded, heaviest things lowest.`,
        `Check no part of the booth touches the room walls.`,
        `Keep the numbered bags and this pack. To move out, follow Part 2 backwards.`,
      ] },
  ],
  // qty = packs to buy; each = estimated price per pack.
  hardware: [
    { group: 'Booth: insulation and sealing', name: 'Mineral wool batts, 3 1/2" x 15 1/4" x 47", bag (about 60 sq ft)', qty: 2, each: 75, search: 'Rockwool Comfortbatt R-15 15.25 in x 47 in', note: 'about 85 sq ft of wall and ceiling cavity' },
    { group: 'Booth: insulation and sealing', name: 'Acoustic sealant, 28 oz tube', qty: 3, each: 12, search: 'acoustical sound sealant 28 oz' },
    { group: 'Booth: insulation and sealing', name: 'Anti-vibration rubber pads, 4-pack', qty: 4, each: 10, search: 'anti vibration rubber pads 4 pack', note: 'needs 15, three per sleeper' },
    { group: 'Booth: insulation and sealing', name: 'Acoustic panels, 2" x 24" x 48", 6-pack', qty: 1, each: 140, search: 'acoustic panels 24 in x 48 in 2 in thick' },
    { group: 'Booth: insulation and sealing', name: 'Construction adhesive, 9 oz', qty: 2, each: 6, search: 'Loctite Power Grab construction adhesive', note: 'for the acoustic panels' },
    { group: 'Booth: insulation and sealing', name: 'Rubber-backed floor mat, 2 ft x 3 ft', qty: 1, each: 15, search: 'rubber backed utility mat 2 ft x 3 ft' },
    { group: 'Booth: door', name: '4" ball-bearing door hinge', qty: 4, each: 8, search: '4 in ball bearing door hinge' },
    { group: 'Booth: door', name: 'Passage door lever set', qty: 1, each: 22, search: 'passage door lever' },
    { group: 'Booth: door', name: 'EPDM D-profile weatherstrip, 17 ft', qty: 1, each: 9, search: 'EPDM D profile weatherstrip 17 ft', note: 'needs about 15 ft' },
    { group: 'Booth: door', name: 'Door sweep, 36" (cut to 26 3/4")', qty: 1, each: 12, search: 'door sweep 36 in' },
    { group: 'Booth: door', name: 'Clear acrylic sheet, 18" x 24" x 0.22"', qty: 1, each: 28, search: 'clear acrylic sheet 18 in x 24 in .220', note: 'two 11" x 15" window panes' },
    { group: 'Booth: door', name: 'Clear silicone sealant, 10 oz', qty: 1, each: 8, search: 'clear silicone sealant 10 oz' },
    { group: 'Booth: air, light and power', name: 'Quiet 4" inline duct fan with speed control', qty: 1, each: 100, search: 'AC Infinity Cloudline 4 in inline duct fan' },
    { group: 'Booth: air, light and power', name: 'Insulated flexible duct, 4" x 25 ft', qty: 1, each: 35, search: '4 in x 25 ft insulated flexible duct', note: 'uses about 12 ft' },
    { group: 'Booth: air, light and power', name: '4" duct starting collar', qty: 2, each: 6, search: '4 in duct starting collar' },
    { group: 'Booth: air, light and power', name: '4" duct clamps, 2-pack', qty: 2, each: 5, search: '4 in duct clamp 2 pack' },
    { group: 'Booth: air, light and power', name: '4" round vent grille', qty: 2, each: 7, search: '4 in round louver vent' },
    { group: 'Booth: air, light and power', name: 'Foil duct tape', qty: 1, each: 9, search: 'foil duct tape' },
    { group: 'Booth: air, light and power', name: 'Plug-in LED light bar, 24"', qty: 1, each: 20, search: 'plug in LED under cabinet light bar 24 in' },
    { group: 'Booth: air, light and power', name: '6-outlet power strip, 6 ft cord', qty: 1, each: 12, search: '6 outlet power strip 6 ft cord' },
    { group: 'Booth: air, light and power', name: 'Extension cord, 15 ft, 14 gauge', qty: 1, each: 18, search: '15 ft 14 gauge extension cord', note: 'TBD: length depends on the outlet' },
    { group: 'Booth: air, light and power', name: 'Duct seal putty, 1 lb', qty: 1, each: 5, search: 'duct seal compound 1 lb', note: 'seals the cable port' },
    { group: 'Cabinet hardware', name: 'Full-overlay soft-close cabinet hinges, 10-pack', qty: 1, each: 25, search: 'full overlay soft close cabinet hinge 10 pack', note: 'uses all 10: five per gym door' },
    { group: 'Cabinet hardware', name: 'Inset soft-close cabinet hinges, 2-pack', qty: 3, each: 8, search: 'inset soft close cabinet hinge 2 pack', note: 'three per litter door' },
    { group: 'Cabinet hardware', name: 'Magnetic cabinet lock with magnetic key (child-safety type)', qty: 1, each: 10, search: 'magnetic cabinet lock with key', note: 'hidden drawer; works through the 3/4" top' },
    { group: 'Cabinet hardware', name: 'Push-to-open spring latch, non-magnetic', qty: 1, each: 6, search: 'push to open cabinet latch spring', note: 'pops the hidden drawer out' },
    { group: 'Cabinet hardware', name: 'Full-extension ball-bearing drawer slides, 20", 100 lb, pair', qty: 1, each: 18, search: '20 in full extension ball bearing drawer slides', note: 'litter tray' },
    { group: 'Cabinet hardware', name: 'Heavy-duty full-extension drawer slides, 44", 250 lb, pair', qty: 1, each: 110, search: 'heavy duty full extension drawer slides 44 in 250 lb', note: 'tower tray; must be the 3/4" thick side-mount kind' },
    { group: 'Cabinet hardware', name: 'Shelf pins, 1/4", 20-pack', qty: 1, each: 4, search: '1/4 in shelf pins 20 pack', note: 'needs 8' },
    { group: 'Cabinet hardware', name: 'Hook rail, 24"', qty: 1, each: 14, search: 'wall mounted hook rail 24 in', note: 'inside the rower door' },
    { group: 'Cabinet hardware', name: 'Cabinet pull, 5"', qty: 4, each: 4, search: 'cabinet pull 5 in' },
    { group: 'Cabinet hardware', name: 'Lag screws, 5/16" x 4 1/2", with washers', qty: 12, each: 1, search: '5/16 in x 4-1/2 in lag screw', note: 'TBD: one per mounting hole in the two band anchor rails; the rails themselves you already own' },
    { group: 'Cabinet hardware', name: 'Connector bolts with cap nuts, 1/4"-20, 4-pack', qty: 2, each: 5, search: '1/4-20 joint connector bolt cap nut', note: 'uses 6' },
    { group: 'Cabinet hardware', name: 'Magnetic cabinet catch, 2-pack', qty: 1, each: 4, search: 'magnetic cabinet catch 2 pack', note: 'only if the tall doors bow' },
    { group: 'Cabinet hardware', name: 'Felt furniture pads, heavy duty', qty: 1, each: 6, search: 'heavy duty felt furniture pads' },
    { group: 'Cabinet hardware', name: 'Peel-and-stick vinyl floor tile, 12" x 12"', qty: 8, each: 1.5, search: 'peel and stick vinyl floor tile 12 in x 12 in', note: 'lines the litter bay floor' },
    { group: 'Cabinet hardware', name: 'Composite shims, 12-pack', qty: 1, each: 5, search: 'composite shims 12 pack' },
    { group: 'Screws and glue', name: '#9 x 3" construction screws, 1 lb', qty: 4, each: 11, search: '#9 x 3 in construction screws 1 lb', note: 'framing, joining the panels, the anchor post and its spacer, about 200' },
    { group: 'Screws and glue', name: '#8 x 1 5/8" wood screws, 5 lb', qty: 1, each: 30, search: '#8 x 1-5/8 in wood screws 5 lb', note: 'floor deck, booth skins, desk cleats and tower tray, about 380' },
    { group: 'Screws and glue', name: '#8 x 1 1/4" wood screws, 1 lb', qty: 1, each: 9, search: '#8 x 1-1/4 in wood screws 1 lb', note: 'cabinet back, shelf-unit spine, door stops and tray, about 115' },
    { group: 'Screws and glue', name: '1 1/4" coarse pocket-hole screws, 100-pack', qty: 1, each: 7, search: 'Kreg 1-1/4 in coarse pocket hole screws 100', note: 'needs about 90' },
    { group: 'Screws and glue', name: 'Wood glue, 16 oz', qty: 2, each: 8, search: 'Titebond II wood glue 16 oz', note: 'door lamination, the birch booth face and the tower tray' },
    { group: 'Slat panels (Costco or similar, not a Home Depot / Lowe\'s item)', name: 'Oak acoustic slat wall panel on black felt, about 94 1/2" x 25" x 3/4"', qty: 6, each: 150, search: 'oak acoustic wood slat wall panel 94.5 in', note: 'TBD: price and exact size depend on the Costco pack; the plan needs eleven pieces 47 1/4" x 25.2", about 91 sq ft before cutting' },
    { group: 'Slat panels (Costco or similar, not a Home Depot / Lowe\'s item)', name: 'Black wood screws, #8 x 1", 100-pack', qty: 2, each: 7, search: '#8 x 1 in black wood screws 100 pack', note: 'needs about 180' },
    { group: 'Slat panels (Costco or similar, not a Home Depot / Lowe\'s item)', name: 'Cabinet pull screws, #8-32 x 2", 4-pack', qty: 1, each: 4, search: '8-32 x 2 in cabinet pull screws', note: 'pulls now go through door plus slat panel' },
    { group: 'Finish', name: 'Birch iron-on edge banding, 3/4" x 250 ft', qty: 1, each: 38, search: 'birch edge banding 3/4 in x 250 ft', note: 'needs about 110 ft' },
    { group: 'Finish', name: 'Water-based clear satin polyurethane, 1 gal', qty: 2, each: 55, search: 'water based polyurethane clear satin 1 gallon' },
    { group: 'Finish', name: 'Sanding discs, 120 and 220 grit assortment', qty: 2, each: 10, search: 'sanding discs 5 in 120 220 grit assortment' },
    { group: 'Finish', name: 'Finish applicator pads / foam brushes', qty: 1, each: 8, search: 'polyurethane applicator pad' },
    { group: 'Packing and moving', name: 'Stretch wrap, 20" roll', qty: 1, each: 22, search: 'stretch wrap 20 in roll' },
    { group: 'Packing and moving', name: 'Moving blankets, 2-pack', qty: 3, each: 16, search: 'moving blankets 2 pack' },
    { group: 'Packing and moving', name: 'Ratchet straps, 4-pack', qty: 1, each: 18, search: 'ratchet straps 4 pack' },
    { group: 'Packing and moving', name: 'Painter\'s tape, 1.5"', qty: 1, each: 7, search: 'painters tape 1.5 in', note: 'part labels' },
    { group: 'Packing and moving', name: 'Zip bags, quart, box', qty: 1, each: 5, search: 'quart zip storage bags', note: 'one hardware bag per assembly step' },
  ],
};
