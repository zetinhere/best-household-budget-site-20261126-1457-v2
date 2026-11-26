// Pocket Jars — the router and the forms. Hash routes, one page per job:
//   #/                 My Jars (home)
//   #/payday           Fill the jars on payday
//   #/spend            Spend log (every jar, or #/spend/<jar> for one jar)
//   #/move             Move money between jars
//   #/jar/<id>         One jar, in detail
//   #/review           Month review
//   #/guide            How jars work
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

var view = document.getElementById('view');

function route() {
  var hash = window.location.hash || '#/';
  var parts = hash.replace(/^#\//, '').split('/');
  var page = parts[0] || '';
  var arg = parts[1] ? decodeURIComponent(parts[1]) : '';
  return { page: page, arg: arg };
}

function render() {
  window.__shotReady = false;
  var r = route();
  var html;
  var title = 'Pocket Jars — Every dollar in its own jar';
  if (r.page === '') { html = viewHome(); }
  else if (r.page === 'payday') { html = viewPayday(); title = 'Payday — fill the jars | Pocket Jars'; }
  else if (r.page === 'spend') { html = viewSpend(r.arg || null); title = 'Spend log | Pocket Jars'; }
  else if (r.page === 'move') { html = viewMove(); title = 'Move money | Pocket Jars'; }
  else if (r.page === 'jar') { html = viewJar(r.arg); title = (jarById(r.arg) ? jarById(r.arg).name : 'Jar') + ' | Pocket Jars'; }
  else if (r.page === 'review') { html = viewReview(); title = 'Month review | Pocket Jars'; }
  else if (r.page === 'guide') { html = viewGuide(); title = 'How jars work | Pocket Jars'; }
  else { html = viewMissing(); title = 'Not found | Pocket Jars'; }
  document.title = title;
  view.innerHTML = html;
  markNav(r.page);
  wireForms();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function markNav(page) {
  var links = document.querySelectorAll('.mainnav a');
  links.forEach(function (a) {
    var routeName = a.getAttribute('data-route') || '';
    if (routeName === page || (page === 'jar' && routeName === '') || (page === 'spend' && routeName === 'spend')) {
      a.classList.add('nav-on');
    } else {
      a.classList.remove('nav-on');
    }
  });
}

function wireForms() {
  var spendForm = document.getElementById('spendForm');
  if (spendForm) {
    spendForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = new FormData(spendForm);
      var txn = addExpense({
        merchant: data.get('merchant'),
        jar: data.get('jar'),
        amount: data.get('amount'),
        date: data.get('date'),
        note: data.get('note'),
      });
      var note = document.getElementById('spendSaved');
      if (txn) {
        note.textContent = 'Logged: ' + money(txn.amount) + ' out of the ' + jarById(txn.jar).name + '.';
        render();
      } else {
        note.textContent = 'That spend did not log — check the amount and the jar.';
      }
    });
  }
  var moveForm = document.getElementById('moveForm');
  if (moveForm) {
    moveForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = new FormData(moveForm);
      var from = String(data.get('from'));
      var to = String(data.get('to'));
      if (from === 'rent') {
        document.getElementById('moveSaved').textContent = 'The Rent Jar is never a source — the roof comes first.';
        return;
      }
      var ok = moveMoney(from, to, data.get('amount'), data.get('note'));
      var note = document.getElementById('moveSaved');
      if (ok) {
        note.textContent = 'Moved ' + money(Number(data.get('amount'))) + ' from the ' + jarById(from).name + ' to the ' + jarById(to).name + '.';
        render();
      } else {
        note.textContent = 'That move did not happen — a jar can only pour out what it holds, and the two jars must differ.';
      }
    });
  }
  var paydayForm = document.getElementById('paydayForm');
  if (paydayForm) {
    var inputs = paydayForm.querySelectorAll('input[type="number"]');
    var refreshTotals = function () {
      var fills = {};
      inputs.forEach(function (input) {
        fills[input.name.replace(/^pay-/, '')] = Number(input.value) || 0;
      });
      var jarred = Object.keys(fills).reduce(function (s, k) { return s + fills[k]; }, 0);
      document.getElementById('paydayJarred').textContent = money(jarred);
      document.getElementById('paydayUnassigned').textContent = money(totalIncome() - jarred);
    };
    inputs.forEach(function (input) { input.addEventListener('input', refreshTotals); });
    paydayForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fills = {};
      inputs.forEach(function (input) {
        fills[input.name.replace(/^pay-/, '')] = Number(input.value) || 0;
      });
      applyPayday(fills);
      document.getElementById('paydaySaved').textContent = 'Jars filled — ' + money(totalFilled()) + ' jarred, ' + money(unassigned()) + ' still unassigned.';
      render();
    });
  }
}

var resetButton = document.getElementById('resetDemo');
if (resetButton) {
  resetButton.addEventListener('click', function () {
    resetState();
    render();
  });
}

window.addEventListener('hashchange', render);
render();
