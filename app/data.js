// Pocket Jars — the example household's November 2026 figures.
// One jar per job. Each jar has a monthly fill (its target), what has been
// spent from it so far, and the money moved in or out of it. left = filled - spent.
// The figures below are the Okafor family's example month, 1–26 November 2026.

var HOUSEHOLD = {
  name: 'The Okafor Family',
  month: 'November 2026',
  payday: '1 November 2026',
  members: 'Maya & Tom, Leo (9) and Amara (6), plus Biscuit the cat',
  income: [
    { source: "Maya's salary — clinic nurse", amount: 3400 },
    { source: "Tom's salary — bus driver", amount: 2450 },
  ],
};

var JARS = [
  { id: 'rent', name: 'Rent Jar', job: 'The roof over our heads', color: '#2F5D7C', light: '#6FA8C9', icon: 'home', fill: 1850, spent: 1850, note: 'Paid in full on the 1st. Never borrow from this jar.' },
  { id: 'bills', name: 'Bills Jar', job: 'Power, water & internet', color: '#5B4E8A', light: '#9B8FD0', icon: 'bolt', fill: 340, spent: 318, note: 'Power, water and broadband — all November bills are in.' },
  { id: 'groceries', name: 'Groceries Jar', job: 'Food for the week', color: '#4E7A5A', light: '#7FB069', icon: 'cart', fill: 720, spent: 624, note: 'Four days left in the month and $96 to go — on pace.' },
  { id: 'transport', name: 'Transport Jar', job: 'Fuel, fares & the bus pass', color: '#8A6D3B', light: '#C9A86A', icon: 'bus', fill: 380, spent: 301, note: 'One tank and one metro top-up should see the month out.' },
  { id: 'kids', name: 'Kids Jar', job: 'School, sport & lunches', color: '#C4552D', light: '#E8836B', icon: 'star', fill: 310, spent: 244, note: 'Lunches, swimming and new football boots for Leo.' },
  { id: 'fun', name: 'Fun Jar', job: 'Pizza Fridays & family nights', color: '#D6456B', light: '#F08CA6', icon: 'smile', fill: 286, spent: 286, note: 'Ran dry on the 22nd — topped up $26 from the Buffer Jar.' },
  { id: 'holiday', name: 'Holiday Jar', job: 'Next summer, by the sea', color: '#2E7D6B', light: '#5FBFA9', icon: 'sun', fill: 500, spent: 0, note: 'Untouched all month. $500 closer to the seaside.' },
  { id: 'buffer', name: 'Buffer Jar', job: 'For the month going sideways', color: '#6B7280', light: '#9CA3AF', icon: 'shield', fill: 214, spent: 0, note: 'Lent $26 to the Fun Jar on 22 Nov. Still $214 strong.' },
  { id: 'giving', name: 'Giving Jar', job: 'Food bank & the school fair', color: '#B7791F', light: '#E8A33D', icon: 'heart', fill: 110, spent: 110, note: 'Given in full: food bank gift and the school fundraiser.' },
  { id: 'home', name: 'Home Jar', job: 'Fixes before they get big', color: '#7C4A21', light: '#B07A45', icon: 'wrench', fill: 280, spent: 96, note: 'One plumber callout for a leaking tap. $184 still in hand.' },
  { id: 'clothes', name: 'Clothes Jar', job: 'Coats, shoes & growing kids', color: '#4A6FA5', light: '#7FA3D1', icon: 'shirt', fill: 160, spent: 143, note: 'Winter coats and school shoes bought. $17 left.' },
  { id: 'health', name: 'Health Jar', job: 'Prescriptions & check-ups', color: '#9C4A6B', light: '#D18AA5', icon: 'cross', fill: 220, spent: 85, note: 'Prescriptions and one dentist visit. $135 in reserve.' },
  { id: 'subs', name: 'Subscriptions Jar', job: 'The small monthly ones', color: '#556B2F', light: '#8AA864', icon: 'play', fill: 95, spent: 95, note: 'Streaming, music, cloud, news and the gym — all paid.' },
  { id: 'pets', name: 'Pets Jar', job: 'Biscuit the cat', color: '#A0522D', light: '#D08A5A', icon: 'paw', fill: 85, spent: 62, note: 'Food, litter and a vet check-up for Biscuit.' },
];

