(function () {
'use strict';
var KEY = 'wingit.v1';
var TIERS = [
  { name: 'Lost Lift', birds: 0, score: 0, emoji: '❌' },
  { name: 'Backyard Regular', birds: 18, score: 2, emoji: '🏡' },
  { name: 'Hedge Hopper', birds: 14, score: 6, emoji: '🌿' },
  { name: 'Passing Migrant', birds: 8, score: 12, emoji: '🍂' },
  { name: 'Rare Visitor', birds: 3, score: 17, emoji: '🌙' },
  { name: 'Lone Wing', birds: 0, score: 20, emoji: '🌟' }
];
var RANKS = [[116, 'Keeper of the Quiet Sky'], [91, 'Dawn Patroller'], [63, 'Field Birder'], [35, 'Garden Birder'], [0, 'Window Watcher']];
var BIRDS = [
  { id: 'pip', label: 'Pip, a round wren', emoji: '🐦' },
  { id: 'moss', label: 'Moss, a wide-eyed owl', emoji: '🦉' },
  { id: 'juno', label: 'Juno, a flamingo', emoji: '🦩' },
  { id: 'biscuit', label: 'Biscuit, a toucan', emoji: '🦜' },
  { id: 'comet', label: 'Comet, a long-tailed show-off', emoji: '🦚' },
  { id: 'waddle', label: 'Waddle, a penguin who got a lift', emoji: '🐧' }
];
var DROP = 10; // units of height a miss costs
var ROUND_MS = 25000, UNKNOWN = 'Not in our field guide. -5 seconds';

var BANK = window.BANK, DECOYS = window.DECOYS, Match = window.Match, Deck = window.Deck;
var byId = {};
BANK.forEach(function (p) { byId[p.id] = p; });

function $(id) { return document.getElementById(id); }
function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function svg(tag, attrs) {
  var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (var k in attrs) e.setAttribute(k, attrs[k]);
  return e;
}
var reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
var wideQuery = window.matchMedia('(min-width: 900px)');
var input = $('answer');

/* ---------- storage ---------- */
var state = {
  sound: true, bird: 'pip', daily: null,
  stats: { played: 0, best: 0, total: 0, streak: 0, maxStreak: 0, lastDate: '', tiers: [0, 0, 0, 0, 0, 0] },
  blanks: [], lastPractice: []
};
try {
  var saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && typeof saved === 'object') {
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    state.bird = saved.bird;
    if (saved.stats) Object.assign(state.stats, saved.stats);
    if (Array.isArray(saved.blanks)) state.blanks = saved.blanks;
    if (Array.isArray(saved.lastPractice)) state.lastPractice = saved.lastPractice;
    var d = saved.daily;
    if (d && Array.isArray(d.order) && d.order.length === 7 && Array.isArray(d.results) &&
        d.order.every(function (id) { return byId[id]; })) state.daily = d;
  }
} catch (e) { /* play on without saving */ }
if (!BIRDS.some(function (b) { return b.id === state.bird; })) state.bird = 'pip';
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* play on */ }
}
function bird() { return BIRDS.filter(function (b) { return b.id === state.bird; })[0]; }

/* ---------- dates ---------- */
function pad(n) { return (n < 10 ? '0' : '') + n; }
function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function today() { return iso(new Date()); }
function dayBefore(s) {
  var p = s.split('-');
  return new Date(Date.UTC(+p[0], p[1] - 1, p[2] - 1)).toISOString().slice(0, 10);
}
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function streakNow() {
  var last = state.stats.lastDate;
  return last === today() || last === dayBefore(today()) ? state.stats.streak : 0;
}

