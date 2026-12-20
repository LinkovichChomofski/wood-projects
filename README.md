# Wood Projects

Describe a woodworking project to Claude, and get back an interactive 3D model with every
dimension, step-by-step build instructions, a cut list with cutting diagrams, and a
Home Depot / Lowe's buy list for every board, screw and tube of glue.

There is no build step, no server-side code and no API key. A project is one small
JavaScript data file. Claude writes that file from a conversation with you; the viewer
(`index.html`) renders everything else from it.

**Using this with your own Claude:** clone the repo, open it in
[Claude Code](https://claude.com/claude-code), and say what you want to build. `CLAUDE.md`
is loaded automatically and tells Claude the file format and how to interview you. If you
use a different Claude surface, paste this README and `CLAUDE.md` into the conversation
along with `projects/workbench.js` as an example.

## Quick start

```sh
git clone https://github.com/LinkovichChomofski/wood-projects.git
cd wood-projects
python3 -m http.server 8765
# open http://127.0.0.1:8765
```

Requirements: a modern browser, Python 3 (or any static file server), and an internet
connection the first time (three.js loads from a CDN). Node.js is only needed to run the
validator.

Two projects are included:

| Project | What it shows |
| --- | --- |
| `workbench` | The minimal example: 15 parts, 2x4 frame and plywood, pocket screws. Read this file first. |
| `studio-wall` | A large real project: an 8 ft x 4 ft x 7 ft corner unit with an insulated voice booth, a gear cabinet and a hidden cat-litter bay with shelves. Shows units, reference parts, parameters at the top of the file, and a full hardware list. |

## Starting a new project with Claude

Open the folder in Claude Code and write something like:

> I want to build a [thing]. It needs to fit [space] and hold [stuff]. Interview me on the
> details, then create the project.

A good session goes like this:

1. **Claude interviews you.** Expect questions about the space (wall width, ceiling height,
   obstacles, outlets, baseboards), what the piece holds (measured sizes and weights),
   whether it is freestanding or anchored, doors and access, the look (painted or stained,
   wood species), budget, and whether it must come apart to move. Answer "tbd" for
   anything you cannot measure yet.
2. **Claude writes `projects/<id>.js`** and adds one line to `projects/index.js`.
3. **Claude validates it** with `node plan.js projects/<id>.js`, which reports parts that
   occupy the same space, parts that do not match their material, and parts with no build
   step. It should come back with no warnings.
4. **You look at it** at `http://127.0.0.1:8765/?p=<id>` and ask for changes.

**Before your first project, edit the "The shop" section of `CLAUDE.md`** so it lists the
tools you actually own. Claude chooses joinery from that list: with only a circular saw and
a drill it should stick to butt joints and pocket screws, with a table saw and router it
can use dadoes and rabbets.

Useful follow-up requests once a project exists:

- "Make it 80 inches tall instead of 84 and regenerate."
- "The shelves will hold books; check the spans and add support where needed."
- "Rewrite step 7 for someone working alone."
- "Swap the birch plywood for painted MDF and update the buy list."

## What the viewer does

**3D Model**
- Orbit, pan, zoom; preset Iso / Front / Right / Top / Back views; zoom to fit.
- Perspective or orthographic projection (orthographic gives true elevations).
- Click a part for its length, width, thickness, material, position and the step that
  installs it. Identical parts highlight together. Double-click zooms to the part.
- Tape measure: click two points; snaps to corners, edge midpoints and face centres.
- Section cut along any axis with a slider, to see inside.
- Explode slider.
- Shaded, Realistic (wood grain, shadows, floor and room walls), X-ray and wireframe display; colour by material, by unit or by build step.
- Show or hide whole units; hide or isolate individual parts.
- Overall dimension lines, optional label on every part, and a 5 ft 9 in scale figure.
- Save the view as a PNG.

**Steps**: each step has its instructions, the parts it uses, the tools and a tip. The model
shows what is built so far, highlights the current step's parts and ghosts the rest.
Arrow keys step through; Play animates the whole assembly.

**Cut List**: every distinct cut with quantity and size, then cutting diagrams showing which
piece comes from which board or sheet, allowing 1/8" per saw cut. Downloads as CSV, prints.

**Buy List**: lumber and sheet counts taken from the cutting diagrams, plus every hardware
item, with quantity, estimated price and search links for Home Depot and Lowe's.
Check-offs are remembered in the browser. Downloads as CSV, prints.

**Print Pack**: one page with a line drawing of the finished piece, every step with its own
drawing, the tools needed, the cut list with cutting diagrams and the buy list. Print it, or choose "Save as PDF" in the print dialog.

Keyboard: `M` measure, `F` fit, `H` hide, `I` isolate, `A` show all, `X` display style,
`O` orthographic, `Esc` clear, `←` `→` steps.

## How it is put together

```
index.html            the whole viewer: UI, three.js scene, the four pages
plan.js               material catalog and all derived logic; also the command-line validator
projects/index.js     the list of projects shown on the home page
projects/<id>.js      one project
CLAUDE.md             instructions Claude reads: file format, interview checklist, your tools
```

The important design decision: **a part is described once, as the box it occupies in the
finished piece.** The cut list, the cutting diagrams and the lumber quantities are all
derived from those boxes, so the 3D model and the shopping list cannot disagree.

### The project file

A project file assigns one object to `globalThis.PROJECT`:

```js
globalThis.PROJECT = {
  name: '5 ft Workbench',
  description: 'Shown in the side panel.',
  parts: [ /* see below */ ],
  steps: [ /* see below */ ],
  hardware: [ /* see below */ ],
  materials: { /* optional: extra materials, same shape as the catalog in plan.js */ },
};
```

Because it is plain JavaScript, a project can use constants, loops and helper functions to
generate its parts. `studio-wall.js` keeps its undecided numbers (overall height, booth
width) as constants at the top so one edit updates every part.

**Coordinates.** Inches. `x` runs left to right as you face the piece, `y` is height from
the floor, `z` is depth with `0` at the back (the wall) increasing toward you.

**Parts.**

```js
{ name: 'Leg', mat: '2x4', size: [1.5, 34.5, 3.5], pos: [0, 0, 0], step: 3 }
```

| Field | Meaning |
| --- | --- |
| `name` | Parts with the same name and cut size are grouped as one line in the cut list. |
| `mat` | Key of a material in `CATALOG` (`plan.js`) or in the project's own `materials`. |
| `size` | `[x, y, z]` extent of the box as it sits in the model. One value must equal the material's actual thickness. |
| `pos` | `[x, y, z]` of the box's minimum corner. |
| `step` | 1-based index of the step that installs it. |
| `group` | Optional unit name; the viewer can show, hide and colour by unit. |
| `at` | Optional, flat-pack projects: the on-site step that installs the part (`step` is then when it is made). |
| `asm` | Optional, flat-pack projects: name of the pre-built panel the part travels in. |
| `rot` | Optional `[x, y, z]` rotation in degrees about the part's centre. |
| `len` | Optional cut length, for a block shorter than it is wide. |
| `overlapOk` | Optional; silences the overlap warning for intentional joinery such as dadoes. |

How the cut size is derived: the dimension matching the material thickness is removed, the
longer of the remaining two is the length and the other is the width. A board narrower than
its stock is listed as a rip.

**Reference parts** are drawn in the model but never cut or bought: cutouts, windows,
objects the piece must hold.

```js
{ name: 'Cat entry', ref: true, note: 'Cutout 8" x 9" in the rear door', color: '#333',
  size: [0.9, 9, 8], pos: [95, 2.9, 8], step: 17 }
```

**Steps.**

```js
{ title: 'Build the two end frames',
  text: 'Exact measurements, which face, which screw, what to check before moving on.',
  tools: ['Drill/driver', 'Clamps', 'Square'],
  tip: 'Optional.' }
```

Besides `title`, `text`, `tools` and `tip`, a step can carry `do` (an array of numbered actions),
`check` (an array of things to verify before moving on) and `hardware` (the fixings it uses).

Optional step fields: `phase` (a heading such as "At home" / "At the apartment"), `site: true`
(this step happens after the move; see `at` above), `view: 'back'` (draw the step picture from
behind) and `cutaway: true` (leave out parts in front so the inside shows).

**Hardware** is everything that is not lumber or sheet goods. List every item.

```js
{ group: 'Screws and glue', name: '2 1/2" coarse pocket-hole screws, 50-pack',
  qty: 1, each: 8, search: 'Kreg 2-1/2 in coarse pocket hole screws 50', note: 'needs 36' }
```

`qty` is packs to buy, `each` is the estimated price per pack, `search` is the query used
for both store links, `note` says how many are actually used.

### Materials

`CATALOG` in `plan.js` holds common dimensional lumber and sheet goods at their **actual**
sizes (a 2x4 is 1.5 x 3.5), with stock lengths, estimated prices and a store search term.
Add a line there for anything missing, for example cedar, pressure-treated lumber or
hardwood plywood:

```js
'cedar1x6': B('1x6 cedar board', 0.75, 5.5, { 96: 14 }, '1x6 cedar board', '#c98f62'),
'birch3/4': S('3/4" birch plywood', 0.75, 80, '3/4 in 4x8 birch plywood', '#f1e4c8'),
```

### Validating

```sh
node plan.js                        # self-check against the sample workbench
node plan.js projects/<id>.js       # summary, buy list and any warnings for one project
```

## Limits worth knowing

- **Prices are rough estimates**, not live store prices, and the store links are searches,
  not specific products. Check prices and availability before you budget.
- **Every part is a rectangular box.** Mitered or angled end cuts, curves and actual holes
  are not modelled. Cutouts are shown as reference markers and described in the steps.
- **Plywood is modelled at nominal thickness** (real 3/4" plywood is about 23/32"). Measure
  your sheet before cutting dadoes.
- **The sheet layout is simple**: no rotation and no gap filling, so it can ask for a sheet
  or two more than a careful hand layout on large cabinet jobs. Board layout does not nest
  narrow rips side by side.
- **Lumber counts include no spares.** Buy an extra board if your stock is rough.
- **The overlap check only covers unrotated parts**, and it finds collisions, not weak
  designs. It will not tell you a shelf will sag or a joint is under-built.
- **Plans are generated by an AI and are not engineered.** Check dimensions and loads
  yourself before cutting, take particular care with anything that carries a person or
  hangs overhead, and follow the safety instructions for your tools.
- Saved PNGs do not include dimension labels, and three.js needs a network connection
  unless you vendor it.

## Ideas for building this out

Good tasks to hand to your own Claude:

- **Live parameters**: sliders for a project's key numbers, with the step text computing its
  measurements so the instructions stay correct.
- **In-app chat** that calls the Claude API to create and revise projects without Claude Code.
- **Angled and mitered parts** with real cut angles in the cut list.
- **A better sheet packer** (guillotine with rotation and grain constraints).
- **Live prices and SKUs** for a chosen store.
- **Printable shop drawings**: dimensioned orthographic views per unit.
- **Span and sag checks** for shelves and load warnings for the materials chosen.
- **Offline use** by vendoring three.js.

Keep the core rule intact when extending it: parts are the single source of truth, and
everything else is derived from them.

## License

MIT. See [LICENSE](LICENSE).