// Every spend, 1–26 November 2026. Each jar's transactions add up to its spent figure.
var TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', jar: 'rent', merchant: 'Maple Court Apartments — rent', amount: 1850, note: 'Monthly rent, paid on payday' },
  { id: 't02', date: '2026-11-01', jar: 'giving', merchant: 'Food bank monthly gift', amount: 60, note: 'Standing gift, first of the month' },
  { id: 't03', date: '2026-11-01', jar: 'subs', merchant: 'StreamBox', amount: 15, note: 'Monthly streaming' },
  { id: 't04', date: '2026-11-01', jar: 'subs', merchant: 'Music app — family plan', amount: 18, note: '' },
  { id: 't05', date: '2026-11-02', jar: 'bills', merchant: 'City Power & Light', amount: 132, note: 'October usage bill' },
  { id: 't06', date: '2026-11-02', jar: 'groceries', merchant: 'GreenMart weekly shop', amount: 148, note: 'Big shop, week 1' },
  { id: 't07', date: '2026-11-03', jar: 'bills', merchant: 'Aqua Municipal Water', amount: 48, note: '' },
  { id: 't08', date: '2026-11-03', jar: 'transport', merchant: 'Metro card top-up', amount: 60, note: "Tom's monthly pass" },
  { id: 't09', date: '2026-11-04', jar: 'kids', merchant: 'School lunches — week 1', amount: 45, note: '' },
  { id: 't10', date: '2026-11-05', jar: 'subs', merchant: 'Cloud storage', amount: 12, note: '' },
  { id: 't11', date: '2026-11-05', jar: 'transport', merchant: 'Fuel — Shell Ridge Rd', amount: 54, note: '' },
  { id: 't12', date: '2026-11-06', jar: 'groceries', merchant: 'GreenMart top-up', amount: 62, note: 'Milk, bread, fruit' },
  { id: 't13', date: '2026-11-06', jar: 'pets', merchant: 'Cat food & litter', amount: 34, note: 'Biscuit supplies' },
  { id: 't14', date: '2026-11-07', jar: 'kids', merchant: 'Swimming lessons (2)', amount: 68, note: 'Leo and Amara, term block' },
  { id: 't15', date: '2026-11-07', jar: 'fun', merchant: 'Cinema — family night', amount: 58, note: 'Tickets and popcorn' },
  { id: 't16', date: '2026-11-08', jar: 'fun', merchant: 'Pizza Friday', amount: 46, note: '' },
  { id: 't17', date: '2026-11-08', jar: 'clothes', merchant: 'Winter coats — Maya', amount: 89, note: 'Sale price, one coat' },
  { id: 't18', date: '2026-11-09', jar: 'groceries', merchant: 'Corner Market', amount: 41, note: 'Midweek top-up' },
  { id: 't19', date: '2026-11-09', jar: 'subs', merchant: 'News app', amount: 10, note: '' },
  { id: 't20', date: '2026-11-10', jar: 'bills', merchant: 'NorthTel broadband', amount: 79, note: '' },
  { id: 't21', date: '2026-11-10', jar: 'home', merchant: 'Plumber callout — leaking tap', amount: 96, note: 'Fixed same day' },
  { id: 't22', date: '2026-11-11', jar: 'kids', merchant: 'School lunches — week 2', amount: 45, note: '' },
  { id: 't23', date: '2026-11-12', jar: 'transport', merchant: 'Fuel — Shell Ridge Rd', amount: 58, note: '' },
  { id: 't24', date: '2026-11-12', jar: 'health', merchant: 'Pharmacy — prescriptions', amount: 43, note: "Amara's inhaler refill" },
  { id: 't25', date: '2026-11-13', jar: 'groceries', merchant: 'GreenMart weekly shop', amount: 157, note: 'Big shop, week 2' },
  { id: 't26', date: '2026-11-14', jar: 'kids', merchant: 'Art supplies', amount: 26, note: 'School project' },
  { id: 't27', date: '2026-11-14', jar: 'fun', merchant: "Bowling — Leo's birthday treat", amount: 72, note: 'Four players, two games' },
  { id: 't28', date: '2026-11-15', jar: 'fun', merchant: 'Pizza Friday', amount: 44, note: '' },
  { id: 't29', date: '2026-11-15', jar: 'transport', merchant: 'Metro card top-up', amount: 60, note: "Maya's monthly pass" },
  { id: 't30', date: '2026-11-15', jar: 'subs', merchant: 'Gym — Maya', amount: 40, note: '' },
  { id: 't31', date: '2026-11-16', jar: 'groceries', merchant: 'Butcher & deli', amount: 38, note: 'Sunday roast' },
  { id: 't32', date: '2026-11-16', jar: 'giving', merchant: 'School fundraiser', amount: 50, note: 'Winter fair stall' },
  { id: 't33', date: '2026-11-17', jar: 'clothes', merchant: 'School shoes — Amara', amount: 54, note: '' },
  { id: 't34', date: '2026-11-18', jar: 'bills', merchant: 'City Power top-up', amount: 59, note: 'Extra heating this month' },
  { id: 't35', date: '2026-11-18', jar: 'kids', merchant: 'School lunches — week 3', amount: 45, note: '' },
  { id: 't36', date: '2026-11-19', jar: 'transport', merchant: 'Fuel — Shell Ridge Rd', amount: 49, note: '' },
  { id: 't37', date: '2026-11-19', jar: 'health', merchant: 'Dentist check-up — Tom', amount: 42, note: '' },
  { id: 't38', date: '2026-11-20', jar: 'groceries', merchant: 'GreenMart weekly shop', amount: 141, note: 'Big shop, week 3' },
  { id: 't39', date: '2026-11-20', jar: 'pets', merchant: 'Vet — Biscuit check-up', amount: 28, note: 'Annual vaccinations' },
  { id: 't40', date: '2026-11-21', jar: 'kids', merchant: 'Football boots — Leo', amount: 15, note: 'Second-hand, barely worn' },
  { id: 't41', date: '2026-11-21', jar: 'fun', merchant: 'Cinema — matinee', amount: 38, note: '' },
  { id: 't43', date: '2026-11-22', jar: 'fun', merchant: 'Ice cream parlour', amount: 28, note: 'After the park' },
  { id: 't44', date: '2026-11-24', jar: 'groceries', merchant: 'Corner Market', amount: 37, note: 'Midweek top-up' },
  { id: 't45', date: '2026-11-24', jar: 'transport', merchant: 'Ride share — airport', amount: 20, note: "Collecting Maya's mum" },
];

