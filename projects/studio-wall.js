// Corner storage wall: voice booth | gear cabinet | hidden litter + shelves.
// Axes (inches): x = left-to-right facing the unit, y = up from the floor, z = depth, 0 at the BACK wall.
// The left end (x = 0) and the back (z = 0) are against the room walls.

// ---- the numbers still to be confirmed: change here and everything follows ----
const H = 84;       // overall height. TBD: measure the ceiling (needs H + 12" for the vent ducts on top)
const BW = 36;      // booth outside width. TBD: tape-out test for sitting room. Gear cabinet gets the rest.
const X2 = 72;      // where the litter/shelf unit starts
const XR = 95.875;  // right end; 1/8" under 8 ft so both 23 7/8" end panels come out of one sheet
const D = 48;       // overall depth

const FL = 2.25;            // booth floor surface (2x4 sleepers on the flat + 3/4" deck)
const WT = H - 4;           // top of booth walls (ceiling frame 3 1/2" + 1/2" skin above)
const STUD = WT - FL - 3;   // stud length between plates
const OUT = WT - FL;        // outer skin height
const INN = OUT - 0.5;      // inner skin height (tucks under the inner ceiling skin)

const parts = [];
let unit = 'Voice booth'; // which unit the parts being added belong to (viewer can show/hide by unit)
const add = (step, name, mat, size, pos) => parts.push({ name, mat, size, pos, step, group: unit });
const ref = (step, name, note, color, size, pos) => parts.push({ name, ref: true, note, color, size, pos, step, group: unit });

// ---------- VOICE BOOTH (x 0..BW) ----------
// 4: floor platform
for (const z of [0, 11.125, 22.25, 33.375, 44.5]) add(4, 'Floor sleeper', '2x4', [BW, 1.5, 3.5], [0, 0, z]);
add(4, 'Booth floor deck', 'ply3/4', [BW, 0.75, D], [0, 1.5, 0]);

// 5: wall frames. Back and front walls run full width; side walls fit between them.
for (const [y, z] of [[FL, 0.5], [WT - 1.5, 0.5], [WT - 1.5, 43.75]]) add(5, 'Long wall plate', '2x4', [BW, 1.5, 3.5], [0, y, z]);
for (const x of [0, BW - 4.5]) add(5, 'Door-side bottom plate', '2x4', [4.5, 1.5, 3.5], [x, FL, 43.75]);
for (const x of [1, BW / 2 - 0.75, BW - 2.5]) add(5, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 0.5]);
for (const x of [0, 3, BW - 4.5, BW - 1.5]) add(5, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 43.75]);
for (const x of [0.5, BW - 4]) {
  for (const y of [FL, WT - 1.5]) add(5, 'Side wall plate', '2x4', [3.5, 1.5, 39.75], [x, y, 4]);
  for (const z of [4, 23.125, 42.25]) add(5, 'Wall stud', '2x4', [3.5, STUD, 1.5], [x, FL + 1.5, z]);
}

// 6: outer skins (hidden against the room walls and the gear cabinet)
add(6, 'Back wall outer skin', 'ply1/2', [BW, OUT, 0.5], [0, FL, 0]);
for (const x of [0, BW - 0.5]) add(6, 'Side wall outer skin', 'ply1/2', [0.5, OUT, 39.75], [x, FL, 4]);

// 7: the visible birch face around the door
for (const x of [0, BW - 4.5]) add(7, 'Booth face stile', 'birch3/4', [4.5, OUT, 0.75], [x, FL, 47.25]);
add(7, 'Booth face header', 'birch3/4', [BW - 9, 1.5, 0.75], [4.5, WT - 1.5, 47.25]);

// 8: ceiling frame + top skin
for (const z of [0, 46.5]) add(8, 'Ceiling rim', '2x4', [BW, 3.5, 1.5], [0, WT, z]);
for (let i = 0; i < 4; i++) add(8, 'Ceiling joist', '2x4', [1.5, 3.5, 45], [i * (BW - 1.5) / 3, WT, 1.5]);
add(8, 'Ceiling top skin', 'ply1/2', [BW, 0.5, 47.875], [0, WT + 3.5, 0.125]);

