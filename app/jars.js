// Pocket Jars — the jar drawings. Each jar is an inline SVG: a glass jar with a
// lid and a liquid fill whose height shows how much of the jar is still left.
// No images, no network — the jars are drawn from the figures themselves.

var JAR_ICONS = {
  home: '<path d="M6 22 L22 8 L50 8 L78 22 L78 70 L6 70 Z" fill="none" stroke="COLOR" stroke-width="5" stroke-linejoin="round"/><path d="M34 70 L34 46 L50 46 L50 70" fill="none" stroke="COLOR" stroke-width="5" stroke-linejoin="round"/>',
  bolt: '<path d="M48 6 L18 46 L38 46 L34 78 L66 34 L44 34 Z" fill="COLOR"/>',
  cart: '<path d="M10 12 L20 12 L28 54 L70 54 L78 22 L26 22" fill="none" stroke="COLOR" stroke-width="5" stroke-linejoin="round"/><circle cx="34" cy="68" r="6" fill="COLOR"/><circle cx="64" cy="68" r="6" fill="COLOR"/>',
  bus: '<rect x="12" y="14" width="60" height="44" rx="8" fill="none" stroke="COLOR" stroke-width="5"/><path d="M12 34 L72 34" stroke="COLOR" stroke-width="5"/><circle cx="26" cy="66" r="6" fill="COLOR"/><circle cx="58" cy="66" r="6" fill="COLOR"/>',
  star: '<path d="M42 8 L52 30 L76 32 L58 48 L64 72 L42 60 L20 72 L26 48 L8 32 L32 30 Z" fill="COLOR"/>',
  smile: '<circle cx="42" cy="42" r="32" fill="none" stroke="COLOR" stroke-width="5"/><circle cx="30" cy="34" r="4" fill="COLOR"/><circle cx="54" cy="34" r="4" fill="COLOR"/><path d="M28 48 Q42 62 56 48" fill="none" stroke="COLOR" stroke-width="5" stroke-linecap="round"/>',
  sun: '<circle cx="42" cy="42" r="16" fill="COLOR"/><g stroke="COLOR" stroke-width="5" stroke-linecap="round"><path d="M42 6 L42 16"/><path d="M42 68 L42 78"/><path d="M6 42 L16 42"/><path d="M68 42 L78 42"/><path d="M17 17 L24 24"/><path d="M60 60 L67 67"/><path d="M67 17 L60 24"/><path d="M24 60 L17 67"/></g>',
  shield: '<path d="M42 6 L72 16 L72 42 Q72 64 42 78 Q12 64 12 42 L12 16 Z" fill="none" stroke="COLOR" stroke-width="5" stroke-linejoin="round"/><path d="M30 42 L40 52 L56 32" fill="none" stroke="COLOR" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  heart: '<path d="M42 74 C18 56 8 40 12 26 C15 15 28 12 36 20 C39 23 42 27 42 27 C42 27 45 23 48 20 C56 12 69 15 72 26 C76 40 66 56 42 74 Z" fill="COLOR"/>',
  wrench: '<path d="M62 10 A18 18 0 0 0 38 30 L14 54 A10 10 0 0 0 28 68 L52 44 A18 18 0 0 0 74 20 L62 30 L54 22 Z" fill="COLOR"/>',
  shirt: '<path d="M26 14 L42 8 L42 8 Q42 14 50 14 Q58 14 58 14 L58 8 L74 14 L84 30 L70 38 L70 74 L30 74 L30 38 L16 30 Z" fill="COLOR"/>',
  cross: '<path d="M36 8 L48 8 L48 34 L74 34 L74 50 L48 50 L48 76 L36 76 L36 50 L10 50 L10 34 L36 34 Z" fill="COLOR"/>',
  play: '<circle cx="42" cy="42" r="32" fill="none" stroke="COLOR" stroke-width="5"/><path d="M34 26 L62 42 L34 58 Z" fill="COLOR"/>',
  paw: '<circle cx="26" cy="28" r="8" fill="COLOR"/><circle cx="42" cy="20" r="8" fill="COLOR"/><circle cx="58" cy="28" r="8" fill="COLOR"/><path d="M42 40 C26 40 18 54 20 64 C22 72 32 74 42 74 C52 74 62 72 64 64 C66 54 58 40 42 40 Z" fill="COLOR"/>',
};

function jarIcon(icon, color) {
  var body = JAR_ICONS[icon] || JAR_ICONS.star;
  return '<svg viewBox="0 0 84 84" width="34" height="34" aria-hidden="true">' + body.split('COLOR').join(color) + '</svg>';
}

// A jar with its liquid level: pct is how full it still is (0–100).
// viewBox 0 0 120 150. The liquid is clipped to the jar's glass.
function jarSvg(jar, pct) {
  var clipId = 'jc-' + jar.id;
  var innerTop = 34;
  var innerBottom = 138;
  var innerHeight = innerBottom - innerTop;
  var liquidHeight = Math.max(0, Math.round((innerHeight * pct) / 100));
  var liquidTop = innerBottom - liquidHeight;
  var wave = liquidHeight > 0
    ? '<path d="M14 ' + liquidTop + ' Q 35 ' + (liquidTop - 5) + ' 56 ' + liquidTop + ' T 106 ' + liquidTop + ' L 106 ' + innerBottom + ' L 14 ' + innerBottom + ' Z" fill="' + jar.light + '"/>'
    : '';
  return '<svg class="jar-art" viewBox="0 0 120 150" role="img" aria-label="' + jar.name + ' is ' + pct + ' percent full">' +
    '<defs><clipPath id="' + clipId + '"><path d="M18 34 L18 126 Q18 140 32 140 L88 140 Q102 140 102 126 L102 34 Z"/></clipPath></defs>' +
    '<rect x="34" y="10" width="52" height="18" rx="7" fill="#3A2E2A"/>' +
    '<rect x="42" y="28" width="36" height="8" rx="3" fill="#6B5B4F"/>' +
    '<g clip-path="url(#' + clipId + ')">' +
    '<rect x="14" y="30" width="92" height="112" fill="#F3EAD8"/>' + wave +
    '</g>' +
    '<path d="M18 34 L18 126 Q18 140 32 140 L88 140 Q102 140 102 126 L102 34" fill="none" stroke="' + jar.color + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M18 34 L102 34" stroke="' + jar.color + '" stroke-width="5" stroke-linecap="round"/>' +
    '</svg>';
}

// How a jar is doing, in words, for its card and its detail page.
function jarStatus(jar) {
  var left = jarLeft(jar);
  if (left <= 0 && jar.spent > 0) return { label: 'Empty', tone: 'empty' };
  if (jarPct(jar) <= 15) return { label: 'Nearly empty', tone: 'low' };
  if (jar.spent === 0) return { label: 'Untouched', tone: 'full' };
  return { label: 'On track', tone: 'ok' };
}

// Days left in November from the 26th, used for the daily pace line.
function daysLeftInMonth() {
  return 4; // 26 November → 30 November
}

function paceLine(jar) {
  var left = jarLeft(jar);
  if (left <= 0) return 'Nothing left — next fill comes on payday, 1 December.';
  var perDay = left / daysLeftInMonth();
  return money(left) + ' left · about ' + money(Math.floor(perDay)) + ' a day for the last ' + daysLeftInMonth() + ' days.';
}
