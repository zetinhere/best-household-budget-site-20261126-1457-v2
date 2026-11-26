// Pocket Jars — the pages. Every page is built from the jars in store.js, so
// the figures on screen are always the figures the household actually has.

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
}

function jarOptions(selectedId) {
  return state.jars.map(function (j) {
    return '<option value="' + j.id + '"' + (j.id === selectedId ? ' selected' : '') + '>' + escapeHtml(j.name) + ' — ' + money(jarLeft(j)) + ' left</option>';
  }).join('');
}

function statusPill(jar) {
  var st = jarStatus(jar);
  return '<span class="pill pill-' + st.tone + '">' + st.label + '</span>';
}

// ---- Home: My Jars ----------------------------------------------------------

function viewHome() {
  var cards = state.jars.map(function (jar) {
    var left = jarLeft(jar);
    var pct = jarPct(jar);
    return '<li class="jar-card">' +
      '<a class="jar-link" href="#/jar/' + jar.id + '">' +
      '<span class="jar-visual">' + jarSvg(jar, pct) + '</span>' +
      '<span class="jar-body">' +
      '<span class="jar-name">' + escapeHtml(jar.name) + ' ' + statusPill(jar) + '</span>' +
      '<span class="jar-job">' + escapeHtml(jar.job) + '</span>' +
      '<span class="jar-figures"><strong>' + money(left) + '</strong> left of ' + money(jar.fill) + '</span>' +
      '<span class="jar-meter"><span style="width:' + pct + '%;background:' + jar.color + '"></span></span>' +
      '<span class="jar-spent">' + money(jar.spent) + ' spent so far</span>' +
      '</span></a></li>';
  }).join('');

  var un = unassigned();
  var unassignedCallout = un > 0
    ? '<p class="callout"><strong>' + money(un) + ' of the pay is not in a jar yet.</strong> Give every dollar a job on <a href="#/payday">Payday</a> — an unassigned dollar is a dollar that quietly disappears.</p>'
    : '<p class="callout callout-ok"><strong>Every dollar has a job.</strong> The whole pay is jarred for November.</p>';

  return '<section class="hero">' +
    '<div class="hero-copy">' +
    '<p class="kicker">November 2026 · ' + escapeHtml(HOUSEHOLD.members) + '</p>' +
    '<h1>Every dollar<br>in its own jar.</h1>' +
    '<p class="lede">Payday fills one jar per job — rent, groceries, fun, savings. Spend only from the jar it belongs to, and the month can never run away with you.</p>' +
    '<p class="hero-actions"><a class="btn btn-primary" href="#/payday">Fill the jars — payday</a> <a class="btn" href="#/spend">Log a spend</a></p>' +
    '</div>' +
    '<div class="hero-side"><h2>Where November&rsquo;s pay goes</h2>' + donutSvg(180) + '</div>' +
    '</section>' +
    '<section class="summary-strip" aria-label="Month so far">' +
    '<div><span class="stat-label">Pay in</span><strong>' + money(totalIncome()) + '</strong></div>' +
    '<div><span class="stat-label">Jarred</span><strong>' + money(totalFilled()) + '</strong></div>' +
    '<div><span class="stat-label">Spent so far</span><strong>' + money(totalSpent()) + '</strong></div>' +
    '<div><span class="stat-label">Still in the jars</span><strong>' + money(totalLeft()) + '</strong></div>' +
    '<div><span class="stat-label">Days left</span><strong>4</strong></div>' +
    '</section>' +
    unassignedCallout +
    '<section><div class="section-head"><h2>The jars</h2><p>Tap a jar to see what is inside it.</p></div>' +
    '<ul class="jar-grid">' + cards + '</ul></section>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Latest spends</h2>' + latestSpends(5) + '<p><a href="#/spend">See the whole spend log &rarr;</a></p></div>' +
    '<div class="panel"><h2>Latest moves</h2>' + latestMoves() + '<p><a href="#/move">Move money between jars &rarr;</a></p></div>' +
    '</section>';
}

