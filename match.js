// Answer matching (DESIGN.md section 6). Pure, no DOM.
(function () {
  'use strict';

  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .normalize('NFD').replace(/\p{M}/gu, '')
      .replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/ł/g, 'l')
      .replace(/&/g, ' and ')
      .replace(/['‘’ʼ′`´.]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
      .replace(/^the /, '');
  }

  function key(s) {
    return norm(s).replace(/ /g, '');
  }

  // True when the optimal string alignment distance between a and b is exactly 1.
  function oneEdit(a, b) {
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
    if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }

  var promptCache = new WeakMap();
  var bankCache = new WeakMap();
  var decoyCache = new WeakMap();

  // Every name and alias of a prompt, as {key, name, tier, entry}.
  function targets(prompt) {
    var list = promptCache.get(prompt);
    if (list) return list;
    list = [];
    var entry = 0;
    Object.keys(prompt.a).forEach(function (tier) {
      prompt.a[tier].forEach(function (text) {
        var parts = text.split('|');
        parts.forEach(function (part) {
          list.push({ key: key(part), name: parts[0], tier: Number(tier), entry: entry });
        });
        entry++;
      });
    });
    promptCache.set(prompt, list);
    return list;
  }

  function lookup(table, k) {
    for (var name in table || {}) {
      if (Object.prototype.hasOwnProperty.call(table, name) && key(name) === k) return table[name];
    }
    return undefined;
  }

  function cached(cache, list, build) {
    var set = cache.get(list);
    if (!set) {
      set = build();
      cache.set(list, set);
    }
    return set;
  }

  function match(prompt, text, bank, decoys) {
    var k = key(text);
    if (!k) return { type: 'empty' };

    var message = lookup(prompt.ask, k);
    if (message !== undefined) return { type: 'ask', message: message };

    var list = targets(prompt);
    var i, t;
    for (i = 0; i < list.length; i++) {
      t = list[i];
      if (t.key === k) return { type: 'hit', name: t.name, tier: t.tier };
    }

    var reason = lookup(prompt.no, k);
    if (reason !== undefined) return { type: 'no', message: reason };

    if (bank && cached(bankCache, bank, function () {
      var set = new Set();
      bank.forEach(function (p) {
        targets(p).forEach(function (x) { set.add(x.key); });
      });
      return set;
    }).has(k)) return { type: 'no' };

    if (decoys && cached(decoyCache, decoys, function () {
      return new Set(decoys.map(key));
    }).has(k)) return { type: 'no' };

    if (k.length < 6 || /\d/.test(k)) return { type: 'no' };
    var found = null;
    for (i = 0; i < list.length; i++) {
      t = list[i];
      if (t.key.length < 6 || t.key[0] !== k[0] || /\d/.test(t.key) || !oneEdit(k, t.key)) continue;
      if (found && found.entry !== t.entry) return { type: 'ask', message: 'Check the spelling' };
      found = t;
    }
    return found ? { type: 'hit', name: found.name, tier: found.tier } : { type: 'no' };
  }

  var api = { norm: norm, key: key, match: match };
  if (typeof window !== 'undefined') window.Match = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
