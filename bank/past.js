window.BANK=(window.BANK||[]).concat([
{ id:"presidents", d:"past",
  q:"Name a US president",
  rule:"Everyone who has held the office, counted once each, as of now", src:"Wikipedia: List of presidents of the United States", asOf:"2026-12",
  count:45,
  a:{ 1:["George Washington|washington","Abraham Lincoln|lincoln|abe lincoln","Donald Trump|trump|donald j trump","Barack Obama|obama","Joe Biden|biden|joseph biden","John F. Kennedy|kennedy|jfk|john kennedy","George W. Bush|george w|dubya|w bush|bush junior|bush jr|george bush junior|george bush jr"],
      2:["Thomas Jefferson|jefferson","Bill Clinton|clinton|william clinton","Ronald Reagan|reagan","Richard Nixon|nixon|richard m nixon","Franklin D. Roosevelt|fdr|franklin roosevelt|franklin delano roosevelt","Jimmy Carter|carter|james carter","John Adams","George H. W. Bush|george hw bush|hw bush|bush senior|bush sr|george bush senior|george bush sr","Theodore Roosevelt|teddy roosevelt|teddy","Dwight D. Eisenhower|eisenhower|dwight eisenhower|ike","Harry S. Truman|truman|harry truman"],
      3:["James Madison|madison","Andrew Jackson|jackson","James Monroe|monroe","Ulysses S. Grant|grant|ulysses grant","Gerald Ford|ford|gerald r ford","Lyndon B. Johnson|lbj|lyndon johnson|lyndon baines johnson","Woodrow Wilson|wilson","Herbert Hoover|hoover","John Quincy Adams|quincy adams|jq adams|j q adams","Calvin Coolidge|coolidge","William Howard Taft|taft|william taft"],
      4:["Andrew Johnson","William McKinley|mckinley","Martin Van Buren|van buren","James A. Garfield|garfield|james garfield","Rutherford B. Hayes|hayes|rutherford hayes","Grover Cleveland|cleveland","Warren G. Harding|harding|warren harding","James K. Polk|polk|james polk","William Henry Harrison|william harrison|wh harrison"],
      5:["Millard Fillmore|fillmore","Franklin Pierce|pierce","James Buchanan|buchanan","John Tyler|tyler","Chester A. Arthur|arthur|chester arthur","Benjamin Harrison","Zachary Taylor|taylor"] },
  ask:{ "adams":"Which Adams? John or John Quincy", "harrison":"Which Harrison? William Henry or Benjamin", "johnson":"Which Johnson? Andrew or Lyndon", "roosevelt":"Which Roosevelt? Theodore or Franklin", "bush":"Which Bush? George H. W. or George W.", "george bush":"Which Bush? George H. W. or George W." },
  no:{ "benjamin franklin":"Franklin was never president", "franklin":"Benjamin Franklin was never president; for FDR or Pierce, use the surname", "alexander hamilton":"Hamilton was never president", "hamilton":"Hamilton was never president" } },

{ id:"uk-pms", d:"past",
  q:"Name a UK prime minister who served between 1945 and 2024",
  rule:"Anyone who held office at any time from 1945 to 2024", src:"GOV.UK: Past Prime Ministers", asOf:"2026-12",
  count:18,
  a:{ 1:["Winston Churchill|churchill","Margaret Thatcher|thatcher|maggie thatcher","Tony Blair|blair|anthony blair"],
      2:["Keir Starmer|starmer","Boris Johnson|johnson|boris","Rishi Sunak|sunak|rishi","Theresa May|may","David Cameron|cameron"],
      3:["Gordon Brown|brown","John Major|major","Liz Truss|truss|elizabeth truss","Clement Attlee|attlee|clem attlee"],
      4:["Harold Wilson|wilson","Edward Heath|heath|ted heath","James Callaghan|callaghan|jim callaghan"],
      5:["Anthony Eden|eden","Harold Macmillan|macmillan","Alec Douglas-Home|douglas home|alec douglas hume|douglas hume|home|lord home"] },
  ask:{ "harold":"Which Harold? Wilson or Macmillan" },
  no:{ "andy burnham":"Burnham became prime minister in 2026, after the cut-off", "burnham":"Burnham became prime minister in 2026, after the cut-off", "neville chamberlain":"Chamberlain left office in 1940", "chamberlain":"Chamberlain left office in 1940" } },

{ id:"moonwalkers", d:"past",
  q:"Name a person who has walked on the Moon",
  rule:"Apollo astronauts who stood on the surface, as of now", src:"Wikipedia: List of Apollo astronauts", asOf:"2026-12",
  count:12,
  a:{ 1:["Neil Armstrong|armstrong","Buzz Aldrin|aldrin|edwin aldrin"],
      2:["Alan Shepard|shepard|alan shepherd|shepherd","Gene Cernan|cernan|eugene cernan","John Young|young"],
      3:["Pete Conrad|conrad|charles conrad","Alan Bean|bean","David Scott|scott|dave scott"],
      4:["Edgar Mitchell|mitchell|ed mitchell","Harrison Schmitt|schmitt|jack schmitt"],
      5:["Charles Duke|duke|charlie duke","James Irwin|irwin|jim irwin"] },
  ask:{ "alan":"Which Alan? Shepard or Bean" },
  no:{ "michael collins":"Collins orbited the Moon but never landed", "collins":"Collins orbited the Moon but never landed", "jim lovell":"Lovell flew to the Moon twice but never landed", "james lovell":"Lovell flew to the Moon twice but never landed", "lovell":"Lovell flew to the Moon twice but never landed", "yuri gagarin":"Gagarin orbited Earth and never went to the Moon", "gagarin":"Gagarin orbited Earth and never went to the Moon" } },

{ id:"olympus", d:"past",
  q:"Name an Olympian god or one of the nine Muses",
  rule:"Greek names; Hestia and Dionysus both count as Olympians", src:"Wikipedia: Twelve Olympians; Muses", asOf:"2026-12",
  count:22,
  a:{ 1:["Zeus","Poseidon","Athena|athene","Apollo"],
      2:["Hera","Ares","Aphrodite","Hermes","Artemis"],
      3:["Hephaestus|hephaistos","Demeter","Dionysus|dionysos","Hestia","Clio|kleio"],
      4:["Calliope|kalliope","Thalia|thaleia","Terpsichore","Erato","Urania|ourania"],
      5:["Polyhymnia|polymnia","Melpomene","Euterpe"] },
  ask:{},
  no:{ "hades":"Hades lived in the underworld and is not counted as an Olympian", "persephone":"Persephone is not counted as an Olympian", "jupiter":"Greek names, please", "juno":"Greek names, please", "neptune":"Greek names, please", "minerva":"Greek names, please", "mars":"Greek names, please", "venus":"Greek names, please", "mercury":"Greek names, please", "diana":"Greek names, please", "vulcan":"Greek names, please", "ceres":"Greek names, please", "bacchus":"Greek names, please", "vesta":"Greek names, please", "pluto":"Greek names, please" } },

{ id:"wonders", d:"past",
  q:"Name one of the ancient or New Seven Wonders of the World",
  rule:"The seven ancient wonders and the seven chosen in 2007", src:"Wikipedia: Wonders of the World", asOf:"2026-12",
  count:14,
  a:{ 1:["Great Pyramid of Giza|great pyramid|pyramids|pyramid|pyramids of giza|giza pyramids|pyramid of giza|giza|pyramids of egypt|egyptian pyramids","Great Wall of China|great wall"],
      2:["Hanging Gardens of Babylon|hanging gardens|gardens of babylon|babylon","Taj Mahal","Colosseum|coliseum|roman colosseum","Machu Picchu|machu pichu|macchu picchu"],
      3:["Colossus of Rhodes|colossus","Petra","Christ the Redeemer|christ redeemer|cristo redentor|redeemer|christ the redeemer statue","Chichen Itza"],
      4:["Lighthouse of Alexandria|lighthouse at alexandria|pharos of alexandria|pharos|alexandria lighthouse|lighthouse","Statue of Zeus at Olympia|statue of zeus|zeus at olympia|zeus statue"],
      5:["Mausoleum at Halicarnassus|mausoleum of halicarnassus|mausoleum|halicarnassus|tomb of mausolus","Temple of Artemis at Ephesus|temple of artemis|artemis temple|temple of diana|temple at ephesus"] },
  ask:{},
  no:{ "stonehenge":"Stonehenge is on neither list", "eiffel tower":"The Eiffel Tower is on neither list", "angkor wat":"Angkor Wat is on neither list", "grand canyon":"The Grand Canyon is on neither list" } },

{ id:"zodiacs", d:"past",
  q:"Name a sign of the Western or Chinese zodiac",
  rule:"12 Western signs and 12 Chinese animals; goat, sheep and ram are one", src:"Wikipedia: Astrological sign; Chinese zodiac", asOf:"2026-12",
  count:24,
  a:{ 1:["Leo","Aries","Cancer","Gemini"],
      2:["Taurus","Virgo","Libra","Scorpio|scorpius","Sagittarius","Capricorn"],
      3:["Aquarius","Pisces","Dragon","Rat","Tiger","Snake"],
      4:["Horse","Monkey","Dog","Pig|boar","Rabbit|hare"],
      5:["Rooster|chicken","Ox|cow|buffalo","Goat|sheep|ram"] },
  ask:{},
  no:{ "ophiuchus":"Ophiuchus is not one of the twelve traditional signs", "cat":"The Chinese zodiac used here has a rabbit, not a cat" } },

{ id:"new-testament", d:"past",
  q:"Name a book of the New Testament",
  rule:"Numbered letters count as one book; John is the Gospel, 1 John the letters", src:"Bible Gateway: King James Version book list", asOf:"2026-12",
  count:21,
  a:{ 1:["Matthew|gospel of matthew","Mark|gospel of mark","Luke|gospel of luke","John|gospel of john"],
      2:["Revelation|revelations|book of revelation|apocalypse","Romans","Acts|acts of the apostles","Corinthians|1 corinthians|2 corinthians|first corinthians|second corinthians","Ephesians"],
      3:["Galatians","Timothy|1 timothy|2 timothy|first timothy|second timothy","Peter|1 peter|2 peter|first peter|second peter","James","Hebrews"],
      4:["Philippians","Colossians","Thessalonians|1 thessalonians|2 thessalonians|first thessalonians|second thessalonians","Letters of John|1 john|2 john|3 john|first john|second john|third john|epistles of john"],
      5:["Philemon","Titus","Jude"] },
  ask:{},
  no:{ "genesis":"Genesis is in the Old Testament", "exodus":"Exodus is in the Old Testament", "psalms":"Psalms is in the Old Testament", "proverbs":"Proverbs is in the Old Testament", "isaiah":"Isaiah is in the Old Testament", "job":"Job is in the Old Testament", "daniel":"Daniel is in the Old Testament", "judges":"Judges is in the Old Testament", "judas":"There is no book of Judas in the New Testament" } },

{id:"henry-wives",d:"past",
 q:"Name a wife of Henry VIII",
 rule:"All six count",
 src:"Wikipedia: Wives of Henry VIII",asOf:"2026-12",count:6,
 a:{
  1:["Anne Boleyn|boleyn"],
  2:["Catherine of Aragon|katherine of aragon|catalina de aragon"],
  3:["Jane Seymour|seymour","Anne of Cleves|cleves"],
  4:["Catherine Howard|katherine howard|howard"],
  5:["Catherine Parr|katherine parr|parr"]
 },
 ask:{"anne":"Which Anne? Boleyn or Cleves","catherine":"Which Catherine? Aragon, Howard or Parr","katherine":"Which Katherine? Aragon, Howard or Parr"},
 no:{"mary boleyn":"Mary Boleyn was never married to Henry","elizabeth of york":"Elizabeth of York was his mother"}},

{id:"tudors",d:"past",
 q:"Name a Tudor monarch of England",
 rule:"Lady Jane Grey is accepted",
 src:"Wikipedia: House of Tudor",asOf:"2026-12",count:6,
 a:{
  1:["Henry VIII|henry the eighth|henry 8|henry 8th"],
  2:["Elizabeth I|elizabeth|elizabeth the first|elizabeth 1|queen elizabeth"],
  3:["Mary I|mary|mary tudor|bloody mary|mary the first|mary 1","Henry VII|henry the seventh|henry 7|henry 7th"],
  4:["Edward VI|edward|edward the sixth|edward 6|edward 6th"],
  5:["Lady Jane Grey|jane grey|jane|queen jane"]
 },
 ask:{"henry":"Which Henry? VII or VIII"},
 no:{"mary queen of scots":"Mary Queen of Scots was not a monarch of England","james i":"James I was a Stuart","henry iv":"That Henry was not a Tudor","henry v":"That Henry was not a Tudor","henry vi":"That Henry was not a Tudor","edward iv":"That Edward was not a Tudor","edward v":"That Edward was not a Tudor","edward vii":"That Edward was not a Tudor","edward viii":"That Edward was not a Tudor","elizabeth ii":"Elizabeth II is a Windsor"}},

{id:"stuarts",d:"past",
 q:"Name a Stuart monarch of England or Great Britain",
 rule:"From 1603 to 1714; William III counts",
 src:"Wikipedia: House of Stuart",asOf:"2026-12",count:7,
 a:{
  1:["Charles I|charles the first|charles 1"],
  2:["James I|james vi|james the first|james 1","Charles II|charles the second|charles 2"],
  3:["Anne|queen anne","James II|james vii|james the second|james 2"],
  4:["William III|william|william of orange|william the third|william 3"],
  5:["Mary II|mary|mary the second|mary 2"]
 },
 ask:{"charles":"Which Charles? I or II","james":"Which James? I or II"},
 no:{"oliver cromwell":"Cromwell ruled as Lord Protector, not as a monarch","cromwell":"Cromwell ruled as Lord Protector, not as a monarch","charles iii":"Charles III is a Windsor","james iii":"There was no crowned James III of England","william ii":"That William was not a Stuart","william iv":"That William was not a Stuart"}},

{id:"hanoverians",d:"past",
 q:"Name a British monarch from the House of Hanover",
 rule:"1714 to 1901; give the numeral for a George",
 src:"Wikipedia: House of Hanover",asOf:"2026-12",count:6,
 a:{
  1:["Victoria|queen victoria"],
  2:["George III|george the third|george 3"],
  3:["George I|george the first|george 1","George II|george the second|george 2"],
  4:["George IV|george the fourth|george 4"],
  5:["William IV|william|william the fourth|william 4"]
 },
 ask:{"george":"Which George? I, II, III or IV"},
 no:{"edward vii":"Edward VII belonged to Saxe-Coburg and Gotha","anne":"Anne was a Stuart","george v":"George V and George VI were not of the House of Hanover","george vi":"George V and George VI were not of the House of Hanover"}},

{id:"regnal-names",d:"past",
 q:"Name a first name used by a king or queen of England or Britain since 1066",
 rule:"Matilda, Jane and Philip (husband of Mary I) count; numerals are not needed",
 src:"Wikipedia: List of English monarchs; List of British monarchs",asOf:"2026-12",count:16,
 a:{
  1:["Henry|henry i|henry ii|henry iii|henry iv|henry v|henry vi|henry vii|henry viii","Elizabeth|elizabeth i|elizabeth ii"],
  2:["George|george i|george ii|george iii|george iv|george v|george vi","William|william i|william ii|william iii|william iv","Charles|charles i|charles ii|charles iii","Edward|edward i|edward ii|edward iii|edward iv|edward v|edward vi|edward vii|edward viii"],
  3:["Richard|richard i|richard ii|richard iii","James|james i|james ii","Victoria","Mary|mary i|mary ii"],
  4:["John","Anne","Stephen"],
  5:["Jane","Matilda|maud","Philip|philip ii"]
 },
 ask:{},
 no:{"arthur":"No King Arthur since 1066","alfred":"Alfred reigned before 1066","harold":"Both King Harolds had gone by the end of 1066","louis":"Louis is not on the official list of monarchs"}},

{id:"royal-houses",d:"past",
 q:"Name a royal house that has ruled England since 1066",
 rule:"Dynasty names; Angevin counts as Plantagenet",
 src:"Wikipedia: List of English monarchs; List of British monarchs",asOf:"2026-12",count:11,
 a:{
  1:["Tudor|house of tudor|tudors","Windsor|house of windsor|windsors"],
  2:["Stuart|stewart|house of stuart|stuarts","Plantagenet|angevin|house of plantagenet|plantagenets"],
  3:["York|house of york|yorkist|yorkists","Lancaster|house of lancaster|lancastrian|lancastrians","Hanover|house of hanover|hanoverian|hanoverians"],
  4:["Normandy|norman|house of normandy|normans","Saxe-Coburg and Gotha|saxe coburg|saxe coburg gotha"],
  5:["Blois|house of blois","Orange|orange nassau|house of orange|house of orange nassau"]
 },
 ask:{},
 no:{"wessex":"Wessex ruled before 1066","habsburg":"The Habsburgs did not hold the English crown as their house"}},

{id:"victoria-children",d:"past",
 q:"Name a child of Queen Victoria",
 rule:"First names; all nine count",
 src:"Wikipedia: Queen Victoria",asOf:"2026-12",count:9,
 a:{
  1:["Edward VII|edward|bertie|albert edward"],
  2:["Alice","Victoria|vicky|victoria princess royal","Alfred|affie"],
  3:["Leopold","Beatrice"],
  4:["Louise","Arthur"],
  5:["Helena|lenchen"]
 },
 ask:{},
 no:{"george":"George was not one of her children","albert":"Albert was her husband; her eldest son is Edward VII or Bertie","edward viii":"Edward VIII was her great-grandson"}},

{id:"george-iii-children",d:"past",
 q:"Name a child of George III",
 rule:"First names; all fifteen count",
 src:"Wikipedia: George III",asOf:"2026-12",count:15,
 a:{
  1:["George IV|george","William IV|william"],
  2:["Edward|duke of kent|prince edward","Charlotte","Frederick|duke of york","Ernest Augustus|ernest"],
  3:["Augusta Sophia|augusta","Elizabeth","Mary","Sophia"],
  4:["Amelia","Augustus Frederick|augustus","Adolphus"],
  5:["Octavius","Alfred"]
 },
 ask:{},
 no:{"victoria":"Victoria was his granddaughter","george iii":"George III is the father"}},

{id:"nicholas-children",d:"past",
 q:"Name a child of Tsar Nicholas II",
 rule:"The five Romanov children",
 src:"Wikipedia: Nicholas II",asOf:"2026-12",count:5,
 a:{
  1:["Anastasia"],
  2:["Alexei|alexey|alexis|aleksei"],
  3:["Olga"],
  4:["Tatiana|tatyana"],
  5:["Maria|marie|mariya"]
 },
 ask:{},
 no:{"alexandra":"Alexandra was their mother"}},

{id:"kennedy-siblings",d:"past",
 q:"Name President John F. Kennedy or one of his siblings",
 rule:"First names; all nine children of Joseph and Rose",
 src:"Wikipedia: Kennedy family",asOf:"2026-12",count:9,
 a:{
  1:["John|jfk|jack"],
  2:["Robert|bobby|rfk","Ted|edward|teddy","Joseph Jr|joe|joseph|joe jr"],
  3:["Eunice","Rosemary"],
  4:["Kathleen|kick","Patricia|pat"],
  5:["Jean"]
 },
 ask:{},
 no:{"jackie":"Jackie was his wife","caroline":"Caroline is his daughter"}},

{id:"mitfords",d:"past",
 q:"Name one of the Mitford sisters",
 rule:"First names; six sisters",
 src:"Wikipedia: Mitford family",asOf:"2026-12",count:6,
 a:{
  1:["Diana"],
  2:["Nancy"],
  3:["Unity","Jessica|decca"],
  4:["Deborah|debo"],
  5:["Pamela|pam"]
 },
 ask:{},
 no:{"tom":"Tom was their brother"}},

{id:"tsar-names",d:"past",
 q:"Name a regnal name used by a Romanov ruler of Russia",
 rule:"First names only; 1613 to 1917",
 src:"Wikipedia: House of Romanov; List of Russian monarchs",asOf:"2026-12",count:11,
 a:{
  1:["Nicholas|nikolai|nicholas i|nicholas ii","Peter|pyotr|peter the great|peter i|peter ii|peter iii"],
  2:["Catherine|ekaterina|catherine the great|catherine i|catherine ii","Alexander|alexandr|aleksandr|alexander i|alexander ii|alexander iii"],
  3:["Ivan|ivan v|ivan vi","Michael|mikhail","Elizabeth|elizaveta"],
  4:["Paul|pavel","Anna|anne"],
  5:["Alexis|alexei|aleksey","Feodor|fyodor|theodore"]
 },
 ask:{},
 no:{"boris":"Boris Godunov was not a Romanov","vladimir":"No Romanov ruled as Vladimir","ivan the terrible":"Ivan the Terrible was not a Romanov"}},

{id:"great-mughals",d:"past",
 q:"Name one of the first six Mughal emperors",
 rule:"Babur to Aurangzeb",
 src:"Wikipedia: List of emperors of the Mughal Empire",asOf:"2026-12",count:6,
 a:{
  1:["Akbar"],
  2:["Shah Jahan|shahjahan"],
  3:["Babur|babar","Aurangzeb|alamgir"],
  4:["Jahangir|jehangir"],
  5:["Humayun"]
 },
 ask:{},
 no:{}},

{id:"japan-eras",d:"past",
 q:"Name a Japanese era since 1868",
 rule:"Five eras",
 src:"Wikipedia: Japanese era name",asOf:"2026-12",count:5,
 a:{
  1:["Meiji"],
  2:["Showa|shouwa"],
  3:["Heisei"],
  4:["Reiwa"],
  5:["Taisho|taishou"]
 },
 ask:{},
 no:{"edo":"The Edo period ended in 1868","tokugawa":"Tokugawa was the shogunate before 1868"}},

{id:"roman-emperors",d:"past",
 q:"Name a Roman emperor from Augustus to Commodus",
 rule:"27 BC to AD 192; co-emperor Lucius Verus counts",
 src:"Wikipedia: List of Roman emperors",asOf:"2026-12",count:18,
 a:{
  1:["Augustus|octavian|caesar augustus","Nero","Caligula|gaius"],
  2:["Claudius","Marcus Aurelius|aurelius","Hadrian","Tiberius"],
  3:["Trajan","Commodus","Vespasian","Titus","Domitian"],
  4:["Antoninus Pius|antoninus","Nerva","Galba"],
  5:["Otho","Vitellius","Lucius Verus|verus"]
 },
 ask:{},
 no:{"julius caesar":"Julius Caesar was never emperor","caesar":"Julius Caesar was never emperor","constantine":"Constantine reigned after AD 192"}},

{id:"rome-kings",d:"past",
 q:"Name one of the seven kings of Rome",
 rule:"The traditional seven",
 src:"Wikipedia: King of Rome",asOf:"2026-12",count:7,
 a:{
  1:["Romulus"],
  2:["Tarquinius Superbus|tarquin the proud|lucius tarquinius superbus","Numa Pompilius|numa"],
  3:["Servius Tullius|servius","Tullus Hostilius|tullus"],
  4:["Ancus Marcius|ancus"],
  5:["Tarquinius Priscus|tarquin the elder|lucius tarquinius priscus"]
 },
 ask:{"tarquin":"Which Tarquin? Priscus or Superbus","tarquinius":"Which Tarquinius? Priscus or Superbus"},
 no:{"remus":"Remus never reigned"}},

{id:"rome-hills",d:"past",
 q:"Name one of the Seven Hills of Rome",
 rule:"The traditional seven",
 src:"Wikipedia: Seven hills of Rome",asOf:"2026-12",count:7,
 a:{
  1:["Palatine|palatine hill|palatino"],
  2:["Capitoline|capitoline hill|capitol","Aventine|aventine hill|aventino"],
  3:["Caelian|caelian hill|coelian|celio","Esquiline|esquiline hill"],
  4:["Quirinal|quirinal hill"],
  5:["Viminal|viminal hill"]
 },
 ask:{},
 no:{"vatican":"The Vatican hill is not one of the seven","janiculum":"The Janiculum is not one of the seven"}},

{id:"triumvirs",d:"past",
 q:"Name a member of the First or Second Roman Triumvirate",
 rule:"Six men",
 src:"Wikipedia: First Triumvirate; Second Triumvirate",asOf:"2026-12",count:6,
 a:{
  1:["Julius Caesar|caesar|gaius julius caesar"],
  2:["Mark Antony|antony|marc antony|marcus antonius"],
  3:["Pompey|pompey the great|pompeius","Octavian|augustus|octavius"],
  4:["Crassus|marcus crassus"],
  5:["Lepidus|marcus lepidus"]
 },
 ask:{},
 no:{"brutus":"Brutus was never a triumvir","cicero":"Cicero was never a triumvir"}},

{id:"roman-gods",d:"past",
 q:"Name one of the twelve chief Roman gods",
 rule:"The Dii Consentes; Roman names",
 src:"Wikipedia: Dii Consentes",asOf:"2026-12",count:12,
 a:{
  1:["Jupiter|jove","Mars"],
  2:["Venus","Neptune|neptunus","Mercury|mercurius"],
  3:["Juno","Minerva","Apollo"],
  4:["Diana","Vulcan|vulcanus"],
  5:["Vesta","Ceres"]
 },
 ask:{},
 no:{"zeus":"Roman names, please","hera":"Roman names, please","ares":"Roman names, please","aphrodite":"Roman names, please","poseidon":"Roman names, please","pluto":"Pluto is not one of the twelve","bacchus":"Bacchus is not one of the twelve","saturn":"Saturn is not one of the twelve"}},

{id:"titans",d:"past",
 q:"Name one of the twelve original Greek Titans",
 rule:"Children of Uranus and Gaia",
 src:"Wikipedia: Titans",asOf:"2026-12",count:12,
 a:{
  1:["Cronus|kronos|cronos|kronus","Rhea|rheia"],
  2:["Hyperion","Oceanus|okeanos","Themis"],
  3:["Theia|thea","Mnemosyne","Iapetus|iapetos"],
  4:["Phoebe|phoibe","Tethys"],
  5:["Coeus|koios","Crius|krios|kreios"]
 },
 ask:{},
 no:{"atlas":"Atlas was a son of a Titan, not one of the original twelve","prometheus":"Prometheus was a son of a Titan, not one of the original twelve","zeus":"Zeus was an Olympian"}},

{id:"labours",d:"past",
 q:"Name one of the Twelve Labours of Heracles",
 rule:"Name the creature, person or object involved",
 src:"Wikipedia: Labours of Hercules",asOf:"2026-12",count:12,
 a:{
  1:["Nemean Lion|lion","Lernaean Hydra|hydra"],
  2:["Cerberus|capture cerberus","Augean Stables|stables|clean the stables","Golden Apples of the Hesperides|golden apples|apples|apples of the hesperides|hesperides"],
  3:["Erymanthian Boar|boar","Ceryneian Hind|hind|golden hind|deer|stag","Stymphalian Birds|birds|stymphalian"],
  4:["Cretan Bull|bull","Mares of Diomedes|mares|horses of diomedes|horses|man eating horses|diomedes"],
  5:["Belt of Hippolyta|girdle of hippolyta|girdle|belt|hippolyta|hippolytas girdle|hippolytas belt","Cattle of Geryon|cattle|geryon|oxen of geryon"]
 },
 ask:{},
 no:{"medusa":"Perseus killed Medusa","minotaur":"Theseus killed the Minotaur"}},

{id:"pleiades",d:"past",
 q:"Name one of the Pleiades, the seven sisters of Greek myth",
 rule:"Daughters of Atlas and Pleione",
 src:"Wikipedia: Pleiades (Greek mythology)",asOf:"2026-12",count:7,
 a:{
  1:["Maia"],
  2:["Electra|elektra","Merope"],
  3:["Alcyone|alkyone|halcyone","Taygete|taygeta"],
  4:["Celaeno|kelaino|celeno"],
  5:["Sterope|asterope"]
 },
 ask:{},
 no:{"atlas":"Atlas was their father","pleione":"Pleione was their mother"}},

{id:"underworld-rivers",d:"past",
 q:"Name a river of the Greek underworld",
 rule:"Five rivers",
 src:"Wikipedia: Greek underworld",asOf:"2026-12",count:5,
 a:{
  1:["Styx"],
  2:["Lethe"],
  3:["Acheron"],
  4:["Phlegethon|pyriphlegethon"],
  5:["Cocytus|kokytos|cocytos"]
 },
 ask:{},
 no:{"oceanus":"Oceanus circles the world, not the underworld"}},

{id:"avatars",d:"past",
 q:"Name one of the Dashavatara, the ten avatars of Vishnu",
 rule:"Balarama and Buddha are both accepted",
 src:"Wikipedia: Dashavatara",asOf:"2026-12",count:11,
 a:{
  1:["Krishna","Rama|ram"],
  2:["Narasimha|narsimha|nrisimha","Matsya|fish"],
  3:["Kurma|tortoise|turtle","Varaha|boar","Vamana|dwarf"],
  4:["Buddha|gautama buddha","Parashurama|parasurama|parshuram"],
  5:["Kalki","Balarama|balaram"]
 },
 ask:{},
 no:{"shiva":"Shiva is not an avatar of Vishnu","vishnu":"Vishnu is the god whose avatars are asked for","ganesha":"Ganesha is not an avatar of Vishnu"}},

{id:"pillars",d:"past",
 q:"Name one of the Five Pillars of Islam",
 rule:"English or Arabic",
 src:"Wikipedia: Five Pillars of Islam",asOf:"2026-12",count:5,
 a:{
  1:["Prayer|salah|salat|namaz"],
  2:["Fasting|sawm|siyam|ramadan|fasting in ramadan"],
  3:["Pilgrimage|hajj|haj|pilgrimage to mecca"],
  4:["Charity|zakat|almsgiving|alms|giving alms"],
  5:["Declaration of faith|shahada|shahadah|faith|profession of faith"]
 },
 ask:{},
 no:{"jihad":"Jihad is not one of the five pillars"}},

{id:"eightfold",d:"past",
 q:"Name part of Buddhism's Noble Eightfold Path",
 rule:"The word after Right is enough",
 src:"Wikipedia: Noble Eightfold Path",asOf:"2026-12",count:8,
 a:{
  1:["Right speech|speech"],
  2:["Right action|action|right conduct|conduct","Right mindfulness|mindfulness"],
  3:["Right view|view|right understanding|understanding","Right livelihood|livelihood"],
  4:["Right effort|effort","Right concentration|concentration|samadhi"],
  5:["Right intention|intention|right resolve|resolve|right thought|thought"]
 },
 ask:{},
 no:{}},

{id:"torah",d:"past",
 q:"Name one of the five books of the Torah",
 rule:"Also called the Pentateuch",
 src:"Wikipedia: Torah",asOf:"2026-12",count:5,
 a:{
  1:["Genesis|bereshit"],
  2:["Exodus|shemot"],
  3:["Leviticus|vayikra"],
  4:["Deuteronomy|devarim"],
  5:["Numbers|bamidbar"]
 },
 ask:{},
 no:{"psalms":"Psalms is not part of the Torah","joshua":"Joshua follows the Torah"}},

{id:"old-testament",d:"past",
 q:"Name a book of the Old Testament",
 rule:"Protestant list; numbered books count as one",
 src:"Wikipedia: Old Testament",asOf:"2026-12",count:36,
 a:{
  1:["Genesis","Exodus","Psalms|psalm","Leviticus","Numbers"],
  2:["Deuteronomy","Proverbs","Job","Isaiah","Daniel","Joshua","Judges","Ruth","Samuel|1 samuel|2 samuel|first samuel|second samuel"],
  3:["Kings|1 kings|2 kings|first kings|second kings","Jonah","Chronicles|1 chronicles|2 chronicles|first chronicles|second chronicles","Jeremiah","Ezekiel","Esther","Ecclesiastes","Song of Songs|song of solomon|canticles","Lamentations"],
  4:["Ezra","Nehemiah","Hosea","Joel","Amos","Micah","Malachi","Obadiah"],
  5:["Nahum","Habakkuk","Zephaniah","Haggai","Zechariah"]
 },
 ask:{},
 no:{"matthew":"Matthew is in the New Testament","revelation":"Revelation is in the New Testament","tobit":"Tobit is not in the Protestant Old Testament","judith":"Judith is not in the Protestant Old Testament","maccabees":"Maccabees is not in the Protestant Old Testament"}},

{id:"jacob-sons",d:"past",
 q:"Name a son of Jacob",
 rule:"The twelve sons who gave the tribes their names",
 src:"Wikipedia: Jacob",asOf:"2026-12",count:12,
 a:{
  1:["Joseph","Benjamin"],
  2:["Judah","Reuben","Levi"],
  3:["Simeon","Dan","Asher"],
  4:["Gad","Naphtali"],
  5:["Issachar","Zebulun|zebulon"]
 },
 ask:{},
 no:{"esau":"Esau was Jacob's brother","ephraim":"Ephraim was a grandson of Jacob","manasseh":"Manasseh was a grandson of Jacob","dinah":"Dinah was Jacob's daughter"}},

{id:"plagues",d:"past",
 q:"Name one of the Ten Plagues of Egypt",
 rule:"From the book of Exodus",
 src:"Wikipedia: Plagues of Egypt",asOf:"2026-12",count:10,
 a:{
  1:["Frogs","Locusts"],
  2:["Blood|water to blood|water turned to blood|river of blood","Darkness"],
  3:["Death of the firstborn|firstborn|killing of the firstborn|death of firstborn","Boils|sores","Flies|wild animals|beasts|swarms of flies|insects"],
  4:["Hail|fire and hail|thunderstorm of hail|fire","Lice|gnats"],
  5:["Pestilence|livestock disease|death of livestock|diseased livestock|murrain|cattle disease"]
 },
 ask:{},
 no:{"flood":"The flood was not one of the plagues","famine":"Famine was not one of the plagues"}},

{id:"apostles",d:"past",
 q:"Name one of the Twelve Apostles",
 rule:"Judas's replacement Matthias counts; the two Jameses count as one",
 src:"Wikipedia: Apostles in the New Testament",asOf:"2026-12",count:12,
 a:{
  1:["Peter|simon peter|saint peter","John"],
  2:["Judas|judas iscariot","Matthew|levi","Thomas|doubting thomas"],
  3:["James|james son of zebedee|james son of alphaeus|james the greater|james the less","Andrew","Philip"],
  4:["Bartholomew|nathanael","Simon the Zealot|simon|simon the canaanite"],
  5:["Thaddaeus|jude|thaddeus|lebbaeus|jude thaddeus|judas thaddaeus","Matthias"]
 },
 ask:{},
 no:{"paul":"Paul was not one of the Twelve","mary magdalene":"Mary Magdalene was not one of the Twelve","luke":"Luke was not one of the Twelve","mark":"Mark was not one of the Twelve"}},

{id:"seven-churches",d:"past",
 q:"Name one of the seven churches of Asia in Revelation",
 rule:"City names",
 src:"Wikipedia: Seven churches of Asia",asOf:"2026-12",count:7,
 a:{
  1:["Ephesus"],
  2:["Philadelphia","Smyrna"],
  3:["Laodicea","Pergamum|pergamon|pergamos"],
  4:["Thyatira"],
  5:["Sardis"]
 },
 ask:{},
 no:{"corinth":"Corinth is not one of the seven","rome":"Rome is not one of the seven"}},

{id:"deadly-sins",d:"past",
 q:"Name one of the seven deadly sins",
 rule:"The traditional seven",
 src:"Wikipedia: Seven deadly sins",asOf:"2026-12",count:7,
 a:{
  1:["Greed|avarice|covetousness"],
  2:["Lust","Envy|jealousy"],
  3:["Gluttony","Wrath|anger|rage"],
  4:["Sloth|laziness|acedia"],
  5:["Pride|hubris|vanity"]
 },
 ask:{},
 no:{}},

{id:"virtues",d:"past",
 q:"Name one of the seven cardinal or theological virtues",
 rule:"Four cardinal and three theological",
 src:"Wikipedia: Seven virtues; Cardinal virtues; Theological virtues",asOf:"2026-12",count:7,
 a:{
  1:["Hope"],
  2:["Faith","Charity|love"],
  3:["Justice","Prudence|wisdom"],
  4:["Temperance|restraint|moderation"],
  5:["Fortitude|courage"]
 },
 ask:{},
 no:{"patience":"Patience is not one of the cardinal or theological virtues"}},

{id:"sacraments",d:"past",
 q:"Name one of the seven Catholic sacraments",
 rule:"Common alternative names count",
 src:"Wikipedia: Sacraments of the Catholic Church",asOf:"2026-12",count:7,
 a:{
  1:["Baptism|christening"],
  2:["Marriage|matrimony|holy matrimony","Eucharist|communion|holy communion"],
  3:["Confirmation|chrismation","Penance|confession|reconciliation"],
  4:["Anointing of the Sick|extreme unction|last rites|anointing|unction"],
  5:["Holy Orders|ordination|orders"]
 },
 ask:{},
 no:{}},

{id:"pentarchy",d:"past",
 q:"Name one of the five patriarchal sees of the Pentarchy",
 rule:"Cities of the early church",
 src:"Wikipedia: Pentarchy",asOf:"2026-12",count:5,
 a:{
  1:["Rome"],
  2:["Jerusalem"],
  3:["Constantinople|byzantium|istanbul"],
  4:["Alexandria"],
  5:["Antioch"]
 },
 ask:{},
 no:{"athens":"Athens was not one of the five"}},

{id:"popes-names",d:"past",
 q:"Name a papal name used by a pope since 1900",
 rule:"Numerals are not needed",
 src:"Wikipedia: List of popes",asOf:"2026-12",count:7,
 a:{
  1:["John Paul|john paul i|john paul ii"],
  2:["Francis","Benedict|benedict xv|benedict xvi"],
  3:["John|john xxiii","Leo|leo xiii|leo xiv"],
  4:["Pius|pius x|pius xi|pius xii"],
  5:["Paul|paul vi"]
 },
 ask:{},
 no:{"gregory":"No pope since 1900 has been a Gregory","clement":"No pope since 1900 has been a Clement","innocent":"No pope since 1900 has been an Innocent"}},

{id:"liberal-arts",d:"past",
 q:"Name one of the seven liberal arts of the Middle Ages",
 rule:"The trivium and quadrivium",
 src:"Wikipedia: Liberal arts education",asOf:"2026-12",count:7,
 a:{
  1:["Music"],
  2:["Arithmetic|mathematics|maths|math","Geometry"],
  3:["Astronomy","Logic|dialectic"],
  4:["Grammar"],
  5:["Rhetoric"]
 },
 ask:{},
 no:{"philosophy":"Philosophy stood above the seven arts"}},

{id:"worthies",d:"past",
 q:"Name one of the Nine Worthies",
 rule:"The medieval list of heroes",
 src:"Wikipedia: Nine Worthies",asOf:"2026-12",count:9,
 a:{
  1:["King Arthur|arthur"],
  2:["Alexander the Great|alexander","Julius Caesar|caesar","Charlemagne|charles the great"],
  3:["David|king david","Hector"],
  4:["Joshua","Godfrey of Bouillon|godfrey|godefroy de bouillon"],
  5:["Judas Maccabeus|maccabeus|judah maccabee"]
 },
 ask:{},
 no:{"richard the lionheart":"Richard I is not one of the Nine"}},

{id:"peerage",d:"past",
 q:"Name a rank of the British peerage",
 rule:"Five ranks; feminine forms count",
 src:"Wikipedia: Peerages in the United Kingdom",asOf:"2026-12",count:5,
 a:{
  1:["Duke|duchess"],
  2:["Earl|countess"],
  3:["Baron|baroness"],
  4:["Viscount|viscountess"],
  5:["Marquess|marquis|marchioness"]
 },
 ask:{},
 no:{"knight":"A knight is not a peer","baronet":"A baronet is not a peer","prince":"Prince is not a rank of the peerage","lord":"Name the rank itself"}},

{id:"heptarchy",d:"past",
 q:"Name a kingdom of the Anglo-Saxon Heptarchy",
 rule:"The seven kingdoms",
 src:"Wikipedia: Heptarchy",asOf:"2026-12",count:7,
 a:{
  1:["Wessex"],
  2:["Mercia","Northumbria"],
  3:["East Anglia","Kent"],
  4:["Sussex"],
  5:["Essex"]
 },
 ask:{},
 no:{"cornwall":"Cornwall was not one of the seven","wales":"Wales was not one of the seven"}},

{id:"cinque-ports",d:"past",
 q:"Name one of the original Cinque Ports",
 rule:"Rye and Winchelsea, the two Antient Towns, also count",
 src:"Wikipedia: Cinque Ports",asOf:"2026-12",count:7,
 a:{
  1:["Dover"],
  2:["Hastings","Sandwich"],
  3:["Romney|new romney","Hythe"],
  4:["Rye"],
  5:["Winchelsea"]
 },
 ask:{},
 no:{"portsmouth":"Portsmouth was not a Cinque Port"}},

{id:"gunpowder",d:"past",
 q:"Name a Gunpowder Plot conspirator",
 rule:"Surnames; brothers who share a surname count once",
 src:"Wikipedia: Gunpowder Plot",asOf:"2026-12",count:11,
 a:{
  1:["Guy Fawkes|fawkes|guido fawkes","Robert Catesby|catesby"],
  2:["Thomas Percy|percy","Thomas Wintour|wintour|thomas winter|robert wintour|robert winter|winter"],
  3:["John Wright|wright|christopher wright|kit wright","Francis Tresham|tresham","Everard Digby|digby"],
  4:["Ambrose Rookwood|rookwood","Robert Keyes|keyes"],
  5:["Thomas Bates|bates","John Grant|grant"]
 },
 ask:{},
 no:{"james i":"James I was the target"}},

{id:"cambridge-five",d:"past",
 q:"Name one of the Cambridge Five spies",
 rule:"Surnames are enough",
 src:"Wikipedia: Cambridge Five",asOf:"2026-12",count:5,
 a:{
  1:["Kim Philby|philby"],
  2:["Guy Burgess|burgess"],
  3:["Donald Maclean|maclean"],
  4:["Anthony Blunt|blunt"],
  5:["John Cairncross|cairncross"]
 },
 ask:{},
 no:{"george blake":"Blake was not one of the Cambridge Five","blake":"Blake was not one of the Cambridge Five"}},

{id:"uk-pms-early",d:"past",
 q:"Name a UK prime minister who first took office from 1900 to 1939",
 rule:"Balfour in 1902 to Chamberlain in 1937",
 src:"Wikipedia: List of prime ministers of the United Kingdom",asOf:"2026-12",count:8,
 a:{
  1:["Neville Chamberlain|chamberlain"],
  2:["David Lloyd George|lloyd george","Stanley Baldwin|baldwin"],
  3:["H. H. Asquith|asquith|herbert asquith","Ramsay MacDonald|macdonald"],
  4:["Arthur Balfour|balfour","Bonar Law|andrew bonar law"],
  5:["Henry Campbell-Bannerman|campbell bannerman|bannerman"]
 },
 ask:{},
 no:{"churchill":"Churchill first took office in 1940","winston churchill":"Churchill first took office in 1940","salisbury":"Salisbury first took office before 1900"}},

{id:"declaration",d:"past",
 q:"Name a signer of the US Declaration of Independence",
 rule:"Surname is enough unless two signers share it",
 src:"Wikipedia: Signing of the United States Declaration of Independence",asOf:"2026-12",count:56,
 a:{
  1:["Thomas Jefferson|jefferson","John Hancock|hancock","Benjamin Franklin|franklin|ben franklin","John Adams","Samuel Adams|sam adams","Roger Sherman|sherman","Benjamin Rush|rush","John Witherspoon|witherspoon"],
  2:["Button Gwinnett|gwinnett","Elbridge Gerry|gerry","Charles Carroll|carroll|charles carroll of carrollton","Richard Henry Lee","Benjamin Harrison|harrison","Robert Morris","Samuel Chase|chase","George Wythe|wythe","Caesar Rodney|rodney","Josiah Bartlett|bartlett","Stephen Hopkins|hopkins","Edward Rutledge|rutledge","James Wilson|wilson","Oliver Wolcott|wolcott"],
  3:["William Ellery|ellery","Samuel Huntington|huntington","William Williams|williams","Lyman Hall|hall","George Walton|walton","William Hooper|hooper","Joseph Hewes|hewes","John Penn|penn","Thomas Heyward Jr|heyward","Thomas Lynch Jr|lynch","Arthur Middleton|middleton","William Paca|paca","Thomas Stone|stone","Thomas Nelson Jr|nelson"],
  4:["Francis Lightfoot Lee","Carter Braxton|braxton","George Clymer|clymer","James Smith|smith","George Taylor|taylor","George Ross|ross","George Read|read","Thomas McKean|mckean","William Floyd|floyd","Philip Livingston|livingston","Francis Lewis|lewis","Lewis Morris"],
  5:["Richard Stockton|stockton","Francis Hopkinson|hopkinson","John Hart|hart","Abraham Clark|clark","William Whipple|whipple","Matthew Thornton|thornton","Robert Treat Paine|paine","John Morton|morton"]
 },
 ask:{"adams":"Which Adams? John or Samuel","lee":"Which Lee? Richard Henry or Francis Lightfoot","morris":"Which Morris? Robert or Lewis"},
 no:{"george washington":"Washington did not sign the Declaration","washington":"Washington did not sign the Declaration","alexander hamilton":"Hamilton did not sign the Declaration","hamilton":"Hamilton did not sign the Declaration","james madison":"Madison did not sign the Declaration","madison":"Madison did not sign the Declaration","patrick henry":"Patrick Henry did not sign the Declaration","robert livingston":"Robert Livingston helped draft it but did not sign","thomas paine":"Thomas Paine did not sign; Robert Treat Paine did"}},

{id:"constitution-signers",d:"past",
 q:"Name a signer of the US Constitution",
 rule:"The 39 delegates who signed in 1787",
 src:"Wikipedia: Signing of the United States Constitution",asOf:"2026-12",count:39,
 a:{
  1:["George Washington|washington","Benjamin Franklin|franklin|ben franklin","James Madison|madison","Alexander Hamilton|hamilton","Gouverneur Morris","Robert Morris"],
  2:["Roger Sherman|sherman","James Wilson|wilson","John Dickinson|dickinson","John Rutledge|rutledge","Charles Cotesworth Pinckney","Charles Pinckney","Rufus King|king","William Paterson|paterson|patterson","John Blair|blair","John Langdon|langdon"],
  3:["Nicholas Gilman|gilman","Nathaniel Gorham|gorham","William Samuel Johnson|johnson","William Livingston|livingston","David Brearley|brearley","Jonathan Dayton|dayton","Thomas Mifflin|mifflin","George Clymer|clymer","Thomas Fitzsimons|fitzsimons|fitzsimmons"],
  4:["Jared Ingersoll|ingersoll","George Read|read","Gunning Bedford Jr|bedford","Richard Bassett|bassett","Jacob Broom|broom","James McHenry|mchenry","Daniel of St. Thomas Jenifer|jenifer|daniel jenifer","Daniel Carroll|carroll"],
  5:["William Blount|blount","Richard Dobbs Spaight|spaight","Hugh Williamson|williamson","Pierce Butler|butler","William Few|few","Abraham Baldwin|baldwin"]
 },
 ask:{"morris":"Which Morris? Gouverneur or Robert","pinckney":"Which Pinckney? Charles or Charles Cotesworth"},
 no:{"thomas jefferson":"Jefferson was in France and did not sign","jefferson":"Jefferson was in France and did not sign","john adams":"John Adams did not sign the Constitution","adams":"No Adams signed the Constitution","george mason":"Mason refused to sign","mason":"Mason refused to sign","patrick henry":"Patrick Henry did not attend"}},


{id:"confederacy",d:"past",
 q:"Name a state of the Confederacy",
 rule:"The eleven states that seceded",
 src:"Wikipedia: Confederate States of America",asOf:"2026-12",count:11,
 a:{
  1:["Texas","Virginia"],
  2:["Georgia","Alabama"],
  3:["Mississippi","South Carolina","Florida"],
  4:["Louisiana","Tennessee"],
  5:["North Carolina","Arkansas"]
 },
 ask:{"carolina":"Which Carolina? North or South"},
 no:{"kentucky":"Kentucky is not one of the eleven","missouri":"Missouri is not one of the eleven","maryland":"Maryland did not secede","west virginia":"West Virginia stayed in the Union","delaware":"Delaware did not secede"}},

{id:"first-amendment",d:"past",
 q:"Name a freedom protected by the US First Amendment",
 rule:"Five freedoms",
 src:"Wikipedia: First Amendment to the United States Constitution",asOf:"2026-12",count:5,
 a:{
  1:["Speech|freedom of speech|free speech"],
  2:["Religion|freedom of religion|religious freedom|worship"],
  3:["Press|freedom of the press|free press"],
  4:["Assembly|freedom of assembly|peaceable assembly|assemble"],
  5:["Petition|right to petition|petition the government"]
 },
 ask:{},
 no:{"bear arms":"That is the Second Amendment","arms":"That is the Second Amendment"}},

{id:"vice-presidents",d:"past",
 q:"Name a US vice president",
 rule:"Everyone who has held the office",
 src:"Wikipedia: List of vice presidents of the United States",asOf:"2026-12",count:50,
 a:{
  1:["Joe Biden|biden","Kamala Harris|harris","Mike Pence|pence","JD Vance|vance|j d vance","Dick Cheney|cheney","Al Gore|gore","Richard Nixon|nixon","Lyndon B. Johnson|lbj|lyndon johnson"],
  2:["John Adams|adams","Thomas Jefferson|jefferson","Harry S. Truman|truman","George H. W. Bush|bush|george bush|hw bush","Theodore Roosevelt|roosevelt|teddy roosevelt","Gerald Ford|ford","Dan Quayle|quayle","Walter Mondale|mondale","Spiro Agnew|agnew","Calvin Coolidge|coolidge","Aaron Burr|burr","Hubert Humphrey|humphrey"],
  3:["Nelson Rockefeller|rockefeller","Andrew Johnson","Martin Van Buren|van buren","John C. Calhoun|calhoun","John Tyler|tyler","Millard Fillmore|fillmore","Chester A. Arthur|arthur|chester arthur","Henry A. Wallace|wallace|henry wallace","John Nance Garner|garner","Alben Barkley|barkley","George Clinton|clinton","Elbridge Gerry|gerry","Daniel D. Tompkins|tompkins"],
  4:["Richard Mentor Johnson|richard johnson","George M. Dallas|dallas","William R. King|king","John C. Breckinridge|breckinridge","Hannibal Hamlin|hamlin","Schuyler Colfax|colfax","Henry Wilson|wilson","William A. Wheeler|wheeler","Thomas A. Hendricks|hendricks","Levi P. Morton|morton"],
  5:["Adlai Stevenson|stevenson","Garret Hobart|hobart","Charles W. Fairbanks|fairbanks","James S. Sherman|sherman","Thomas R. Marshall|marshall","Charles Dawes|dawes","Charles Curtis|curtis"]
 },
 ask:{"johnson":"Which Johnson? Andrew, Lyndon or Richard Mentor"},
 no:{"john kerry":"Kerry was never vice president","sarah palin":"Palin was never vice president","tim walz":"Walz was never vice president","paul ryan":"Ryan was never vice president","bill clinton":"Bill Clinton was never vice president","woodrow wilson":"Woodrow Wilson was never vice president"}},

{id:"died-in-office",d:"past",
 q:"Name a US president who died in office",
 rule:"By illness or assassination",
 src:"Wikipedia: List of presidents of the United States who died in office",asOf:"2026-12",count:8,
 a:{
  1:["Abraham Lincoln|lincoln"],
  2:["John F. Kennedy|kennedy|jfk|john kennedy","Franklin D. Roosevelt|fdr|roosevelt|franklin roosevelt"],
  3:["James A. Garfield|garfield","William McKinley|mckinley"],
  4:["William Henry Harrison|harrison|william harrison","Warren G. Harding|harding"],
  5:["Zachary Taylor|taylor"]
 },
 ask:{},
 no:{"theodore roosevelt":"Theodore Roosevelt died years after leaving office","nixon":"Nixon resigned","reagan":"Reagan survived an assassination attempt"}},

{id:"election-losers",d:"past",
 q:"Name someone who lost a US presidential election as a major-party nominee since 1948",
 rule:"Republican or Democratic candidates, 1948 to 2024",
 src:"Wikipedia: List of United States major party presidential tickets",asOf:"2026-12",count:19,
 a:{
  1:["Hillary Clinton|clinton|hillary","Donald Trump|trump","Kamala Harris|harris"],
  2:["John McCain|mccain","Mitt Romney|romney","Al Gore|gore","John Kerry|kerry","Richard Nixon|nixon"],
  3:["Jimmy Carter|carter","Bob Dole|dole","Michael Dukakis|dukakis","George H. W. Bush|bush|george bush|hw bush"],
  4:["Gerald Ford|ford","Barry Goldwater|goldwater","Walter Mondale|mondale","George McGovern|mcgovern"],
  5:["Hubert Humphrey|humphrey","Adlai Stevenson|stevenson","Thomas Dewey|dewey"]
 },
 ask:{},
 no:{"joe biden":"Biden never lost a presidential election","biden":"Biden never lost a presidential election","ross perot":"Perot was not a major-party nominee","perot":"Perot was not a major-party nominee"}},

{id:"chief-justices",d:"past",
 q:"Name a Chief Justice of the United States",
 rule:"Surname is enough",
 src:"Wikipedia: Chief Justice of the United States",asOf:"2026-12",count:17,
 a:{
  1:["John Roberts|roberts","John Marshall|marshall","Earl Warren|warren"],
  2:["William Rehnquist|rehnquist","William Howard Taft|taft","John Jay|jay","Roger Taney|taney"],
  3:["Warren Burger|burger","Salmon P. Chase|chase","Charles Evans Hughes|hughes","Harlan F. Stone|stone"],
  4:["Oliver Ellsworth|ellsworth","Fred Vinson|vinson","John Rutledge|rutledge"],
  5:["Edward Douglass White|white","Morrison Waite|waite","Melville Fuller|fuller"]
 },
 ask:{},
 no:{"ginsburg":"Ginsburg was never Chief Justice"}},

{id:"mercury-seven",d:"past",
 q:"Name one of the Mercury Seven astronauts",
 rule:"NASA's first astronaut group",
 src:"Wikipedia: Mercury Seven",asOf:"2026-12",count:7,
 a:{
  1:["John Glenn|glenn"],
  2:["Alan Shepard|shepard|alan shepherd","Gus Grissom|grissom|virgil grissom"],
  3:["Scott Carpenter|carpenter","Wally Schirra|schirra|walter schirra"],
  4:["Gordon Cooper|cooper"],
  5:["Deke Slayton|slayton|donald slayton"]
 },
 ask:{},
 no:{"neil armstrong":"Armstrong joined in the second group","armstrong":"Armstrong joined in the second group"}},

{id:"never-landed",d:"past",
 q:"Name an Apollo astronaut who flew to the Moon but never walked on it",
 rule:"Apollo 8 and 10 to 17",
 src:"Wikipedia: List of Apollo astronauts",asOf:"2026-12",count:12,
 a:{
  1:["Michael Collins|collins","Jim Lovell|lovell|james lovell"],
  2:["Fred Haise|haise","Jack Swigert|swigert","Frank Borman|borman"],
  3:["William Anders|anders|bill anders","Tom Stafford|stafford|thomas stafford","Ken Mattingly|mattingly"],
  4:["Richard Gordon|gordon|dick gordon","Stuart Roosa|roosa"],
  5:["Al Worden|worden|alfred worden","Ron Evans|evans|ronald evans"]
 },
 ask:{},
 no:{"john young":"Young walked on the Moon on Apollo 16","young":"Young walked on the Moon on Apollo 16","gene cernan":"Cernan walked on the Moon on Apollo 17","cernan":"Cernan walked on the Moon on Apollo 17"}},


{id:"lunar-modules",d:"past",
 q:"Name the call sign of a crewed Apollo lunar module",
 rule:"Apollo 9 to 17",
 src:"Wikipedia: Apollo Lunar Module",asOf:"2026-12",count:9,
 a:{
  1:["Eagle"],
  2:["Aquarius","Snoopy","Falcon"],
  3:["Challenger","Intrepid"],
  4:["Antares","Orion"],
  5:["Spider"]
 },
 ask:{},
 no:{"columbia":"Columbia was a command module","odyssey":"Odyssey was a command module"}},

{id:"vostok",d:"past",
 q:"Name a cosmonaut who flew in the Vostok programme",
 rule:"Six cosmonauts, 1961 to 1963",
 src:"Wikipedia: Vostok programme",asOf:"2026-12",count:6,
 a:{
  1:["Yuri Gagarin|gagarin"],
  2:["Valentina Tereshkova|tereshkova"],
  3:["Gherman Titov|titov|german titov","Valery Bykovsky|bykovsky"],
  4:["Andriyan Nikolayev|nikolayev|adrian nikolayev"],
  5:["Pavel Popovich|popovich"]
 },
 ask:{},
 no:{"alexei leonov":"Leonov flew on Voskhod","leonov":"Leonov flew on Voskhod"}},

{id:"dday-beaches",d:"past",
 q:"Name a D-Day landing beach",
 rule:"Allied code names",
 src:"Wikipedia: Normandy landings",asOf:"2026-12",count:5,
 a:{
  1:["Omaha"],
  2:["Utah"],
  3:["Juno"],
  4:["Gold"],
  5:["Sword"]
 },
 ask:{},
 no:{}},

{id:"pearl-battleships",d:"past",
 q:"Name a US battleship in Pearl Harbor during the attack",
 rule:"The eight US Navy battleships",
 src:"Wikipedia: Attack on Pearl Harbor",asOf:"2026-12",count:8,
 a:{
  1:["Arizona|uss arizona"],
  2:["Oklahoma|uss oklahoma","Nevada|uss nevada"],
  3:["West Virginia|uss west virginia","California|uss california"],
  4:["Tennessee|uss tennessee","Pennsylvania|uss pennsylvania"],
  5:["Maryland|uss maryland"]
 },
 ask:{},
 no:{"missouri":"Missouri joined the war later","utah":"Utah had become a target ship"}},

{id:"first-fleet",d:"past",
 q:"Name a ship of Australia's First Fleet",
 rule:"The eleven ships of 1787-88",
 src:"Wikipedia: First Fleet",asOf:"2026-12",count:11,
 a:{
  1:["Sirius|hms sirius","Supply|hms supply"],
  2:["Charlotte","Lady Penrhyn"],
  3:["Scarborough","Friendship","Alexander"],
  4:["Prince of Wales","Borrowdale"],
  5:["Fishburn","Golden Grove"]
 },
 ask:{},
 no:{"endeavour":"Endeavour was Cook's ship of 1768-71"}},

{id:"un-founders",d:"past",
 q:"Name a founding member of the United Nations",
 rule:"The 51 original members, under either name",
 src:"Wikipedia: Member states of the United Nations",asOf:"2026-12",count:51,
 a:{
  1:["United States|usa|us|america","United Kingdom|uk|britain|great britain","France","China|republic of china","Soviet Union|ussr|russia","Canada","Australia","India"],
  2:["Brazil","Mexico","Argentina","Poland","Egypt","New Zealand","South Africa","Turkey|turkiye","Greece","Norway","Belgium","Netherlands|holland"],
  3:["Denmark","Iran","Iraq","Cuba","Chile","Colombia","Peru","Venezuela","Philippines","Saudi Arabia","Syria","Lebanon","Ethiopia"],
  4:["Liberia","Luxembourg","Czechoslovakia","Yugoslavia","Ukraine|ukrainian ssr","Belarus|byelorussia|byelorussian ssr","Bolivia","Costa Rica","Dominican Republic","Ecuador"],
  5:["El Salvador","Guatemala","Haiti","Honduras","Nicaragua","Panama","Paraguay","Uruguay"]
 },
 ask:{},
 no:{"germany":"Germany joined later","japan":"Japan joined in 1956","italy":"Italy joined in 1955","switzerland":"Switzerland joined in 2002","spain":"Spain joined in 1955"}},

{id:"un-permanent",d:"past",
 q:"Name a permanent member of the UN Security Council",
 rule:"The five with a veto",
 src:"Wikipedia: Permanent members of the United Nations Security Council",asOf:"2026-12",count:5,
 a:{
  1:["United States|usa|us|america"],
  2:["China"],
  3:["Russia|russian federation|soviet union|ussr"],
  4:["United Kingdom|uk|britain|great britain"],
  5:["France"]
 },
 ask:{},
 no:{"germany":"Germany has no permanent seat","japan":"Japan has no permanent seat","india":"India has no permanent seat"}},

{id:"un-secretaries",d:"past",
 q:"Name a UN Secretary-General",
 rule:"Those in office up to 2026",
 src:"Wikipedia: Secretary-General of the United Nations",asOf:"2026-12",count:9,
 a:{
  1:["Kofi Annan|annan"],
  2:["Ban Ki-moon|ban|ban ki mun","Antonio Guterres|guterres","Boutros Boutros-Ghali|boutros ghali|boutros"],
  3:["U Thant|thant","Dag Hammarskjold|hammarskjold|hammerskjold"],
  4:["Kurt Waldheim|waldheim","Trygve Lie|lie"],
  5:["Javier Perez de Cuellar|perez de cuellar|de cuellar"]
 },
 ask:{},
 no:{"catherine pollard":"Pollard is only caretaker from 2027","pollard":"Pollard is only caretaker from 2027"}},

{id:"nato-founders",d:"past",
 q:"Name a founding member of NATO",
 rule:"The twelve of 1949",
 src:"Wikipedia: Member states of NATO",asOf:"2026-12",count:12,
 a:{
  1:["United States|usa|us|america","United Kingdom|uk|britain|great britain"],
  2:["France","Canada","Italy"],
  3:["Belgium","Netherlands|holland","Norway"],
  4:["Denmark","Portugal"],
  5:["Iceland","Luxembourg"]
 },
 ask:{},
 no:{"germany":"West Germany joined in 1955","west germany":"West Germany joined in 1955","spain":"Spain joined in 1982","greece":"Greece joined in 1952","turkey":"Turkey joined in 1952"}},

{id:"nato-chiefs",d:"past",
 q:"Name a Secretary General of NATO",
 rule:"Permanent holders, not acting ones",
 src:"Wikipedia: Secretary General of NATO",asOf:"2026-12",count:14,
 a:{
  1:["Jens Stoltenberg|stoltenberg","Mark Rutte|rutte"],
  2:["Anders Fogh Rasmussen|rasmussen|fogh rasmussen","Javier Solana|solana","George Robertson|robertson|lord robertson","Lord Ismay|ismay|hastings ismay"],
  3:["Lord Carrington|carrington|peter carrington","Jaap de Hoop Scheffer|de hoop scheffer|scheffer","Manfred Worner|worner|woerner"],
  4:["Joseph Luns|luns","Paul-Henri Spaak|spaak","Willy Claes|claes"],
  5:["Dirk Stikker|stikker","Manlio Brosio|brosio"]
 },
 ask:{},
 no:{}},

{id:"warsaw-pact",d:"past",
 q:"Name a member of the Warsaw Pact",
 rule:"Members at any time",
 src:"Wikipedia: Warsaw Pact",asOf:"2026-12",count:8,
 a:{
  1:["Soviet Union|ussr|russia"],
  2:["Poland","East Germany|gdr|ddr|german democratic republic"],
  3:["Hungary","Czechoslovakia"],
  4:["Romania|rumania","Bulgaria"],
  5:["Albania"]
 },
 ask:{"germany":"Which Germany? East or West"},
 no:{"yugoslavia":"Yugoslavia never joined","west germany":"West Germany was in NATO","china":"China was not a member"}},

{id:"soviet-republics",d:"past",
 q:"Name a republic of the Soviet Union",
 rule:"The fifteen at the breakup; old or modern names",
 src:"Wikipedia: Republics of the Soviet Union",asOf:"2026-12",count:15,
 a:{
  1:["Russia|russian sfsr|rsfsr","Ukraine"],
  2:["Belarus|byelorussia","Georgia","Kazakhstan|kazakh ssr","Lithuania"],
  3:["Latvia","Estonia","Armenia","Uzbekistan"],
  4:["Azerbaijan","Turkmenistan|turkmenia","Tajikistan|tadzhikistan"],
  5:["Kyrgyzstan|kirghizia|kirgizia","Moldova|moldavia"]
 },
 ask:{},
 no:{"poland":"Poland was not part of the Soviet Union","finland":"Finland was not one of the fifteen","mongolia":"Mongolia was never a Soviet republic"}},

{id:"soviet-leaders",d:"past",
 q:"Name a leader of the Soviet Union",
 rule:"Lenin to Gorbachev",
 src:"Wikipedia: List of leaders of the Soviet Union",asOf:"2026-12",count:8,
 a:{
  1:["Joseph Stalin|stalin|josef stalin"],
  2:["Vladimir Lenin|lenin","Mikhail Gorbachev|gorbachev|gorbachov"],
  3:["Nikita Khrushchev|khrushchev|kruschev|khruschev","Leonid Brezhnev|brezhnev"],
  4:["Yuri Andropov|andropov","Konstantin Chernenko|chernenko"],
  5:["Georgy Malenkov|malenkov"]
 },
 ask:{},
 no:{"yeltsin":"Yeltsin led Russia, not the Soviet Union","putin":"Putin leads Russia, not the Soviet Union","trotsky":"Trotsky never led the Soviet Union"}},

{id:"yugoslav-republics",d:"past",
 q:"Name a republic of socialist Yugoslavia",
 rule:"The six republics; modern names count",
 src:"Wikipedia: Socialist Federal Republic of Yugoslavia",asOf:"2026-12",count:6,
 a:{
  1:["Serbia"],
  2:["Croatia"],
  3:["Bosnia and Herzegovina|bosnia|bosnia herzegovina","Slovenia"],
  4:["Montenegro"],
  5:["Macedonia|north macedonia"]
 },
 ask:{},
 no:{"kosovo":"Kosovo was a province of Serbia","vojvodina":"Vojvodina was a province of Serbia","albania":"Albania was not part of Yugoslavia"}},

{id:"eec-founders",d:"past",
 q:"Name one of the six founders of the EEC",
 rule:"Signatories of the 1957 Treaty of Rome",
 src:"Wikipedia: Treaty of Rome",asOf:"2026-12",count:6,
 a:{
  1:["France"],
  2:["West Germany|germany|federal republic of germany"],
  3:["Italy","Belgium"],
  4:["Netherlands|holland"],
  5:["Luxembourg"]
 },
 ask:{},
 no:{"united kingdom":"The UK joined in 1973","uk":"The UK joined in 1973","britain":"The UK joined in 1973"}},

{id:"eu-2004",d:"past",
 q:"Name a country that joined the EU in 2004",
 rule:"The ten of that year",
 src:"Wikipedia: 2004 enlargement of the European Union",asOf:"2026-12",count:10,
 a:{
  1:["Poland","Hungary"],
  2:["Cyprus","Malta"],
  3:["Czech Republic|czechia","Estonia","Latvia"],
  4:["Lithuania","Slovenia"],
  5:["Slovakia"]
 },
 ask:{},
 no:{"romania":"Romania joined in 2007","bulgaria":"Bulgaria joined in 2007","croatia":"Croatia joined in 2013"}},

{id:"euro-commission",d:"past",
 q:"Name a President of the European Commission",
 rule:"Holders since 1958, interim included",
 src:"Wikipedia: President of the European Commission",asOf:"2026-12",count:14,
 a:{
  1:["Ursula von der Leyen|von der leyen","Jean-Claude Juncker|juncker"],
  2:["Jose Manuel Barroso|barroso","Jacques Delors|delors","Romano Prodi|prodi","Walter Hallstein|hallstein"],
  3:["Jacques Santer|santer","Roy Jenkins|jenkins","Manuel Marin|marin"],
  4:["Gaston Thorn|thorn","Jean Rey|rey","Francois-Xavier Ortoli|ortoli"],
  5:["Sicco Mansholt|mansholt","Franco Maria Malfatti|malfatti"]
 },
 ask:{},
 no:{}},

{id:"german-chancellors",d:"past",
 q:"Name a German chancellor since 1949",
 rule:"West Germany and unified Germany",
 src:"Wikipedia: Chancellor of Germany",asOf:"2026-12",count:10,
 a:{
  1:["Angela Merkel|merkel","Olaf Scholz|scholz"],
  2:["Friedrich Merz|merz","Helmut Kohl|kohl"],
  3:["Konrad Adenauer|adenauer","Willy Brandt|brandt","Gerhard Schroder|schroder|schroeder"],
  4:["Helmut Schmidt|schmidt","Ludwig Erhard|erhard"],
  5:["Kurt Georg Kiesinger|kiesinger"]
 },
 ask:{"helmut":"Which Helmut? Kohl or Schmidt"},
 no:{"hitler":"Hitler was chancellor before 1949"}},

{id:"french-presidents",d:"past",
 q:"Name a president of France's Fifth Republic",
 rule:"Elected presidents since 1959",
 src:"Wikipedia: List of presidents of France",asOf:"2026-12",count:8,
 a:{
  1:["Emmanuel Macron|macron"],
  2:["Charles de Gaulle|de gaulle","Nicolas Sarkozy|sarkozy"],
  3:["Francois Mitterrand|mitterrand|mitterand","Jacques Chirac|chirac"],
  4:["Francois Hollande|hollande","Georges Pompidou|pompidou"],
  5:["Valery Giscard d'Estaing|giscard|giscard destaing"]
 },
 ask:{"francois":"Which Francois? Mitterrand or Hollande"},
 no:{"alain poher":"Poher was only acting president","poher":"Poher was only acting president"}},

{id:"canada-pms",d:"past",
 q:"Name a Canadian prime minister",
 rule:"Everyone who has held the office",
 src:"Wikipedia: List of prime ministers of Canada",asOf:"2026-12",count:24,
 a:{
  1:["Justin Trudeau|justin","Mark Carney|carney","Pierre Trudeau|pierre","Stephen Harper|harper"],
  2:["Jean Chretien|chretien","John A. Macdonald|macdonald|john macdonald","Brian Mulroney|mulroney","Paul Martin|martin","Kim Campbell|campbell","Lester Pearson|pearson|lester b pearson"],
  3:["Wilfrid Laurier|laurier|wilfred laurier","William Lyon Mackenzie King|king|mackenzie king","John Diefenbaker|diefenbaker","Joe Clark|clark","Robert Borden|borden","John Turner|turner"],
  4:["Louis St. Laurent|st laurent|saint laurent","Alexander Mackenzie|mackenzie","R. B. Bennett|bennett","Arthur Meighen|meighen"],
  5:["John Abbott|abbott","John Thompson|thompson","Charles Tupper|tupper","Mackenzie Bowell|bowell"]
 },
 ask:{"trudeau":"Which Trudeau? Pierre or Justin"},
 no:{}},

{id:"australia-pms",d:"past",
 q:"Name an Australian prime minister",
 rule:"Everyone who has held the office",
 src:"Wikipedia: List of prime ministers of Australia",asOf:"2026-12",count:31,
 a:{
  1:["Anthony Albanese|albanese","Scott Morrison|morrison","John Howard|howard","Julia Gillard|gillard","Kevin Rudd|rudd"],
  2:["Bob Hawke|hawke","Robert Menzies|menzies","Paul Keating|keating","Malcolm Turnbull|turnbull","Tony Abbott|abbott","Gough Whitlam|whitlam","Harold Holt|holt"],
  3:["Malcolm Fraser|fraser","John Curtin|curtin","Edmund Barton|barton","Ben Chifley|chifley","Alfred Deakin|deakin","Billy Hughes|hughes|william hughes","John Gorton|gorton","William McMahon|mcmahon"],
  4:["Andrew Fisher|fisher","Joseph Lyons|lyons","Stanley Bruce|bruce","James Scullin|scullin","Chris Watson|watson","George Reid|reid"],
  5:["Joseph Cook|cook","Earle Page|page","Arthur Fadden|fadden","Frank Forde|forde","John McEwen|mcewen"]
 },
 ask:{"malcolm":"Which Malcolm? Fraser or Turnbull"},
 no:{}},

{id:"india-pms",d:"past",
 q:"Name a prime minister of India",
 rule:"Since 1947; acting Gulzarilal Nanda counts",
 src:"Wikipedia: List of prime ministers of India",asOf:"2026-12",count:15,
 a:{
  1:["Narendra Modi|modi","Jawaharlal Nehru|nehru"],
  2:["Indira Gandhi|indira","Rajiv Gandhi|rajiv","Manmohan Singh|manmohan","Atal Bihari Vajpayee|vajpayee"],
  3:["Lal Bahadur Shastri|shastri","Morarji Desai|desai","P. V. Narasimha Rao|rao|narasimha rao|pv narasimha rao","V. P. Singh|vp singh|vishwanath pratap singh"],
  4:["H. D. Deve Gowda|deve gowda|gowda","I. K. Gujral|gujral|inder kumar gujral","Charan Singh|chaudhary charan singh"],
  5:["Chandra Shekhar|chandrashekhar","Gulzarilal Nanda|nanda"]
 },
 ask:{"gandhi":"Which Gandhi? Indira or Rajiv","singh":"Which Singh? Manmohan, V. P. or Charan"},
 no:{"mahatma gandhi":"Mahatma Gandhi was never prime minister"}},

{id:"irish-taoisigh",d:"past",
 q:"Name an Irish Taoiseach",
 rule:"Holders of that title since 1937",
 src:"Wikipedia: Taoiseach",asOf:"2026-12",count:15,
 a:{
  1:["Micheal Martin|martin","Leo Varadkar|varadkar"],
  2:["Eamon de Valera|de valera","Bertie Ahern|ahern","Enda Kenny|kenny","Simon Harris|harris"],
  3:["Charles Haughey|haughey","Brian Cowen|cowen","Jack Lynch|lynch","Garret FitzGerald|fitzgerald"],
  4:["John Bruton|bruton","Albert Reynolds|reynolds","Sean Lemass|lemass"],
  5:["Liam Cosgrave|cosgrave","John A. Costello|costello"]
 },
 ask:{},
 no:{"michael collins":"Collins was never Taoiseach","mary robinson":"Robinson was president, not Taoiseach"}},

{id:"israel-pms",d:"past",
 q:"Name a prime minister of Israel",
 rule:"Holders from 1948 to 2026, not acting ones",
 src:"Wikipedia: Prime Minister of Israel",asOf:"2026-12",count:15,
 a:{
  1:["Benjamin Netanyahu|netanyahu","Golda Meir|meir|golda"],
  2:["David Ben-Gurion|ben gurion","Yitzhak Rabin|rabin","Ariel Sharon|sharon","Menachem Begin|begin"],
  3:["Shimon Peres|peres","Ehud Barak|barak","Ehud Olmert|olmert","Gadi Eisenkot|eisenkot|eizenkot|gadi eizenkot"],
  4:["Naftali Bennett|bennett","Yair Lapid|lapid","Yitzhak Shamir|shamir"],
  5:["Levi Eshkol|eshkol","Moshe Sharett|sharett"]
 },
 ask:{"ehud":"Which Ehud? Barak or Olmert","yitzhak":"Which Yitzhak? Rabin or Shamir"},
 no:{"moshe dayan":"Dayan was never prime minister","dayan":"Dayan was never prime minister"}},

{id:"south-africa-presidents",d:"past",
 q:"Name a president of South Africa since 1994",
 rule:"Including Motlanthe",
 src:"Wikipedia: President of South Africa",asOf:"2026-12",count:5,
 a:{
  1:["Nelson Mandela|mandela"],
  2:["Cyril Ramaphosa|ramaphosa"],
  3:["Jacob Zuma|zuma"],
  4:["Thabo Mbeki|mbeki"],
  5:["Kgalema Motlanthe|motlanthe"]
 },
 ask:{},
 no:{"de klerk":"De Klerk left the presidency in 1994","fw de klerk":"De Klerk left the presidency in 1994"}},

{id:"kenya-presidents",d:"past",
 q:"Name a president of Kenya",
 rule:"Since independence",
 src:"Wikipedia: President of Kenya",asOf:"2026-12",count:5,
 a:{
  1:["Jomo Kenyatta|jomo"],
  2:["William Ruto|ruto"],
  3:["Uhuru Kenyatta|uhuru"],
  4:["Daniel arap Moi|moi|daniel moi"],
  5:["Mwai Kibaki|kibaki"]
 },
 ask:{"kenyatta":"Which Kenyatta? Jomo or Uhuru"},
 no:{"raila odinga":"Odinga was never president","odinga":"Odinga was never president"}},

{id:"philippines-presidents",d:"past",
 q:"Name a president of the Philippines",
 rule:"Everyone who has held the office",
 src:"Wikipedia: List of presidents of the Philippines",asOf:"2026-12",count:17,
 a:{
  1:["Ferdinand Marcos|ferdinand marcos sr|marcos sr","Rodrigo Duterte|duterte","Bongbong Marcos|ferdinand marcos jr|marcos jr|bongbong"],
  2:["Corazon Aquino|cory aquino|cory","Benigno Aquino III|noynoy aquino|noynoy|pnoy|aquino iii|benigno aquino","Gloria Macapagal Arroyo|arroyo|gloria arroyo","Joseph Estrada|estrada|erap"],
  3:["Fidel Ramos|ramos","Emilio Aguinaldo|aguinaldo","Manuel Quezon|quezon","Ramon Magsaysay|magsaysay"],
  4:["Diosdado Macapagal|macapagal","Manuel Roxas|roxas","Sergio Osmena|osmena"],
  5:["Elpidio Quirino|quirino","Carlos Garcia|garcia","Jose P. Laurel|laurel"]
 },
 ask:{"marcos":"Which Marcos? Senior or Junior","aquino":"Which Aquino? Corazon or Benigno III"},
 no:{"jose rizal":"Rizal was never president","rizal":"Rizal was never president"}},

{id:"australia-colonies",d:"past",
 q:"Name a colony that federated to form Australia in 1901",
 rule:"The six colonies",
 src:"Wikipedia: Federation of Australia",asOf:"2026-12",count:6,
 a:{
  1:["New South Wales|nsw"],
  2:["Victoria"],
  3:["Queensland","South Australia"],
  4:["Western Australia"],
  5:["Tasmania"]
 },
 ask:{},
 no:{"northern territory":"The Northern Territory was not a colony then","new zealand":"New Zealand stayed out"}},

{id:"iroquois",d:"past",
 q:"Name a nation of the Iroquois (Haudenosaunee) Confederacy",
 rule:"The Six Nations",
 src:"Wikipedia: Haudenosaunee",asOf:"2026-12",count:6,
 a:{
  1:["Mohawk"],
  2:["Seneca"],
  3:["Oneida","Onondaga"],
  4:["Cayuga"],
  5:["Tuscarora"]
 },
 ask:{},
 no:{"cherokee":"The Cherokee were not members","huron":"The Huron were not members"}},

{id:"five-tribes",d:"past",
 q:"Name one of the Five Civilized Tribes",
 rule:"The historical term for five southeastern nations",
 src:"Wikipedia: Five Civilized Tribes",asOf:"2026-12",count:5,
 a:{
  1:["Cherokee"],
  2:["Seminole"],
  3:["Choctaw"],
  4:["Creek|muscogee|muskogee"],
  5:["Chickasaw"]
 },
 ask:{},
 no:{"apache":"The Apache are not one of the five","sioux":"The Sioux are not one of the five"}},

{id:"little-rock",d:"past",
 q:"Name one of the Little Rock Nine",
 rule:"The students of 1957",
 src:"Wikipedia: Little Rock Nine",asOf:"2026-12",count:9,
 a:{
  1:["Elizabeth Eckford|eckford"],
  2:["Ernest Green|green","Melba Pattillo Beals|melba pattillo|beals|pattillo","Minnijean Brown|brown|minnijean brown trickey"],
  3:["Terrence Roberts|roberts","Carlotta Walls LaNier|carlotta walls|walls|lanier"],
  4:["Jefferson Thomas|thomas","Gloria Ray Karlmark|gloria ray|ray|karlmark"],
  5:["Thelma Mothershed|mothershed|thelma mothershed wair"]
 },
 ask:{},
 no:{"ruby bridges":"Ruby Bridges integrated a New Orleans school","rosa parks":"Rosa Parks was not one of the students"}},

{id:"seven-sisters",d:"past",
 q:"Name one of the Seven Sisters colleges",
 rule:"The US women's colleges",
 src:"Wikipedia: Seven Sisters (colleges)",asOf:"2026-12",count:7,
 a:{
  1:["Vassar"],
  2:["Smith","Wellesley"],
  3:["Barnard","Bryn Mawr"],
  4:["Radcliffe"],
  5:["Mount Holyoke|mt holyoke"]
 },
 ask:{},
 no:{}},

{id:"colonial-colleges",d:"past",
 q:"Name one of the nine colonial colleges of America",
 rule:"Chartered before independence; old or modern names",
 src:"Wikipedia: Colonial colleges",asOf:"2026-12",count:9,
 a:{
  1:["Harvard"],
  2:["Yale","Princeton|college of new jersey","Columbia|kings college"],
  3:["University of Pennsylvania|penn|upenn|college of philadelphia","Dartmouth"],
  4:["Brown|college of rhode island","William and Mary|college of william and mary"],
  5:["Rutgers|queens college"]
 },
 ask:{},
 no:{"cornell":"Cornell was founded in 1865"}},

{id:"french-months",d:"past",
 q:"Name a month of the French Republican calendar",
 rule:"French names",
 src:"Wikipedia: French Republican calendar",asOf:"2026-12",count:12,
 a:{
  1:["Thermidor","Brumaire"],
  2:["Germinal","Fructidor","Vendemiaire"],
  3:["Floreal","Prairial","Messidor"],
  4:["Frimaire","Nivose"],
  5:["Pluviose","Ventose"]
 },
 ask:{},
 no:{}},

{ id:"open-ruled-by-britain", d:"past", open:true,
  q:"Name a country once ruled by Britain",
  rule:"Any part of it was ever ruled or held by England or Britain", src:"Wikipedia: List of countries that have gained independence from the United Kingdom", asOf:"2026-12",
  count:94,
  a:{
   1:["India","Australia","United States|usa|us|america|united states of america","Canada","New Zealand","South Africa","Ireland","Pakistan","Jamaica","Egypt","Kenya","Nigeria","Bangladesh","Sri Lanka|ceylon"],
   2:["Ghana","Singapore","Malaysia","Zimbabwe|rhodesia","Uganda","Israel","Iraq","Myanmar|burma","Barbados","Sudan","Fiji","Tanzania","Cyprus","Malta","China","Bahamas|the bahamas","Trinidad and Tobago|trinidad|tobago","Guyana","Jordan","Zambia","Cameroon","Somalia","United Arab Emirates|uae|emirates","Kuwait"],
   3:["Qatar","Yemen|aden","Palestine|state of palestine|west bank|gaza","Botswana","Malawi","Sierra Leone","Mauritius","Gambia|the gambia","Afghanistan","Belize","Antigua and Barbuda|antigua|barbuda","Grenada","Saint Lucia|st lucia","Papua New Guinea|png","Brunei|brunei darussalam","Maldives|the maldives","Bahrain","Oman","Lesotho","Eswatini|swaziland","Seychelles|the seychelles","Namibia","Samoa|western samoa"],
   4:["France","Spain","Germany","Greece","Dominica","Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines","South Sudan","Solomon Islands|solomons|the solomons","Vanuatu|new hebrides","Tonga","Kiribati|gilbert islands","Tuvalu|ellice islands","Nauru","Bhutan","Eritrea","Libya","Honduras","Nicaragua"],
   5:["Cuba","Philippines|phillipines|philipines","Indonesia","Suriname","Ethiopia","Iceland","Morocco","Senegal","Madagascar","Haiti","Argentina","Uruguay","Syria","Lebanon"]
  },
  ask:{},
  no:{"nepal":"Never ruled by Britain","thailand":"Never ruled by Britain"}},

{ id:"open-french-colony", d:"past", open:true,
  q:"Name a country that France once ruled",
  rule:"Any part of it, outside Europe, was a French colony, protectorate, mandate or under French control", src:"Wikipedia: French colonial empire", asOf:"2026-12",
  count:42,
  a:{
   1:["Algeria","Vietnam|viet nam","Canada","Haiti","Morocco","Senegal"],
   2:["Madagascar","Tunisia","Cambodia","United States|usa|us|america|united states of america","Mali","Ivory Coast|cote divoire","Cameroon","Laos","Lebanon","Syria","Niger"],
   3:["Chad","Guinea","Burkina Faso","Benin","Togo","Mauritania","Gabon","Republic of the Congo|republic of congo|congo brazzaville|congo republic","Central African Republic|car","India"],
   4:["Djibouti","Mauritius","Seychelles|the seychelles","Comoros|the comoros","Vanuatu|new hebrides","Saint Lucia|st lucia","Grenada","Dominica","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines"],
   5:["Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Trinidad and Tobago|trinidad|tobago","Brazil","Egypt","Mexico","Libya"]
  },
  ask:{"congo":"Which Congo? DR Congo or the Republic of the Congo"},
  no:{"belgium":"That is in Europe or was a Belgian colony","dr congo":"That is in Europe or was a Belgian colony","democratic republic of the congo":"That is in Europe or was a Belgian colony"}},

{ id:"open-spain-portugal", d:"past", open:true,
  q:"Name a country once ruled by Spain or Portugal",
  rule:"Any part of it, outside Europe, was held by Spain or Portugal", src:"Wikipedia: Spanish Empire; Portuguese Empire", asOf:"2026-12",
  count:63,
  a:{
   1:["Mexico","Brazil","Argentina","Peru","Colombia","Cuba","Chile","Philippines|phillipines|philipines","Venezuela"],
   2:["Angola","Mozambique","Ecuador","Bolivia","Guatemala","United States|usa|us|america|united states of america","Panama","Costa Rica","Honduras","Uruguay","Paraguay","Dominican Republic|dominican rep","Nicaragua","El Salvador","India","Cape Verde|cabo verde"],
   3:["Jamaica","East Timor|timor leste|timor","China","Equatorial Guinea","Guinea-Bissau|guinea bissau","Sao Tome and Principe|sao tome|sao tome e principe","Morocco","Western Sahara|sahrawi republic","Haiti","Trinidad and Tobago|trinidad|tobago","Malaysia","Indonesia","Sri Lanka|ceylon","Belize","Kenya","Tanzania"],
   4:["Ghana","Oman","Algeria","Tunisia","Libya","Benin","Bahamas|the bahamas","Taiwan|formosa","Iran|persia","Bahrain","Mauritania","United Arab Emirates|uae|emirates","Palau"],
   5:["Micronesia|federated states of micronesia","Marshall Islands|marshalls","Canada","Bangladesh","Myanmar|burma","Yemen|aden","Somalia","Qatar","Puerto Rico"]
  },
  ask:{},
  no:{"netherlands":"Only rule outside Europe counts","belgium":"Only rule outside Europe counts","italy":"Only rule outside Europe counts"}},

{ id:"open-new-since-1945", d:"past", open:true,
  q:"Name a country that became independent after World War II",
  rule:"Became independent, or was newly formed or restored as a state, from 1945 onwards", src:"Wikipedia: List of sovereign states by date of formation", asOf:"2026-12",
  count:132,
  a:{
   1:["India","Pakistan","Israel","Bangladesh","Jamaica","Kenya","Nigeria","South Sudan","Ukraine","Ghana","Singapore","Algeria","Vietnam|viet nam","Croatia","South Korea|republic of korea","North Korea|dprk","Indonesia","Philippines|phillipines|philipines","Zimbabwe|rhodesia","Sri Lanka|ceylon"],
   2:["Malaysia","Jordan","Morocco","Sudan","Uganda","Tanzania","Zambia","Angola","Mozambique","Serbia","Kosovo","East Timor|timor leste|timor","Slovakia","Czech Republic|czechia","Slovenia","Lithuania","Latvia","Estonia","Kazakhstan","Georgia","Belarus|byelorussia","Germany","Russia|russian federation|soviet union","Myanmar|burma","Barbados","Cyprus","Malta","Libya","Tunisia","Somalia","Senegal","Mali","Cameroon"],
   3:["DR Congo|democratic republic of the congo|democratic republic of congo|drc|dr of congo|zaire|congo kinshasa","Namibia","Botswana","Ivory Coast|cote divoire","Madagascar","Cambodia","Laos","Qatar","United Arab Emirates|uae|emirates","Kuwait","Fiji","Bahamas|the bahamas","Trinidad and Tobago|trinidad|tobago","Bosnia and Herzegovina|bosnia|bosnia herzegovina|herzegovina","Montenegro","North Macedonia|macedonia","Armenia","Azerbaijan","Uzbekistan","Syria","Lebanon","Palestine|state of palestine|west bank|gaza","Eritrea","Rwanda","Niger","Chad","Gambia|the gambia","Sierra Leone","Malawi","Guyana","Belize","Austria","Bahrain"],
   4:["Maldives|the maldives","Mauritius","Seychelles|the seychelles","Guinea","Benin","Togo","Burkina Faso","Gabon","Republic of the Congo|republic of congo|congo brazzaville|congo republic","Central African Republic|car","Mauritania","Burundi","Lesotho","Eswatini|swaziland","Yemen|aden","Moldova|moldavia","Turkmenistan","Tajikistan","Kyrgyzstan|kyrgyz republic|kirghizia","Mongolia","Papua New Guinea|png","Samoa|western samoa","Saint Lucia|st lucia","Grenada","Brunei|brunei darussalam","Cape Verde|cabo verde"],
   5:["Guinea-Bissau|guinea bissau","Equatorial Guinea","Sao Tome and Principe|sao tome|sao tome e principe","Comoros|the comoros","Djibouti","Suriname","Antigua and Barbuda|antigua|barbuda","Dominica","Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines","Solomon Islands|solomons|the solomons","Vanuatu|new hebrides","Tonga","Kiribati|gilbert islands","Tuvalu|ellice islands","Nauru","Marshall Islands|marshalls","Micronesia|federated states of micronesia","Palau","Taiwan|formosa"]
  },
  ask:{"congo":"Which Congo? DR Congo or the Republic of the Congo","korea":"Which Korea? North or South"},
  no:{"egypt":"It was already independent before 1945","south africa":"It was already independent before 1945","iraq":"It was already independent before 1945","ireland":"It was already independent before 1945","iceland":"It was already independent before 1945","saudi arabia":"It was already independent before 1945","oman":"It was already independent before 1945"}},

{ id:"open-africa-ruled", d:"past", open:true,
  q:"Name an African country once ruled by Europeans",
  rule:"African countries where all or part was under European rule", src:"Wikipedia: Colonisation of Africa", asOf:"2026-12",
  count:54,
  a:{
   1:["South Africa","Egypt","Kenya","Nigeria","Algeria","Morocco","Ghana","Libya"],
   2:["Zimbabwe|rhodesia","DR Congo|democratic republic of the congo|democratic republic of congo|drc|dr of congo|zaire|congo kinshasa","Sudan","Tanzania","Uganda","Tunisia","Madagascar","Angola","Mozambique","Senegal","Namibia","Somalia","Zambia","Cameroon"],
   3:["Ethiopia","Mali","Ivory Coast|cote divoire","Botswana","Rwanda","Sierra Leone","Gambia|the gambia","Niger","Chad","South Sudan","Malawi","Guinea","Republic of the Congo|republic of congo|congo brazzaville|congo republic"],
   4:["Eritrea","Benin","Togo","Gabon","Burkina Faso","Burundi","Mauritania","Lesotho","Eswatini|swaziland","Mauritius","Cape Verde|cabo verde"],
   5:["Seychelles|the seychelles","Central African Republic|car","Djibouti","Equatorial Guinea","Guinea-Bissau|guinea bissau","Comoros|the comoros","Sao Tome and Principe|sao tome|sao tome e principe","Western Sahara|sahrawi republic"]
  },
  ask:{"congo":"Which Congo? DR Congo or the Republic of the Congo"},
  no:{"liberia":"Liberia was never a European colony"}},

{ id:"open-roman-lands", d:"past", open:true,
  q:"Name a modern country that was part of the Roman Empire",
  rule:"Any part of its present land was ruled or held by ancient Rome", src:"Wikipedia: Roman Empire", asOf:"2026-12",
  count:52,
  a:{
   1:["Italy","Greece","France","Spain","Egypt","United Kingdom|uk|britain|great britain|england|scotland|wales","Turkey|turkiye","Israel"],
   2:["Germany","Portugal","Libya","Tunisia","Switzerland","Austria","Romania","Algeria","Morocco","Syria","Belgium","Croatia","Bulgaria"],
   3:["Netherlands|holland","Lebanon","Jordan","Iraq","Cyprus","Malta","Albania","Serbia","Hungary","Palestine|state of palestine|west bank|gaza","Vatican City|vatican|holy see","Luxembourg","Slovenia"],
   4:["Bosnia and Herzegovina|bosnia|bosnia herzegovina|herzegovina","North Macedonia|macedonia","Montenegro","Armenia","Saudi Arabia","San Marino","Monaco","Andorra","Kosovo","Georgia"],
   5:["Azerbaijan","Sudan","Liechtenstein|lichtenstein","Slovakia","Moldova|moldavia","Ukraine","Iran|persia","Kuwait"]
  },
  ask:{},
  no:{"ireland":"Rome never ruled there","sweden":"Rome never ruled there","norway":"Rome never ruled there"}},

{ id:"open-americas-colony", d:"past", open:true,
  q:"Name a country in the Americas that Europeans once ruled",
  rule:"Countries of North, Central and South America and the Caribbean, plus Puerto Rico", src:"Wikipedia: European colonization of the Americas", asOf:"2026-12",
  count:36,
  a:{
   1:["United States|usa|us|america|united states of america","Canada","Mexico","Brazil","Jamaica"],
   2:["Argentina","Cuba","Peru","Colombia","Chile","Venezuela","Haiti","Bahamas|the bahamas","Barbados"],
   3:["Ecuador","Dominican Republic|dominican rep","Bolivia","Panama","Guatemala","Costa Rica","Uruguay","Paraguay","Honduras"],
   4:["Puerto Rico","Trinidad and Tobago|trinidad|tobago","Nicaragua","El Salvador","Guyana","Belize","Saint Lucia|st lucia","Grenada"],
   5:["Suriname","Antigua and Barbuda|antigua|barbuda","Dominica","Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines"]
  },
  ask:{},
  no:{}},

{ id:"open-egypt-god", d:"past", open:true,
  q:"Name an ancient Egyptian god or goddess",
  rule:"Any deity or sacred creature worshipped in ancient Egyptian religion", src:"Wikipedia: List of Egyptian deities", asOf:"2026-12",
  count:113,
  a:{
   1:["Ra|re","Anubis","Osiris","Isis","Horus","Set|seth","Bastet|bast","Thoth","Amun|amon|amen|amun ra|amun re|amen ra","Hathor","Sobek","Sekhmet","Ptah","Aten|aton","Nut","Ammit|ammut|ammet","Geb|seb"],
   2:["Maat","Khonsu|khons|chons","Nephthys","Apep|apophis","Atum|atem","Shu","Tefnut","Khepri|khepera","Khnum","Bes","Taweret|tawaret|taurt|tauret","Mut","Neith","Wadjet|uadjet|wadjit","Serqet|selket|serket","Hapi|hapy","Imhotep","Montu|monthu|mentu","Min","Seshat","Nekhbet","Heka","Nefertem|nefertum","Sokar|seker","Wepwawet|upuaut","Heket|heqet","Medjed","Apis|apis bull"],
   3:["Serapis","Nun|nu","Meskhenet","Renenutet|renenet","Anhur|onuris","Satet|satis","Anuket|anukis","Anput","Kebechet|qebhet|kebehwet","Mafdet","Babi|baba","Shezmu|shesmu","Menhit","Pakhet|pachet","Tatenen","Naunet","Kek|kuk","Kauket","Heh|huh","Hauhet","Amaunet|amunet","Anat","Astarte","Qetesh|qadesh","Reshep|resheph","Dedun|dedwen","Imsety|imset","Duamutef"],
   4:["Qebehsenuef","Hu","Sia","Aker","Ash","Andjety|anedjti","Banebdjedet|banebdjed","Hatmehit","Iah|yah","Khentiamentiu","Nehebkau","Raettawy|raet","Renpet","Shai","Sopdet|sothis","Sopdu|soped","Tayet|tait","Unut|wenet","Wosret|wosyet","Mnevis","Buchis","Iusaaset|iusaas","Nebethetepet"],
   5:["Tenenet|tjenenyet","Iunit|junit","Hesat","Bat","Mehit","Mehen","Meretseger","Nemty|anti","Kherty","Ha","Heryshaf|harsaphes","Amheh|am heh","Sebiumeker","Apedemak","Mandulis","Weneg","Sah"]
  },
  ask:{},
  no:{"cleopatra":"Cleopatra was a ruler, not a god","tutankhamun":"Tutankhamun was a pharaoh, not a god","zeus":"Zeus is Greek"}},

{ id:"open-first-lady", d:"past", open:true,
  q:"Name a US first lady or wife of a president",
  rule:"Any wife of a US president, or a woman who served as White House hostess", src:"Wikipedia: First Lady of the United States", asOf:"2026-12",
  count:62,
  a:{
   1:["Michelle Obama|michelle","Melania Trump|melania","Jill Biden|jill","Hillary Clinton|hillary|hilary clinton|hillary rodham clinton","Jackie Kennedy|jackie|jacqueline kennedy|jackie onassis|jackie o","Eleanor Roosevelt|eleanor","Martha Washington","Mary Todd Lincoln|mary todd|mary lincoln","Laura Bush|laura"],
   2:["Abigail Adams|abigail","Barbara Bush|barbara","Nancy Reagan|nancy","Dolley Madison|dolly madison|dolley|dolly","Betty Ford|betty","Rosalynn Carter|rosalynn|rosalyn carter","Lady Bird Johnson|lady bird|claudia johnson","Pat Nixon|patricia nixon","Ivana Trump|ivana","Bess Truman|bess","Mamie Eisenhower|mamie","Edith Wilson|edith bolling wilson","Marla Maples|marla","Martha Jefferson","Julia Grant","Louisa Adams|louisa"],
   3:["Elizabeth Monroe","Grace Coolidge","Lou Hoover|lou henry hoover","Florence Harding","Frances Cleveland","Helen Taft|nellie taft","Edith Roosevelt","Ida McKinley","Sarah Polk","Jane Wyman","Rachel Jackson","Julia Tyler","Anna Harrison","Letitia Tyler","Margaret Taylor|peggy taylor"],
   4:["Abigail Fillmore","Jane Pierce","Eliza Johnson","Lucy Hayes|lucy webb hayes","Lucretia Garfield","Caroline Harrison","Ellen Wilson","Harriet Lane","Hannah Van Buren","Ellen Arthur|nell arthur","Mary Harrison|mary dimmick|mary dimmick harrison","Alice Lee Roosevelt|alice roosevelt|alice lee","Caroline Fillmore|caroline mcintosh fillmore"],
   5:["Neilia Biden|neilia hunter biden","Martha Randolph|patsy jefferson|martha jefferson randolph","Angelica Van Buren","Emily Donelson","Sarah Yorke Jackson","Rose Cleveland","Mary McElroy|mary arthur mcelroy","Priscilla Tyler|priscilla cooper tyler","Jane Irwin Harrison|jane harrison"]
  },
  ask:{"edith":"Which Edith? Wilson or Roosevelt"},
  no:{}},

{ id:"open-pres-first-name", d:"past", open:true,
  q:"Name a first name of a US president or vice president",
  rule:"First names or everyday names, including birth first names such as Hiram (Grant)", src:"Wikipedia: Lists of US presidents and vice presidents", asOf:"2026-12",
  count:54,
  a:{
   1:["George","John","Joe|joseph","Donald","Barack","Abraham|abe","Bill|william|will","Thomas|tom"],
   2:["James|jimmy|jim","Ronald|ron","Richard","Andrew|andy","Franklin","Kamala","Theodore|teddy","Harry","Benjamin|ben","Mike|michael","Woodrow","Al|albert","Gerald|jerry","Dwight"],
   3:["Lyndon","Martin","Herbert","JD|j d","Ulysses","Calvin|cal","Grover","Warren","Henry","Zachary","Chester","Millard","Rutherford"],
   4:["Dan|daniel","Aaron","Charles|charlie","Walter|fritz","Nelson","Hubert","Spiro","Elbridge","Hannibal","Schuyler","Adlai"],
   5:["Levi","Garret","Alben","Hiram","David","Stephen","Leslie","Danforth"]
  },
  ask:{},
  no:{}},

{ id:"open-monarch-1066", d:"past", open:true,
  q:"Name an English or British king or queen since 1066",
  rule:"Say which one, such as Henry VIII; Matilda, Jane and Philip count", src:"royal.uk: Kings and Queens", asOf:"2026-12",
  count:45,
  a:{
   1:["Henry VIII|Henry 8|Henry the eighth","Elizabeth II|Elizabeth 2|Elizabeth the second|queen elizabeth ii","Queen Victoria|victoria","Elizabeth I|Elizabeth 1|Elizabeth the first","Charles III|Charles 3|Charles the third|king charles|king charles iii","William the Conqueror|william i|william 1|william the first","George VI|George 6|George the sixth"],
   2:["Richard the Lionheart|richard i|richard 1|richard the first|richard lionheart","Charles I|Charles 1|Charles the first","Henry VII|Henry 7|Henry the seventh","King John|john|john i","Charles II|Charles 2|Charles the second","James I|James 1|James the first|james vi|james 6|james vi and i","Mary I|mary 1|mary the first|mary tudor","Richard III|Richard 3|Richard the third","George III|George 3|George the third","Edward VI|Edward 6|Edward the sixth","Queen Anne|anne"],
   3:["Henry V|Henry 5|Henry the fifth","George V|George 5|George the fifth","Edward VIII|Edward 8|Edward the eighth","George I|George 1|George the first","Edward I|Edward 1|Edward the first|edward longshanks","Edward VII|Edward 7|Edward the seventh","Henry II|Henry 2|Henry the second","King Stephen|stephen","Edward III|Edward 3|Edward the third","George II|George 2|George the second","George IV|George 4|George the fourth"],
   4:["James II|James 2|James the second|james vii|james 7","Lady Jane Grey|jane|queen jane|jane grey","William III|William 3|William the third|william of orange","Henry VI|Henry 6|Henry the sixth","Henry I|Henry 1|Henry the first","Edward II|Edward 2|Edward the second","Richard II|Richard 2|Richard the second","William II|William 2|William the second|william rufus","William IV|William 4|William the fourth"],
   5:["Mary II|Mary 2|Mary the second","Henry III|Henry 3|Henry the third","Henry IV|Henry 4|Henry the fourth","Edward IV|Edward 4|Edward the fourth","Edward V|Edward 5|Edward the fifth","Empress Matilda|matilda|maud|empress maud","Philip of Spain|philip|philip ii|king philip|philip ii of spain"]
  },
  ask:{"henry":"Which Henry? Add the number","edward":"Which Edward? Add the number","george":"Which George? Add the number","william":"Which William? Add the number","richard":"Which Richard? Add the number","james":"Which James? Add the number","charles":"Which Charles? Add the number","elizabeth":"Which Elizabeth? Add the number","mary":"Which Mary? Add the number"},
  no:{"mary queen of scots":"She ruled Scotland, not England","oliver cromwell":"Cromwell was Lord Protector, not a king","cromwell":"Cromwell was Lord Protector, not a king","alfred the great":"Alfred ruled before 1066"}},

{ id:"open-later-state", d:"past", open:true,
  q:"Name a US state that was not one of the original 13",
  rule:"States that joined after the first thirteen", src:"Wikipedia: List of US states by date of admission to the Union", asOf:"2026-12",
  count:37,
  a:{
   1:["Texas","California","Florida","Hawaii","Alaska","Ohio"],
   2:["Washington","Arizona","Nevada","Colorado","Michigan","Illinois","Tennessee","Alabama","Kentucky"],
   3:["Louisiana","Oregon","Utah","Mississippi","Indiana","Minnesota","Kansas","Missouri","Wisconsin"],
   4:["New Mexico","Oklahoma","Montana","Maine","Iowa","Arkansas","Idaho"],
   5:["Vermont","Nebraska","Wyoming","North Dakota","South Dakota","West Virginia"]
  },
  ask:{},
  no:{"new york":"That was one of the original 13","virginia":"That was one of the original 13","georgia":"That was one of the original 13","massachusetts":"That was one of the original 13","pennsylvania":"That was one of the original 13","delaware":"That was one of the original 13","new jersey":"That was one of the original 13","connecticut":"That was one of the original 13","maryland":"That was one of the original 13","south carolina":"That was one of the original 13","north carolina":"That was one of the original 13","new hampshire":"That was one of the original 13","rhode island":"That was one of the original 13"}},

{ id:"open-olympic-year", d:"past", open:true,
  q:"Name a year the Olympic Games were held",
  rule:"Any Summer or Winter Games from 1896 to 2026, including 1906; 2021 counts for Tokyo 2020", src:"Wikipedia: List of Olympic Games host cities", asOf:"2026-12",
  count:40,
  a:{
   1:["2024","2012","2000","1996","2004","2008"],
   2:["2016","2020|2021","1936","1948","1992","1980","1984","1988","1896","1964"],
   3:["1972","1976","1968","1960","1952","1956","1932","1928","1924","1920"],
   4:["1912","1900","1908","1904","2022","2018","2014","2010"],
   5:["2006","2002","1998","1994","2026","1906"]
  },
  ask:{},
  no:{"1916":"Those Games were cancelled","1940":"Those Games were cancelled","1944":"Those Games were cancelled"}},

{ id:"open-monarchy-now", d:"past", open:true,
  q:"Name a country that has a king, queen or other monarch today",
  rule:"Countries with a monarch as head of state, as of now", src:"Wikipedia: List of current monarchs of sovereign states", asOf:"2026-12",
  count:43,
  a:{
   1:["United Kingdom|uk|britain|great britain|england|scotland|wales","Spain","Japan","Saudi Arabia","Australia","Canada"],
   2:["Netherlands|holland","Sweden","Denmark","Norway","Belgium","Thailand|siam","New Zealand","Morocco","Jordan","Monaco","Qatar"],
   3:["Jamaica","Vatican City|vatican|holy see","Luxembourg","Kuwait","United Arab Emirates|uae|emirates","Oman","Bahrain","Brunei|brunei darussalam","Cambodia","Malaysia","Liechtenstein|lichtenstein"],
   4:["Bhutan","Tonga","Bahamas|the bahamas","Eswatini|swaziland","Lesotho","Papua New Guinea|png","Andorra","Belize","Grenada"],
   5:["Saint Lucia|st lucia","Antigua and Barbuda|antigua|barbuda","Solomon Islands|solomons|the solomons","Tuvalu|ellice islands","Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines"]
  },
  ask:{},
  no:{"france":"No monarch there today","germany":"No monarch there today","italy":"No monarch there today","greece":"No monarch there today","nepal":"No monarch there today","barbados":"No monarch there today","russia":"No monarch there today","china":"No monarch there today"}},

{ id:"open-election-year", d:"past", open:true,
  q:"Name a year with a US presidential election",
  rule:"Any year a presidential election was held, from 1788 to 2024", src:"Wikipedia: List of US presidential elections", asOf:"2026-12",
  count:60,
  a:{
   1:["2024","2020","2016","2008","2012","2000","2004","1860","1960"],
   2:["1996","1992","1980","1932","1864","1984","1788|1789","1964","1968","1940","1944","1976","1948","1972","1952"],
   3:["1988","1912","1928","1936","1916","1800","1876","1956","1920","1792","1828","1868","1896","1796","1804"],
   4:["1924","1900","1908","1812","1872","1904","1832","1840","1856","1808","1824","1848"],
   5:["1880","1884","1892","1888","1816","1820","1836","1844","1852"]
  },
  ask:{},
  no:{}},

{ id:"open-commonwealth", d:"past", open:true,
  q:"Name a country in the Commonwealth today",
  rule:"The members of the Commonwealth of Nations, as of now", src:"thecommonwealth.org: Member countries", asOf:"2026-12",
  count:56,
  a:{
   1:["Australia","Canada","India","United Kingdom|uk|britain|great britain|england|scotland|wales","New Zealand","South Africa","Jamaica","Nigeria"],
   2:["Pakistan","Kenya","Bangladesh","Sri Lanka|ceylon","Ghana","Singapore","Malaysia","Barbados","Bahamas|the bahamas","Cyprus","Malta","Uganda","Tanzania","Trinidad and Tobago|trinidad|tobago"],
   3:["Fiji","Zambia","Guyana","Malawi","Botswana","Namibia","Mauritius","Belize","Papua New Guinea|png","Samoa|western samoa","Tonga","Cameroon","Rwanda","Sierra Leone"],
   4:["Antigua and Barbuda|antigua|barbuda","Grenada","Saint Lucia|st lucia","Dominica","Lesotho","Eswatini|swaziland","Seychelles|the seychelles","Maldives|the maldives","Gambia|the gambia","Mozambique","Saint Kitts and Nevis|st kitts and nevis|saint kitts|st kitts|nevis|st christopher and nevis","Saint Vincent and the Grenadines|st vincent and the grenadines|saint vincent|st vincent|grenadines"],
   5:["Brunei|brunei darussalam","Vanuatu|new hebrides","Solomon Islands|solomons|the solomons","Kiribati|gilbert islands","Tuvalu|ellice islands","Nauru","Gabon","Togo"]
  },
  ask:{},
  no:{"ireland":"Not a Commonwealth member today","zimbabwe":"Not a Commonwealth member today","united states":"Not a Commonwealth member today","hong kong":"Not a Commonwealth member today"}},

{ id:"open-olympic-host-country", d:"past", open:true,
  q:"Name a country that has hosted the Olympic Games",
  rule:"Has held a Summer or Winter Games, by present-day country", src:"Wikipedia: List of Olympic Games host cities", asOf:"2026-12",
  count:23,
  a:{
   1:["United States|usa|us|america|united states of america","France","United Kingdom|uk|britain|great britain|england|scotland|wales"],
   2:["China","Japan","Brazil","Greece","Australia","Italy"],
   3:["Germany","Canada","Russia|russian federation|ussr|soviet union","Spain","South Korea|republic of korea|korea","Mexico"],
   4:["Switzerland","Norway","Sweden","Belgium","Netherlands|holland"],
   5:["Finland","Austria","Bosnia and Herzegovina|bosnia|bosnia herzegovina|herzegovina|yugoslavia"]
  },
  ask:{},
  no:{}},

{ id:"open-nato", d:"past", open:true,
  q:"Name a country in NATO today",
  rule:"The 32 members of NATO, as of now", src:"nato.int: NATO member countries", asOf:"2026-12",
  count:32,
  a:{
   1:["United States|usa|us|america|united states of america","United Kingdom|uk|britain|great britain|england|scotland|wales","France","Germany","Canada"],
   2:["Italy","Turkey|turkiye","Spain","Poland","Norway","Netherlands|holland","Belgium","Greece"],
   3:["Denmark","Sweden","Finland","Portugal","Iceland","Romania","Hungary","Czech Republic|czechia"],
   4:["Estonia","Latvia","Lithuania","Bulgaria","Luxembourg","Croatia"],
   5:["Slovakia","Slovenia","Albania","Montenegro","North Macedonia|macedonia"]
  },
  ask:{},
  no:{"russia":"Not a NATO member","ukraine":"Not a NATO member","ireland":"Not a NATO member","switzerland":"Not a NATO member","austria":"Not a NATO member"}},

{ id:"open-eu-ever", d:"past", open:true,
  q:"Name a country that is or was in the European Union",
  rule:"The 27 members today, plus the United Kingdom", src:"european-union.europa.eu: EU countries", asOf:"2026-12",
  count:28,
  a:{
   1:["France","Germany","Italy","Spain"],
   2:["United Kingdom|uk|britain|great britain|england|scotland|wales","Ireland","Netherlands|holland","Belgium","Greece","Portugal","Poland"],
   3:["Sweden","Austria","Denmark","Finland","Czech Republic|czechia","Hungary","Romania"],
   4:["Bulgaria","Croatia","Luxembourg","Slovakia","Slovenia","Estonia"],
   5:["Latvia","Lithuania","Malta","Cyprus"]
  },
  ask:{},
  no:{"norway":"It has never been a member","switzerland":"It has never been a member","iceland":"It has never been a member","ukraine":"It has never been a member","turkey":"It has never been a member"}},

{ id:"open-month-day", d:"past", open:true,
  q:"Name a day of the week or a month of the year",
  rule:"Any of the 7 days or 12 months of the English calendar", src:"Gregorian calendar", asOf:"2026-12",
  count:19,
  a:{
   1:["Monday","January","Friday","December"],
   2:["Saturday","Sunday","March","July","June"],
   3:["May","April","August","October","September"],
   4:["Tuesday","November","February"],
   5:["Wednesday","Thursday"]
  },
  ask:{},
  no:{}}
]);
