// Corner storage wall: voice booth | gear cabinet | hidden litter + shelves.
// Built as a flat-pack: everything is cut, finished and pre-assembled into panels at home,
// driven to the apartment, and put together there with a drill/driver.
// Axes (inches): x = left-to-right facing the unit, y = up from the floor, z = depth, 0 at the BACK wall.
// The left end (x = 0) and the back (z = 0) are against the room walls.

// ---- the numbers still to be confirmed: change here and everything follows ----
const H = 84;       // overall height. TBD: measure the apartment ceiling (needs H + 12" for the vent ducts on top)
const BW = 36;      // booth outside width. TBD: tape-out test for sitting room. Gear cabinet gets the rest.
const X2 = 72;      // where the litter/shelf unit starts
const XR = 95.875;  // right end, 1/8" under 8 ft
const D = 48;       // overall depth

const FL = 2.25;            // booth floor surface (2x4 sleepers on the flat + 3/4" deck)
const WT = H - 4;           // top of booth walls (ceiling frame 3 1/2" + skin above)
const STUD = WT - FL - 3;   // stud length between plates
const OUT = WT - FL;        // outer skin height
const INN = OUT - 0.5;      // inner skin height (tucks under the inner ceiling skin)
const O = 0.4375;           // 7/16" OSB on the faces nobody sees

// step = when the part is made or first fitted at home; at = when it goes in at the apartment.
const parts = [];
let unit = 'Voice booth', asm = null; // asm = the labelled, pre-built panel a part travels in
const add = (step, at, name, mat, size, pos) => parts.push({ name, mat, size, pos, step, at, group: unit, asm });
const ref = (step, at, name, note, color, size, pos) => parts.push({ name, ref: true, note, color, size, pos, step, at, group: unit, asm });

// ---------- VOICE BOOTH (x 0..BW) ----------
asm = 'Panel F: floor platform';
for (const z of [0, 11.125, 22.25, 33.375, 44.5]) add(4, 14, 'Floor sleeper', '2x4', [BW, 1.5, 3.5], [0, 0, z]);
add(4, 14, 'Booth floor deck', 'ply3/4', [BW, 0.75, D], [0, 1.5, 0]);

asm = 'Panel A: back wall';
for (const y of [FL, WT - 1.5]) add(5, 15, 'Long wall plate', '2x4', [BW, 1.5, 3.5], [0, y, 0.5]);
for (const x of [1, BW / 2 - 0.75, BW - 2.5]) add(5, 15, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 0.5]);
add(6, 15, 'Back wall outer skin', 'osb7/16', [BW, OUT, O], [0, FL, 0.5 - O]);

for (const [name, x, skinX] of [['Panel B: left wall', 0.5, 0.5 - O], ['Panel C: right wall', BW - 4, BW - 0.5]]) {
  asm = name;
  for (const y of [FL, WT - 1.5]) add(5, 15, 'Side wall plate', '2x4', [3.5, 1.5, 39.75], [x, y, 4]);
  for (const z of [4, 23.125, 42.25]) add(5, 15, 'Wall stud', '2x4', [3.5, STUD, 1.5], [x, FL + 1.5, z]);
  add(6, 15, 'Side wall outer skin', 'osb7/16', [O, OUT, 39.75], [skinX, FL, 4]);
}

asm = 'Panel D: front frame';
add(5, 15, 'Long wall plate', '2x4', [BW, 1.5, 3.5], [0, WT - 1.5, 43.75]);
for (const x of [0, BW - 4.5]) add(5, 15, 'Door-side bottom plate', '2x4', [4.5, 1.5, 3.5], [x, FL, 43.75]);
for (const x of [0, 3, BW - 4.5, BW - 1.5]) add(5, 15, 'Wall stud', '2x4', [1.5, STUD, 3.5], [x, FL + 1.5, 43.75]);
for (const x of [0, BW - 4.5]) add(6, 15, 'Booth face stile', 'birch3/4', [4.5, OUT, 0.75], [x, FL, 47.25]);
add(6, 15, 'Booth face header', 'birch3/4', [BW - 9, 1.5, 0.75], [4.5, WT - 1.5, 47.25]);

