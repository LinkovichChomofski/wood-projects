// Axes (inches): x = width left-to-right, y = height from floor, z = depth, 0 at the BACK.
// size = the part's box as it sits in the model, pos = its min corner.
const leg = (x, z) => ({ name: 'Leg', mat: '2x4', size: [1.5, 34.5, 3.5], pos: [x, 0, z], step: 3 });
const sideRail = (x, y) => ({ name: 'Side rail', mat: '2x4', size: [1.5, 3.5, 17], pos: [x, y, 3.5], step: 3 });
const longRail = (y, z) => ({ name: 'Long rail', mat: '2x4', size: [57, 3.5, 1.5], pos: [1.5, y, z], step: 4 });

globalThis.PROJECT = {
  name: '5 ft Workbench',
  description: 'Sturdy shop bench: 60" wide, 24" deep, 35 1/4" tall, with a lower shelf.',
  parts: [
    leg(0, 0), leg(58.5, 0), leg(0, 20.5), leg(58.5, 20.5),
    sideRail(0, 31), sideRail(58.5, 31), sideRail(0, 6), sideRail(58.5, 6),
    longRail(31, 0), longRail(31, 22.5), longRail(6, 0), longRail(6, 22.5),
    { name: 'Top stretcher', mat: '2x4', size: [1.5, 3.5, 21], pos: [29.25, 31, 1.5], step: 5 },
    { name: 'Shelf', mat: 'ply3/4', size: [57, 0.75, 23], pos: [1.5, 9.5, 0], step: 6 },
    { name: 'Top', mat: 'ply3/4', size: [60, 0.75, 24], pos: [0, 34.5, 0], step: 7 },
  ],
  steps: [
    { title: 'Cut everything to size', tools: ['Miter saw', 'Table saw', 'Tape measure'],
      text: 'Cut all 2x4 parts on the miter saw using the Cut List page; set a stop block so identical parts match exactly. Break the plywood down on the table saw following the sheet diagram.',
      tip: 'Cut the four 57" long rails first, one from each board, while the boards are full length.' },
    { title: 'Drill pocket holes', tools: ['Pocket-hole jig', 'Drill'],
      text: 'Set the jig and collar for 1 1/2" stock. Drill two pocket holes in each end of every side rail, long rail and the top stretcher, on the face that will point inward.' },
    { title: 'Build the two end frames', tools: ['Drill/driver', 'Clamps', 'Square'],
      text: 'Lay two legs flat. Glue and screw one side rail flush with the top of the legs and one with its underside 6" off the floor, using 2 1/2" pocket screws. Check for square, then build the second frame as a mirror image.' },
    { title: 'Join the frames with the long rails', tools: ['Drill/driver', 'Clamps'],
      text: 'Stand the end frames up. Attach the four long rails between them, flush with the outside faces of the legs, at the same heights as the side rails. Glue and two 2 1/2" pocket screws per end.' },
    { title: 'Add the top stretcher', tools: ['Drill/driver'],
      text: 'Centre the stretcher between the two upper long rails (28 1/2" from each end frame) and fasten with pocket screws. It keeps the top from sagging.' },
    { title: 'Install the shelf', tools: ['Drill/driver'],
      text: 'Drop the shelf onto the lower long rails, back edge flush with the back rail. Fasten with 2" screws every 10-12".' },
    { title: 'Install the top', tools: ['Drill/driver'],
      text: 'Set the top flush with the frame on all sides. Pre-drill, countersink and fasten into the upper rails and stretcher with 2" screws.' },
    { title: 'Sand and finish', tools: ['Sander'],
      text: 'Ease all edges, sand to 120 then 220 grit, wipe off the dust and apply two coats of polyurethane to the top.' },
  ],
  // qty = packs to buy; each = estimated price per pack.
  hardware: [
    { name: '2 1/2" coarse pocket-hole screws, 50-pack', qty: 1, each: 8, search: 'Kreg 2-1/2 in coarse pocket hole screws 50', note: 'needs 36' },
    { name: '#8 x 2" wood screws, 1 lb box', qty: 1, each: 10, search: '#8 x 2 in wood screws 1 lb', note: 'needs about 24' },
    { name: 'Wood glue, 16 oz', qty: 1, each: 8, search: 'Titebond II wood glue 16 oz' },
    { name: 'Sandpaper assortment (120/220 grit)', qty: 1, each: 8, search: 'sandpaper assortment 120 220 grit' },
    { name: 'Wipe-on polyurethane, 1 qt', qty: 1, each: 18, search: 'wipe-on polyurethane quart' },
  ],
};