/* ---------- sound ---------- */
var audio = null;
function ac() {
  if (!state.sound) return null;
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
  } catch (e) { audio = null; }
  return audio;
}
function tone(from, to, ms, gain, delay) {
  var a = ac();
  if (!a) return;
  var t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + ms / 1000);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + ms / 1000);
  o.connect(g); g.connect(a.destination);
  o.start(t); o.stop(t + ms / 1000);
}
function flutter(k) {
  var a = ac();
  if (!a) return;
  var n = Math.floor(a.sampleRate * 0.035), buf = a.createBuffer(1, n, a.sampleRate), data = buf.getChannelData(0);
  for (var i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
  var src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1800; g.gain.value = 0.12;
  src.connect(f); f.connect(g); g.connect(a.destination); src.start();
  chirp(k);
}
function chirp(k) { tone(2000 - 20 * k, 2600 - 20 * k, 45, 0.05); }
function song() { [1568, 1976, 2349].forEach(function (f, i) { tone(f, f, 110, 0.1, i * 0.11); }); }

/* ---------- viewport ---------- */
var vv = window.visualViewport, tallest = 0, lastWidth = 0;
function fit() {
  if (!vv) return;
  if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; tallest = 0; }
  tallest = Math.max(tallest, vv.height, window.innerHeight);
  var root = document.documentElement.style;
  root.setProperty('--vvh', vv.height + 'px');
  root.setProperty('--vvt', vv.offsetTop + 'px');
  document.body.classList.toggle('kb', vv.height < tallest - 150);
}
if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); }

/* ---------- screens ---------- */
var run = null;      // {practice, date, order, results, deadline, tried}
var phase = 'idle';  // idle | answer | anim | done
var ticker = null, timers = [], lastRun = null;

function show(id) {
  ['start', 'round', 'wait', 'recap'].forEach(function (s) { $(s).hidden = s !== id; });
  var playing = id === 'round' || id === 'wait';
  $('mark').hidden = playing;
  $('sound').hidden = playing;
  $('help').hidden = playing;
  $('count').hidden = $('score').hidden = $('quit').hidden = !playing;
  document.querySelector('main').scrollTop = 0;
}
function setBird() {
  Array.prototype.forEach.call(document.querySelectorAll('svg.mine use'), function (u) {
    u.setAttribute('href', '#b-' + state.bird);
  });
}
function restart(node, cls) {
  node.classList.remove(cls);
  void node.getBoundingClientRect();
  node.classList.add(cls);
}
function say(text) { $('live').textContent = text; }
function message(text, bad) {
  $('msg').textContent = text;
  $('msg').classList.toggle('bad', !!bad);
}

function dailyNow() { return state.daily && state.daily.date === today() ? state.daily : null; }

function renderStart() {
  var now = new Date(), d = dailyNow(), done = d && d.done;
  $('todayLabel').textContent = "Today's watch, " + now.getDate() + ' ' + MONTHS[now.getMonth()] + ' ' + now.getFullYear();
  $('go').textContent = done ? "See today's sightings" : d ? "Continue today's watch" : "Start today's watch";
  $('doneRow').hidden = $('nextWatch').hidden = !done;
  if (done) {
    $('doneRow').textContent = emojiRow(d.results) + '\n' + sum(d.results) + ' of 140 perches empty';
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    var mins = Math.max(1, Math.ceil((next - now) / 60000));
    $('nextWatch').textContent = 'Next watch in ' + Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm';
  }
  $('stats').textContent = 'Streak ' + streakNow() + '  ·  Best ' + state.stats.best + '  ·  Clear skies found ' + state.blanks.length;
  $('sound').setAttribute('aria-pressed', String(state.sound));
}
function home() {
  stopClock(); clearTimers();
  run = null; phase = 'idle';
  setAlt(0, 0);
  renderStart();
  show('start');
}

function buildPicker() {
  BIRDS.forEach(function (b) {
    var box = el('div'), radio = el('input'), label = el('label');
    radio.type = 'radio'; radio.name = 'bird'; radio.id = 'pick-' + b.id; radio.value = b.id;
    radio.checked = b.id === state.bird;
    label.htmlFor = radio.id;
    var art = svg('svg', { viewBox: '0 0 120 110', width: 48, height: 44, 'aria-hidden': 'true' });
    art.appendChild(svg('use', { href: '#b-' + b.id }));
    label.append(art, el('span', '', b.label));
    radio.addEventListener('change', function () {
      state.bird = b.id; save(); setBird();
      restart(art, 'hop'); chirp(0);
    });
    box.append(radio, label);
    $('picker').appendChild(box);
  });
}

