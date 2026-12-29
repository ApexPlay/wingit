// Development checks (DESIGN.md section 11).
//   node check.js           everything
//   node check.js places    per-prompt checks on bank/places.js only
'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var Match = require('./match.js');
var Deck = require('./deck.js');

var SIZES = { places: 124, science: 120, past: 116, culture: 117, play: 119 };
var DOMAINS = Object.keys(SIZES);
var SHARES = [15, 25, 25, 20, 15];

var errors = [];
var warnings = [];

function fail(where, what) {
  errors.push(where + ': ' + what);
}

function ok(condition, where, what) {
  if (!condition) fail(where, what);
}

var only = process.argv[2];
if (only && DOMAINS.indexOf(only) < 0) {
  console.error('Unknown domain "' + only + '". Use one of: ' + DOMAINS.join(', '));
  process.exit(2);
}

var sandbox = { window: {} };
vm.createContext(sandbox);
function load(file) {
  try {
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), sandbox, { filename: file });
  } catch (e) {
    fail(file, e.code === 'ENOENT' ? 'file is missing' : String(e.stack || e).split('\n').slice(0, 5).join('\n'));
  }
}

load('decoys.js');
(only ? [only] : DOMAINS).forEach(function (d) {
  var before = (sandbox.window.BANK || []).length;
  load('bank/' + d + '.js');
  (sandbox.window.BANK || []).slice(before).forEach(function (p) {
    ok(p && p.d === d, 'bank/' + d + '.js', (p && p.id) + ' has d "' + (p && p.d) + '"');
  });
});

var bank = sandbox.window.BANK || [];
var decoys = sandbox.window.DECOYS || [];
ok(bank.length > 0, 'bank', 'no prompts loaded');

function entries(p) {
  var out = [];
  Object.keys(p.a).forEach(function (tier) {
    p.a[tier].forEach(function (text) {
      out.push({ tier: Number(tier), names: text.split('|') });
    });
  });
  return out;
}

var ids = new Set();
var sound = [];

// Shape of each prompt. Only well-formed ones go on to the matching checks.
bank.forEach(function (p, index) {
  var id = (p && p.id) || 'prompt #' + index;
  if (!p || typeof p !== 'object') return fail(id, 'not an object');
  ok(p.id, id, 'id is missing');
  ok(!ids.has(p.id), id, 'duplicate id');
  ids.add(p.id);
  ['d', 'q', 'rule', 'src', 'asOf'].forEach(function (f) {
    ok(typeof p[f] === 'string' && p[f].trim(), id, f + ' is missing');
  });
  var shaped = p.a && typeof p.a === 'object' && Object.keys(p.a).every(function (tier) {
    return Array.isArray(p.a[tier]) && p.a[tier].every(function (t) { return typeof t === 'string'; });
  });
  if (!shaped) return fail(id, 'a must be {1:[...], ..., 5:[...]} of strings');
  Object.keys(p.a).forEach(function (tier) {
    ok(/^[1-5]$/.test(tier), id, 'unknown tier ' + tier);
  });
  for (var tier = 1; tier <= 5; tier++) {
    ok(p.a[tier] && p.a[tier].length, id, 'tier ' + tier + ' is empty');
  }
  var total = entries(p).length;
  ok(p.count === total, id, 'count is ' + p.count + ' but there are ' + total + ' entries');
  if (total >= 12) {
    SHARES.forEach(function (target, i) {
      var share = 100 * ((p.a[i + 1] || []).length) / total;
      if (Math.abs(share - target) > 10) {
        warnings.push(id + ': tier ' + (i + 1) + ' is ' + Math.round(share) + '% (target ' + target + '% +/- 10)');
      }
    });
  }
  sound.push(p);
});

