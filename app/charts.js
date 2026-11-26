// Pocket Jars — the charts, drawn as SVG from the figures. No library, no
// network: a donut for where the pay goes, and bars for planned against spent.

var DONUT_GROUPS = [
  { label: 'Needs', color: '#2F5D7C', jars: ['rent', 'bills', 'groceries', 'transport', 'kids', 'health', 'home', 'clothes', 'subs', 'pets'] },
  { label: 'Fun', color: '#D6456B', jars: ['fun'] },
  { label: 'Saving', color: '#2E7D6B', jars: ['holiday', 'buffer'] },
  { label: 'Giving', color: '#B7791F', jars: ['giving'] },
];

function donutSvg(size) {
  size = size || 220;
  var cx = size / 2, cy = size / 2, r = size / 2 - 14, stroke = 34;
  var income = totalIncome();
  var groups = DONUT_GROUPS.map(function (g) {
    var total = g.jars.reduce(function (s, id) { var j = jarById(id); return s + (j ? j.fill : 0); }, 0);
    return { label: g.label, color: g.color, total: total };
  });
  var unassignedAmount = unassigned();
  groups.push({ label: 'Not yet jarred', color: '#D8CDB8', total: Math.max(0, unassignedAmount) });
  var total = groups.reduce(function (s, g) { return s + g.total; }, 0) || 1;
  var offset = 0;
  var arcs = groups.map(function (g) {
    var frac = g.total / total;
    var len = frac * 2 * Math.PI * r;
    var gap = frac > 0 ? 3 : 0;
    var dash = Math.max(0, len - gap) + ' ' + (2 * Math.PI * r - Math.max(0, len - gap));
    var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + g.color +
      '" stroke-width="' + stroke + '" stroke-dasharray="' + dash + '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
    offset += len;
    return out;
  }).join('');
  var legend = groups.map(function (g) {
    var pct = Math.round((g.total / total) * 100);
    return '<li><span class="dot" style="background:' + g.color + '"></span>' + g.label +
      ' <strong>' + money(g.total) + '</strong> <span class="muted">(' + pct + '%)</span></li>';
  }).join('');
  return '<div class="donut-wrap"><svg class="donut" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="Where the pay goes">' + arcs +
    '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-big">' + money(income) + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-small">pay, November</text></svg>' +
    '<ul class="legend">' + legend + '</ul></div>';
}

// One horizontal bar per jar: the planned fill against what is spent.
function planBars() {
  var max = Math.max.apply(null, state.jars.map(function (j) { return Math.max(j.fill, j.spent); }));
  var rows = state.jars.slice().sort(function (a, b) { return b.spent - a.spent; }).map(function (jar) {
    var spentPct = Math.round((jar.spent / max) * 100);
    var fillPct = Math.round((jar.fill / max) * 100);
    var over = jar.spent > jar.fill;
    return '<li class="plan-row">' +
      '<div class="plan-head"><a href="#/jar/' + jar.id + '">' + jar.name + '</a>' +
      '<span>' + money(jar.spent) + ' spent of ' + money(jar.fill) + (over ? ' · ' + money(jar.spent - jar.fill) + ' over' : '') + '</span></div>' +
      '<div class="plan-bar"><span class="plan-fill" style="width:' + fillPct + '%;background:' + jar.light + '"></span>' +
      '<span class="plan-spent" style="width:' + spentPct + '%;background:' + jar.color + '"></span></div>' +
      '</li>';
  }).join('');
  return '<ul class="plan-bars">' + rows + '</ul>' +
    '<p class="chart-key"><span class="key-swatch" style="background:#3A2E2A"></span> spent &nbsp; <span class="key-swatch" style="background:#E5DCC6"></span> planned fill</p>';
}