/* ---------- runs ---------- */
function newDaily() {
  var date = today();
  var hand = Deck.daily(BANK, Deck.dayNumber(new Date()));
  state.daily = { date: date, order: hand.map(function (p) { return p.id; }), i: 0, deadline: null, tried: [], results: [], done: false };
  save();
  return state.daily;
}
function startPractice() {
  var todays = dailyNow() ? state.daily.order
    : Deck.daily(BANK, Deck.dayNumber(new Date())).map(function (p) { return p.id; });
  var hand = Deck.practice(BANK, todays, state.lastPractice);
  state.lastPractice = hand.map(function (p) { return p.id; });
  save();
  run = { practice: true, date: today(), order: state.lastPractice, results: [], deadline: null, tried: [] };
  nextRound();
}
function playDaily() {
  var d = dailyNow() || newDaily();
  run = d;
  if (d.done) return recap();
  if (d.deadline && d.deadline <= Date.now()) return missedAway();
  nextRound();
}
function persist() { if (run && !run.practice) { run.i = run.results.length; save(); } }

// Called from click handlers so the focus() below opens the phone keyboard.
function nextRound() {
  clearTimers();
  if (run.results.length >= 7) return recap();
  setAlt(altitude(run.results), 0);
  var p = byId[run.order[run.results.length]];
  if (!run.deadline) { run.deadline = Date.now() + ROUND_MS; run.tried = []; persist(); }
  phase = 'answer';
  show('round');
  $('round').classList.remove('reveal');
  $('ask').hidden = false;
  $('scene').hidden = true;
  $('caption').hidden = true;
  $('prompt').textContent = p.q;
  $('rule').textContent = p.rule;
  $('send').textContent = 'Send it';
  $('count').textContent = (run.results.length + 1) + ' / 7';
  $('score').textContent = sum(run.results) + ' empty';
  message('');
  say('');
  input.value = '';
  input.focus();
  stopClock();
  ticker = setInterval(tick, 100);
  tick();
}
function stopClock() { clearInterval(ticker); ticker = null; }
function tick() {
  if (phase !== 'answer') return;
  var left = Math.max(0, run.deadline - Date.now());
  $('fill').style.transform = 'scaleX(' + Math.min(1, left / ROUND_MS) + ')';
  $('secs').textContent = Math.ceil(left / 1000);
  $('timer').classList.toggle('low', left <= 5000);
  if (left === 0) timeUp();
}
function check() {
  return Match.match(byId[run.order[run.results.length]], input.value, BANK, DECOYS);
}
function submit() {
  if (phase !== 'answer') return;
  if (Date.now() >= run.deadline) return timeUp();
  var r = check();
  if (r.type === 'empty') return;
  if (r.type === 'hit') return accept(r.name, r.tier);
  if (r.type === 'ask') { message(r.message); say(r.message); input.select(); return; }
  var text = r.message || UNKNOWN, k = Match.norm(input.value);
  message(text, true);
  say(text);
  restart(input, 'shake');
  restart($('small'), 'tilt');
  tone(300, 220, 120, 0.12);
  input.select();
  if (run.tried.indexOf(k) < 0) {
    run.tried.push(k);
    run.deadline -= 5000;
    persist();
    tick();
  }
}
function timeUp() {
  if ($('quitBox').open) $('quitBox').close('stay');
  var r = check();
  if (r.type === 'hit') accept(r.name, r.tier);
  else accept('', 0);
}
function record(answer, tier) {
  var id = run.order[run.results.length];
  run.results.push({ id: id, answer: answer, tier: tier });
  run.deadline = null;
  run.tried = [];
  if (tier === 5 && !state.blanks.some(function (b) { return b[0] === id && b[1] === answer; })) state.blanks.push([id, answer]);
  if (run.results.length === 7 && !run.practice) finishDaily();
  persist();
  if (run.practice) save();
}
function finishDaily() {
  var s = state.stats, total = sum(run.results);
  run.done = true;
  s.played++;
  s.total += total;
  s.best = Math.max(s.best, total);
  s.streak = s.lastDate === dayBefore(run.date) ? s.streak + 1 : 1;
  s.maxStreak = Math.max(s.maxStreak, s.streak);
  s.lastDate = run.date;
  run.results.forEach(function (r) { s.tiers[r.tier]++; });
}
function missedAway() {
  record('', 0);
  setAlt(altitude(run.results), 0);
  if (run.results.length >= 7) return recap();
  phase = 'idle';
  $('count').textContent = run.results.length + ' / 7';
  $('score').textContent = sum(run.results) + ' empty';
  show('wait');
}

