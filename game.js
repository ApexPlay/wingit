(function () {
'use strict';
var VERSION = '1.2';
var KEY = 'wingit.v1';
var TIERS = [
  { name: 'Miss', score: 0, emoji: '❌' },
  { name: 'Very common', score: 2, emoji: '🏡' },
  { name: 'Common', score: 6, emoji: '🌿' },
  { name: 'Uncommon', score: 12, emoji: '🍂' },
  { name: 'Rare', score: 17, emoji: '🌙' },
  { name: 'Very rare', score: 20, emoji: '🌟' }
];
var RANKS = [[166, 'Keeper of the Quiet Sky'], [130, 'Dawn Patroller'], [90, 'Field Birder'], [50, 'Garden Birder'], [0, 'Window Watcher']];
var BIRDS = [
  { id: 'pip', label: 'Pip, a round wren', emoji: '🐦', near: '#6B3A2E', far: '#4A261D', f: '.16s' },
  { id: 'moss', label: 'Moss, a wide-eyed owl', emoji: '🦉', near: '#285A43', far: '#1B4030', f: '.55s' },
  { id: 'juno', label: 'Juno, a flamingo', emoji: '🦩', near: '#B0214F', far: '#7E1738', f: '.42s' },
  { id: 'biscuit', label: 'Biscuit, a toucan', emoji: '🦜', near: '#2A1F3D', far: '#2A1F3D', f: '.30s' },
  { id: 'comet', label: 'Comet, a long-tailed show-off', emoji: '🦚', near: '#1F8A8A', far: '#156363', f: '.35s' },
  { id: 'waddle', label: 'Waddle, a penguin who got a lift', emoji: '🐧', near: '#1D4A73', far: '#143552', f: '.13s' }
];
var ROUND_MS = 25000, UNKNOWN = 'Not in our field guide. -5 seconds';
function in100(tier) { return 100 - 5 * TIERS[tier].score; }
function fmt(n) { return n.toLocaleString('en-US'); }
function feet(score) { return fmt(score * 10) + ' ft'; }

var BANK = window.BANK, DECOYS = window.DECOYS, Match = window.Match, Deck = window.Deck;
var HAND = Deck.HAND;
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
var flyer = $('flyer'), surge = flyer.querySelector('.surge'), world = $('world');
var input = $('answer');

/* ---------- storage ---------- */
var state = {
  sound: true, bird: 'pip', stats: { played: 0, best: 0 }, blanks: [], used: []
};
try {
  var saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && typeof saved === 'object') {
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    state.bird = saved.bird;
    // Only the best carries over from older saves; their daily runs are dropped.
    if (saved.stats) {
      state.stats.best = Number(saved.stats.best) || 0;
      state.stats.played = Number(saved.stats.played) || 0;
    }
    if (Array.isArray(saved.blanks)) state.blanks = saved.blanks;
    if (Array.isArray(saved.used)) state.used = saved.used.filter(function (id) { return byId[id]; });
  }
} catch (e) { /* play on without saving */ }
if (!BIRDS.some(function (b) { return b.id === state.bird; })) state.bird = 'pip';
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* play on */ }
}
function bird() { return BIRDS.filter(function (b) { return b.id === state.bird; })[0]; }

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
function chirp() { tone(2000, 2600, 45, 0.05); }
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
var run = null;      // {order, results, deadline, tried}
var phase = 'idle';  // idle | answer | anim | done
var ticker = null, timers = [], lastRun = null;

function show(id) {
  ['start', 'round', 'recap'].forEach(function (s) { $(s).hidden = s !== id; });
  var playing = id === 'round';
  $('dock').hidden = !playing;
  document.querySelector('main').hidden = playing;
  $('app').className = 'on-' + id;
  $('mark').hidden = playing;
  $('count').hidden = $('score').hidden = $('quit').hidden = !playing;
  $('gain').hidden = true;
  flyer.classList.remove('gone');
  calm();
  document.querySelector('main').scrollTop = 0;
  ground();
}
// The ground sits where the flight area ends.
function ground() {
  var a = $('app').getBoundingClientRect(), f = $('flight').getBoundingClientRect();
  world.style.setProperty('--floor', Math.max(0, a.bottom - f.bottom) + 'px');
  world.style.setProperty('--air', f.height + 'px');
}
if (window.ResizeObserver) new ResizeObserver(ground).observe($('flight'));
window.addEventListener('resize', ground);