// 9: insulation, then inner skins from inside the booth
add(9, 'Ceiling inner skin', 'ply1/2', [BW - 8, 0.5, 39.75], [4, WT - 0.5, 4]);
add(9, 'Back wall inner skin', 'ply1/2', [BW - 8, INN, 0.5], [4, FL, 4]);
for (const x of [4, BW - 4.5]) add(9, 'Side wall inner skin', 'ply1/2', [0.5, INN, 39.25], [x, FL, 4.5]);

// 10: door (inset, flush with the face, two glued layers = 1 1/2" thick)
for (const x of [4.5, BW - 5.25]) add(10, 'Door stop, side', '1x2', [0.75, OUT - 1.5, 1.5], [x, FL, 45]);
add(10, 'Door stop, top', '1x2', [BW - 10.5, 0.75, 1.5], [5.25, WT - 2.25, 45]);
for (const z of [46.5, 47.25]) add(10, 'Booth door layer', 'birch3/4', [BW - 9.25, OUT - 1.75, 0.75], [4.625, FL + 0.125, z]);
ref(10, 'Door window', 'Cutout 10" x 14" through both door layers, 1/4" acrylic pane on each face', '#9cc4d8', [10, 14, 1.7], [BW / 2 - 5, 54, 46.4]);

// 11: services
ref(11, 'Air intake port', '4" hole through the ceiling panel, insulated flex duct above', '#444', [4, 6.5, 4], [6, WT - 1.5, 7]);
ref(11, 'Air exhaust port', '4" hole through the ceiling panel to the inline fan', '#444', [4, 6.5, 4], [BW - 11, WT - 1.5, 36]);
ref(11, 'Cable port', '2" hole through the right wall into the gear cabinet. TBD: move to suit the outlet', '#444', [5.5, 2.5, 2.5], [BW - 5, 33, 8]);

// 12: desk that lifts between a sitting and a standing pair of cleats
for (const y of [27, 40.5]) for (const x of [4.5, BW - 5.25]) add(12, 'Desk cleat', '1x2', [0.75, 1.5, 14], [x, y, 4.5]);
add(12, 'Booth desk', 'birch3/4', [BW - 9, 0.75, 14], [4.5, 28.5, 4.5]);

// ---------- GEAR CABINET (x BW..X2), no bottom so the rower rolls straight in ----------
unit = 'Gear cabinet';
const GW = X2 - BW - 1.5; // inside width
for (const x of [BW, X2 - 0.75]) add(13, 'Gear cabinet side', 'birch3/4', [0.75, H, 47.25], [x, 0, 0]);
add(13, 'Gear cabinet top', 'birch3/4', [GW, 0.75, 47.25], [BW + 0.75, H - 0.75, 0]);
add(13, 'Gear cabinet back', 'birch1/2', [GW, H - 0.75, 0.5], [BW + 0.75, 0, 0]);
add(13, 'Gear cabinet shelf', 'birch3/4', [GW, 0.75, 46.75], [BW + 0.75, 66, 0.5]);
const DW = (X2 - BW - 0.375) / 2; // two overlay doors, 1/8" gaps
for (const x of [BW + 0.125, BW + 0.25 + DW]) add(17, 'Gear cabinet door', 'birch3/4', [DW, H - 0.625, 0.75], [x, 0.5, 47.25]);

