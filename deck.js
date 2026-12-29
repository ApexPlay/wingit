// Deals each game (DESIGN.md section 9). Pure, no DOM.
(function () {
  'use strict';

  var DOMAINS = ['places', 'science', 'past', 'culture', 'play'];
  var HAND = 10;
  // Of each game, this many come from the open prompts (open: true): in step
  // with their share of the dealable prompts, so neither pool repeats much sooner.
  var OPEN = 3;

  // Never dealt: nothing unsuitable for a 13 year old, in questions or answers.
  // The prompts stay in bank/*.js.
  var BLOCKED = [
    'deadly-sins', 'inferno-circles', 'poker', 'major-arcana', 'mortal-kombat',
    'asoiaf', 'starks', 'endless', 'kubrick', 'die-hard', 'alien', 'terminator',
    'mad-max', 'game-awards-goty', 'nolan', 'wes-anderson'
  ];

  // The older prompts that both a teenager and an adult would recognise. The
  // rest stay in bank/*.js and are never dealt.
  var FAMILIAR = [
    'landlocked-africa', 'landlocked-europe', 'equator', 'borders-france',
    'borders-germany', 'borders-china', 'borders-russia', 'borders-switzerland',
    'borders-brazil', 'borders-india', 'spanish', 'caribbean', 'euro',
    'med-coast', 'continents', 'oceans', 'capitals-eu', 'capitals-samerica',
    'state-capitals', 'states-pacific', 'states-end-a', 'states-two-words',
    'states-mn', 'states-canada', 'great-lakes', 'nyc-boroughs', 'four-letters',
    'ends-stan', 'land-name', 'starts-b', 'starts-m', 'starts-g',
    'africa-islands', 'nato',
    'planets', 'vitamins', 'constellations', 'greek-letters', 'clouds',
    'blood-types', 'senses', 'tastes', 'great-apes', 'big-cats', 'bears',
    'flower-parts', 'moon-phases', 'earth-layers', 'atmosphere-layers',
    'rainbow', 'phase-changes', 'temperature-scales', 'primes',
    'roman-numerals', 'heart-parts', 'skull-bones', 'leg-bones', 'arm-bones',
    'organ-systems', 'gas-elements', 'noble-halogen', 'em-spectrum',
    'presidents', 'uk-pms', 'moonwalkers', 'olympus', 'wonders', 'zodiacs',
    'henry-wives', 'tudors', 'roman-gods', 'un-permanent', 'regnal-names',
    'shakespeare', 'dickens', 'bond', 'pixar', 'star-wars', 'phonetic', 'tube',
    'harry-potter', 'narnia', 'hunger-games', 'holmes', 'weasleys', 'horcruxes',
    'dwarfs', 'reindeer', 'twelve-days', 'disney-animated', 'mcu', 'jurassic',
    'pirates', 'fast-furious', 'friends', 'simpsons', 'scooby', 'avengers-six',
    'infinity-stones', 'princesses', 'spice', 'one-direction', 'swift',
    'bond-actors', 'batman-actors', 'solfege',
    'summer-hosts', 'worldcup-hosts', 'clue', 'pokemon', 'chess-pieces',
    'card-ranks', 'scrabble-high-letters', 'worldcup-winners', 'euro-winners',
    'premier-league-winners', 'six-nations', 'olympic-ring-colors',
    'rubiks-colors', 'snooker-balls', 'monopoly-colors', 'battleship',
    'pokemon-starters', 'pokemon-types', 'nintendo-home-consoles',
    'playstation-consoles', 'gymnastics-apparatus', 'athletics-field',
    'golf-scores', 'nba',
    // Returned after a second review.
    'canada', 'borders-austria', 'borders-argentina', 'borders-poland',
    'states-atlantic', 'states-gulf', 'states-great-lakes',
    'states-mississippi', 'states-13-colonies', 'australia-states',
    'australia-capitals', 'capitals-se-asia', 'capitals-nordic', 'g20',
    'pacific-islands', 'landlocked-asia', 'prime-meridian', 'arctic-circle',
    'black-sea', 'red-sea', 'andes', 'odd-symbols', 'geo-periods',
    'one-letter-symbols', 'place-elements', 'sky-elements', 'diatomic',
    'antiquity-metals', 'taxon-ranks', 'kingdoms', 'blood-vessels',
    'camelids', 'plates', 'si-prefixes', 'simple-machines', 'unit-scientists',
    'trig', 'vertebrate-groups', 'new-testament', 'royal-houses',
    'old-testament', 'plagues', 'apostles', 'popes-names', 'peerage',
    'declaration', 'vice-presidents', 'died-in-office', 'election-losers',
    'un-founders', 'nato-founders', 'soviet-republics', 'soviet-leaders',
    'beatles', 'tolkien', 'austen', 'ghibli', 'indiana-jones',
    'mission-impossible', 'apes', 'doctors', 'michael-jackson', 'holst',
    'nobel', 'multi-events', 'nfl', 'mlb', 'nhl', 'superbowl-winners',
    'champions-league-winners', 'womens-worldcup-winners',
    'worldcup-2026-teams', 'copa-america-winners', 'cricket-worldcup-winners',
    'baseball-positions', 'basketball-positions', 'scrabble-one-point',
    'yahtzee', 'tetris', 'trivial-pursuit', 'winter-hosts',
    'winter-sports-2026', 'rhythmic-apparatus', 'tennis-wimbledon-men',
    'tennis-wimbledon-women', 'archery-colors', 'boxing-weights',
    'marathon-majors', 'f1-champions', 'f1-constructors', 'f1-flags',
    'smash-64', 'monopoly', 'premier-league-2025', 'abba', 'roman-emperors',
    'si-units', 'arab-league', 'asean', 'beatrix-potter',
    'rodgers-hammerstein',
    'borders-turkey', 'borders-iran', 'borders-saudi', 'us-territories',
    'capitals-oceania', 'and-name', 'portuguese', 'peso', 'rupee',
    'tropic-cancer', 'tropic-capricorn', 'baltic-sea', 'persian-gulf',
    'danube', 'nile-basin', 'alkali-metals', 'nucleobases', 'synovial-joints',
    'sea-turtles', 'penguins', 'rhinos', 'shuttles', 'apollo-landings',
    'mars-rovers', 'climate-groups', 'platonic', 'si-quantities',
    'kennedy-siblings', 'tsar-names', 'triumvirs', 'labours', 'pillars',
    'torah', 'jacob-sons', 'virtues', 'constitution-signers', 'confederacy',
    'first-amendment', 'dday-beaches', 'warsaw-pact', 'eec-founders',
    'eu-2004', 'german-chancellors', 'french-presidents', 'bronte', 'orwell',
    'langdon', 'bennet', 'beyonce', 'romantics', 'laliga-2025',
    'serie-a-2025', 'bundesliga-2025', 'ligue1-2025', 'afcon-winners',
    'test-nations', 'cricket-dismissals', 'rugby-positions',
    'netball-positions', 'chess-champions', 'risk-continents', 'dnd-classes',
    'dnd-abilities', 'mtg-colors', 'alpine-disciplines',
    'figure-skating-jumps', 'davis-cup-winners', 'polyhedral-dice',
    // Rewritten as broader questions under the same id (old saves use the id).
    'german-states', 'italian-regions', 'french-regions', 'spanish-regions',
    'swiss-cantons', 'dutch-provinces', 'canada-capitals', 'irish-counties',
    'sa-provinces', 'colonial-colleges', 'mother-sauces', 'mohs'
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

  // n prompts from one pool. Nothing repeats until the pool has been used up;
  // then a new round starts for that pool only.
  function draw(pool, used, n, random) {
    var seen = new Set(used);
    var fresh = pool.filter(function (p) { return !seen.has(p.id); });
    if (fresh.length >= n) return { hand: mixed(fresh, n, random), used: used };
    // The last few, topped up from a new round that skips the latest game.
    var recent = new Set(used.slice(-HAND));
    fresh.forEach(function (p) { recent.add(p.id); });
    var ids = new Set(pool.map(function (p) { return p.id; }));
    return {
      hand: fresh.concat(mixed(pool.filter(function (p) { return !recent.has(p.id); }), n - fresh.length, random)),
      used: used.filter(function (id) { return !ids.has(id); })
    };
  }

  // used: ids dealt so far, oldest first. Returns the next game and the new list.
  function deal(bank, used, random) {
    random = random || Math.random;
    var open = bank.filter(function (p) { return p.open && BLOCKED.indexOf(p.id) < 0; });
    var old = bank.filter(function (p) {
      return !p.open && FAMILIAR.indexOf(p.id) >= 0 && BLOCKED.indexOf(p.id) < 0;
    });
    // Old save data may list prompts no longer dealt; they drop out of the new list.
    var ids = new Set(open.concat(old).map(function (p) { return p.id; }));
    var next = (used || []).filter(function (id) { return ids.has(id); });
    var first = draw(open, next, OPEN, random);
    // Both draws look at the same latest game.
    var second = draw(old, next, HAND - OPEN, random);
    var dropped = new Set(next.filter(function (id) {
      return first.used.indexOf(id) < 0 || second.used.indexOf(id) < 0;
    }));
    var hand = first.hand.concat(second.hand);
    next = next.filter(function (id) { return !dropped.has(id); })
      .concat(hand.map(function (p) { return p.id; }));
    return { hand: shuffle(hand, random), used: next };
  }

  var api = { deal: deal, HAND: HAND, OPEN: OPEN, BLOCKED: BLOCKED, FAMILIAR: FAMILIAR };
  if (typeof window !== 'undefined') window.Deck = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