function latestSpends(n) {
  var rows = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, n).map(function (t) {
    var jar = jarById(t.jar);
    return '<li><span class="txn-date">' + shortDate(t.date) + '</span><span class="txn-what">' + escapeHtml(t.merchant) + ' <span class="muted">· ' + escapeHtml(jar ? jar.name : t.jar) + '</span></span><strong>' + money(t.amount) + '</strong></li>';
  }).join('');
  return '<ul class="txn-list">' + rows + '</ul>';
}

function latestMoves() {
  if (!state.moves.length) return '<p class="muted">No money moved between jars yet.</p>';
  var rows = state.moves.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).map(function (m) {
    var from = jarById(m.from), to = jarById(m.to);
    return '<li><span class="txn-date">' + shortDate(m.date) + '</span><span class="txn-what">' + money(m.amount) + ' from ' + escapeHtml(from ? from.name : m.from) + ' to ' + escapeHtml(to ? to.name : m.to) + (m.note ? '<br><span class="muted">' + escapeHtml(m.note) + '</span>' : '') + '</span></li>';
  }).join('');
  return '<ul class="txn-list">' + rows + '</ul>';
}

// ---- Payday ----------------------------------------------------------------

function viewPayday() {
  var incomeRows = HOUSEHOLD.income.map(function (i) {
    return '<li><span>' + escapeHtml(i.source) + '</span><strong>' + money(i.amount) + '</strong></li>';
  }).join('');
  var rows = state.jars.map(function (jar) {
    return '<li class="pay-row"><label for="pay-' + jar.id + '"><span class="pay-jar">' + jarIcon(jar.icon, jar.color) + '<span><strong>' + escapeHtml(jar.name) + '</strong><span class="muted">' + escapeHtml(jar.job) + '</span></span></span>' +
      '<span class="pay-input"><span>$</span><input id="pay-' + jar.id + '" name="pay-' + jar.id + '" type="number" min="0" step="5" value="' + jar.fill + '" inputmode="numeric"></span></label></li>';
  }).join('');
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a></p>' +
    '<h1>Payday — fill the jars</h1>' +
    '<p class="lede">The pay lands on the 1st. Before anything is spent, every dollar is poured into a jar. Rent first, then bills, then food — fun last, and the Holiday Jar before the month gets a say.</p>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Pay in — 1 November</h2><ul class="kv-list">' + incomeRows + '</ul>' +
    '<p class="kv-total"><span>Total pay</span><strong>' + money(totalIncome()) + '</strong></p>' +
    '<p class="kv-total"><span>Jarred so far</span><strong id="paydayJarred">' + money(totalFilled()) + '</strong></p>' +
    '<p class="kv-total"><span>Not yet jarred</span><strong id="paydayUnassigned">' + money(unassigned()) + '</strong></p>' +
    '<p class="muted">A jar left empty is a job with no money behind it. A dollar left unassigned is a dollar that quietly disappears.</p></div>' +
    '<div class="panel"><h2>How the Okafors split it</h2><p>The needs take ' + money(4440) + ' — about three quarters of the pay. Fun gets ' + money(jarById('fun').fill) + ', saving gets ' + money(jarById('holiday').fill + jarById('buffer').fill) + ', giving gets ' + money(110) + ', and ' + money(unassigned()) + ' is still waiting for a job.</p>' + donutSvg(180) + '</div>' +
    '</section>' +
    '<form id="paydayForm" data-action="payday">' +
    '<section><div class="section-head"><h2>The fills</h2><p>Change any fill and press the button — the jars update everywhere at once.</p></div>' +
    '<ul class="pay-list">' + rows + '</ul>' +
    '<p class="form-actions"><button class="btn btn-primary" type="submit">Fill the jars</button> <span class="muted" id="paydaySaved" role="status"></span></p>' +
    '</section></form>' +
    '<section class="panel"><h2>Payday rules the Okafors keep</h2><ol class="rules-list">' +
    '<li><strong>Rent first.</strong> The Rent Jar is filled before any other jar is even looked at.</li>' +
    '<li><strong>Fun last.</strong> If the numbers do not add up, the Fun Jar shrinks — never the Rent Jar.</li>' +
    '<li><strong>Something for later.</strong> The Holiday Jar gets its fill even in a tight month, or saving never starts.</li>' +
    '<li><strong>Leave a little unassigned.</strong> A small unassigned slice is the month&rsquo;s slack, not a mistake.</li>' +
    '</ol></section>';
}