// ---------- LITTER + SHELF UNIT (x X2..XR), opens toward the right end ----------
unit = 'Litter + shelf unit';
const UD = XR - X2; // 23 7/8"
for (const z of [0, 47.25]) add(14, 'Shelf unit end panel', 'birch3/4', [UD, H, 0.75], [X2, 0, z]);
add(14, 'Shelf unit spine', 'birch1/2', [0.5, H - 0.75, 46.5], [X2, 0, 0.75]);
add(14, 'Shelf unit top', 'birch3/4', [UD, 0.75, 46.5], [X2, H - 0.75, 0.75]);
for (const y of [0, 26]) add(14, 'Litter bay floor/ceiling', 'birch3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, y, 0.75]);
add(15, 'Shelf divider', 'birch3/4', [UD - 0.5, H - 27.5, 0.75], [X2 + 0.5, 26.75, 23.625]);
for (const y of [40.25, 54.5, 68.75]) for (const z of [0.75, 24.375]) add(15, 'Shelf', 'birch3/4', [UD - 0.5, 0.75, 22.875], [X2 + 0.5, y, z]);
for (const z of [0.875, 24.0625]) add(17, 'Litter bay door', 'birch3/4', [0.75, 25, 23.0625], [XR - 0.75, 0.875, z]);
ref(17, 'Cat entry', 'Cutout 8" wide x 9" tall in the rear litter door, 2" up from its bottom edge', '#333', [0.9, 9, 8], [XR - 0.825, 2.875, 8]);
for (const z of [3, 26]) ref(17, 'Litter box', 'Your own box; bay is 46 1/2" wide x 23 3/8" deep x 25 1/4" tall inside', '#8fa3ad', [15, 6, 19], [X2 + 4, 0.75, z]);

globalThis.PROJECT = {
  name: 'Studio Wall: Booth, Gear Cabinet, Litter + Shelves',
  description: 'Corner unit, 8 ft long x 4 ft deep x 7 ft tall, in light birch. Left: insulated voice booth with a sealed door. Middle: floor-level cabinet for the collapsed pull-up tower and folded rower. Right: hidden litter bay with open shelves above, facing the right end. Three units, screwed together without glue between them and not fastened to the walls, so it can leave with you.',
  parts,
  steps: [
    { title: 'Tape it out and confirm the open numbers', tools: ['Tape measure', 'Painter\'s tape', 'Level'],
      text: 'Before buying anything: (1) Measure the ceiling in the corner. You need the 84" unit height plus about 12" above the booth for the ventilation duct and fan. (2) Tape the booth interior on the floor, 27" wide x 39 1/4" deep, and try it with your chair and a mic stand. (3) Note where the outlets fall on both walls, and measure how far the baseboards stand off the wall; the units will sit that far out. If the height or booth width needs to change, tell me the new numbers and I will regenerate the plans.',
      tip: 'Standing headroom inside the booth is about 75" once 2" acoustic panels are on the ceiling.' },
    { title: 'Cut all the parts', tools: ['Table saw', 'Circular saw', 'Miter saw', 'Tape measure'],
      text: 'Follow the Cut List page. Break the plywood sheets into manageable pieces with the circular saw first (several parts are a full 47 1/4" or 48" wide), then trim to final size on the table saw. Cut all 2x4 and 1x2 parts on the miter saw with a stop block so matching parts are identical. Label every part in pencil on a face that will be hidden.',
      tip: 'Cut the birch with the good face up on the table saw and down with a circular saw, and use a fine-tooth plywood blade to avoid chipping the veneer.' },
    { title: 'Edge-band, sand and pre-finish the birch', tools: ['Household iron', 'Edge trimmer or sharp chisel', 'Sander'],
      text: 'Iron birch edge banding onto every plywood edge that will show: all four edges of the cabinet and litter doors and the booth door (after its layers are glued in step 10), the front edges of the shelf-unit panels, shelves and divider, and the inner edges of the booth face stiles and header. Trim flush, sand everything to 220 grit, then apply water-based clear satin polyurethane: three coats on outside faces and shelves, two inside. Finishing flat now is far easier than after assembly.',
      tip: 'Water-based poly keeps birch pale; oil-based finishes turn it amber.' },
    { title: 'Build the booth floor platform', tools: ['Drill/driver', 'Square'],
      text: 'Lay the five 36" sleepers flat (wide face down), parallel to the back wall, at 0", 11 1/8", 22 1/4", 33 3/8" and 44 1/2" from the back edge. Stick an anti-vibration pad under each end and the middle of every sleeper. Screw the 36" x 48" deck down with 1 5/8" screws every 8". Set the platform in the corner, held off both walls by the baseboard thickness, and shim it level.' },
    { title: 'Frame the four booth walls', tools: ['Drill/driver', 'Square', 'Clamps'],
      text: 'Build each frame flat on the floor with two 3" screws through the plate into each stud end. BACK: two 36" plates, studs at 1", 17 1/4" and 33 1/2" from the left end. SIDES (two): two 39 3/4" plates each, a stud at each end and one centred. FRONT: one 36" top plate; at each end a 4 1/2" bottom plate carrying two studs (one at the outer end, one at the door edge), leaving a 27" door opening with no plate across the floor.' },
    { title: 'Skin the outside of the back and side walls', tools: ['Drill/driver', 'Caulk gun'],
      text: 'While the frames are still flat, run a bead of acoustic sealant on the framing and screw on the 1/2" outer skins with 1 5/8" screws every 8". The back skin covers the whole frame. Each side skin is flush with the frame at both ends and overhangs the outside by nothing. These faces end up against the room walls and the gear cabinet, so appearance does not matter; airtightness does.' },
    { title: 'Stand the walls and fit the birch face', tools: ['Drill/driver', 'Level', 'Caulk gun', 'A helper'],
      text: 'Stand the back wall on the platform, flush with its back edge, and screw down through the bottom plate into the deck every 12" with 3" screws. Add the left wall, then the right, butted against the back frame, then the front frame across their ends. Seal each joint with acoustic sealant and screw the frames to each other through the end studs and plates (3" screws every 12"). Check the door opening is plumb and 27" wide top and bottom. Glue and screw the two birch stiles and the header to the front frame, screwing from the door opening side and through the back of the frame where possible so no screw heads show.',
      tip: 'No glue between wall panels: screws and sealant only, so the booth can be taken apart when you move.' },
    { title: 'Build and fit the ceiling', tools: ['Drill/driver', 'Step ladder', 'A helper'],
      text: 'Screw the four 45" joists between the two 36" rims (joists at 0", 11 1/2", 23" and 34 1/2"). Screw the top skin on, flush at the front and sides. Lift the panel onto the walls, flush on all sides, bed it in acoustic sealant and fasten from inside by driving 3" screws up through the wall top plates into the rims and joists.' },
    { title: 'Insulate and close up the inside', tools: ['Utility knife or bread knife', 'Drill/driver', 'Dust mask, gloves'],
      text: 'Before closing anything, cut the two 4" vent holes in the ceiling top skin and the 2" cable hole in the right wall outer skin (positions in step 11). Friction-fit mineral wool into every wall and ceiling cavity, cutting it snug around the holes. Screw up the inner ceiling skin first, then the back inner skin, then the two side inner skins, which tuck under the ceiling skin and hold its edges. Continue the vent and cable holes through the inner skins. Run acoustic sealant along every inside corner and around the floor.' },
    { title: 'Build and hang the booth door', tools: ['Clamps', 'Jigsaw', 'Router', 'Drill/driver', 'Chisel'],
      text: 'Glue the two door layers face to face, good faces out, and clamp or weight them flat overnight. Cut the 10" x 14" window opening with its bottom edge 51 5/8" up from the bottom of the door, centred side to side. Rout a 1/4" deep, 1/2" wide rabbet around the opening on both faces, bed an 11" x 15" acrylic pane in clear silicone on each face. Screw the 1x2 stops to the sides and top of the opening, set back 1 1/2" from the birch face, and stick the D-profile weatherstrip to their front faces. Hang the door on three 4" hinges on the LEFT (wall side) so it swings out against the wall. Fit the lever latch, then the door sweep so it brushes the deck.',
      tip: 'The door weighs about 65 lb. Rest it on 1/8" shims in the opening while you mark and screw the hinges.' },
    { title: 'Ventilation, light, power and cables', tools: ['Drill/driver', 'Hole saw (4 1/4" and 2")', 'Foil tape'],
      text: 'Fit a 4" collar in each ceiling hole: intake near the back-left, exhaust near the front-right. On top of the booth, connect the exhaust collar to the inline fan with 6 ft of insulated flex duct and leave the fan blowing into the room; run another 6 ft of insulated duct from the intake collar, snaked in an S so sound has no straight path. Screw the vent grilles over both holes inside. Mount the LED light on the ceiling and the power strip under the desk position; feed its cord and your mic/USB cables through the 2" port into the gear cabinet and on to the wall outlet. Pack the port with duct-seal putty around the cables.',
      tip: 'Run the fan on its lowest speed while recording; the insulated duct is what keeps it quiet.' },
    { title: 'Acoustic panels and the desk', tools: ['Drill/driver', 'Level', 'Caulk gun'],
      text: 'Glue and screw the four desk cleats to the side walls, back ends against the back wall: one pair with tops at 28 1/2" above the booth floor (sitting, desk surface 29 1/4") and one pair with tops at 42" (standing). The desk just rests on a pair and lifts between them. Fix the acoustic panels with construction adhesive: two on each side wall and one on the back wall above desk height, one on the ceiling between the vents, and offcuts on the inside of the door around the window. Lay the mat on the floor.' },
    { title: 'Assemble the gear cabinet', tools: ['Pocket-hole jig', 'Drill/driver', 'Clamps', 'Square'],
      text: 'Drill pocket holes (jig set for 3/4" stock) along both ends of the top and the shelf, on the faces that point up. Stand the two sides, screw the top between them flush with their top and back edges using 1 1/4" pocket screws, no glue. Screw the 1/2" back between the sides, under the top, with 1 1/4" screws every 8"; it squares the box. Fit the shelf with its top face 66 3/4" above the floor, tight against the back. Stick felt pads under the sides. There is no bottom panel, so the rower and tower roll in on the room floor.' },
    { title: 'Assemble the litter + shelf unit carcass', tools: ['Pocket-hole jig', 'Drill/driver', 'Clamps', 'Square'],
      text: 'The two 23 7/8" x 84" end panels are the front (facing the room) and back (against the wall) of this unit; it opens to the right. Drill pocket holes in the ends of the top and both litter-bay panels, on faces that will not be seen. Screw the floor panel between the end panels at the very bottom, the bay ceiling with its underside 26" up, and the top flush with the tops, all set 1/2" in from the left edge to leave room for the spine. Screw the 1/2" spine into that recess with 1 1/4" screws every 8". Line the litter bay floor and 4" up its walls with peel-and-stick vinyl tile.' },
    { title: 'Fit the divider and shelves', tools: ['Pocket-hole jig', 'Drill/driver', 'Square'],
      text: 'Centre the divider between the end panels above the litter bay and fasten with pocket screws at top and bottom. Fit the six shelves with pocket holes on their undersides: shelf tops at 41", 55 1/4" and 69 1/2" above the floor, giving openings of about 13 1/2".' },
    { title: 'Line up the three units and bolt them together', tools: ['Drill/driver', 'Level', 'Shims', 'Clamps'],
      text: 'Slide the gear cabinet against the booth and the shelf unit against the gear cabinet, fronts flush. Shim until all three are plumb and the faces line up. Screw the gear cabinet\'s left side to the booth with four 3" screws into the booth\'s wall studs. Join the gear cabinet\'s right side to the shelf-unit spine with eight connector bolts (two columns of four). Nothing is fastened to the room walls.' },
    { title: 'Hang the cabinet doors and cut the cat entry', tools: ['Drill/driver', '35 mm Forstner bit', 'Jigsaw', 'Router'],
      text: 'Cut the cat entry in the REAR litter door (the one nearest the wall): 8" wide x 9" tall, 2" up from the bottom edge, about 7" in from the hinge edge; round the corners, ease the edges with the router and seal the cut edges with finish. Bore 35 mm hinge cups 3" from the ends of each door: four full-overlay hinges on each gear cabinet door, two inset hinges on each litter door (hinged at the outer edges). Hang, then adjust for even 1/8" gaps. Fit the four pulls.',
      tip: 'Tall plywood doors can bow slightly. If the gear doors do not close flat, add a magnetic catch at the top and bottom.' },
    { title: 'Final checks', tools: ['Level'],
      text: 'Close the booth door on a strip of paper all the way round: it should grip everywhere; adjust the stops or weatherstrip where it slides free. Run the fan and check air is moving at both vents. Re-check the units are plumb after loading the shelves, and put the heaviest things on the lowest shelves.' },
  ],
  // qty = packs to buy; each = estimated price per pack.
  hardware: [
    { group: 'Booth: insulation and sealing', name: 'Mineral wool batts, 3 1/2" x 15 1/4" x 47", bag (about 60 sq ft)', qty: 2, each: 75, search: 'Rockwool Comfortbatt R-15 15.25 in x 47 in', note: 'about 85 sq ft of wall and ceiling cavity' },
    { group: 'Booth: insulation and sealing', name: 'Acoustic sealant, 28 oz tube', qty: 3, each: 12, search: 'acoustical sound sealant 28 oz' },
    { group: 'Booth: insulation and sealing', name: 'Anti-vibration rubber pads, 4-pack', qty: 4, each: 10, search: 'anti vibration rubber pads 4 pack', note: 'needs 15, three per sleeper' },
    { group: 'Booth: insulation and sealing', name: 'Acoustic panels, 2" x 24" x 48", 6-pack', qty: 1, each: 140, search: 'acoustic panels 24 in x 48 in 2 in thick' },
    { group: 'Booth: insulation and sealing', name: 'Construction adhesive, 9 oz', qty: 2, each: 6, search: 'Loctite Power Grab construction adhesive', note: 'for the acoustic panels' },
    { group: 'Booth: insulation and sealing', name: 'Rubber-backed floor mat, 2 ft x 3 ft', qty: 1, each: 15, search: 'rubber backed utility mat 2 ft x 3 ft' },
    { group: 'Booth: door', name: '4" ball-bearing door hinge', qty: 3, each: 8, search: '4 in ball bearing door hinge' },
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
    { group: 'Cabinet hardware', name: 'Full-overlay soft-close cabinet hinges, 10-pack', qty: 1, each: 25, search: 'full overlay soft close cabinet hinge 10 pack', note: 'needs 8 for the gear cabinet doors' },
    { group: 'Cabinet hardware', name: 'Inset soft-close cabinet hinges, 2-pack', qty: 2, each: 8, search: 'inset soft close cabinet hinge 2 pack', note: 'litter bay doors' },
    { group: 'Cabinet hardware', name: 'Cabinet pull, 5"', qty: 4, each: 4, search: 'cabinet pull 5 in' },
    { group: 'Cabinet hardware', name: 'Connector bolts with cap nuts, 1/4"-20, 4-pack', qty: 2, each: 5, search: '1/4-20 joint connector bolt cap nut' },
    { group: 'Cabinet hardware', name: 'Magnetic cabinet catch, 2-pack', qty: 1, each: 4, search: 'magnetic cabinet catch 2 pack', note: 'only if the tall doors bow' },
    { group: 'Cabinet hardware', name: 'Felt furniture pads, heavy duty', qty: 1, each: 6, search: 'heavy duty felt furniture pads' },
    { group: 'Cabinet hardware', name: 'Peel-and-stick vinyl floor tile, 12" x 12"', qty: 16, each: 1.5, search: 'peel and stick vinyl floor tile 12 in x 12 in', note: 'lines the litter bay floor and lower walls' },
    { group: 'Cabinet hardware', name: 'Composite shims, 12-pack', qty: 1, each: 5, search: 'composite shims 12 pack' },
    { group: 'Screws and glue', name: '#9 x 3" construction screws, 1 lb', qty: 4, each: 11, search: '#9 x 3 in construction screws 1 lb', note: 'framing and joining the units, about 220' },
    { group: 'Screws and glue', name: '#8 x 1 5/8" wood screws, 5 lb', qty: 1, each: 30, search: '#8 x 1-5/8 in wood screws 5 lb', note: 'all booth skins, about 500' },
    { group: 'Screws and glue', name: '#8 x 1 1/4" wood screws, 1 lb', qty: 1, each: 9, search: '#8 x 1-1/4 in wood screws 1 lb', note: 'cabinet backs, door stops, cleats' },
    { group: 'Screws and glue', name: '1 1/4" coarse pocket-hole screws, 100-pack', qty: 2, each: 7, search: 'Kreg 1-1/4 in coarse pocket hole screws 100', note: 'needs about 130' },
    { group: 'Screws and glue', name: 'Wood glue, 16 oz', qty: 1, each: 8, search: 'Titebond II wood glue 16 oz' },
    { group: 'Finish', name: 'Birch iron-on edge banding, 3/4" x 250 ft', qty: 1, each: 38, search: 'birch edge banding 3/4 in x 250 ft', note: 'needs about 145 ft' },
    { group: 'Finish', name: 'Water-based clear satin polyurethane, 1 gal', qty: 2, each: 55, search: 'water based polyurethane clear satin 1 gallon' },
    { group: 'Finish', name: 'Sanding discs, 120 and 220 grit assortment', qty: 2, each: 10, search: 'sanding discs 5 in 120 220 grit assortment' },
    { group: 'Finish', name: 'Finish applicator pads / foam brushes', qty: 1, each: 8, search: 'polyurethane applicator pad' },
  ],
};