asm = 'Panel E: ceiling';
for (const z of [0, 46.5]) add(7, 16, 'Ceiling rim', '2x4', [BW, 3.5, 1.5], [0, WT, z]);
for (let i = 0; i < 4; i++) add(7, 16, 'Ceiling joist', '2x4', [1.5, 3.5, 45], [i * (BW - 1.5) / 3, WT, 1.5]);
add(7, 16, 'Ceiling top skin', 'osb7/16', [BW, O, 47.875], [0, WT + 3.5, 0.125]);

asm = null; // loose, labelled parts
add(10, 17, 'Ceiling inner skin', 'ply1/2', [BW - 8, 0.5, 39.75], [4, WT - 0.5, 4]);
add(10, 17, 'Back wall inner skin', 'ply1/2', [BW - 8, INN, 0.5], [4, FL, 4]);
for (const x of [4, BW - 4.5]) add(10, 17, 'Side wall inner skin', 'ply1/2', [0.5, INN, 39.25], [x, FL, 4.5]);

for (const x of [4.5, BW - 5.25]) add(10, 18, 'Door stop, side', '1x2', [0.75, OUT - 1.5, 1.5], [x, FL, 45]);
add(10, 18, 'Door stop, top', '1x2', [BW - 10.5, 0.75, 1.5], [5.25, WT - 2.25, 45]);
asm = 'Panel G: booth door';
add(9, 18, 'Booth door inner layer', 'ply3/4', [BW - 9.25, OUT - 1.75, 0.75], [4.625, FL + 0.125, 46.5]);
add(9, 18, 'Booth door outer layer', 'birch3/4', [BW - 9.25, OUT - 1.75, 0.75], [4.625, FL + 0.125, 47.25]);
ref(9, 18, 'Door window', 'Cutout 10" x 14" through both door layers, 1/4" acrylic pane on each face', '#9cc4d8', [10, 14, 1.7], [BW / 2 - 5, 54, 46.4]);
asm = null;

ref(7, 19, 'Air intake port', '4" hole through the ceiling panel, insulated flex duct above', '#444', [4, 6.5, 4], [6, WT - 1.5, 7]);
ref(7, 19, 'Air exhaust port', '4" hole through the ceiling panel to the inline fan', '#444', [4, 6.5, 4], [BW - 11, WT - 1.5, 36]);
ref(8, 19, 'Cable port', '2" hole through the right wall into the gear cabinet. TBD: move to suit the outlet', '#444', [5.5, 2.5, 2.5], [BW - 5, 33, 8]);

for (const y of [27, 40.5]) for (const x of [4.5, BW - 5.25]) add(10, 20, 'Desk cleat', '1x2', [0.75, 1.5, 14], [x, y, 4.5]);
add(10, 20, 'Booth desk', 'birch3/4', [BW - 9, 0.75, 14], [4.5, 28.5, 4.5]);

// ---------- GEAR CABINET (x BW..X2), no bottom so the rower rolls straight in ----------
unit = 'Gear cabinet';
const GW = X2 - BW - 1.5; // inside width
for (const x of [BW, X2 - 0.75]) add(11, 21, 'Gear cabinet side', 'ply3/4', [0.75, H, 47.25], [x, 0, 0]);
add(11, 21, 'Gear cabinet top', 'ply3/4', [GW, 0.75, 47.25], [BW + 0.75, H - 0.75, 0]);
add(11, 21, 'Gear cabinet back', 'birch1/2', [GW, H - 0.75, 0.5], [BW + 0.75, 0, 0]);
add(11, 21, 'Gear cabinet shelf', 'birch3/4', [GW, 0.75, 46.75], [BW + 0.75, 66, 0.5]);
const DW = (X2 - BW - 0.375) / 2; // two overlay doors, 1/8" gaps
for (const x of [BW + 0.125, BW + 0.25 + DW]) add(11, 24, 'Gear cabinet door', 'birch3/4', [DW, H - 0.625, 0.75], [x, 0.5, 47.25]);

