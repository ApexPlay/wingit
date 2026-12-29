// Deals each game (DESIGN.md section 9). Pure, no DOM.
(function () {
  'use strict';

  var DOMAINS = ['places', 'science', 'past', 'culture', 'play'];
  var HAND = 10;

  // Never dealt: nothing unsuitable for a 13 year old, in questions or answers.
  // The prompts stay in bank/*.js.
  var BLOCKED = [
    'deadly-sins', 'inferno-circles', 'poker', 'major-arcana', 'mortal-kombat',
    'asoiaf', 'starks', 'endless', 'kubrick', 'die-hard', 'alien', 'terminator',
    'mad-max', 'game-awards-goty', 'nolan', 'wes-anderson'
  ];

  function shuffle(list, random) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var x = list[i];
      list[i] = list[j];
      list[j] = x;
    }
    return list;
  }

  // n prompts from pool, each domain in proportion to what it has left.
  function mixed(pool, n, random) {
    var groups = DOMAINS.map(function (d) {
      return shuffle(pool.filter(function (p) { return p.d === d; }), random);
    });
    var shares = groups.map(function (g, i) {
      var quota = n * g.length / pool.length;
      return { i: i, take: Math.floor(quota), rest: quota % 1 + random() * 1e-6 };
    });
    var short = n - shares.reduce(function (sum, s) { return sum + s.take; }, 0);
    shares.slice().sort(function (a, b) { return b.rest - a.rest; })
      .slice(0, short).forEach(function (s) { s.take++; });
    return shares.reduce(function (out, s) { return out.concat(groups[s.i].slice(0, s.take)); }, []);
  }

  // used: ids dealt so far, oldest first. Returns the next game and the new list.
  // Nothing repeats until every prompt has been dealt.
  function deal(bank, used, random) {
    random = random || Math.random;
    // Old save data may list blocked ids; they drop out of the new list.
    bank = bank.filter(function (p) { return BLOCKED.indexOf(p.id) < 0; });
    var seen = new Set(used || []);
    var fresh = bank.filter(function (p) { return !seen.has(p.id); });
    var hand, next;
    if (fresh.length >= HAND) {
      hand = mixed(fresh, HAND, random);
      var ids = new Set(bank.map(function (p) { return p.id; }));
      next = (used || []).filter(function (id) { return ids.has(id); })
        .concat(hand.map(function (p) { return p.id; }));
    } else {
      // The last few, topped up from a new round that skips the latest game.
      var recent = new Set((used || []).slice(-HAND));
      fresh.forEach(function (p) { recent.add(p.id); });
      hand = fresh.concat(mixed(bank.filter(function (p) { return !recent.has(p.id); }), HAND - fresh.length, random));
      next = hand.map(function (p) { return p.id; });
    }
    return { hand: shuffle(hand, random), used: next };
  }

  var api = { deal: deal, HAND: HAND, BLOCKED: BLOCKED };
  if (typeof window !== 'undefined') window.Deck = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