/* ---------- height ---------- */
// Always worked out from the results, never stored.
function altitude(results) {
  return results.reduce(function (a, r) { return Math.max(0, a + (r.tier ? TIERS[r.tier].score : -DROP)); }, 0);
}
function setAlt(n, ms) {              // ms 0 = jump
  var app = $('app');
  app.classList.toggle('snap', !ms);
  app.style.setProperty('--ms', (ms || 0) + 'ms');
  app.style.setProperty('--alt', n);
}

/* ---------- reveal ---------- */
function clearTimers() { timers.forEach(clearTimeout); timers = []; }
function later(ms, fn) { timers.push(setTimeout(fn, ms)); }

var perches = [];
function buildWires() {
  for (var w = 0; w < 4; w++) {
    var wire = el('div', 'wire');
    for (var i = 0; i < 5; i++) {
      var perch = el('div', 'perch');
      var art = svg('svg', { viewBox: '0 0 48 40' });
      art.appendChild(svg('use', { href: '#flock' }));
      perch.appendChild(art);
      wire.appendChild(perch);
      perches.push(perch);
    }
    $('wires').appendChild(wire);
  }
}
function sit(k, animate) {
  var perch = perches[k];
  perch.classList.add('full');
  perch.classList.toggle('flip', (k * 37) % 13 > 6);
  $('left').textContent = 19 - k;
  if (animate) { perch.classList.add('land'); restart(perch.parentNode, 'dip'); flutter(k); }
}

var current = null; // the result being revealed
function lift(ms) {                   // safe to call twice
  var tier = current.tier, scene = $('scene');
  if (ms) { scene.classList.add('lift'); void scene.getBoundingClientRect(); }
  setAlt(current.to, ms);
  scene.style.setProperty('--gain', current.to - current.from);
  $('glide').className = ms ? (tier ? 'fly' : 'fall') : (tier ? '' : 'down');
  $('tier').textContent = '';
  $('tier').appendChild(el('span', '', TIERS[tier].name));
  if (!ms) return;
  if (tier) tone(500, 500 + 45 * TIERS[tier].score, ms, 0.05);
  else tone(600, 200, 500, 0.08);
}
function accept(answer, tier) {
  stopClock();
  var p = byId[run.order[run.results.length]];
  var from = altitude(run.results);
  record(answer, tier);
  current = { tier: tier, from: from, to: altitude(run.results) };
  phase = 'anim';
  var t = TIERS[tier], empty = tier ? 20 - t.birds : 0;
  $('round').classList.add('reveal');
  $('ask').hidden = true;
  var scene = $('scene');
  scene.className = '';
  scene.style.setProperty('--gain', 0);
  scene.hidden = false;
  perches.forEach(function (x) { x.classList.remove('full', 'flip', 'land'); x.parentNode.classList.remove('dip'); });
  $('glide').className = '';
  $('tier').textContent = '';
  $('said').textContent = answer;
  $('left').textContent = tier ? '20' : '0';
  $('send').textContent = run.results.length === 7 ? 'See your sightings' : 'Next';
  $('caption').hidden = !tier;
  input.value = answer;
  say((tier ? answer + '. ' : '') + t.name + '. ' + empty + ' of 20 perches empty.' + (tier ? ' Your bird climbs.' : ' Your bird drops.'));
  if (tier) {
    var others = (p.a[5] || []).map(function (s) { return s.split('|')[0]; })
      .filter(function (n) { return n !== answer; });
    var picks = [];
    while (picks.length < 2 && others.length) picks.push(others.splice(Math.floor(Math.random() * others.length), 1)[0]);
    message(picks.length ? 'Also Lone Wing: ' + picks.join(', ') : '');
  } else {
    message('Too slow. Your bird dropped.', true);
    scene.classList.add('miss');
  }

  var climb = tier ? 500 + 35 * t.score : 600;
  if (reducedQuery.matches) {
    for (var k = 0; k < t.birds; k++) sit(k, false);
    if (tier === 5) scene.classList.add('five');
    lift(0);
    $('tier').textContent = '';
    later(400, finishReveal);
    return;
  }
  if (!tier) {
    later(150, function () { lift(climb); });
    later(150 + climb, finishReveal);
    return;
  }
  $('glide').className = 'glide';
  if (tier === 5) {
    later(900, function () { scene.classList.add('five', 'rise'); song(); lift(climb); });
    later(900 + climb, finishReveal);
    return;
  }
  var at = 300;
  for (var i = 0; i < t.birds; i++) {
    at += 70 + 5 * i;
    later(at, sit.bind(null, i, true));
  }
  later(at + 70, function () { restart($('glide'), 'look'); });
  later(at + 520, function () { lift(climb); });
  later(at + 520 + climb, finishReveal);
}
// Final state of the reveal; also what a skip jumps to.
function finishReveal() {
  if (phase !== 'anim') return;
  clearTimers();
  var tier = current.tier, t = TIERS[tier], scene = $('scene');
  for (var k = 0; k < t.birds; k++) sit(k, false);
  perches.forEach(function (x) { x.classList.remove('land'); });
  if (tier === 5 && !scene.classList.contains('five')) { scene.classList.add('five'); song(); }
  lift(0);
  $('score').textContent = sum(run.results) + ' empty';
  phase = 'done';
}
// Enter, tap, Space or the button.
function advance() {
  if (phase === 'answer') submit();
  else if (phase === 'anim') finishReveal();
  else if (phase === 'done') nextRound();
}