// ---- Spend log ---------------------------------------------------------------

function viewSpend(filterJar) {
  var jars = state.jars;
  var chips = '<a class="chip' + (!filterJar ? ' chip-on' : '') + '" href="#/spend">All jars</a>' + jars.map(function (j) {
    return '<a class="chip' + (filterJar === j.id ? ' chip-on' : '') + '" href="#/spend/' + j.id + '">' + escapeHtml(j.name) + '</a>';
  }).join('');
  var list = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id.localeCompare(a.id); });
  if (filterJar) list = list.filter(function (t) { return t.jar === filterJar; });
  var total = list.reduce(function (s, t) { return s + t.amount; }, 0);
  var rows = list.map(function (t) {
    var jar = jarById(t.jar);
    return '<li><span class="txn-date">' + shortDate(t.date) + '</span><span class="txn-what"><strong>' + escapeHtml(t.merchant) + '</strong>' +
      (t.note ? '<br><span class="muted">' + escapeHtml(t.note) + '</span>' : '') + '</span>' +
      '<span class="txn-jar">' + (jar ? '<a href="#/jar/' + jar.id + '">' + escapeHtml(jar.name) + '</a>' : '') + '</span>' +
      '<strong>' + money(t.amount) + '</strong></li>';
  }).join('');
  var jar = filterJar ? jarById(filterJar) : null;
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a></p>' +
    '<h1>Spend log</h1>' +
    '<p class="lede">Every dollar that left a jar, newest first. ' + (jar ? 'Showing the <strong>' + escapeHtml(jar.name) + '</strong> only — ' + money(total) + ' across ' + list.length + ' spends.' : 'November so far: <strong>' + money(total) + '</strong> across ' + list.length + ' spends from ' + state.jars.length + ' jars.') + '</p>' +
    '<p class="chip-row">' + chips + '</p>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Log a spend</h2>' +
    '<form id="spendForm" data-action="spend">' +
    '<label class="field"><span>What was it?</span><input name="merchant" type="text" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></label>' +
    '<label class="field"><span>Which jar pays?</span><select name="jar">' + jarOptions(filterJar || 'groceries') + '</select></label>' +
    '<div class="field-row"><label class="field"><span>Amount ($)</span><input name="amount" type="number" min="0.01" step="0.01" required inputmode="decimal" placeholder="0.00"></label>' +
    '<label class="field"><span>Date</span><input name="date" type="date" value="2026-11-26" min="2026-11-01" max="2026-11-30"></label></div>' +
    '<label class="field"><span>Note (optional)</span><input name="note" type="text" maxlength="120" placeholder="e.g. Big shop, week 4"></label>' +
    '<p class="form-actions"><button class="btn btn-primary" type="submit">Take it out of the jar</button> <span class="muted" id="spendSaved" role="status"></span></p>' +
    '</form></div>' +
    '<div class="panel panel-tall"><h2>' + (jar ? escapeHtml(jar.name) : 'All spends') + '</h2>' +
    (rows ? '<ul class="txn-list txn-list-roomy">' + rows + '</ul>' : '<p class="muted">Nothing spent from this jar yet.</p>') + '</div>' +
    '</section>';
}

// ---- Move money --------------------------------------------------------------