// ---------- LITTER + SHELF UNIT (x X2..XR), opens toward the right end ----------
unit = 'Litter + shelf unit';
const UD = XR - X2; // 23 7/8"
add(12, 22, 'Shelf unit back end panel', 'ply3/4', [UD, H, 0.75], [X2, 0, 0]);
add(12, 22, 'Shelf unit front end panel', 'birch3/4', [UD, H, 0.75], [X2, 0, 47.25]);
add(12, 22, 'Shelf unit spine', 'birch1/2', [0.5, H - 0.75, 46.5], [X2, 0, 0.75]);
add(12, 22, 'Shelf unit top', 'ply3/4', [UD, 0.75, 46.5], [X2, H - 0.75, 0.75]);
add(12, 22, 'Litter bay floor', 'ply3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, 0, 0.75]);
add(12, 22, 'Litter bay ceiling', 'birch3/4', [UD - 0.5, 0.75, 46.5], [X2 + 0.5, 26, 0.75]);
add(12, 22, 'Shelf divider', 'birch3/4', [UD - 0.5, H - 27.5, 0.75], [X2 + 0.5, 26.75, 23.625]);
for (const y of [40.25, 54.5, 68.75]) for (const z of [0.75, 24.375]) add(12, 22, 'Shelf', 'birch3/4', [UD - 0.5, 0.75, 22.875], [X2 + 0.5, y, z]);
for (const z of [0.875, 24.0625]) add(12, 24, 'Litter bay door', 'birch3/4', [0.75, 25, 23.0625], [XR - 0.75, 0.875, z]);
ref(12, 24, 'Cat entry', 'Cutout 8" wide x 9" tall in the rear litter door, 2" up from its bottom edge', '#333', [0.9, 9, 8], [XR - 0.825, 2.875, 8]);
// The 16" x 24" box goes in sideways (24" along the bay) toward the front; the cat walks in at the rear and turns.
ref(24, null, 'Litter box', 'Your 16" x 24" box, placed sideways. Bay is 46 1/2" wide x 22 5/8" clear depth x 25 1/4" tall inside', '#8fa3ad', [16, 8, 24], [X2 + 3.5, 0.75, 22]);

const HOME = 'Part 1: at home. Cut, finish and pre-build', APT = 'Part 2: at the apartment. Assemble';
globalThis.PROJECT = {
  name: 'Studio Wall: Booth, Gear Cabinet, Litter + Shelves',
  description: 'Corner unit, 8 ft long x 4 ft deep x 7 ft tall, in light birch. Left: insulated voice booth with a sealed door. Middle: floor-level cabinet for the collapsed pull-up tower and folded rower. Right: hidden litter bay with open shelves above, facing the right end. It is a flat-pack: everything is cut, finished, pre-built into labelled panels and test-assembled at home, then driven to the apartment and put together with a drill/driver. Nothing is glued between panels or fastened to the walls, so it comes apart the same way.',
  parts,
  steps: [
    // ------------------------------ AT HOME ------------------------------
    { phase: HOME, title: 'Confirm the numbers and the move', tools: ['Tape measure', 'Painter\'s tape'],
      text: 'At the apartment: (1) Measure the ceiling in the corner. You need the 84" unit height plus about 12" above the booth for the duct and fan. (2) Tape the booth interior on the floor, 27" wide x 39 1/4" deep, and try it with your chair and a mic stand. (3) Note where the outlets are on both walls and how far the baseboards stand off the wall. (4) Measure every doorway, stair turn and elevator on the way in. The largest pieces are the two gear cabinet sides (84" x 47 1/4" x 3/4") and the booth wall panels (up to 39 3/4" x 77 3/4" x 4"). (5) Plan the vehicle: you need a flat space 7 ft x 4 ft, so a pickup, cargo van or rented trailer. If the height or booth width has to change, tell me before cutting and I will regenerate the plans.',
      tip: 'Standing headroom inside the booth is about 75" once 2" acoustic panels are on the ceiling.' },
    { phase: HOME, title: 'Cut every part and label it', tools: ['Table saw', 'Circular saw', 'Miter saw', 'Tape measure', 'Painter\'s tape and marker'],
      text: 'Follow the Cut List and its cutting diagrams. Break the sheets down with the circular saw first (several parts are a full 47 1/4" or 48" wide), then trim to final size on the table saw. Cut all 2x4 and 1x2 parts on the miter saw with a stop block so matching parts are identical. As each part comes off the saw, stick on a piece of painter\'s tape with its name from the cut list, on a face that will be hidden.',
      tip: 'Cut birch with the good face up on the table saw and down with a circular saw, using a fine-tooth plywood blade, to avoid chipping the veneer.' },
    { phase: HOME, title: 'Edge-band, sand and finish the birch', tools: ['Household iron', 'Edge trimmer or sharp chisel', 'Sander'],
      text: 'Iron birch edge banding onto every edge that will show: all four edges of the four cabinet doors, the front edges of the shelf-unit front end panel, shelves, divider and litter bay ceiling, the front edge of the gear cabinet shelf, and the inner edges of the booth face stiles and header. Trim flush and sand everything to 220 grit. Apply water-based clear satin polyurethane: three coats on outside faces and shelves, two coats inside. Also finish the visible inside faces of the plain plywood parts (gear cabinet sides and top) so they match. Let it cure two days before stacking parts.',
      tip: 'Water-based poly keeps birch pale; oil-based finishes turn it amber.' },
    { phase: HOME, title: 'Build Panel F, the booth floor platform', tools: ['Drill/driver', 'Square'],
      text: 'Lay the five 36" sleepers flat (wide face down), parallel to each other, at 0", 11 1/8", 22 1/4", 33 3/8" and 44 1/2" from the back edge. Screw the 36" x 48" deck down with 1 5/8" screws every 8". Stick an anti-vibration pad under each end and the middle of every sleeper. Mark the top "F, BACK" along the back edge.' },
    { phase: HOME, title: 'Frame Panels A, B, C and D (the booth walls)', tools: ['Drill/driver', 'Square', 'Clamps'],
      text: 'Build each frame flat with two 3" screws through the plate into each stud end. A (back): two 36" plates, studs at 1", 17 1/4" and 33 1/2" from the left end. B and C (sides): two 39 3/4" plates each, a stud at each end and one centred. D (front): one 36" top plate; at each end a 4 1/2" bottom plate carrying two studs, one at the outer end and one at the door edge, leaving a 27" door opening with no plate across the floor. Screw a scrap across the bottom of D\'s opening to keep it square until it is installed.',
      tip: 'The picture shows the frames standing where they will end up. Build them lying flat.' },
    { phase: HOME, view: 'back', title: 'Skin the outside of A, B and C; fit the birch face to D', tools: ['Drill/driver', 'Caulk gun', 'Clamps'],
      text: 'With the frames flat, run a bead of acoustic sealant on the framing and screw on the OSB outer skins with 1 5/8" screws every 8", flush with the frame on all four sides. For D, glue and screw the two birch stiles and the header to the front of the frame, driving the screws from the back of the frame through the studs (1 5/8" screws, pre-drilled) so no heads show on the birch. Write each panel\'s letter and an "UP" arrow on the OSB.' },
    { phase: HOME, title: 'Build Panel E, the booth ceiling', tools: ['Drill/driver', 'Hole saw, 4 1/4"'],
      text: 'Screw the four 45" joists between the two 36" rims, joists at 0", 11 1/2", 23" and 34 1/2". Screw the OSB top skin on, flush at the front and both sides. Cut two 4 1/4" vent holes through the skin: intake centred 8" from the left side and 9" from the back; exhaust centred 27" from the left side and 38" from the back.' },
    { phase: HOME, title: 'Insulate panels A, B, C and E', tools: ['Bread knife or insulation knife', 'Hole saw, 2"', 'Dust mask, gloves, long sleeves'],
      text: 'Cut the mineral wool to fit snugly in every cavity of panels A, B, C and E; it stays in by friction. Cut it around the vent holes in E. Drill the 2" cable hole through panel C\'s OSB skin, centred 34 1/4" above the bottom of the panel and 5 1/4" from its back end. Do this step outdoors or in the garage: none of the cutting dust needs to reach the apartment. Leave the panels unwrapped for now; they get wrapped after the test assembly.' },
    { phase: HOME, title: 'Build Panel G, the booth door', tools: ['Clamps', 'Jigsaw', 'Router', 'Drill/driver', 'Chisel'],
      text: 'Glue the plain plywood layer to the birch layer face to face, birch good side out, and clamp or weight them flat overnight. Edge-band and finish the door. Cut the 10" x 14" window opening, centred side to side, with its bottom edge 51 5/8" up from the bottom of the door. Rout a 1/4" deep, 1/2" wide rabbet around the opening on both faces and bed an 11" x 15" acrylic pane in clear silicone on each face. Screw the three hinges to the LEFT edge of the door (looking at the birch face), 7" from the top, 7" from the bottom and centred. Bore for the lever latch 36" up on the right edge. Screw the door sweep to the bottom of the inside face.',
      tip: 'The door weighs about 65 lb. Carry it on edge.' },
    { phase: HOME, cutaway: true, title: 'Test-assemble the whole booth, pre-drill everything, then take it apart', tools: ['Drill/driver', 'Level', 'Step ladder', 'A helper', 'Marker'],
      text: 'This is what makes the apartment day easy. In the garage or driveway, build the booth exactly as in Part 2, steps 14 to 20, but with no sealant: floor F, walls A, B, C, front frame D, ceiling E. Drive every joining screw, then trim and fit the loose parts: the ceiling inner skin, the back and side inner skins (continue the vent and cable holes through them), the door stops, the door, the desk cleats and the desk. Check the door closes evenly against the stops. Number each joint in marker on both pieces ("B1 to A1"), then back the screws out and take it all apart. Every screw now has its own hole, so in the apartment the parts only go together one way.',
      tip: 'Take photos of each stage of the test build; they are your assembly pictures for your exact parts.' },
    { phase: HOME, title: 'Prepare the gear cabinet parts', tools: ['Pocket-hole jig', 'Drill/driver', '35 mm Forstner bit', 'Square'],
      text: 'Drill pocket holes (jig set for 3/4" stock) along both ends of the top and the shelf, on the faces that point up. Bore four 35 mm hinge cups in each door, 3" from each end and two spaced evenly between, and screw the hinge plates to the inside of the two sides to match. Mark a line across the inside of both sides 66" up for the underside of the shelf. Test-assemble the cabinet as in step 21, hang the doors, adjust, then take it apart. Fit the pulls to the doors.' },
    { phase: HOME, title: 'Prepare the litter + shelf unit parts', tools: ['Pocket-hole jig', 'Drill/driver', '35 mm Forstner bit', 'Jigsaw', 'Router'],
      text: 'Drill pocket holes in the ends of the top, the litter bay floor and ceiling, the divider (top and bottom) and all six shelves (undersides). Cut the cat entry in the REAR litter door (the one that will be nearest the wall): 8" wide x 9" tall, 2" up from the bottom edge and about 7" in from the hinge edge; round the corners, ease the edges with the router and seal the cut edges with finish. Bore two hinge cups in each litter door on its outer edge. Mark the shelf positions on the end panels and divider (shelf tops at 41", 55 1/4" and 69 1/2" above the floor). Test-assemble as in step 22, hang the doors, then take it apart. Stick the vinyl tiles to the litter bay floor now.' },
    { phase: HOME, title: 'Bag the hardware, wrap and load', tools: ['Stretch wrap', 'Moving blankets', 'Ratchet straps', 'Zip bags and marker'],
      text: 'Put the screws and fittings for each Part 2 step in its own zip bag marked with the step number (14 to 24). Stretch-wrap panels A, B, C and E so the insulation stays put and stays clean. Stack finished birch parts face to face with blankets between. Load the big flat pieces first (gear cabinet sides, wall panels), strapped down flat or on edge. Load list: panels A to G, 4 inner skins, 3 door stops, 4 cleats and the desk, 7 gear cabinet parts, 15 shelf-unit parts, fan and ducts, acoustic panels, hardware bags, sealant, shims, level, drill/driver, step ladder.',
      tip: 'Wall panels are roughly 70 to 90 lb each and the door 65 lb: two people for every lift.' },
    // ------------------------------ AT THE APARTMENT ------------------------------
    { phase: APT, site: true, title: 'Place floor platform F in the corner', tools: ['Level', 'Shims'],
      text: 'Set Panel F in the corner with "BACK" to the long wall, held off both walls by the baseboard thickness. Shim under the pads until it is level both ways.' },
    { phase: APT, site: true, title: 'Stand walls A, B, C and front frame D', tools: ['Drill/driver', 'Caulk gun', 'Level', 'A helper'],
      text: 'Unwrap the panels. Run acoustic sealant where each panel will sit. Stand A on the back edge of the floor and drive 3" screws down through its bottom plate into the deck, using the holes from the test build. Stand B (left) against A, then C (right), then D across the front, sealing each joint. Pull the insulation back at the corners and drive the 3" joining screws through the end studs into the next panel, matching the numbers you marked. Screw B, C and D down to the deck. Remove the scrap from D\'s door opening. Push the insulation back into place.',
      tip: 'OSB faces go outward: A against the long wall, B against the side wall.' },
    { phase: APT, site: true, title: 'Lift on ceiling E', tools: ['Drill/driver', 'Step ladder', 'Caulk gun', 'A helper'],
      text: 'Run sealant along the top of the walls. Lift Panel E on, OSB up, vent holes toward the back-left and front-right, flush on all sides. From inside the booth, drive 3" screws up through the wall top plates into the ceiling rims and joists using the pre-drilled holes.' },
    { phase: APT, site: true, cutaway: true, title: 'Close up the inside with the inner skins', tools: ['Drill/driver', 'Caulk gun'],
      text: 'Screw up the ceiling inner skin first (1 5/8" screws into the joists), then the back inner skin, then the two side inner skins, which tuck under the ceiling skin and hold its edges. Use the pre-drilled holes. Run acoustic sealant along every inside corner and around the floor.' },
    { phase: APT, site: true, title: 'Fit the door stops and hang door G', tools: ['Drill/driver'],
      text: 'Screw the two side stops and the top stop into the door opening, set back 1 1/2" from the birch face, and stick the D-profile weatherstrip to their front faces. Rest the door on 1/8" shims in the opening and screw its three hinges to the LEFT side of the opening (wall side) so it swings out against the wall. Fit the latch strike. Close the door on a strip of paper all the way round; it should grip everywhere.' },
    { phase: APT, site: true, title: 'Fan, ducts, light and power', tools: ['Drill/driver', 'Step ladder', 'Foil tape'],
      text: 'Fit a 4" collar in each ceiling hole. On top of the booth, join the exhaust collar (front-right) to the inline fan with 6 ft of insulated duct, fan blowing into the room; run another 6 ft of insulated duct from the intake collar, laid in an S so sound has no straight path. Screw the vent grilles over both holes inside. Mount the LED light on the ceiling and the power strip under the desk position; feed its cord and your mic and USB cables through the 2" port in the right wall and on to the wall outlet. Pack the port with duct-seal putty around the cables.',
      tip: 'Run the fan on its lowest speed while recording; the insulated duct is what keeps it quiet.' },
    { phase: APT, site: true, cutaway: true, title: 'Desk cleats, desk and acoustic panels', tools: ['Drill/driver', 'Level', 'Caulk gun'],
      text: 'Screw the four desk cleats to the side walls with their back ends against the back wall, using the pre-drilled holes: one pair with tops 28 1/2" above the booth floor (sitting) and one pair with tops 42" (standing). The desk rests on a pair and lifts between them. Fix the acoustic panels with construction adhesive: two on each side wall and one on the back wall above desk height, one on the ceiling between the vents, and offcuts on the inside of the door around the window. Lay the mat on the floor.' },
    { phase: APT, site: true, title: 'Assemble the gear cabinet', tools: ['Drill/driver', 'Clamps', 'Square'],
      text: 'Stand the two sides next to the booth. Screw the top between them, flush with their top and back edges, with 1 1/4" pocket screws. Screw the back between the sides, under the top, with 1 1/4" screws every 8"; it squares the box. Fit the shelf on your 66" lines, tight against the back. Stick felt pads under the sides. There is no bottom panel: the rower and tower roll in on the room floor.' },
    { phase: APT, site: true, title: 'Assemble the litter + shelf unit', tools: ['Drill/driver', 'Clamps', 'Square'],
      text: 'Lay the back end panel (plain plywood) flat. Screw the litter bay floor, the litter bay ceiling (underside 26" up) and the top to it with pocket screws, each set 1/2" in from the left edge to leave room for the spine. Add the divider, centred, then the six shelves on your marks. Lay the front end panel (birch) on top and screw it on. Stand the unit up and screw the spine into its recess with 1 1/4" screws every 8".',
      tip: 'Building it on its back keeps every shelf square while you drive the screws.' },
    { phase: APT, site: true, title: 'Line up the three units and join them', tools: ['Drill/driver', 'Level', 'Shims', 'Clamps'],
      text: 'Slide the gear cabinet against the booth and the shelf unit against the gear cabinet, fronts flush. Shim until all three are plumb and the faces line up. Screw the gear cabinet\'s left side to the booth with four 3" screws into the booth\'s wall studs. Join the gear cabinet\'s right side to the shelf-unit spine with eight connector bolts, two columns of four. Nothing is fastened to the room walls.' },
    { phase: APT, site: true, title: 'Hang the cabinet doors', tools: ['Screwdriver'],
      text: 'Clip the two gear cabinet doors onto their hinge plates and the two litter doors onto theirs (cat-entry door nearest the wall). Adjust the hinge screws for even 1/8" gaps. Put the litter box in sideways (its 24" side running front to back of the room) at the front half of the bay, leaving the rear half as a landing for the cats.',
      tip: 'If a tall gear door does not close flat, add a magnetic catch at the top and bottom.' },
    { phase: APT, site: true, title: 'Final checks', tools: ['Level'],
      text: 'Run the fan and check air moves at both vents. Re-check the units are plumb after loading the shelves, heaviest things lowest. Keep the numbered hardware bags and this pack: to move out, follow Part 2 backwards.' },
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
    { group: 'Cabinet hardware', name: 'Peel-and-stick vinyl floor tile, 12" x 12"', qty: 8, each: 1.5, search: 'peel and stick vinyl floor tile 12 in x 12 in', note: 'lines the litter bay floor' },
    { group: 'Cabinet hardware', name: 'Composite shims, 12-pack', qty: 1, each: 5, search: 'composite shims 12 pack' },
    { group: 'Screws and glue', name: '#9 x 3" construction screws, 1 lb', qty: 4, each: 11, search: '#9 x 3 in construction screws 1 lb', note: 'framing and joining the panels, about 220' },
    { group: 'Screws and glue', name: '#8 x 1 5/8" wood screws, 5 lb', qty: 1, each: 30, search: '#8 x 1-5/8 in wood screws 5 lb', note: 'all booth skins, about 500' },
    { group: 'Screws and glue', name: '#8 x 1 1/4" wood screws, 1 lb', qty: 1, each: 9, search: '#8 x 1-1/4 in wood screws 1 lb', note: 'cabinet backs, door stops, cleats' },
    { group: 'Screws and glue', name: '1 1/4" coarse pocket-hole screws, 100-pack', qty: 2, each: 7, search: 'Kreg 1-1/4 in coarse pocket hole screws 100', note: 'needs about 130' },
    { group: 'Screws and glue', name: 'Wood glue, 16 oz', qty: 1, each: 8, search: 'Titebond II wood glue 16 oz' },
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