/* ---------- bird ---------- */
function dress(box, b) {
  box.style.setProperty('--near', b.near);
  box.style.setProperty('--farc', b.far);
  box.style.setProperty('--f', b.f);
  Array.prototype.forEach.call(box.querySelectorAll('svg'), function (s) {
    s.firstChild.setAttribute('href', '#' + b.id + (s.classList.contains('body') ? '-body' : '-wing'));
  });
}
function setBird() { dress(flyer.querySelector('.bird'), bird()); }
var flapRate = 1;
function flap(rate) {
  flapRate = rate;
  Array.prototype.forEach.call(flyer.querySelectorAll('.near, .far'), function (w) {
    if (w.getAnimations) w.getAnimations().forEach(function (a) { a.updatePlaybackRate(rate); });
  });
}
var moving = null; // the one animation on .surge
function calm() {
  if (moving) { moving.cancel(); moving = null; }
  if (flapRate !== 1) flap(1);
}
function fly(frames, options) {
  if (moving) moving.cancel();
  moving = !reducedQuery.matches && surge.animate ? surge.animate(frames, options) : null;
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
  fitCard($('ask'));
}
// Long questions and answers step the type down until the card holds them.
function fitCard(box) {
  box.style.removeProperty('--k');
  for (var k = 0.95; k > 0.6 && box.clientHeight && box.scrollHeight > box.clientHeight + 1; k -= 0.05) box.style.setProperty('--k', k.toFixed(2));
}

function renderStart() {
  $('version').textContent = 'Version ' + VERSION;
  $('stats').textContent = 'Best ' + feet(state.stats.best) + '  ·  Very rare found ' + state.blanks.length;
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
    var art = flyer.querySelector('.bird').cloneNode(true);
    art.classList.add('still');
    art.setAttribute('aria-hidden', 'true');
    dress(art, b);
    label.append(art, el('span', '', b.label));
    radio.addEventListener('change', function () {
      state.bird = b.id; save(); setBird();
      restart(art, 'hop'); chirp();
    });
    box.append(radio, label);
    $('picker').appendChild(box);
  });
}

/* ---------- runs ---------- */
function newGame() {
  var deal = Deck.deal(BANK, state.used);
  state.used = deal.used;
  save();
  run = { order: deal.hand.map(function (p) { return p.id; }), results: [], deadline: null, tried: [] };
  nextRound();
}

// Called from click handlers so the focus() below opens the phone keyboard.
function nextRound() {
  clearTimers();
  if (runOver(run.results)) return recap();
  setAlt(sum(run.results), 0);
  var p = byId[run.order[run.results.length]];
  if (!run.deadline) { run.deadline = Date.now() + ROUND_MS; run.tried = []; }
  phase = 'answer';
  show('round');
  $('ask').hidden = false;
  $('result').hidden = true;
  $('prompt').textContent = p.q;
  $('rule').textContent = p.rule;
  $('send').textContent = 'Fly';
  $('count').textContent = (run.results.length + 1) + ' / ' + HAND;
  height(sum(run.results));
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
  var rate = left <= 5000 ? 1.4 : 1;
  if (rate !== flapRate) flap(rate);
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
  fly([{ transform: 'rotate(0)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0)' }], 250);
  tone(300, 220, 120, 0.12);
  input.select();
  if (run.tried.indexOf(k) < 0) {
    run.tried.push(k);
    run.deadline -= 5000;
    tick();
  }
}
function timeUp() {
  if ($('quitBox').open) $('quitBox').close('stay');
  if ($('helpBox').open) $('helpBox').close();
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
  if (runOver(run.results)) finish(run.results);
  save();
}
// A miss ends the game; so does the last answer.
function runOver(results) {
  return results.length >= HAND || (results.length > 0 && !results[results.length - 1].tier);
}
function fellOn(results) { return 'You fell on question ' + results.length + ' of ' + HAND + '.'; }
function finish(results) {
  state.stats.played++;
  state.stats.best = Math.max(state.stats.best, sum(results));
}

/* ---------- height ---------- */
// Height is the score, worked out from the results and never stored.
function sum(results) { return results.reduce(function (n, r) { return n + TIERS[r.tier].score; }, 0); }
function height(points) { $('score').textContent = 'Height ' + fmt(Math.round(points * 10)) + ' ft'; }
// n is in score points; ms 0 = jump.
var shown = 0;
function setAlt(n, ms, delay) {
  if (reducedQuery.matches) {
    if (n !== shown && world.animate && ms) world.animate([{ opacity: 0 }, { opacity: 1 }], 200);
    ms = 0;
  }
  shown = n;
  world.classList.toggle('snap', !ms);
  world.style.setProperty('--ms', (ms || 0) + 'ms');
  world.style.setProperty('--delay', (ms && delay || 0) + 'ms');
  world.style.setProperty('--alt', n);
  document.body.classList.toggle('night', n >= 155);
}