// Matching, one prompt at a time.
sound.forEach(function (p) {
  var owner = new Map();
  entries(p).forEach(function (e, n) {
    e.names.forEach(function (name) {
      var k = Match.key(name);
      if (!k) return fail(p.id, 'empty name or alias in "' + e.names.join('|') + '"');
      if (owner.has(k) && owner.get(k) !== n) fail(p.id, '"' + name + '" maps to two entries');
      owner.set(k, n);
    });
  });
  ['ask', 'no'].forEach(function (table) {
    Object.keys(p[table] || {}).forEach(function (word) {
      ok(Match.norm(word) === word, p.id, table + ' key "' + word + '" is not in norm form ("' + Match.norm(word) + '")');
      ok(!owner.has(Match.key(word)), p.id, table + ' key "' + word + '" is also an answer');
      ok(typeof p[table][word] === 'string' && p[table][word].trim(), p.id, table + ' key "' + word + '" has no message');
    });
  });
  entries(p).forEach(function (e) {
    e.names.forEach(function (name) {
      var r = Match.match(p, name, bank, decoys);
      ok(r.type === 'hit' && r.name === e.names[0] && r.tier === e.tier, p.id,
        '"' + name + '" does not round-trip to "' + e.names[0] + '" (got ' + r.type + ' ' + (r.name || r.message || '') + ')');
    });
  });

  var outside = new Set(decoys);
  sound.forEach(function (other) {
    if (other !== p) {
      entries(other).forEach(function (e) { e.names.forEach(function (name) { outside.add(name); }); });
    }
  });
  outside.forEach(function (text) {
    if (owner.has(Match.key(text))) return;
    var r = Match.match(p, text, bank, decoys);
    ok(r.type !== 'hit', p.id, '"' + text + '" is not an answer but hits ' + r.name);
  });
});

// Fixed cases, each run when its prompt is loaded.
function fixed(id, text, type, name) {
  var p = sound.find(function (x) { return x.id === id; });
  if (!p) return;
  var r = Match.match(p, text, bank, decoys);
  var good = type === 'not-hit' ? r.type !== 'hit' : r.type === type && (!name || Match.key(r.name) === Match.key(name));
  ok(good, id, '"' + text + '" should be ' + type + (name ? ' ' + name : '') + ', got ' + r.type + ' ' + (r.name || ''));
}

fixed('landlocked-africa', 'zambai', 'hit', 'Zambia');
fixed('landlocked-africa', 'gambia', 'not-hit');
fixed('landlocked-africa', 'chda', 'not-hit');
fixed('equator', 'sao tome', 'hit');
fixed('presidents', 'bush', 'ask');
fixed('star-wars', 'the empire strikes back', 'hit');
fixed('star-wars', 'empire strikes back', 'hit');
var amino = sound.find(function (p) { return p.id === 'amino-acids'; });
if (amino) {
  var a = Match.match(amino, 'glutamine', bank, decoys);
  var b = Match.match(amino, 'glutamic acid', bank, decoys);
  ok(a.type === 'hit' && b.type === 'hit' && a.name !== b.name, amino.id, 'glutamine and glutamic acid must be two entries');
}