// Money poured from one jar into another (never borrowed, always moved on purpose).
var MOVES = [
  { id: 'm01', date: '2026-11-22', from: 'buffer', to: 'fun', amount: 26, note: 'Fun Jar ran dry before month end — topped up from the Buffer Jar' },
];

// The jar method, as the guide page tells it.
var JAR_RULES = [
  { title: 'Payday fills the jars', text: 'When the pay lands, every dollar goes into a jar before anything is spent. Rent first, then bills, then food — fun last.' },
  { title: 'One jar, one job', text: 'A jar holds money for exactly one thing. Groceries never pay for cinema tickets, and the Holiday Jar never pays the plumber.' },
  { title: 'Spend only from its jar', text: 'At the shop, the money comes out of the jar it belongs to. When a jar is empty, that kind of spending stops until next payday.' },
  { title: 'Move money, never borrow it', text: 'Need more fun money? Pour it from the Buffer Jar, on purpose, and write it down. Moving is a decision; borrowing is an accident.' },
  { title: 'An empty jar is information', text: 'It is not a failure — it tells you the jar was too small. Next month, fill it a little fuller and another a little less.' },
  { title: 'Review before the next payday', text: 'At month end, look at every jar: what is left rolls forward, what ran dry gets a bigger fill next time.' },
];