/* ---------- reveal ---------- */
function clearTimers() {
  timers.forEach(clearTimeout); timers = [];
  cancelAnimationFrame(raf);
}
function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
var raf = 0;
// Solves cubic-bezier(.2,.7,.2,1), the same curve the world slides on.
function ease(x) {
  var lo = 0, hi = 1, t, u;
  for (var i = 0; i < 20; i++) {
    t = (lo + hi) / 2; u = 1 - t;
    if (3 * u * u * t * 0.2 + 3 * u * t * t * 0.2 + t * t * t < x) lo = t; else hi = t;
  }
  u = 1 - t;
  return 3 * u * u * t * 0.7 + 3 * u * t * t + t * t * t;
}

var current = null; // the result being revealed
function draw(p) {
  var tier = current.tier;
  if (!tier) return;
  $('n100').textContent = Math.round(100 - (100 - Math.max(5, in100(tier))) * p);
  $('mfill').style.transform = 'scaleX(' + TIERS[tier].score / 20 * p + ')';
  height(current.from + (current.to - current.from) * p);
}
function rarest(p, answer, n) {
  var others = (p.a[5] || []).map(function (s) { return s.split('|')[0]; })
    .filter(function (x) { return x !== answer; });
  var picks = [];
  while (picks.length < n && others.length) picks.push(others.splice(Math.floor(Math.random() * others.length), 1)[0]);
  return picks;
}
// The last line of the card, with as many other answers as fit.
function note(lead, label, picks) {
  for (var n = picks.length; n >= 0; n--) {
    $('note').textContent = [lead, n ? label + picks.slice(0, n).join(', ') : ''].filter(Boolean).join(' ');
    var box = $('result');
    if (!n || box.scrollHeight <= box.clientHeight) break;
  }
}
function accept(answer, tier) {
  stopClock();
  calm();
  var p = byId[run.order[run.results.length]];
  var from = sum(run.results);
  record(answer, tier);
  var climb = 600 + 60 * TIERS[tier].score;
  current = { tier: tier, from: from, to: sum(run.results), over: runOver(run.results) };
  phase = 'anim';
  var t = TIERS[tier];
  $('ask').hidden = true;
  var box = $('result');
  box.hidden = false;
  box.classList.toggle('over', !tier);
  $('many').hidden = $('meter').hidden = !tier;
  $('said').textContent = tier ? answer : 'Too slow';
  $('tier').textContent = tier ? t.name : 'Game over';
  $('tier').classList.toggle('wait', !!tier);
  $('about').textContent = 'About';
  $('n100').textContent = '100';
  $('n100').classList.add('counting');
  $('mfill').style.transform = 'scaleX(0)';
  box.style.removeProperty('--k');
  var picks = rarest(p, answer, 2);
  $('send').textContent = current.over ? 'See your flight' : 'Next';
  input.value = answer;
  if (tier) {
    // Lay out with the final wording so nothing shifts when the count ends.
    if (tier === 5) $('about').textContent = 'Fewer than';
    fitCard(box);
    note('Our estimate.', tier === 5 ? 'Also very rare: ' : 'Rarer still: ', picks);
    $('about').textContent = 'About';
    say(answer + '. ' + t.name + '. ' + (tier === 5 ? 'Fewer than 5' : 'About ' + in100(tier)) +
      ' in 100 people say this, our estimate. Up ' + t.score * 10 + ' feet to ' + fmt(current.to * 10) + '.');
  } else {
    note(fellOn(run.results) + ' You reached ' + feet(current.to) + '.', 'Rare ones: ', picks);
    fitCard(box);
    say('Too slow. Game over. ' + fellOn(run.results) + ' Height ' + current.to * 10 + ' feet.');
  }

  if (reducedQuery.matches) return finishReveal();
  if (!tier) {
    var drop = $('flight').clientHeight + flyer.clientHeight;
    flap(0.5);
    fly([{ transform: 'none' }, { transform: 'translateY(-4px) rotate(18deg)', offset: 0.25 },
      { transform: 'translateY(' + drop + 'px) rotate(40deg)' }],
      { duration: 750, delay: 150, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' });
    setAlt(Math.max(0, current.to - 8), 600, 150);
    tone(600, 200, 500, 0.08, 0.15);
    later(900, finishReveal);
    return;
  }
  var all = 150 + climb, rise = wideQuery.matches ? 60 : 18, up = 'translateY(' + -rise + 'px) rotate(-12deg)';
  flap(1.8);
  fly([{ transform: 'none', offset: 0 }, { transform: 'translateY(4px)', offset: 150 / all },
    { transform: up, offset: (150 + climb * 0.25) / all }, { transform: up, offset: (150 + climb * 0.65) / all },
    { transform: 'none', offset: 1 }], { duration: all, easing: 'ease-in-out' });
  setAlt(current.to, climb, 150);
  tone(500, 500 + 45 * t.score, climb, 0.05, 0.15);
  var began = performance.now();
  (function frame(now) {
    if (phase !== 'anim') return;
    draw(ease(Math.min(1, Math.max(0, ((now || began) - began - 150) / climb))));
    raf = requestAnimationFrame(frame);
  })();
  later(all, finishReveal);
}
// Final state of the reveal; also what a skip jumps to.
function finishReveal() {
  if (phase !== 'anim') return;
  clearTimers();
  calm();
  var tier = current.tier;
  phase = 'done';
  $('n100').classList.remove('counting');
  $('tier').classList.remove('wait');
  if (!tier) {
    setAlt(Math.max(0, current.to - 8), 0);
    height(current.to);
    flyer.classList.add('gone');
    return;
  }
  setAlt(current.to, 0);
  draw(1);
  if (tier === 5) { $('about').textContent = 'Fewer than'; $('n100').textContent = '5'; }
  $('gain').textContent = '+' + feet(TIERS[tier].score);
  $('gain').hidden = false;
  if (tier === 5) {
    song();
    fly([{ transform: 'rotate(0)' }, { transform: 'rotate(-360deg)' }], { duration: 700, easing: 'ease-in-out' });
  }
}
// Enter, tap, Space or the button.
function advance() {
  if (phase === 'answer') submit();
  else if (phase === 'anim') finishReveal();
  else if (phase === 'done') nextRound();
}

/* ---------- recap ---------- */
function emojiRow(results) { return results.map(function (r) { return TIERS[r.tier].emoji; }).join(''); }
function rank(total) { return RANKS.filter(function (r) { return total >= r[0]; })[0][1]; }

// Height after each round, on a fixed scale so a better run always looks higher.
function flightPath(results) {
  var heights = [0], moves = [];
  results.forEach(function (r, i) {
    heights.push(sum(results.slice(0, i + 1)));
    moves.push(r.tier ? 'up ' + TIERS[r.tier].score * 10 + ' feet' : 'miss');
  });
  var s = svg('svg', { viewBox: '0 0 340 120', role: 'img', 'aria-label': 'Flight path: ' + moves.join(', ') });
  var pts = heights.map(function (h, i) { return [20 + 30 * i, 112 - h / 200 * 80]; });
  s.appendChild(svg('path', { d: 'M8 112H332', stroke: 'var(--low)', 'stroke-width': 2 }));
  s.appendChild(svg('path', { d: 'M8 32H332', stroke: 'var(--low)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
  var top = svg('text', { x: 8, y: 28, 'font-size': 10, fill: 'var(--soft)' });
  top.textContent = '2,000 ft';
  s.appendChild(top);
  s.appendChild(svg('path', { 'class': 'draw', d: 'M' + pts.join(' L'), pathLength: 1, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
  pts.forEach(function (p, i) {
    s.appendChild(svg('circle', { cx: p[0], cy: p[1], r: 4, fill: i && !results[i - 1].tier ? 'var(--miss)' : 'var(--hill)' }));
  });
  var end = pts[pts.length - 1], b = bird();
  var art = svg('svg', { x: end[0] - 24, y: end[1] - 30, width: 48, height: 36, viewBox: '0 0 160 120', overflow: 'visible' });
  [['-wing', b.far, 'translate(11.2 0) rotate(12 84.8 62.4)'], ['-body', '', ''], ['-wing', b.near, 'rotate(12 84.8 62.4)']].forEach(function (part) {
    var u = svg('use', { href: '#' + b.id + part[0], width: 160, height: 120, transform: part[2] });
    u.style.color = part[1];
    art.appendChild(u);
  });
  s.appendChild(art);
  return s;
}
function detail(p, r) {
  var body = el('div', 'body');
  body.appendChild(el('p', '', p.rule));
  body.appendChild(el('p', 'soft', 'Source: ' + p.src + '. As of ' + p.asOf + '.'));
  for (var tier = 5; tier >= 1; tier--) {
    body.appendChild(el('h3', '', TIERS[tier].emoji + ' ' + TIERS[tier].name + ', +' + feet(TIERS[tier].score)));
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
  setAlt(total, 0);
  $('path').textContent = '';
  $('path').appendChild(flightPath(run.results));
  $('total').textContent = feet(total);
  var last = run.results[run.results.length - 1];
  $('fell').hidden = !last || last.tier > 0;
  $('fell').textContent = 'Game over. Fell on question ' + run.results.length + ' of ' + HAND + '.';
  $('rank').textContent = rank(total);
  $('shared').textContent = '';
  $('shareText').hidden = true;
  $('rows').textContent = '';
  $('pane').textContent = '';
  run.results.forEach(function (r, n) {
    var p = byId[r.id];
    if (!p) return;
    var row = el('details'), head = el('summary'), mid = el('div');
    mid.append(el('div', 'q', p.q), el('div', 'a', r.tier ? r.answer : 'Miss'));
    if (r.tier) {
      var line = el('div', 't'), bar = el('span', 'bar'), fill = el('i');
      fill.style.transform = 'scaleX(' + TIERS[r.tier].score / 20 + ')';
      bar.setAttribute('aria-hidden', 'true');
      bar.appendChild(fill);
      line.append(el('span', 'num', (r.tier === 5 ? 'under 5' : in100(r.tier)) + ' in 100'), bar);
      mid.appendChild(line);
    }
    head.append(mid, el('span', 'pts num', '+' + feet(TIERS[r.tier].score)));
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
  var r = lastRun, total = sum(r.results);
  return bird().emoji + ' Wingit' + '\n' +
    feet(total).replace(' ft', '') + ' of 2,000 ft high\n' + emojiRow(r.results) + '\n' +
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
  $('quitNote').textContent = 'This game will be lost. The clock keeps running on an open question.';
  $('quitBox').returnValue = 'stay';
  $('quitBox').showModal();
}
function refocus() { if (!$('round').hidden) input.focus(); }
$('quitBox').addEventListener('close', function () {
  document.body.classList.remove('boxed');
  if ($('quitBox').returnValue === 'quit') { input.blur(); home(); }
  else refocus();
});
$('helpBox').addEventListener('close', function () { document.body.classList.remove('boxed'); refocus(); });

// Nothing but the input takes focus during a run, so the phone keyboard stays up.
$('app').addEventListener('pointerdown', function (e) {
  if (!$('round').hidden && e.target !== input) e.preventDefault();
});
// A tap on the reveal skips it, then moves on.
$('app').addEventListener('click', function (e) {
  if (!$('round').hidden && phase !== 'answer' && !e.target.closest('button, header')) advance();
});
$('send').addEventListener('click', advance);
$('quit').addEventListener('click', function () { openQuit(); document.body.classList.add('boxed'); });
document.addEventListener('visibilitychange', function () { document.body.classList.toggle('away', document.hidden); });
input.addEventListener('beforeinput', function (e) { if (phase !== 'answer') e.preventDefault(); });
document.addEventListener('keydown', function (e) {
  if ($('round').hidden) return;
  if ($('quitBox').open || $('helpBox').open) return;
  if (e.key === 'Escape') { e.preventDefault(); $('quit').click(); return; }
  if (e.isComposing || e.keyCode === 229) return;
  if (e.target.closest && e.target.closest('button')) return;
  var space = e.key === ' ' && phase !== 'answer';
  if (e.key !== 'Enter' && !space) return;
  e.preventDefault();
  if (!e.repeat) advance();
});

$('go').addEventListener('click', function () { ac(); newGame(); });
$('again').addEventListener('click', function () { ac(); newGame(); });
$('home').addEventListener('click', home);
$('share').addEventListener('click', share);
$('help').addEventListener('click', function () { document.body.classList.add('boxed'); $('helpBox').showModal(); });
$('sound').addEventListener('click', function () {
  state.sound = !state.sound; save();
  $('sound').setAttribute('aria-pressed', String(state.sound));
});

// Seventeen clouds between 100 and 1,520 ft, the big ones faster.
for (var c = 0; c < 17; c++) {
  var w = 60 + (c * 47) % 111, secs = 50 - (w - 60) / 110 * 36;
  var cloud = svg('svg', { 'class': 'cloud', viewBox: '0 0 100 48' });
  cloud.style.cssText = '--at:' + (10 + c * 8.875) + ';--x:' + (c * 37 + 11) % 92 + '%;--t:' + secs.toFixed(1) +
    's;--d:-' + ((c * 0.618 + 0.3) % 1 * secs).toFixed(1) + 's;width:' + w + 'px';
  cloud.appendChild(svg('use', { href: '#cloud' }));
  $('clouds').appendChild(cloud);
}
buildPicker();
setBird();
home();
})();