// Whole bank and deck.
if (!only) {
  ['landlocked-africa', 'equator', 'presidents', 'star-wars', 'amino-acids'].forEach(function (id) {
    ok(ids.has(id), 'bank', 'prompt "' + id + '" (used by a fixed case) is missing');
  });
  ok(bank.length === 596, 'bank', 'expected 596 prompts, got ' + bank.length);
  DOMAINS.forEach(function (d) {
    var n = bank.filter(function (p) { return p && p.d === d && p.open; }).length;
    ok(n === 20, 'bank', d + ' should have 20 open prompts, has ' + n);
  });
  DOMAINS.forEach(function (d) {
    var n = bank.filter(function (p) { return p && p.d === d; }).length;
    ok(n === SIZES[d], 'bank', d + ' should have ' + SIZES[d] + ' prompts, has ' + n);
  });

  if (bank.length >= 596) {
    var blocked = new Set(Deck.BLOCKED);
    ok(blocked.size === Deck.BLOCKED.length, 'deck', 'blocked list has duplicates');
    Deck.BLOCKED.forEach(function (id) { ok(ids.has(id), 'deck', 'blocked id "' + id + '" is not in the bank'); });
    var familiar = new Set(Deck.FAMILIAR);
    ok(familiar.size === Deck.FAMILIAR.length, 'deck', 'familiar list has duplicates');
    Deck.FAMILIAR.forEach(function (id) {
      ok(ids.has(id) && !blocked.has(id), 'deck', 'familiar id "' + id + '" is blocked or not in the bank');
    });
    var pools = [
      { name: 'open', size: Deck.OPEN, list: bank.filter(function (p) { return p.open && !blocked.has(p.id); }) },
      { name: 'familiar', size: 10 - Deck.OPEN, list: bank.filter(function (p) { return !p.open && familiar.has(p.id); }) }
    ];
    var dealable = new Set();
    pools.forEach(function (pool) { pool.list.forEach(function (p) { dealable.add(p.id); }); });
    ok(Deck.OPEN === 3, 'deck', 'three of each game should be open prompts');

    // A save from before the open prompts, listing every older id.
    var older = bank.filter(function (p) { return !p.open; }).map(function (p) { return p.id; });
    var upgraded = Deck.deal(bank, older);
    ok(upgraded.hand.length === 10 && upgraded.used.every(function (id) { return dealable.has(id); }),
      'deck', 'old save does not deal a full game');

    // Old save data that lists blocked ids must not bring them back.
    var old = Deck.deal(bank, Deck.BLOCKED.slice());
    ok(old.hand.every(function (p) { return !blocked.has(p.id); }) && old.used.every(function (id) { return !blocked.has(id); }),
      'deck', 'old save brings back a blocked prompt');

    var used = [];
    var seen = new Set();
    var last = new Set();
    // What each pool has dealt in its current round.
    var rounds = pools.map(function () { return new Set(); });
    for (var game = 0; game < 300; game++) {
      var deal = Deck.deal(bank, used);
      var hand = deal.hand.map(function (p) { return p.id; });
      var where = 'deck game ' + game;
      used = deal.used;
      ok(hand.length === 10 && new Set(hand).size === 10, where, 'needs 10 different prompts');
      ok(new Set(deal.hand.map(function (p) { return p.d; })).size >= 4, where, 'has fewer than 4 domains');
      ok(hand.every(function (id) { return !last.has(id); }), where, 'repeats from the game before');
      ok(hand.every(function (id) { return !blocked.has(id); }), where, 'deals a blocked prompt');
      ok(hand.every(function (id) { return dealable.has(id); }), where, 'deals an unfamiliar prompt');
      pools.forEach(function (pool, i) {
        var mine = hand.filter(function (id) { return pool.list.some(function (p) { return p.id === id; }); });
        ok(mine.length === pool.size, where, 'needs ' + pool.size + ' ' + pool.name + ' prompts, has ' + mine.length);
        var left = pool.list.length - rounds[i].size;
        var again = mine.filter(function (id) { return rounds[i].has(id); });
        if (left >= pool.size) {
          ok(!again.length, where, 'repeats before the ' + pool.name + ' pool runs out: ' + again);
          mine.forEach(function (id) { rounds[i].add(id); });
        } else {
          ok(mine.length - again.length === left, where, 'skips the last of the ' + pool.name + ' pool');
          rounds[i] = new Set(mine);
        }
      });
      hand.forEach(function (id) { seen.add(id); });
      last = new Set(hand);
    }
    ok(seen.size === dealable.size, 'deck', 'some prompts are never dealt');
  }
}

warnings.forEach(function (w) { console.log('warn  ' + w); });
errors.slice(0, 100).forEach(function (e) { console.log('FAIL  ' + e); });
if (errors.length > 100) console.log('... and ' + (errors.length - 100) + ' more');
console.log((errors.length ? errors.length + ' failure(s)' : 'OK') + ', ' + warnings.length + ' warning(s), ' +
  bank.length + ' prompt(s)' + (only ? ' in ' + only : ''));
process.exitCode = errors.length ? 1 : 0;