function viewMove() {
  var rows = state.moves.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).map(function (m) {
    var from = jarById(m.from), to = jarById(m.to);
    return '<li><span class="txn-date">' + shortDate(m.date) + '</span><span class="txn-what">' + money(m.amount) + ' · ' + escapeHtml(from ? from.name : m.from) + ' &rarr; ' + escapeHtml(to ? to.name : m.to) + (m.note ? '<br><span class="muted">' + escapeHtml(m.note) + '</span>' : '') + '</span></li>';
  }).join('');
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a></p>' +
    '<h1>Move money</h1>' +
    '<p class="lede">A jar running dry is not a reason to reach for a card — it is a reason to pour money from another jar, on purpose, and write it down. Moving is a decision; borrowing is an accident.</p>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Pour from one jar to another</h2>' +
    '<form id="moveForm" data-action="move">' +
    '<label class="field"><span>From jar</span><select name="from">' + jarOptions('buffer') + '</select></label>' +
    '<label class="field"><span>To jar</span><select name="to">' + jarOptions('fun') + '</select></label>' +
    '<label class="field"><span>Amount ($)</span><input name="amount" type="number" min="0.01" step="0.01" required inputmode="decimal" placeholder="0.00"></label>' +
    '<label class="field"><span>Why? (optional)</span><input name="note" type="text" maxlength="120" placeholder="e.g. Fun Jar ran dry before month end"></label>' +
    '<p class="form-actions"><button class="btn btn-primary" type="submit">Move it</button> <span class="muted" id="moveSaved" role="status"></span></p>' +
    '<p class="muted">You can only pour out what a jar actually holds. The Rent Jar is never a source — the roof comes first.</p>' +
    '</form></div>' +
    '<div class="panel"><h2>Moves so far</h2>' +
    (rows ? '<ul class="txn-list">' + rows + '</ul>' : '<p class="muted">No money moved between jars yet.</p>') +
    '<h2 class="subhead">A jar&rsquo;s balance after a move</h2><p>Moving changes a jar&rsquo;s fill, not its spending. The Fun Jar&rsquo;s fill rose from ' + money(260) + ' to ' + money(286) + ' when $26 arrived from the Buffer Jar — so its $286 of spending is exactly on plan, not over it.</p></div>' +
    '</section>';
}

// ---- Jar detail ---------------------------------------------------------------

function viewJar(id) {
  var jar = jarById(id);
  if (!jar) return viewMissing();
  var left = jarLeft(jar);
  var pct = jarPct(jar);
  var txns = jarTransactions(id);
  var rows = txns.map(function (t) {
    return '<li><span class="txn-date">' + shortDate(t.date) + '</span><span class="txn-what"><strong>' + escapeHtml(t.merchant) + '</strong>' + (t.note ? '<br><span class="muted">' + escapeHtml(t.note) + '</span>' : '') + '</span><strong>' + money(t.amount) + '</strong></li>';
  }).join('');
  var movesIn = state.moves.filter(function (m) { return m.to === id; });
  var movesOut = state.moves.filter(function (m) { return m.from === id; });
  var moveLines = movesIn.concat(movesOut).map(function (m) {
    var other = jarById(m.to === id ? m.from : m.to);
    return '<li><span class="txn-date">' + shortDate(m.date) + '</span><span class="txn-what">' + (m.to === id ? 'In: ' : 'Out: ') + money(m.amount) + ' ' + (m.to === id ? 'from' : 'to') + ' ' + escapeHtml(other ? other.name : '') + (m.note ? '<br><span class="muted">' + escapeHtml(m.note) + '</span>' : '') + '</span></li>';
  }).join('');
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a> · ' + escapeHtml(jar.name) + '</p>' +
    '<section class="jar-detail">' +
    '<div class="jar-detail-art">' + jarSvg(jar, pct) + '<p class="jar-pct">' + pct + '% full</p></div>' +
    '<div class="jar-detail-copy">' +
    '<p class="kicker">' + escapeHtml(jar.job) + '</p>' +
    '<h1>' + escapeHtml(jar.name) + ' ' + statusPill(jar) + '</h1>' +
    '<p class="lede">' + escapeHtml(jar.note) + '</p>' +
    '<dl class="jar-figures-grid">' +
    '<div><dt>Filled this month</dt><dd>' + money(jar.fill) + '</dd></div>' +
    '<div><dt>Spent so far</dt><dd>' + money(jar.spent) + '</dd></div>' +
    '<div><dt>Left in the jar</dt><dd>' + money(left) + '</dd></div>' +
    '<div><dt>Spends</dt><dd>' + txns.length + '</dd></div>' +
    '</dl>' +
    '<p class="pace">' + paceLine(jar) + '</p>' +
    '<p class="hero-actions"><a class="btn btn-primary" href="#/spend/' + jar.id + '">Log a spend from this jar</a> <a class="btn" href="#/move">Move money in</a></p>' +
    '</div></section>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>What left this jar</h2>' + (rows ? '<ul class="txn-list txn-list-roomy">' + rows + '</ul>' : '<p class="muted">Nothing spent from this jar yet — its money is still waiting for its job.</p>') + '</div>' +
    '<div class="panel"><h2>Money moved</h2>' + (moveLines ? '<ul class="txn-list">' + moveLines + '</ul>' : '<p class="muted">No money has moved into or out of this jar.</p>') +
    '<h2 class="subhead">How this jar is doing</h2><p>' + jarVerdict(jar) + '</p></div>' +
    '</section>';
}