/* ---------- recap ---------- */
function sum(results) { return results.reduce(function (n, r) { return n + TIERS[r.tier].score; }, 0); }
function emojiRow(results) { return results.map(function (r) { return TIERS[r.tier].emoji; }).join(''); }
function rank(total) { return RANKS.filter(function (r) { return total >= r[0]; })[0][1]; }

function mini(birds) {
  var s = svg('svg', { 'class': 'mini', viewBox: '0 0 64 40', 'aria-hidden': 'true' });
  for (var w = 0; w < 4; w++) s.appendChild(svg('path', { d: 'M2 ' + (9 + w * 10) + 'H62' }));
  for (var k = 0; k < birds; k++) s.appendChild(svg('circle', { cx: 8 + (k % 5) * 12, cy: 6 + Math.floor(k / 5) * 10, r: 3 }));
  return s;
}
// Height after each round, on a fixed scale so a better run always looks higher.
function flightPath(results) {
  var heights = [0], moves = [];
  results.forEach(function (r, i) {
    var h = altitude(results.slice(0, i + 1)), d = h - heights[i];
    heights.push(h);
    moves.push(d > 0 ? 'up ' + d : d < 0 ? 'down ' + -d : 'no change');
  });
  var s = svg('svg', { viewBox: '0 0 340 110', role: 'img', 'aria-label': 'Flight path: ' + moves.join(', ') });
  var pts = heights.map(function (h, i) { return [20 + 42 * i, 100 - h / 140 * 62]; });
  s.appendChild(svg('path', { d: 'M8 102H332', stroke: 'var(--low)', 'stroke-width': 2 }));
  s.appendChild(svg('polyline', { points: pts.join(' '), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
  pts.forEach(function (p, i) {
    s.appendChild(svg('circle', { cx: p[0], cy: p[1], r: 4, fill: i && !results[i - 1].tier ? 'var(--miss)' : 'var(--hill)' }));
  });
  var end = pts[pts.length - 1];
  s.appendChild(svg('use', { href: '#b-' + state.bird, x: end[0] - 18, y: end[1] - 32, width: 36, height: 33 }));
  return s;
}
function detail(p, r) {
  var body = el('div', 'body');
  body.appendChild(el('p', '', p.rule));
  body.appendChild(el('p', 'soft', 'Source: ' + p.src + '. As of ' + p.asOf + '.'));
  for (var tier = 5; tier >= 1; tier--) {
    body.appendChild(el('h3', '', TIERS[tier].emoji + ' ' + TIERS[tier].name + ', ' + TIERS[tier].score + ' points'));
    var list = el('ul');
    (p.a[tier] || []).forEach(function (entry) {
      var name = entry.split('|')[0], mine = tier === r.tier && name === r.answer;
      var li = el('li', mine ? 'yours' : '', name);
      if (mine) li.appendChild(el('span', 'sr', ' (your answer)'));
      list.appendChild(li);
    });
    body.appendChild(list);
  }
  return body;
}
function recap() {
  stopClock(); clearTimers();
  phase = 'idle';
  input.blur();
  lastRun = run;
  var total = sum(run.results);
  setAlt(altitude(run.results), 0);
  $('path').textContent = '';
  $('path').appendChild(flightPath(run.results));
  $('total').textContent = total + ' of 140 perches empty';
  $('rank').textContent = rank(total);
  $('shared').textContent = '';
  $('shareText').hidden = true;
  $('rows').textContent = '';
  $('pane').textContent = '';
  run.results.forEach(function (r, n) {
    var p = byId[r.id];
    if (!p) return;
    var row = el('details'), head = el('summary'), mid = el('div');
    mid.append(el('div', 'q', p.q), el('div', 'a', r.answer || 'No answer'), el('div', 't', TIERS[r.tier].name));
    head.append(mini(TIERS[r.tier].birds), mid, el('span', 'pts num', String(TIERS[r.tier].score)));
    row.append(head, detail(p, r));
    row.addEventListener('toggle', function () {
      if (!row.open || !wideQuery.matches) return;
      Array.prototype.forEach.call($('rows').children, function (o) { if (o !== row) o.open = false; });
      $('pane').textContent = '';
      $('pane').append(el('h2', '', p.q), detail(p, r));
    });
    $('rows').appendChild(row);
    if (n === 0 && wideQuery.matches) row.open = true;
  });
  show('recap');
}
function shareString() {
  var r = lastRun, total = sum(r.results), streak = state.stats.streak;
  var third = rank(total) + (!r.practice && streak >= 2 ? ' | 🔥 ' + streak : '');
  return bird().emoji + ' Wingit ' + (r.practice ? 'practice' : r.date) + '\n' +
    emojiRow(r.results) + '  ' + total + '/140 empty\n' + third + '\n' +
    location.origin + location.pathname;
}
function share() {
  var text = shareString();
  function manual() {
    var box = $('shareText');
    box.value = text; box.hidden = false; box.focus(); box.select();
    $('shared').textContent = 'Copy the text below.';
  }
  function copy() {
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(text).then(function () { $('shared').textContent = 'Copied.'; }, manual);
  }
  if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
    navigator.share({ text: text }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
  } else copy();
}

/* ---------- input ---------- */
function openQuit() {
  if ($('quitBox').open) return;
  $('quitNote').textContent = run && run.practice ? 'This practice run will be lost.'
    : "Today's watch is saved. The clock keeps running on an open prompt.";
  $('quitBox').returnValue = 'stay';
  $('quitBox').showModal();
}
$('quitBox').addEventListener('close', function () {
  if ($('quitBox').returnValue === 'quit') { input.blur(); home(); }
  else if (!$('round').hidden) input.focus();
});

['send', 'quit'].forEach(function (id) {
  $(id).addEventListener('pointerdown', function (e) { e.preventDefault(); });
});
$('send').addEventListener('click', advance);
$('quit').addEventListener('click', openQuit);
// A tap on the reveal skips it, then moves on. preventDefault keeps the keyboard up.
$('round').addEventListener('pointerdown', function (e) {
  if (phase !== 'answer' && e.target !== input && !e.target.closest('button')) e.preventDefault();
});
$('round').addEventListener('click', function (e) {
  if (phase !== 'answer' && !e.target.closest('button')) advance();
});
input.addEventListener('beforeinput', function (e) { if (phase !== 'answer') e.preventDefault(); });
document.addEventListener('keydown', function (e) {
  if ($('round').hidden && $('wait').hidden) return;
  if ($('quitBox').open) return;
  if (e.key === 'Escape') { e.preventDefault(); openQuit(); return; }
  if ($('round').hidden || e.isComposing || e.keyCode === 229) return;
  if (e.target.closest && e.target.closest('button')) return;
  var space = e.key === ' ' && phase !== 'answer';
  if (e.key !== 'Enter' && !space) return;
  e.preventDefault();
  if (!e.repeat) advance();
});

$('go').addEventListener('click', function () { ac(); playDaily(); });
$('practice').addEventListener('click', function () { ac(); startPractice(); });
$('again').addEventListener('click', function () { ac(); startPractice(); });
$('resume').addEventListener('click', function () { nextRound(); });
$('home').addEventListener('click', home);
$('share').addEventListener('click', share);
$('help').addEventListener('click', function () { $('helpBox').showModal(); });
$('sound').addEventListener('click', function () {
  state.sound = !state.sound; save();
  $('sound').setAttribute('aria-pressed', String(state.sound));
});

buildPicker();
buildWires();
setBird();
home();
// A reload in mid-round picks up where the clock is now.
var open = dailyNow();
if (open && !open.done && open.deadline) playDaily();
setInterval(function () { if (!$('start').hidden) renderStart(); }, 15000);
})();
