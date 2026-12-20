# Wood Projects

A local viewer that turns one project data file into an interactive 3D model, step-by-step
instructions, a cut list with cutting diagrams, and a Home Depot / Lowe's buy list.

- `index.html` — the whole viewer (three.js from CDN). Views: `#model`, `#steps`, `#cut`, `#buy`.
- `plan.js` — material catalog + all derived logic (cut sizes, board/sheet packing, buy list, overlap warnings).
- `projects/<id>.js` — one project; `projects/index.js` — the list shown on the home page.
- Run: `python3 -m http.server 8765` then open `http://127.0.0.1:8765/?p=<id>`.
- Validate: `node plan.js projects/<id>.js` (no argument = self-check on the sample workbench).

## Creating a project

The user describes a build; interview them before writing anything. Cover:
the space (wall width, ceiling height, depth available, obstacles, outlets, baseboards),
what it holds (measure the actual objects: sizes, weights, clearances to get them in and out),
load and anchoring (floor-standing vs wall-mounted, studs), doors/access/ventilation/cable needs,
look (painted vs stained, visible plywood edges, face frames), wood species and budget,
and whether it must break down to move.

Then write `projects/<id>.js` (copy the shape of `projects/workbench.js`), add it to
`projects/index.js`, run the validator until there are no warnings, and check it in the browser.

Rules for project files:
- Units are inches. Axes: x = width left-to-right, y = height from the floor, z = depth with 0 at the BACK (wall).
- Every part is `{ name, mat, size:[x,y,z], pos:[x,y,z], step }`: `size` is the box as it sits in the
  model, `pos` its min corner, `step` the 1-based step that installs it. Cut dimensions are derived
  from `size`, so one dimension must equal the material's actual thickness. Identical parts share a `name`.
- Optional per part: `group` (unit name; the viewer can show/hide and colour by it), `rot:[x,y,z]` degrees about its centre (size is then in the part's own frame),
  `len` when the cut length is not the longest remaining dimension, `overlapOk:true` for intentional
  joinery overlap (dadoes, half-laps).
- Flat-pack projects (built at one place, assembled at another): give steps a `phase` heading and mark the
  on-site steps `site: true`. Each part then has `step` (when it is made or first fitted) and `at` (the
  on-site step that installs it), plus `asm` (the labelled pre-built panel it travels in); on-site steps
  list panels by `asm` name. See `projects/studio-wall.js`.
- Step drawings in the Print Pack are generated from the parts. Per step: `view: 'back'` draws it from
  behind, `cutaway: true` leaves out parts in front of the ones being added.
- The 3D view has a Realistic style (grain, shadows, floor). Optional project field `walls: ['back', 'left', 'right']`
  draws the room walls it stands against. A `ref` part with `slats: '<colour>'` is drawn as an acoustic slat panel:
  its `color` is the felt, and real slats are added on its +x or +z face.
- Things that open: give the moving parts `move: '<key>'` and the project `moves: { <key>: { hinge: [x, z], deg } }` (swings about a
  vertical axis) or `{ slide: [dx, dy, dz] }`; optional `needs: '<key>'` opens that door first. A fixed part with `opens: '<key>'`
  triggers it. Click in the 3D view, or use Open all.
- Things that are shown but not cut from stock (cutouts, windows, bought items) are
  `{ name, ref:true, note, color, size, pos, step }`; they appear in 3D only.
- `mat` is a key in `CATALOG` in `plan.js`. Add missing materials to the catalog, or per project under
  `materials`. Use actual sizes (a 2x4 is 1.5 x 3.5).
- `hardware` must list EVERY non-lumber item needed: screws by size and count, glue, hinges, slides,
  pulls, anchors, edge banding, sandpaper, finish. `qty` = packs to buy, `each` = estimated pack price,
  `search` = a query that finds it at both stores, `note` = how many are actually used.
- Steps are written for someone doing it for the first time: exact measurements, which face, which
  screw, what to check before moving on. Per step: `text` (one-line intro), `do` (array of numbered
  actions, one action each), `check` (array of things to verify before moving on), `hardware` (the
  fixings and counts this step uses), `tools`, `tip`.
- After writing steps, audit them against the model: every quoted measurement must match a part's
  size or position, every screw must be long enough for and able to reach what it fastens, and the
  per-step hardware counts must add up to the buy list.
- Prices are estimates and must stay labelled as such.

## The shop

Tools available: circular saw, drill/driver, clamps, sander, miter saw, pocket-hole jig, table saw,
router, planer, jointer. So dadoes, rabbets, rips and milled lumber are all fair game; choose the
joinery that suits the piece rather than defaulting to butt joints.

## Not built yet

- In-app chat that generates projects through the Claude API. Projects are plain data on purpose so
  this can be added without touching the viewer.
- Mitered/angled end cuts, curved parts, live store prices and SKUs.