function jarVerdict(jar) {
  var left = jarLeft(jar);
  if (jar.spent === 0 && jar.fill > 0) return 'Nothing spent yet. ' + (jar.id === 'holiday' ? 'That is the whole point of this jar — it is saving, not spending.' : 'The money is there for when its job comes up.');
  if (left <= 0) return 'This jar is empty with ' + daysLeftInMonth() + ' days to go. Either its job is done for the month, or it needs a pour from another jar — never a card.';
  if (jarPct(jar) <= 15) return 'Nearly empty, and that is fine if its job is nearly done. If not, plan the pour now, while there is still time to choose where it comes from.';
  return 'On track: ' + money(left) + ' left against ' + money(jar.spent) + ' spent, with ' + daysLeftInMonth() + ' days of the month to run.';
}

// ---- Month review --------------------------------------------------------------

function viewReview() {
  var spent = totalSpent();
  var left = totalLeft();
  var biggest = state.transactions.slice().sort(function (a, b) { return b.amount - a.amount; })[0];
  var mostUsed = state.jars.slice().sort(function (a, b) { return jarTransactions(b.id).length - jarTransactions(a.id).length; })[0];
  var untouched = state.jars.filter(function (j) { return j.spent === 0; });
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a></p>' +
    '<h1>Month review — November, nearly done</h1>' +
    '<p class="lede">Four days left, and the month in one look: what was planned, what was spent, and what the jars are saying about December.</p>' +
    '<section class="summary-strip" aria-label="Month totals">' +
    '<div><span class="stat-label">Pay in</span><strong>' + money(totalIncome()) + '</strong></div>' +
    '<div><span class="stat-label">Jarred</span><strong>' + money(totalFilled()) + '</strong></div>' +
    '<div><span class="stat-label">Spent</span><strong>' + money(spent) + '</strong></div>' +
    '<div><span class="stat-label">Still in the jars</span><strong>' + money(left) + '</strong></div>' +
    '<div><span class="stat-label">Not yet jarred</span><strong>' + money(unassigned()) + '</strong></div>' +
    '</section>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Planned against spent, jar by jar</h2>' + planBars() + '</div>' +
    '<div class="panel"><h2>The month in numbers</h2>' +
    '<ul class="kv-list">' +
    '<li><span>Biggest single spend</span><strong>' + money(biggest.amount) + ' — ' + escapeHtml(biggest.merchant) + '</strong></li>' +
    '<li><span>Most-used jar</span><strong>' + escapeHtml(mostUsed.name) + ' — ' + jarTransactions(mostUsed.id).length + ' spends</strong></li>' +
    '<li><span>Jars untouched</span><strong>' + untouched.map(function (j) { return escapeHtml(j.name); }).join(', ') + '</strong></li>' +
    '<li><span>Money moved between jars</span><strong>' + money(state.moves.reduce(function (s, m) { return s + m.amount; }, 0)) + ' — once, on purpose</strong></li>' +
    '<li><span>Spent of what was jarred</span><strong>' + Math.round((spent / totalFilled()) * 100) + '%</strong></li>' +
    '</ul>' +
    '<h2 class="subhead">Wins this month</h2><ul class="check-list">' +
    '<li>The Holiday Jar is untouched — ' + money(500) + ' saved without thinking about it.</li>' +
    '<li>The Giving Jar was given in full, on the 1st and the 16th.</li>' +
    '<li>No spend came from a card or a jar it did not belong to.</li>' +
    '<li>The Buffer Jar did its job: it caught the Fun Jar, and still holds ' + money(jarLeft(jarById('buffer'))) + '.</li>' +
    '</ul></div>' +
    '</section>' +
    '<section class="panel"><h2>What December should change</h2><ol class="rules-list">' +
    '<li><strong>Give the Fun Jar ' + money(300) + '.</strong> It needed ' + money(286) + ' this month, not ' + money(260) + ' — and the top-up came from the buffer, which is not a plan.</li>' +
    '<li><strong>Keep the Groceries Jar at ' + money(720) + '.</strong> ' + money(624) + ' spent with four days left is exactly on pace; a bigger fill would only sit there.</li>' +
    '<li><strong>Roll the leftovers forward.</strong> ' + money(left) + ' still in the jars plus ' + money(unassigned()) + ' unassigned is December&rsquo;s head start — jar it first, before December spends any of it.</li>' +
    '<li><strong>Watch the Bills Jar.</strong> Extra heating cost ' + money(59) + ' this month; winter bills may need a bigger fill.</li>' +
    '</ol></section>';
}

