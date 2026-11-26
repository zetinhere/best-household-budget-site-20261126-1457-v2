// Pocket Jars — state. The jars live in localStorage under one key; the seed
// data in data.js is the example household, restored by the reset button.

var STORE_KEY = 'pocket-jars-v1';

function money(n) {
  var neg = n < 0;
  var abs = Math.abs(Math.round(n * 100) / 100);
  var out = '$' + abs.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  return neg ? '-' + out : out;
}

function money2(n) {
  return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function shortDate(iso) {
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var parts = iso.split('-');
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function defaultState() {
  return { jars: clone(JARS), transactions: clone(TRANSACTIONS), moves: clone(MOVES) };
}

function loadState() {
  try {
    var raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.jars) && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (e) { /* fall through to the seed */ }
  return defaultState();
}

var state = loadState();

function saveState() {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
}

function resetState() {
  state = defaultState();
  saveState();
}

// ---- derived figures -------------------------------------------------------

function jarById(id) {
  return state.jars.find(function (j) { return j.id === id; });
}

function jarLeft(jar) {
  return jar.fill - jar.spent;
}

function jarPct(jar) {
  if (jar.fill <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((jarLeft(jar) / jar.fill) * 100)));
}

function totalIncome() {
  return HOUSEHOLD.income.reduce(function (s, i) { return s + i.amount; }, 0);
}

function totalFilled() {
  return state.jars.reduce(function (s, j) { return s + j.fill; }, 0);
}

function totalSpent() {
  return state.jars.reduce(function (s, j) { return s + j.spent; }, 0);
}

function totalLeft() {
  return totalFilled() - totalSpent();
}

function unassigned() {
  return totalIncome() - totalFilled();
}

function jarTransactions(id) {
  return state.transactions
    .filter(function (t) { return t.jar === id; })
    .slice()
    .sort(function (a, b) { return b.date.localeCompare(a.date); });
}

// ---- actions ---------------------------------------------------------------

function addExpense(fields) {
  var jar = jarById(fields.jar);
  if (!jar) return null;
  var amount = Math.round(Number(fields.amount) * 100) / 100;
  if (!(amount > 0)) return null;
  var txn = {
    id: 'u' + Date.now().toString(36),
    date: fields.date || '2026-11-26',
    jar: jar.id,
    merchant: String(fields.merchant || 'Untitled spend').slice(0, 80),
    amount: amount,
    note: String(fields.note || '').slice(0, 120),
  };
  jar.spent = Math.round((jar.spent + amount) * 100) / 100;
  state.transactions.push(txn);
  saveState();
  return txn;
}

function moveMoney(fromId, toId, amount, note) {
  var from = jarById(fromId);
  var to = jarById(toId);
  amount = Math.round(Number(amount) * 100) / 100;
  if (!from || !to || from.id === to.id || !(amount > 0)) return null;
  if (amount > jarLeft(from)) return null;
  from.fill = Math.round((from.fill - amount) * 100) / 100;
  to.fill = Math.round((to.fill + amount) * 100) / 100;
  state.moves.push({
    id: 'u' + Date.now().toString(36),
    date: '2026-11-26',
    from: from.id,
    to: to.id,
    amount: amount,
    note: String(note || '').slice(0, 120),
  });
  saveState();
  return true;
}

function applyPayday(fills) {
  state.jars.forEach(function (jar) {
    if (typeof fills[jar.id] === 'number' && fills[jar.id] >= 0) {
      jar.fill = Math.round(fills[jar.id] * 100) / 100;
    }
  });
  saveState();
}
