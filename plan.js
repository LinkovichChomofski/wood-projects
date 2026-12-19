// plan.js — pure logic shared by the viewer and node: material catalog, cut list,
// stock packing, buy list, geometry checks.
// Validate a project from the terminal:  node plan.js projects/<id>.js
(function (G) {
  const KERF = 0.125; // saw blade width lost per cut, inches

  // Actual (not nominal) sizes in inches. Prices are rough estimates, not live.
  const B = (label, t, w, lengths, search, color = '#d9b98a') => ({ type: 'board', label, t, w, lengths, search, color });
  const S = (label, t, price, search, color = '#e6d3a8') => ({ type: 'sheet', label, t, w: 48, l: 96, price, search, color });
  const CATALOG = {
    '2x2': B('2x2 furring/select', 1.5, 1.5, { 96: 4 }, '2x2 lumber'),
    '2x3': B('2x3 stud', 1.5, 2.5, { 96: 3.5 }, '2x3 lumber'),
    '2x4': B('2x4 stud', 1.5, 3.5, { 96: 4, 120: 6.5, 144: 8.5 }, '2x4 lumber'),
    '2x6': B('2x6 lumber', 1.5, 5.5, { 96: 6.5, 120: 9, 144: 11 }, '2x6 lumber'),
    '2x8': B('2x8 lumber', 1.5, 7.25, { 96: 9, 120: 12, 144: 14 }, '2x8 lumber'),
    '4x4': B('4x4 post', 3.5, 3.5, { 96: 11 }, '4x4 lumber', '#cfae7c'),
    '1x2': B('1x2 pine board', 0.75, 1.5, { 96: 3 }, '1x2 pine board', '#ecd9b0'),
    '1x3': B('1x3 pine board', 0.75, 2.5, { 96: 4.5 }, '1x3 pine board', '#ecd9b0'),
    '1x4': B('1x4 pine board', 0.75, 3.5, { 96: 6.5 }, '1x4 pine board', '#ecd9b0'),
    '1x6': B('1x6 pine board', 0.75, 5.5, { 96: 10 }, '1x6 pine board', '#ecd9b0'),
    '1x8': B('1x8 pine board', 0.75, 7.25, { 96: 14 }, '1x8 pine board', '#ecd9b0'),
    '1x12': B('1x12 pine board', 0.75, 11.25, { 96: 24 }, '1x12 pine board', '#ecd9b0'),
    // ponytail: plywood modelled at nominal thickness (real 3/4 is 23/32). Fine for
    // butt/pocket joinery; measure the actual sheet before cutting dadoes.
    'ply3/4': S('3/4" sanded plywood', 0.75, 55, '3/4 in 4x8 sanded plywood'),
    'ply1/2': S('1/2" sanded plywood', 0.5, 42, '1/2 in 4x8 sanded plywood'),
    'ply1/4': S('1/4" plywood', 0.25, 26, '1/4 in 4x8 plywood', '#eedfbd'),
    'mdf3/4': S('3/4" MDF', 0.75, 45, '3/4 in 4x8 MDF', '#c9b08a'),
    'birch3/4': S('3/4" birch plywood', 0.75, 80, '3/4 in 4x8 birch plywood', '#f1e4c8'),
    'birch1/2': S('1/2" birch plywood', 0.5, 62, '1/2 in 4x8 birch plywood', '#f1e4c8'),
    'osb7/16': S('7/16" OSB sheathing', 0.4375, 18, '7/16 in 4x8 OSB sheathing', '#c9a66b'),
    'hardboard': S('1/4" hardboard', 0.25, 15, '1/4 in 4x8 hardboard', '#8a6a48'),
  };

  // 34.5 -> 34 1/2"   (nearest 1/16)
  function fmt(x) {
    const n = Math.round(x * 16), whole = Math.floor(n / 16);
    let f = n % 16, d = 16;
    while (f && f % 2 === 0) { f /= 2; d /= 2; }
    return (whole || !f ? whole : '') + (f ? (whole ? ' ' : '') + f + '/' + d : '') + '"';
  }
  const near = (a, b) => Math.abs(a - b) < 1e-3;

  // A part is an axis-aligned box as it sits in the model; the cut size is derived
  // from it, so the 3D view and the cut list can never disagree.
  function cutSize(part, m) {
    const rest = [...part.size];
    const ti = rest.findIndex(d => near(d, m.t));
    if (ti < 0) throw new Error(`"${part.name}": no dimension of [${part.size}] matches ${m.label} thickness ${m.t}`);
    rest.splice(ti, 1);
    const len = part.len ?? Math.max(...rest); // part.len overrides for blocks shorter than they are wide
    const li = rest.findIndex(d => near(d, len));
    if (li < 0) throw new Error(`"${part.name}": len ${len} is not one of its dimensions`);
    const w = rest[1 - li];
    const maxW = m.w, maxL = m.type === 'sheet' ? m.l : Math.max(...Object.keys(m.lengths));
    if (w > maxW + 1e-3 || len > maxL + 1e-3) throw new Error(`"${part.name}": ${fmt(len)} x ${fmt(w)} does not fit ${m.label}`);
    return { len, w, t: m.t };
  }

  // First-fit decreasing. ponytail: narrow rips are not nested side by side in one
  // board; add that if rip-heavy projects start overbuying.
  function packBoards(cuts, m) {
    const lens = Object.keys(m.lengths).map(Number).sort((a, b) => a - b);
    const longest = Math.max(...cuts.map(c => c.len));
    const stock = lens.find(l => l >= Math.max(longest, 96)) ?? lens.find(l => l >= longest);
    const boards = [];
    for (const c of [...cuts].sort((a, b) => b.len - a.len)) {
      let b = boards.find(b => b.used + c.len <= stock + 1e-3);
      if (!b) boards.push(b = { stock, used: 0, cuts: [] });
      b.cuts.push(c); b.used += c.len + KERF;
    }
    return boards;
  }

  // Shelf packing: rows across the 48" width, pieces run along the 96" length (grain).
  // ponytail: no rotation and no gap-filling, so it can use more sheets than a
  // hand-optimised layout on big cabinet jobs; swap in a guillotine packer then.
  function packSheets(cuts, m) {
    const sheets = [];
    for (const c of [...cuts].sort((a, b) => b.w - a.w || b.len - a.len)) {
      let spot;
      for (const s of sheets) {
        let row = s.rows.find(r => r.x + c.len <= m.l + 1e-3 && c.w <= r.h + 1e-3);
        if (!row && s.y + c.w <= m.w + 1e-3) {
          s.rows.push(row = { y: s.y, h: c.w, x: 0 });
          s.y += c.w + KERF;
        }
        if (row) { spot = { s, row }; break; }
      }
      if (!spot) {
        const s = { rows: [{ y: 0, h: c.w, x: 0 }], y: c.w + KERF, cuts: [] };
        sheets.push(s); spot = { s, row: s.rows[0] };
      }
      spot.s.cuts.push({ ...c, x: spot.row.x, y: spot.row.y });
      spot.row.x += c.len + KERF;
    }
    return sheets;
  }

  function build(project) {
    const mats = { ...CATALOG, ...project.materials };
    const parts = project.parts.map(p => {
      if (p.ref) { // shown in the model only (cutouts, bought items): never cut or bought from here
        const [t, w, len] = [...p.size].sort((a, b) => a - b);
        return { ...p, m: { label: p.note || 'Reference only', color: p.color || '#555', type: 'ref' }, len, w, t, key: 'ref|' + p.name };
      }
      const m = mats[p.mat];
      if (!m) throw new Error(`"${p.name}": unknown material "${p.mat}"`);
      const c = cutSize(p, m);
      return { ...p, m, ...c, key: [p.mat, c.len, c.w, p.name].join('|') };
    });

    const real = parts.filter(p => !p.ref);
    const cuts = [];
    for (const p of real) {
      let c = cuts.find(c => c.key === p.key);
      if (!c) cuts.push(c = { key: p.key, name: p.name, mat: p.mat, m: p.m, len: p.len, w: p.w, t: p.t, qty: 0, rip: p.m.type === 'board' && p.w < p.m.w - 1e-3 });
      c.qty++;
    }
    cuts.sort((a, b) => a.mat.localeCompare(b.mat) || b.len - a.len);

    const stock = [], buy = [];
    for (const mat of [...new Set(real.map(p => p.mat))]) {
      const m = mats[mat], mine = real.filter(p => p.mat === mat).map(p => ({ name: p.name, len: p.len, w: p.w }));
      if (m.type === 'board') {
        const boards = packBoards(mine, m);
        stock.push({ mat, m, boards });
        const len = boards[0].stock;
        buy.push({ group: 'Lumber', name: `${m.label}, ${len / 12} ft`, qty: boards.length, each: m.lengths[len], search: `${m.search} ${len / 12} ft` });
      } else {
        const sheets = packSheets(mine, m);
        stock.push({ mat, m, sheets });
        buy.push({ group: 'Sheet goods', name: `${m.label}, 4 ft x 8 ft`, qty: sheets.length, each: m.price, search: m.search });
      }
    }
    buy.sort((a, b) => a.group.localeCompare(b.group)); // all lumber, then all sheet goods
    for (const h of project.hardware || []) buy.push({ group: 'Hardware & supplies', ...h });

    // Geometry sanity: two unrotated parts occupying the same space is a design bug
    // (or intentional joinery like a dado: set overlapOk on the part).
    const warnings = [];
    const plain = real.filter(p => !p.rot && !p.overlapOk);
    for (let i = 0; i < plain.length; i++) for (let j = i + 1; j < plain.length; j++) {
      const a = plain[i], b = plain[j];
      if ([0, 1, 2].every(k => Math.min(a.pos[k] + a.size[k], b.pos[k] + b.size[k]) - Math.max(a.pos[k], b.pos[k]) > 1 / 32))
        warnings.push(`"${a.name}" and "${b.name}" overlap in space`);
    }
    (project.steps || []).length && parts.forEach(p => {
      if (!(p.step >= 1 && p.step <= project.steps.length)) warnings.push(`"${p.name}" has no valid step`);
      if (p.at != null && !(p.at > p.step && p.at <= project.steps.length)) warnings.push(`"${p.name}" has an invalid install step (at)`);
    });

    return { parts, cuts, stock, buy, warnings, total: buy.reduce((s, l) => s + l.qty * l.each, 0) };
  }

  const Plan = { CATALOG, KERF, fmt, build };
  G.Plan = Plan;

  if (typeof module !== 'undefined') {
    module.exports = Plan;
    if (require.main === module) {
      const assert = require('assert'), path = require('path');
      const file = process.argv[2];
      require(path.resolve(file || path.join(__dirname, 'projects/workbench.js')));
      const r = build(globalThis.PROJECT);
      if (!file) { // self-check against the sample project
        assert.equal(fmt(34.5), '34 1/2"'); assert.equal(fmt(0.75), '3/4"'); assert.equal(fmt(60), '60"');
        assert.equal(r.stock.find(s => s.mat === '2x4').boards.length, 5);
        assert.equal(r.stock.find(s => s.mat === 'ply3/4').sheets.length, 1);
        assert.deepEqual(r.warnings, []);
        assert.throws(() => build({ parts: [{ name: 'x', mat: '2x4', size: [1, 2, 3], pos: [0, 0, 0] }] }));
        console.log('self-check ok');
      }
      console.log(`${globalThis.PROJECT.name}: ${r.parts.length} parts, ${r.cuts.length} distinct cuts, est $${r.total.toFixed(2)}`);
      for (const l of r.buy) console.log(`  ${l.qty} x ${l.name}`);
      for (const w of r.warnings) console.log('  WARNING: ' + w);
    }
  }
})(globalThis);