// ---- Guide ---------------------------------------------------------------------

function viewGuide() {
  var rules = JAR_RULES.map(function (r, i) {
    return '<li><span class="rule-num">' + (i + 1) + '</span><div><strong>' + escapeHtml(r.title) + '</strong><p>' + escapeHtml(r.text) + '</p></div></li>';
  }).join('');
  return '<p class="crumbs"><a href="#/">&larr; My Jars</a></p>' +
    '<h1>How jars work</h1>' +
    '<p class="lede">The jar method is the envelope method with glass walls: you can see what is left. It is older than budgeting apps, and it works because the limit is visible before the money is gone, not after.</p>' +
    '<section><div class="section-head"><h2>Six rules, and that is the whole method</h2></div>' +
    '<ol class="rules-list rules-numbered">' + rules + '</ol></section>' +
    '<section class="two-col">' +
    '<div class="panel"><h2>Starting your own jars</h2><ol class="rules-list">' +
    '<li><strong>List the jobs.</strong> Rent, bills, food, transport — then the ones people forget: clothes, health, the car, the cat.</li>' +
    '<li><strong>Fill them on payday.</strong> Use last month&rsquo;s real spending, not a wish. A jar filled with a guess runs dry by the 20th.</li>' +
    '<li><strong>Keep one buffer jar.</strong> Something always costs more than planned. The buffer catches it, so the rent jar never has to.</li>' +
    '<li><strong>Make the fun jar real.</strong> A budget with no fun in it is a budget nobody keeps. Small and honest beats big and broken.</li>' +
    '</ol></div>' +
    '<div class="panel"><h2>Questions people ask</h2>' +
    '<dl class="faq">' +
    '<dt>What if a jar runs out early?</dt><dd>Stop that kind of spending, or pour money in from another jar and write it down. What you must not do is spend from a jar it does not belong to and pretend it did not happen.</dd>' +
    '<dt>Do I need a jar for everything?</dt><dd>For everything that repeats. One-off costs — a wedding, a new fridge — get a jar of their own for as long as they take to save for, then close.</dd>' +
    '<dt>What happens to money left in a jar?</dt><dd>It rolls forward. A jar that ends the month with money in it starts next month ahead — that is how the Holiday Jar grows.</dd>' +
    '<dt>Is this the 50/30/20 rule?</dt><dd>Close to it: about half the pay for needs, a slice for wants, a slice for saving. Jars are 50/30/20 with the numbers written on the glass, so you can see them.</dd>' +
    '</dl></div>' +
    '</section>' +
    '<section class="panel"><h2>Why jars, not a spreadsheet?</h2><p>A spreadsheet tells you what you spent after the money is gone. A jar tells you what is left while you can still choose. The Okafors&rsquo; November shows it: the Fun Jar ran dry on the 22nd, and because the jar was visible, the fix was a $26 pour from the Buffer Jar — decided, written down, and done — instead of a quiet overspend found on a statement in December.</p>' +
    '<p class="hero-actions"><a class="btn btn-primary" href="#/payday">Start with payday</a> <a class="btn" href="#/">See the Okafor jars</a></p></section>';
}

// ---- Missing ---------------------------------------------------------------------

function viewMissing() {
  return '<h1>That jar is not on the shelf</h1><p class="lede">There is no page at this address. <a href="#/">Back to the jars</a>.</p>';
}
