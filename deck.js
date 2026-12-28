// Daily and practice decks (DESIGN.md section 9, seed prefix from THEME.md). Pure, no DOM.
(function () {
  'use strict';

  var DOMAINS = ['places', 'science', 'past', 'culture', 'play'];
  var PREFIX = 'wingit|v1|';
  var HAND = 7;
  var MAX_SALT = 200;

  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(list, random) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var x = list[i];
      list[i] = list[j];
      list[j] = x;
    }
    return list;
  }

  // Whole days from 2026-12-28 to the local calendar date; never negative.
  function dayNumber(date) {
    var day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    return Math.max(0, Math.round((day - Date.UTC(2026, 11, 28)) / 864e5));
  }

  // Seven hands for one cycle and salt, each in play order.
  function deal(bank, cycle, salt) {
    var random = mulberry32(fnv1a(PREFIX + cycle + '|' + salt));
    var cards = shuffle(bank.slice(), random);
    cards.length -= cards.length % HAND;
    cards.sort(function (a, b) { return DOMAINS.indexOf(a.d) - DOMAINS.indexOf(b.d); });
    var hands = [[], [], [], [], [], [], []];
    cards.forEach(function (card, i) { hands[i % HAND].push(card); });
    hands.forEach(function (hand) { shuffle(hand, random); });
    return hands;
  }

  var cache = new WeakMap();

  // Cycles are worked out forward from 0, because each depends on the one before.
  function handsFor(bank, cycle) {
    var cycles = cache.get(bank);
    if (!cycles) {
      cycles = [];
      cache.set(bank, cycles);
    }
    while (cycles.length <= cycle) {
      var c = cycles.length;
      var recent = new Set();
      if (c > 0) cycles[c - 1][5].concat(cycles[c - 1][6]).forEach(function (p) { recent.add(p.id); });
      var best = null;
      var least = Infinity;
      for (var salt = 0; salt <= MAX_SALT && least > 0; salt++) {
        var hands = deal(bank, c, salt);
        var overlap = hands[0].filter(function (p) { return recent.has(p.id); }).length;
        if (overlap < least) {
          least = overlap;
          best = hands;
        }
      }
      cycles.push(best);
    }
    return cycles[cycle];
  }

  function daily(bank, day) {
    var d = Math.max(0, Math.floor(day) || 0);
    return handsFor(bank, Math.floor(d / HAND))[d % HAND].slice(0, HAND);
  }

  // excludeIds: today's hand. lastIds: the previous practice run.
  function practice(bank, excludeIds, lastIds) {
    var today = new Set(excludeIds || []);
    var last = new Set(lastIds || []);
    var fresh = [];
    var spare = [];
    bank.forEach(function (p) {
      if (!today.has(p.id)) (last.has(p.id) ? spare : fresh).push(p);
    });
    shuffle(fresh, Math.random);
    // spare is only reached if the bank is too small to avoid the last run.
    return fresh.concat(shuffle(spare, Math.random)).slice(0, HAND);
  }

  var api = { dayNumber: dayNumber, daily: daily, practice: practice };
  if (typeof window !== 'undefined') window.Deck = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
