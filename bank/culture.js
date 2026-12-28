window.BANK=(window.BANK||[]).concat([
{ id:"shakespeare", d:"culture",
  q:"Name a play by Shakespeare",
  rule:"First Folio plus Pericles and The Two Noble Kinsmen; multi-part Henrys count once", src:"Wikipedia: Shakespeare's plays", asOf:"2026-12",
  count:35,
  a:{
    1:["Hamlet","Romeo and Juliet|romeo|romeo juliet","Macbeth|the scottish play","A Midsummer Night's Dream|midsummer nights dream|a midsummer nights dream","Othello"],
    2:["King Lear|lear","Julius Caesar|caesar","Twelfth Night|12th night|twelfth night or what you will","The Tempest","The Merchant of Venice|merchant of venice","Much Ado About Nothing|much ado","The Taming of the Shrew|taming of shrew","As You Like It","Henry V|henry 5|henry the fifth"],
    3:["Richard III|richard 3|richard the third","Antony and Cleopatra|anthony and cleopatra|antony cleopatra","The Comedy of Errors|comedy of errors|a comedy of errors","The Winter's Tale|winters tale|a winters tale","The Merry Wives of Windsor|merry wives of windsor|merry wives","Measure for Measure","The Two Gentlemen of Verona|two gentlemen of verona|2 gentlemen of verona|two gentlemen","Henry IV|henry 4|henry the fourth|henry iv part 1|henry iv part 2|henry iv part one|henry iv part two|henry iv part i|henry iv part ii|henry 4 part 1|henry 4 part 2","All's Well That Ends Well|alls well|all is well that ends well"],
    4:["Richard II|richard 2|richard the second","Titus Andronicus|titus","Coriolanus","Love's Labour's Lost|loves labors lost|love labours lost|love labors lost","Henry VI|henry 6|henry the sixth|henry vi part 1|henry vi part 2|henry vi part 3|henry vi part one|henry vi part two|henry vi part three|henry vi part i|henry vi part ii|henry vi part iii","Henry VIII|henry 8|henry the eighth|all is true","Troilus and Cressida|troilus cressida"],
    5:["King John","Cymbeline","Timon of Athens|timon","Pericles|pericles prince of tyre","The Two Noble Kinsmen|two noble kinsmen|2 noble kinsmen|noble kinsmen"]
  },
  ask:{ "henry":"Which Henry? IV, V, VI or VIII", "richard":"Which Richard? II or III" },
  no:{ "edward iii":"Not in the First Folio, and not one of the two extra plays counted here", "cardenio":"Cardenio is a lost play" } },

{ id:"dickens", d:"culture",
  q:"Name a novel by Charles Dickens",
  rule:"His 15 novels; novellas and short stories do not count", src:"Wikipedia: Charles Dickens", asOf:"2026-12",
  count:15,
  a:{
    1:["Oliver Twist","Great Expectations"],
    2:["David Copperfield|copperfield","A Tale of Two Cities|tale of two cities|a tale of 2 cities|tale of 2 cities","Bleak House","Nicholas Nickleby|nickleby|the life and adventures of nicholas nickleby"],
    3:["Hard Times","Little Dorrit","The Pickwick Papers|pickwick papers|pickwick|the posthumous papers of the pickwick club","The Old Curiosity Shop|old curiosity shop|curiosity shop"],
    4:["Our Mutual Friend","Martin Chuzzlewit|chuzzlewit|the life and adventures of martin chuzzlewit","The Mystery of Edwin Drood|mystery of edwin drood|edwin drood|drood"],
    5:["Barnaby Rudge","Dombey and Son|dombey|dombey son"]
  },
  ask:{},
  no:{ "a christmas carol":"A Christmas Carol is a novella", "christmas carol":"A Christmas Carol is a novella", "chimes":"The Chimes is a novella", "cricket on the hearth":"The Cricket on the Hearth is a novella", "sketches by boz":"Sketches by Boz is a collection of short pieces", "no thoroughfare":"No Thoroughfare is a shorter work written with Wilkie Collins" } },

{ id:"beatles", d:"culture",
  q:"Name a Beatles album",
  rule:"Core catalogue: the 12 UK studio albums plus Magical Mystery Tour", src:"The Beatles core catalogue (2009 remasters)", asOf:"2026-12",
  count:13,
  a:{
    1:["Abbey Road","Sgt. Pepper's Lonely Hearts Club Band|sgt pepper|sgt peppers|sergeant pepper|sergeant peppers|sergeant peppers lonely hearts club band|sgt peppers lonely hearts club"],
    2:["The Beatles|white album|the white album","Revolver","Let It Be"],
    3:["Help!","Rubber Soul","A Hard Day's Night|hard days night"],
    4:["Please Please Me","Yellow Submarine","Magical Mystery Tour|magical mystery"],
    5:["With the Beatles","Beatles for Sale"]
  },
  ask:{},
  no:{ "past masters":"Past Masters is a compilation", "1":"1 is a compilation", "hey jude":"Hey Jude is a compilation or a single, not a core album", "anthology":"Anthology is a compilation" } },

{ id:"bond", d:"culture",
  q:"Name a James Bond film",
  rule:"Eon Productions films released so far", src:"Wikipedia: List of James Bond films", asOf:"2026-12",
  count:25,
  a:{
    1:["Goldfinger","Skyfall","Casino Royale","Dr. No|doctor no"],
    2:["From Russia with Love","GoldenEye|golden eye","Spectre","No Time to Die","The Spy Who Loved Me|spy who loved me","Live and Let Die"],
    3:["Moonraker","Thunderball","Die Another Day","Quantum of Solace","The Man with the Golden Gun|man with the golden gun","Diamonds Are Forever"],
    4:["You Only Live Twice","Octopussy","Tomorrow Never Dies","The World Is Not Enough|world is not enough","For Your Eyes Only"],
    5:["On Her Majesty's Secret Service|ohmss","A View to a Kill|view to a kill","Licence to Kill|license to kill","The Living Daylights|living daylights"]
  },
  ask:{},
  no:{ "never say never again":"Never Say Never Again was not made by Eon" } },

{ id:"pixar", d:"culture",
  q:"Name a Pixar film",
  rule:"Pixar feature films released in cinemas or on Disney+", src:"Wikipedia: List of Pixar films", asOf:"2026-12",
  count:31,
  a:{
    1:["Toy Story|toy story 1|toy story one","Finding Nemo|nemo","Monsters, Inc.|monsters incorporated","Up","Cars|cars 1|cars one"],
    2:["The Incredibles|incredibles|incredibles 1","Inside Out|inside out 1","WALL-E","Ratatouille","Coco","Toy Story 2|toy story two|toy story ii","Toy Story 3|toy story three|toy story iii","A Bug's Life|bugs life|a bugs life 1"],
    3:["Brave","Monsters University|monsters uni","Finding Dory|dory","Inside Out 2|inside out two|inside out ii","Toy Story 4|toy story four|toy story iv","Soul","Cars 2|cars two|cars ii","Incredibles 2|the incredibles 2|incredibles two|incredibles ii"],
    4:["Luca","Turning Red","Elemental","Toy Story 5|toy story five|toy story v","Onward","Cars 3|cars three|cars iii","Lightyear|buzz lightyear|light year"],
    5:["The Good Dinosaur|good dinosaur","Elio","Hoppers"]
  },
  ask:{},
  no:{ "gatto":"Gatto is not out until 2027", "incredibles 3":"Incredibles 3 is not out yet", "coco 2":"Coco 2 is not out yet" } },

{ id:"tolkien", d:"culture",
  q:"Name a member of the Fellowship of the Ring or of Thorin's company",
  rule:"The nine walkers, plus Bilbo and the 13 dwarves; Gandalf counts once", src:"Tolkien, The Hobbit and The Lord of the Rings", asOf:"2026-12",
  count:23,
  a:{
    1:["Frodo|frodo baggins","Gandalf|gandalf the grey|mithrandir","Aragorn|strider"],
    2:["Legolas","Gimli","Samwise Gamgee|sam|samwise|sam gamgee|gamgee","Bilbo|bilbo baggins","Thorin|thorin oakenshield|oakenshield","Boromir"],
    3:["Pippin|peregrin|peregrin took|pippin took|took","Merry|meriadoc|meriadoc brandybuck|merry brandybuck|brandybuck","Balin","Kili","Fili","Bombur"],
    4:["Dwalin","Gloin","Oin","Bofur"],
    5:["Bifur","Dori","Nori","Ori"]
  },
  ask:{ "baggins":"Which Baggins? Frodo or Bilbo" },
  no:{ "gollum":"Gollum was in neither company", "smeagol":"Smeagol was in neither company", "elrond":"Elrond stayed in Rivendell" } },

{ id:"star-wars", d:"culture",
  q:"Name a live-action Star Wars film",
  rule:"Live-action films made for cinemas, released so far", src:"Wikipedia: List of Star Wars films", asOf:"2026-12",
  count:12,
  a:{
    1:["The Empire Strikes Back|empire strikes back|empire|episode v|episode 5|episode five","A New Hope|new hope|star wars|episode iv|episode 4|episode four|star wars a new hope"],
    2:["Return of the Jedi|episode vi|episode 6|episode six","The Phantom Menace|phantom menace|episode i|episode 1|episode one","The Force Awakens|force awakens|episode vii|episode 7|episode seven"],
    3:["Revenge of the Sith|episode iii|episode 3|episode three","Attack of the Clones|episode ii|episode 2|episode two","The Last Jedi|last jedi|episode viii|episode 8|episode eight"],
    4:["The Rise of Skywalker|rise of skywalker|episode ix|episode 9|episode nine","Rogue One|rogue 1|rogue one a star wars story"],
    5:["Solo|solo a star wars story|han solo","The Mandalorian and Grogu|mandalorian and grogu|mandalorian|star wars the mandalorian and grogu"]
  },
  ask:{},
  no:{ "clone wars":"The Clone Wars is animated", "star wars the clone wars":"The Clone Wars is animated", "starfighter":"Starfighter is not out until 2027", "star wars starfighter":"Starfighter is not out until 2027", "andor":"Andor is a TV series" } },

{ id:"phonetic", d:"culture",
  q:"Name a code word in the NATO phonetic alphabet",
  rule:"The 26 code words for A to Z", src:"NATO / ICAO spelling alphabet", asOf:"2026-12",
  count:26,
  a:{
    1:["Alfa|alpha","Bravo","Charlie","Delta"],
    2:["Echo","Foxtrot|fox trot","Tango","Zulu","Romeo","Sierra"],
    3:["Golf","Hotel","Whiskey|whisky","X-ray|xray","Oscar","Kilo","Juliett|juliet"],
    4:["India","Victor","Yankee","Lima","Mike"],
    5:["November","Papa","Quebec","Uniform"]
  },
  ask:{},
  no:{ "able":"Able is from an older alphabet", "baker":"Baker is from an older alphabet", "roger":"Roger is from an older alphabet" } },

{ id:"tube", d:"culture",
  q:"Name a London Underground line",
  rule:"The 11 Tube lines; Elizabeth line and DLR do not count", src:"Transport for London", asOf:"2026-12",
  count:11,
  a:{
    1:["Central|central line","Northern|northern line"],
    2:["Victoria|victoria line","Piccadilly|piccadilly line","Circle|circle line"],
    3:["District|district line","Bakerloo|bakerloo line","Jubilee|jubilee line"],
    4:["Metropolitan|metropolitan line|met|met line"],
    5:["Hammersmith & City|hammersmith and city line|hammersmith|hammersmith city","Waterloo & City|waterloo and city line|waterloo|waterloo city|drain"]
  },
  ask:{},
  no:{ "elizabeth":"The Elizabeth line is not an Underground line", "elizabeth line":"The Elizabeth line is not an Underground line", "dlr":"The DLR is not an Underground line", "docklands light railway":"The DLR is not an Underground line", "overground":"London Overground is not the Underground", "london overground":"London Overground is not the Underground", "crossrail":"The Elizabeth line is not an Underground line" } },

{ id:"austen", d:"culture",
  q:"Name a novel by Jane Austen",
  rule:"Her six completed novels", src:"Wikipedia: Jane Austen", asOf:"2026-12",
  count:6,
  a:{
    1:["Pride and Prejudice|pride prejudice"],
    2:["Sense and Sensibility|sense sensibility","Emma"],
    3:["Persuasion"],
    4:["Mansfield Park"],
    5:["Northanger Abbey"]
  },
  ask:{},
  no:{ "lady susan":"Lady Susan is a short epistolary work, not one of the six", "sanditon":"Sanditon was left unfinished", "watsons":"The Watsons was left unfinished" } },

{ id:"bronte", d:"culture",
  q:"Name a novel by a Bronte sister",
  rule:"The seven published novels of Charlotte, Emily and Anne", src:"Wikipedia: Brontë family", asOf:"2026-12",
  count:7,
  a:{
    1:["Jane Eyre"],
    2:["Wuthering Heights","The Tenant of Wildfell Hall|tenant of wildfell hall|wildfell hall"],
    3:["Agnes Grey","Villette"],
    4:["Shirley"],
    5:["The Professor|professor"]
  },
  ask:{},
  no:{ "emma":"Emma was left as a fragment by Charlotte" } },

{ id:"harry-potter", d:"culture",
  q:"Name a Harry Potter book",
  rule:"The seven novels", src:"Wikipedia: Harry Potter", asOf:"2026-12",
  count:7,
  a:{
    1:["Harry Potter and the Philosopher's Stone|philosophers stone|sorcerers stone|harry potter and the sorcerers stone|book 1"],
    2:["Harry Potter and the Chamber of Secrets|chamber of secrets|book 2","Harry Potter and the Prisoner of Azkaban|prisoner of azkaban|azkaban|book 3"],
    3:["Harry Potter and the Goblet of Fire|goblet of fire|book 4","Harry Potter and the Deathly Hallows|deathly hallows|book 7"],
    4:["Harry Potter and the Order of the Phoenix|order of the phoenix|book 5"],
    5:["Harry Potter and the Half-Blood Prince|half blood prince|book 6"]
  },
  ask:{},
  no:{ "cursed child":"The Cursed Child is a play", "harry potter and the cursed child":"The Cursed Child is a play", "fantastic beasts":"Fantastic Beasts is a companion book", "quidditch through the ages":"A companion book, not one of the seven", "tales of beedle the bard":"A companion book, not one of the seven" } },

{ id:"narnia", d:"culture",
  q:"Name a Chronicles of Narnia book",
  rule:"The seven books by C. S. Lewis", src:"Wikipedia: The Chronicles of Narnia", asOf:"2026-12",
  count:7,
  a:{
    1:["The Lion, the Witch and the Wardrobe|lion witch and wardrobe|lion the witch and wardrobe|lww"],
    2:["Prince Caspian","The Voyage of the Dawn Treader|voyage of the dawn treader|dawn treader"],
    3:["The Magician's Nephew|magicians nephew","The Silver Chair|silver chair"],
    4:["The Horse and His Boy|horse and his boy"],
    5:["The Last Battle|last battle"]
  },
  ask:{},
  no:{} },

{ id:"orwell", d:"culture",
  q:"Name a novel by George Orwell",
  rule:"His six novels; non-fiction books do not count", src:"Wikipedia: George Orwell bibliography", asOf:"2026-12",
  count:6,
  a:{
    1:["Nineteen Eighty-Four|1984"],
    2:["Animal Farm","Keep the Aspidistra Flying"],
    3:["Burmese Days"],
    4:["Coming Up for Air"],
    5:["A Clergyman's Daughter|clergymans daughter"]
  },
  ask:{},
  no:{ "down and out in paris and london":"That is non-fiction", "down and out":"That is non-fiction", "homage to catalonia":"That is non-fiction", "road to wigan pier":"That is non-fiction" } },

{ id:"hardy", d:"culture",
  q:"Name a novel by Thomas Hardy",
  rule:"His 14 published novels; story collections do not count", src:"Wikipedia: Thomas Hardy", asOf:"2026-12",
  count:14,
  a:{
    1:["Tess of the d'Urbervilles|tess|tess of the durbervilles","Far from the Madding Crowd|madding crowd"],
    2:["Jude the Obscure|jude","The Mayor of Casterbridge|mayor of casterbridge","The Return of the Native|return of the native","The Woodlanders|woodlanders"],
    3:["Under the Greenwood Tree|greenwood tree","A Pair of Blue Eyes|pair of blue eyes","The Trumpet-Major|trumpet major"],
    4:["Two on a Tower","The Hand of Ethelberta|hand of ethelberta|ethelberta","Desperate Remedies"],
    5:["A Laodicean|laodicean","The Well-Beloved|well beloved"]
  },
  ask:{},
  no:{ "wessex tales":"Wessex Tales is a story collection", "dynasts":"The Dynasts is a verse drama" } },

{ id:"fitzgerald", d:"culture",
  q:"Name a novel by F. Scott Fitzgerald",
  rule:"His five novels, including the unfinished last one", src:"Wikipedia: F. Scott Fitzgerald", asOf:"2026-12",
  count:5,
  a:{
    1:["The Great Gatsby|great gatsby|gatsby"],
    2:["Tender Is the Night"],
    3:["This Side of Paradise"],
    4:["The Beautiful and Damned|beautiful and damned"],
    5:["The Last Tycoon|last tycoon|the love of the last tycoon"]
  },
  ask:{},
  no:{} },

{ id:"langdon", d:"culture",
  q:"Name a Robert Langdon novel by Dan Brown",
  rule:"The six Langdon novels", src:"Wikipedia: Robert Langdon (novel series)", asOf:"2026-12",
  count:6,
  a:{
    1:["The Da Vinci Code|da vinci code"],
    2:["Angels & Demons|angels demons","Inferno"],
    3:["The Lost Symbol|lost symbol"],
    4:["Origin"],
    5:["The Secret of Secrets|secret of secrets"]
  },
  ask:{},
  no:{ "digital fortress":"Langdon is not in Digital Fortress", "deception point":"Langdon is not in Deception Point" } },

{ id:"hunger-games", d:"culture",
  q:"Name a Hunger Games book",
  rule:"Suzanne Collins's five novels", src:"Wikipedia: The Hunger Games", asOf:"2026-12",
  count:5,
  a:{
    1:["The Hunger Games|hunger games|book 1"],
    2:["Catching Fire|book 2"],
    3:["Mockingjay|mocking jay|book 3"],
    4:["The Ballad of Songbirds and Snakes|ballad of songbirds and snakes|songbirds and snakes|ballad of songbirds"],
    5:["Sunrise on the Reaping"]
  },
  ask:{},
  no:{} },

{ id:"holmes", d:"culture",
  q:"Name a Sherlock Holmes book by Arthur Conan Doyle",
  rule:"The four novels and five story collections", src:"Wikipedia: Canon of Sherlock Holmes", asOf:"2026-12",
  count:9,
  a:{
    1:["The Hound of the Baskervilles|hound of the baskervilles|baskervilles","A Study in Scarlet|study in scarlet"],
    2:["The Adventures of Sherlock Holmes|adventures of sherlock holmes|adventures","The Sign of the Four|sign of the four|sign of four"],
    3:["The Memoirs of Sherlock Holmes|memoirs of sherlock holmes|memoirs","The Return of Sherlock Holmes|return of sherlock holmes|return"],
    4:["The Valley of Fear|valley of fear","His Last Bow"],
    5:["The Case-Book of Sherlock Holmes|case book of sherlock holmes|casebook"]
  },
  ask:{},
  no:{} },

{ id:"asoiaf", d:"culture",
  q:"Name a published A Song of Ice and Fire novel",
  rule:"The five novels published so far", src:"Wikipedia: A Song of Ice and Fire", asOf:"2026-12",
  count:5,
  a:{
    1:["A Game of Thrones|game of thrones"],
    2:["A Clash of Kings|clash of kings"],
    3:["A Storm of Swords|storm of swords"],
    4:["A Feast for Crows|feast for crows"],
    5:["A Dance with Dragons|dance with dragons"]
  },
  ask:{},
  no:{ "winds of winter":"The Winds of Winter is not published yet", "dream of spring":"A Dream of Spring is not published yet", "fire and blood":"Fire and Blood is a companion history" } },

{ id:"tintin", d:"culture",
  q:"Name a Tintin album",
  rule:"The 24 albums, including the unfinished Alph-Art", src:"Wikipedia: The Adventures of Tintin", asOf:"2026-12",
  count:24,
  a:{
    1:["Tintin in Tibet","The Secret of the Unicorn|secret of the unicorn","Destination Moon","Explorers on the Moon"],
    2:["The Blue Lotus|blue lotus","Red Rackham's Treasure|red rackhams treasure","Cigars of the Pharaoh|cigars of the pharaoh","Tintin in the Congo","Tintin in America","Tintin in the Land of the Soviets|land of the soviets"],
    3:["The Crab with the Golden Claws|crab with the golden claws","King Ottokar's Sceptre|king ottokars sceptre|king ottokars scepter","The Black Island|black island","The Calculus Affair|calculus affair","The Castafiore Emerald|castafiore emerald","Prisoners of the Sun"],
    4:["The Seven Crystal Balls|seven crystal balls|7 crystal balls","The Broken Ear|broken ear","The Shooting Star|shooting star","Land of Black Gold","The Red Sea Sharks|red sea sharks"],
    5:["Flight 714 to Sydney|flight 714","Tintin and the Picaros|picaros","Tintin and Alph-Art|alph art|tintin and alphart"]
  },
  ask:{},
  no:{ "lake of sharks":"Tintin and the Lake of Sharks comes from a film, not the album series" } },

{ id:"beatrix-potter", d:"culture",
  q:"Name one of Beatrix Potter's 23 Tales",
  rule:"The 23 little books published from 1902 to 1930", src:"Wikipedia: Beatrix Potter", asOf:"2026-12",
  count:23,
  a:{
    1:["The Tale of Peter Rabbit|peter rabbit","The Tale of Jemima Puddle-Duck|jemima puddle duck|jemima puddleduck","The Tale of Mrs. Tiggy-Winkle|mrs tiggy winkle|tiggy winkle|mrs tiggywinkle"],
    2:["The Tale of Squirrel Nutkin|squirrel nutkin","The Tale of Benjamin Bunny|benjamin bunny","The Tale of Mr. Jeremy Fisher|jeremy fisher|mr jeremy fisher","The Tale of Tom Kitten|tom kitten","The Tailor of Gloucester|tailor of gloucester","The Tale of Two Bad Mice|two bad mice|2 bad mice"],
    3:["The Tale of the Flopsy Bunnies|flopsy bunnies","The Tale of Mrs. Tittlemouse|mrs tittlemouse|tittlemouse","The Tale of Mr. Tod|mr tod","The Tale of Samuel Whiskers|samuel whiskers|roly poly pudding","The Tale of Pigling Bland|pigling bland","The Tale of Timmy Tiptoes|timmy tiptoes"],
    4:["The Tale of Ginger and Pickles|ginger and pickles","The Tale of Johnny Town-Mouse|johnny town mouse","The Pie and the Patty-Pan|pie and the patty pan|pie and patty pan","The Story of A Fierce Bad Rabbit|fierce bad rabbit","The Story of Miss Moppet|miss moppet"],
    5:["Appley Dapply's Nursery Rhymes|appley dapply","Cecily Parsley's Nursery Rhymes|cecily parsley","The Tale of Little Pig Robinson|little pig robinson|pig robinson"]
  },
  ask:{},
  no:{} },

{ id:"weasleys", d:"culture",
  q:"Name one of the Weasley children",
  rule:"The seven children of Arthur and Molly", src:"Wikipedia: List of Harry Potter characters", asOf:"2026-12",
  count:7,
  a:{
    1:["Ron|ronald|ron weasley|ronald weasley"],
    2:["Ginny|ginevra|ginny weasley","Fred|fred weasley"],
    3:["George|george weasley","Percy|percy weasley"],
    4:["Bill|william|bill weasley"],
    5:["Charlie|charles|charlie weasley"]
  },
  ask:{},
  no:{ "arthur":"Arthur is the father", "molly":"Molly is the mother" } },

{ id:"horcruxes", d:"culture",
  q:"Name one of Voldemort's Horcruxes",
  rule:"The seven, including Harry; name the object or creature", src:"Wikipedia: Magical objects in Harry Potter", asOf:"2026-12",
  count:7,
  a:{
    1:["Nagini|snake|the snake"],
    2:["Tom Riddle's Diary|diary|riddles diary","Harry Potter|harry"],
    3:["Slytherin's Locket|locket","Ravenclaw's Diadem|diadem|tiara"],
    4:["Hufflepuff's Cup|cup|goblet"],
    5:["Marvolo Gaunt's Ring|ring|gaunts ring|resurrection stone"]
  },
  ask:{},
  no:{} },

{ id:"starks", d:"culture",
  q:"Name a child of Ned Stark, as raised at Winterfell",
  rule:"The five trueborn Stark children plus Jon Snow", src:"Wikipedia: List of A Song of Ice and Fire characters", asOf:"2026-12",
  count:6,
  a:{
    1:["Arya|arya stark"],
    2:["Jon Snow|jon","Sansa|sansa stark"],
    3:["Bran|brandon|bran stark|brandon stark"],
    4:["Robb|robb stark"],
    5:["Rickon|rickon stark"]
  },
  ask:{},
  no:{ "theon":"Theon was a ward, not Ned's child" } },

{ id:"famous-five", d:"culture",
  q:"Name a member of Enid Blyton's Famous Five",
  rule:"The five, including the dog", src:"Wikipedia: The Famous Five", asOf:"2026-12",
  count:5,
  a:{
    1:["Timmy|timothy|tim"],
    2:["George|georgina"],
    3:["Julian"],
    4:["Dick"],
    5:["Anne|ann"]
  },
  ask:{},
  no:{} },

{ id:"endless", d:"culture",
  q:"Name one of the Endless from The Sandman",
  rule:"Neil Gaiman's seven siblings", src:"Wikipedia: Endless (comics)", asOf:"2026-12",
  count:7,
  a:{
    1:["Dream|morpheus"],
    2:["Death","Desire"],
    3:["Despair","Delirium|delight"],
    4:["Destiny"],
    5:["Destruction|prodigal"]
  },
  ask:{},
  no:{} },

{ id:"inferno-circles", d:"culture",
  q:"Name a circle of Hell in Dante's Inferno",
  rule:"The nine circles, by the sin or place", src:"Wikipedia: Inferno (Dante)", asOf:"2026-12",
  count:9,
  a:{
    1:["Limbo","Lust"],
    2:["Gluttony","Greed|avarice|avarice and prodigality|prodigality"],
    3:["Wrath|anger","Heresy|heretics"],
    4:["Violence","Treachery|treason|betrayal"],
    5:["Fraud"]
  },
  ask:{},
  no:{} },

{ id:"dwarfs", d:"culture",
  q:"Name one of Disney's Seven Dwarfs",
  rule:"The names from the 1937 film", src:"Wikipedia: Snow White and the Seven Dwarfs (film)", asOf:"2026-12",
  count:7,
  a:{
    1:["Grumpy"],
    2:["Dopey","Sleepy"],
    3:["Happy","Sneezy"],
    4:["Bashful"],
    5:["Doc"]
  },
  ask:{},
  no:{} },


{ id:"reindeer", d:"culture",
  q:"Name one of Santa's reindeer",
  rule:"The eight from A Visit from St. Nicholas, plus Rudolph", src:"Wikipedia: Santa Claus's reindeer", asOf:"2026-12",
  count:9,
  a:{
    1:["Rudolph|rudolf","Dasher"],
    2:["Dancer","Prancer"],
    3:["Vixen","Comet"],
    4:["Cupid","Donner|donder|dunder"],
    5:["Blitzen|blixem|blixen"]
  },
  ask:{},
  no:{} },

{ id:"twelve-days", d:"culture",
  q:"Name a gift from The Twelve Days of Christmas",
  rule:"The twelve gifts in the usual English version", src:"Wikipedia: The Twelve Days of Christmas (song)", asOf:"2026-12",
  count:12,
  a:{
    1:["Partridge in a pear tree|partridge|pear tree","Gold rings|five gold rings|golden rings|rings|5 gold rings"],
    2:["Turtle doves|doves|two turtle doves","French hens|hens|three french hens","Calling birds|colly birds|collie birds|four calling birds"],
    3:["Geese a-laying|geese|geese laying|six geese a laying","Swans a-swimming|swans|swans swimming|seven swans a swimming","Maids a-milking|maids|maids milking|milkmaids|eight maids a milking"],
    4:["Lords a-leaping|lords|lords leaping|ten lords a leaping","Ladies dancing|ladies|nine ladies dancing"],
    5:["Drummers drumming|drummers|drums|twelve drummers drumming","Pipers piping|pipers|pipes|eleven pipers piping"]
  },
  ask:{},
  no:{} },

{ id:"disney-animated", d:"culture",
  q:"Name a Walt Disney Animation Studios feature film",
  rule:"The studio's official feature canon, released so far", src:"Wikipedia: List of Walt Disney Animation Studios films", asOf:"2026-12",
  count:65,
  a:{
    1:["The Lion King|lion king","Frozen","Aladdin","Snow White and the Seven Dwarfs|snow white","Cinderella","Beauty and the Beast|beauty and beast","The Little Mermaid|little mermaid","Mulan","Moana","Tangled"],
    2:["Bambi","Dumbo","Pinocchio","Peter Pan","Sleeping Beauty","The Jungle Book|jungle book","Frozen 2|frozen ii|frozen two","Zootopia|zootropolis","Encanto","Alice in Wonderland","Lady and the Tramp|lady and tramp","101 Dalmatians|one hundred and one dalmatians|101 dalmations","Hercules","Tarzan","Pocahontas","Lilo & Stitch|lilo stitch"],
    3:["Big Hero 6|big hero six","Wreck-It Ralph|wreck it ralph","Fantasia","The Aristocats|aristocats","Robin Hood","The Hunchback of Notre Dame|hunchback of notre dame|hunchback","The Princess and the Frog|princess and the frog|princess and frog","The Sword in the Stone|sword in the stone","The Emperor's New Groove|emperors new groove","Ralph Breaks the Internet|wreck it ralph 2","Raya and the Last Dragon|raya","The Fox and the Hound|fox and the hound|fox and hound","Bolt","Brother Bear","Zootopia 2|zootropolis 2|zootopia two","Wish"],
    4:["Atlantis: The Lost Empire|atlantis","Treasure Planet","The Rescuers|rescuers","Chicken Little","The Black Cauldron|black cauldron","The Great Mouse Detective|great mouse detective|basil the great mouse detective","Oliver & Company|oliver and co|oliver company","Home on the Range","Meet the Robinsons","Winnie the Pooh","Strange World","Moana 2|moana two|moana ii","Fantasia 2000"],
    5:["The Rescuers Down Under|rescuers down under","Dinosaur","The Many Adventures of Winnie the Pooh|many adventures of winnie the pooh","Saludos Amigos","The Three Caballeros|three caballeros|3 caballeros","Make Mine Music","Fun and Fancy Free|fun fancy free","Melody Time","The Adventures of Ichabod and Mr. Toad|ichabod and mr toad|adventures of ichabod and mr toad","Hexed"]
  },
  ask:{},
  no:{ "toy story":"That is Pixar" } },

{ id:"ghibli", d:"culture",
  q:"Name a Studio Ghibli feature film",
  rule:"Ghibli features, plus Nausicaa which the studio counts", src:"Wikipedia: List of Studio Ghibli works", asOf:"2026-12",
  count:25,
  a:{
    1:["Spirited Away","My Neighbor Totoro|totoro|my neighbour totoro","Howl's Moving Castle|howls moving castle|howls","Princess Mononoke|mononoke"],
    2:["Kiki's Delivery Service|kikis delivery service|kiki","Ponyo|ponyo on the cliff by the sea","Grave of the Fireflies","Castle in the Sky|laputa|laputa castle in the sky","Nausicaa of the Valley of the Wind|nausicaa","The Boy and the Heron|boy and the heron|how do you live"],
    3:["Porco Rosso","The Wind Rises|wind rises","The Secret World of Arrietty|arrietty|secret world of arrietty|the borrower arrietty|borrower arrietty|arriety","Whisper of the Heart","The Cat Returns|cat returns","The Tale of the Princess Kaguya|princess kaguya|kaguya|tale of the princess kaguya"],
    4:["When Marnie Was There|marnie","Only Yesterday","Pom Poko","From Up on Poppy Hill|poppy hill|up on poppy hill","Tales from Earthsea|earthsea"],
    5:["My Neighbors the Yamadas|yamadas|my neighbours the yamadas","Earwig and the Witch|earwig","The Red Turtle|red turtle","Ocean Waves|i can hear the sea"]
  },
  ask:{},
  no:{} },

{ id:"mcu", d:"culture",
  q:"Name a Marvel Cinematic Universe film",
  rule:"Marvel Cinematic Universe films released so far", src:"Wikipedia: List of Marvel Cinematic Universe films", asOf:"2026-12",
  count:39,
  a:{
    1:["Iron Man|iron man 1","Avengers: Endgame|endgame","The Avengers|avengers|avengers 1|avengers assemble|marvels the avengers","Black Panther","Avengers: Infinity War|infinity war","Thor|thor 1"],
    2:["Captain America: The First Avenger|first avenger|captain america 1|captain america","Spider-Man: No Way Home|no way home","Guardians of the Galaxy|guardians of the galaxy 1|gotg","Iron Man 2|iron man two|iron man ii","Iron Man 3|iron man three|iron man iii","Doctor Strange|dr strange","Spider-Man: Homecoming|homecoming","Captain America: Civil War|civil war","Thor: Ragnarok|ragnarok","Avengers: Age of Ultron|age of ultron"],
    3:["Captain America: The Winter Soldier|winter soldier","Captain Marvel","Ant-Man|antman","Black Widow","Thor: The Dark World|dark world|thor 2","Spider-Man: Far From Home|far from home","Guardians of the Galaxy Vol. 2|guardians of the galaxy 2|guardians of the galaxy vol two|gotg 2","Deadpool & Wolverine|deadpool and wolverine|deadpool 3","Guardians of the Galaxy Vol. 3|guardians of the galaxy 3|gotg 3"],
    4:["Thor: Love and Thunder|love and thunder|thor 4","Doctor Strange in the Multiverse of Madness|multiverse of madness|doctor strange 2","Black Panther: Wakanda Forever|wakanda forever|black panther 2","Spider-Man: Brand New Day|brand new day","Avengers: Doomsday|doomsday","Ant-Man and the Wasp|antman and the wasp|ant man 2","The Incredible Hulk|incredible hulk|hulk","Shang-Chi and the Legend of the Ten Rings|shang chi"],
    5:["Eternals|the eternals","The Marvels|marvels","Ant-Man and the Wasp: Quantumania|quantumania|ant man 3","Captain America: Brave New World|brave new world|captain america 4","Thunderbolts*|thunderbolts|new avengers","The Fantastic Four: First Steps|fantastic four|fantastic four first steps|first steps"]
  },
  ask:{ "spider man":"Which Spider-Man film? Give its subtitle", "spiderman":"Which Spider-Man film? Give its subtitle" },
  no:{ "deadpool":"The first Deadpool is not an MCU film", "venom":"Venom is not a Marvel Studios film", "secret wars":"Avengers: Secret Wars is not out yet" } },

{ id:"nolan", d:"culture",
  q:"Name a feature film directed by Christopher Nolan",
  rule:"All his features so far", src:"Wikipedia: Christopher Nolan", asOf:"2026-12",
  count:13,
  a:{
    1:["Inception","The Dark Knight|dark knight"],
    2:["Interstellar","Oppenheimer","Dunkirk"],
    3:["Batman Begins","The Dark Knight Rises|dark knight rises","Memento"],
    4:["The Prestige|prestige","Tenet","The Odyssey|odyssey"],
    5:["Insomnia","Following"]
  },
  ask:{},
  no:{ "man of steel":"Nolan produced it but did not direct" } },

{ id:"kubrick", d:"culture",
  q:"Name a feature film directed by Stanley Kubrick",
  rule:"His 13 features; shorts do not count", src:"Wikipedia: Stanley Kubrick", asOf:"2026-12",
  count:13,
  a:{
    1:["The Shining|shining","2001: A Space Odyssey|2001|space odyssey"],
    2:["A Clockwork Orange|clockwork orange","Full Metal Jacket","Dr. Strangelove|dr strangelove|doctor strangelove|strangelove"],
    3:["Spartacus","Eyes Wide Shut","Lolita"],
    4:["Barry Lyndon","Paths of Glory","The Killing|killing"],
    5:["Killer's Kiss|killers kiss","Fear and Desire"]
  },
  ask:{},
  no:{ "ai":"A.I. was directed by Spielberg", "day of the fight":"Day of the Fight is a short" } },

{ id:"wes-anderson", d:"culture",
  q:"Name a feature film directed by Wes Anderson",
  rule:"His features so far; shorts do not count", src:"Wikipedia: Wes Anderson", asOf:"2026-12",
  count:12,
  a:{
    1:["The Grand Budapest Hotel|grand budapest hotel|grand budapest","Fantastic Mr. Fox|fantastic mr fox|fantastic mister fox"],
    2:["The Royal Tenenbaums|royal tenenbaums|tenenbaums","Moonrise Kingdom","Isle of Dogs"],
    3:["The French Dispatch|french dispatch","Asteroid City","Rushmore"],
    4:["The Darjeeling Limited|darjeeling limited|darjeeling","The Life Aquatic with Steve Zissou|life aquatic"],
    5:["Bottle Rocket","The Phoenician Scheme|phoenician scheme"]
  },
  ask:{},
  no:{ "wonderful story of henry sugar":"Henry Sugar is a short", "henry sugar":"Henry Sugar is a short" } },

{ id:"indiana-jones", d:"culture",
  q:"Name an Indiana Jones film",
  rule:"The five cinema films", src:"Wikipedia: Indiana Jones", asOf:"2026-12",
  count:5,
  a:{
    1:["Raiders of the Lost Ark|raiders|indiana jones and the raiders of the lost ark"],
    2:["Indiana Jones and the Temple of Doom|temple of doom"],
    3:["Indiana Jones and the Last Crusade|last crusade"],
    4:["Indiana Jones and the Kingdom of the Crystal Skull|kingdom of the crystal skull|crystal skull"],
    5:["Indiana Jones and the Dial of Destiny|dial of destiny"]
  },
  ask:{},
  no:{} },

{ id:"jurassic", d:"culture",
  q:"Name a Jurassic Park or Jurassic World film",
  rule:"The seven cinema films", src:"Wikipedia: Jurassic Park", asOf:"2026-12",
  count:7,
  a:{
    1:["Jurassic Park|jurassic park 1"],
    2:["Jurassic World","The Lost World: Jurassic Park|lost world|jurassic park 2"],
    3:["Jurassic Park III|jurassic park 3|jurassic park three","Jurassic World: Fallen Kingdom|fallen kingdom"],
    4:["Jurassic World Dominion|dominion"],
    5:["Jurassic World Rebirth|rebirth"]
  },
  ask:{},
  no:{} },

{ id:"mission-impossible", d:"culture",
  q:"Name a Mission: Impossible film",
  rule:"The eight Tom Cruise films", src:"Wikipedia: Mission: Impossible (film series)", asOf:"2026-12",
  count:8,
  a:{
    1:["Mission: Impossible|mission impossible 1"],
    2:["Ghost Protocol|mission impossible ghost protocol|mission impossible 4","Fallout|mission impossible fallout|mission impossible 6"],
    3:["Mission: Impossible 2|mission impossible ii|mission impossible two","Rogue Nation|mission impossible rogue nation|mission impossible 5"],
    4:["Mission: Impossible III|mission impossible 3|mission impossible three","Dead Reckoning|mission impossible dead reckoning|dead reckoning part one|mission impossible 7"],
    5:["The Final Reckoning|final reckoning|mission impossible the final reckoning|mission impossible 8"]
  },
  ask:{},
  no:{} },

{ id:"terminator", d:"culture",
  q:"Name a Terminator film",
  rule:"The six cinema films", src:"Wikipedia: Terminator (franchise)", asOf:"2026-12",
  count:6,
  a:{
    1:["Terminator 2: Judgment Day|terminator 2|judgment day|judgement day|t2"],
    2:["The Terminator|terminator|terminator 1","Terminator Genisys|genisys|genesis|terminator genesis"],
    3:["Terminator 3: Rise of the Machines|terminator 3|rise of the machines"],
    4:["Terminator Salvation|salvation"],
    5:["Terminator: Dark Fate|dark fate"]
  },
  ask:{},
  no:{} },

{ id:"die-hard", d:"culture",
  q:"Name a Die Hard film",
  rule:"The five films", src:"Wikipedia: Die Hard (franchise)", asOf:"2026-12",
  count:5,
  a:{
    1:["Die Hard|die hard 1"],
    2:["Die Hard with a Vengeance|with a vengeance|die hard 3"],
    3:["Die Hard 2|die harder|die hard two|die hard ii"],
    4:["Live Free or Die Hard|die hard 4|die hard 40"],
    5:["A Good Day to Die Hard|good day to die hard|die hard 5"]
  },
  ask:{},
  no:{} },

{ id:"alien", d:"culture",
  q:"Name a film in the Alien series",
  rule:"The seven Alien films; Alien vs. Predator crossovers do not count", src:"Wikipedia: Alien (franchise)", asOf:"2026-12",
  count:7,
  a:{
    1:["Alien|alien 1"],
    2:["Aliens|alien 2","Prometheus"],
    3:["Alien: Romulus|romulus","Alien: Covenant|covenant"],
    4:["Alien 3|alien iii|alien three|alien cubed"],
    5:["Alien Resurrection|resurrection|alien 4"]
  },
  ask:{},
  no:{ "alien vs predator":"Crossovers do not count", "aliens vs predator requiem":"Crossovers do not count", "alien earth":"Alien: Earth is a TV series" } },

{ id:"mad-max", d:"culture",
  q:"Name a Mad Max film",
  rule:"The five films", src:"Wikipedia: Mad Max", asOf:"2026-12",
  count:5,
  a:{
    1:["Mad Max: Fury Road|fury road"],
    2:["Mad Max|mad max 1"],
    3:["Mad Max 2|the road warrior|road warrior|mad max ii"],
    4:["Mad Max Beyond Thunderdome|beyond thunderdome|thunderdome|mad max 3"],
    5:["Furiosa: A Mad Max Saga|furiosa"]
  },
  ask:{},
  no:{} },

{ id:"pirates", d:"culture",
  q:"Name a Pirates of the Caribbean film",
  rule:"The five films so far", src:"Wikipedia: Pirates of the Caribbean (film series)", asOf:"2026-12",
  count:5,
  a:{
    1:["The Curse of the Black Pearl|curse of the black pearl|black pearl|pirates of the caribbean 1"],
    2:["Dead Man's Chest|dead mans chest|pirates of the caribbean 2"],
    3:["At World's End|at worlds end|worlds end|pirates of the caribbean 3"],
    4:["On Stranger Tides|stranger tides|pirates of the caribbean 4"],
    5:["Dead Men Tell No Tales|salazars revenge|pirates of the caribbean 5"]
  },
  ask:{},
  no:{} },

{ id:"apes", d:"culture",
  q:"Name a Planet of the Apes film",
  rule:"All ten cinema films, 1968 to 2024", src:"Wikipedia: Planet of the Apes", asOf:"2026-12",
  count:9,
  a:{
    1:["Planet of the Apes","Rise of the Planet of the Apes|rise"],
    2:["Dawn of the Planet of the Apes|dawn","War for the Planet of the Apes|war for the planet of apes|war"],
    3:["Beneath the Planet of the Apes|beneath","Kingdom of the Planet of the Apes|kingdom"],
    4:["Escape from the Planet of the Apes|escape","Conquest of the Planet of the Apes|conquest"],
    5:["Battle for the Planet of the Apes|battle"]
  },
  ask:{},
  no:{} },

{ id:"star-trek-films", d:"culture",
  q:"Name a Star Trek cinema film",
  rule:"The 13 films released in cinemas", src:"Wikipedia: List of Star Trek films", asOf:"2026-12",
  count:13,
  a:{
    1:["The Wrath of Khan|wrath of khan|star trek 2|star trek ii","Star Trek|star trek 2009"],
    2:["Star Trek Into Darkness|into darkness","The Voyage Home|voyage home|star trek 4|star trek iv","First Contact|star trek first contact|star trek 8"],
    3:["Star Trek: The Motion Picture|motion picture|star trek 1","Star Trek Beyond|beyond","The Search for Spock|search for spock|star trek 3|star trek iii"],
    4:["The Undiscovered Country|undiscovered country|star trek 6|star trek vi","Generations|star trek generations|star trek 7","Nemesis|star trek nemesis|star trek 10"],
    5:["The Final Frontier|final frontier|star trek 5|star trek v","Insurrection|star trek insurrection|star trek 9"]
  },
  ask:{},
  no:{ "section 31":"Section 31 was a streaming film" } },

{ id:"fast-furious", d:"culture",
  q:"Name a Fast & Furious film",
  rule:"The ten main films plus Hobbs & Shaw", src:"Wikipedia: Fast & Furious", asOf:"2026-12",
  count:11,
  a:{
    1:["The Fast and the Furious|fast and furious 1|fast 1","Fast Five|fast 5|fast and furious 5"],
    2:["The Fast and the Furious: Tokyo Drift|tokyo drift|fast and furious 3","2 Fast 2 Furious|too fast too furious|fast and furious 2","Fast & Furious|fast and furious 4"],
    3:["Furious 7|furious seven|fast 7|fast and furious 7","Fast & Furious 6|furious 6|fast 6|fast and furious six","The Fate of the Furious|fate of the furious|f8|fast 8|fast and furious 8"],
    4:["Fast X|fast 10|fast and furious 10","F9|fast 9|fast and furious 9|f9 the fast saga"],
    5:["Fast & Furious Presents: Hobbs & Shaw|hobbs and shaw"]
  },
  ask:{},
  no:{} },

{ id:"batman-actors", d:"culture",
  q:"Name an actor who has played Batman in a live-action cinema release",
  rule:"Includes the 1940s serials and the 1966 film; voice-only roles do not count", src:"Wikipedia: Batman in film", asOf:"2026-12",
  count:9,
  a:{
    1:["Christian Bale|bale","Michael Keaton|keaton"],
    2:["Robert Pattinson|pattinson","Ben Affleck|affleck"],
    3:["George Clooney|clooney","Val Kilmer|kilmer"],
    4:["Adam West","Lewis Wilson"],
    5:["Robert Lowery|lowery"]
  },
  ask:{},
  no:{ "kevin conroy":"Conroy voiced Batman in animation", "will arnett":"Arnett voiced the Lego Batman" } },

{ id:"bond-actors", d:"culture",
  q:"Name an actor who has played James Bond in an Eon film",
  rule:"The Eon films only", src:"Wikipedia: Portrayal of James Bond in film", asOf:"2026-12",
  count:6,
  a:{
    1:["Sean Connery|connery"],
    2:["Daniel Craig|craig","Pierce Brosnan|brosnan"],
    3:["Roger Moore|moore"],
    4:["Timothy Dalton|dalton"],
    5:["George Lazenby|lazenby"]
  },
  ask:{},
  no:{ "david niven":"Niven played Bond outside the Eon series", "barry nelson":"Nelson played Bond on TV, not for Eon" } },

{ id:"doctors", d:"culture",
  q:"Name an actor who has played a lead incarnation of the Doctor in Doctor Who",
  rule:"The numbered Doctors on TV, plus the War and Fugitive Doctors", src:"Wikipedia: The Doctor", asOf:"2026-12",
  count:16,
  a:{
    1:["David Tennant|tennant","Matt Smith","Tom Baker"],
    2:["Jodie Whittaker|whittaker","Peter Capaldi|capaldi","Christopher Eccleston|eccleston","Ncuti Gatwa|gatwa"],
    3:["William Hartnell|hartnell","Jon Pertwee|pertwee","Peter Davison|davison","Patrick Troughton|troughton"],
    4:["Sylvester McCoy|mccoy","Colin Baker","Paul McGann|mcgann"],
    5:["John Hurt|hurt","Jo Martin"]
  },
  ask:{ "baker":"Which Baker? Tom or Colin", "smith":"Give the first name too" },
  no:{ "peter cushing":"Cushing played Dr. Who in the cinema films, not on TV", "david bradley":"Bradley recast the First Doctor, not a new incarnation", "richard hurndall":"Hurndall stood in as the First Doctor, not a new incarnation", "billie piper":"Piper appeared at the end of the 2025 series, but her role has not been confirmed" } },

{ id:"friends", d:"culture",
  q:"Name one of the six main characters in Friends",
  rule:"The six", src:"Wikipedia: Friends", asOf:"2026-12",
  count:6,
  a:{
    1:["Rachel|rachel green"],
    2:["Ross|ross geller","Monica|monica geller"],
    3:["Chandler|chandler bing"],
    4:["Joey|joey tribbiani"],
    5:["Phoebe|phoebe buffay"]
  },
  ask:{},
  no:{ "gunther":"Gunther is a supporting character" } },

{ id:"simpsons", d:"culture",
  q:"Name a member of the Simpson family who lives at 742 Evergreen Terrace",
  rule:"The five in the household; pets do not count", src:"Wikipedia: Simpson family", asOf:"2026-12",
  count:5,
  a:{
    1:["Homer|homer simpson"],
    2:["Bart|bart simpson"],
    3:["Lisa|lisa simpson"],
    4:["Marge|marge simpson"],
    5:["Maggie|maggie simpson"]
  },
  ask:{},
  no:{ "abe":"Grampa lives at the retirement home", "grampa":"Grampa lives at the retirement home", "santas little helper":"Pets do not count", "snowball":"Pets do not count" } },

{ id:"thunderbirds", d:"culture",
  q:"Name one of the Tracy brothers in Thunderbirds",
  rule:"The five sons of Jeff Tracy", src:"Wikipedia: Thunderbirds (TV series)", asOf:"2026-12",
  count:5,
  a:{
    1:["Virgil|virgil tracy"],
    2:["Scott|scott tracy"],
    3:["Alan|alan tracy"],
    4:["Gordon|gordon tracy"],
    5:["John|john tracy"]
  },
  ask:{},
  no:{ "jeff":"Jeff is the father", "brains":"Brains is not a Tracy brother" } },

{ id:"brady", d:"culture",
  q:"Name one of the Brady Bunch children",
  rule:"The six children", src:"Wikipedia: The Brady Bunch", asOf:"2026-12",
  count:6,
  a:{
    1:["Marcia|marsha|marcia brady"],
    2:["Jan|jan brady","Greg|greg brady"],
    3:["Cindy|cindy brady"],
    4:["Peter|peter brady"],
    5:["Bobby|bobby brady"]
  },
  ask:{},
  no:{ "alice":"Alice is the housekeeper" } },

{ id:"scooby", d:"culture",
  q:"Name a member of Mystery Inc. in Scooby-Doo",
  rule:"The original five", src:"Wikipedia: Scooby-Doo", asOf:"2026-12",
  count:5,
  a:{
    1:["Scooby-Doo|scooby"],
    2:["Shaggy|shaggy rogers|norville"],
    3:["Velma|velma dinkley"],
    4:["Daphne|daphne blake"],
    5:["Fred|fred jones|freddie|freddy"]
  },
  ask:{},
  no:{ "scrappy":"Scrappy is not one of the original five", "scrappy doo":"Scrappy is not one of the original five" } },

{ id:"star-trek-tv", d:"culture",
  q:"Name a Star Trek television series",
  rule:"Live-action and animated series; Short Treks does not count", src:"Wikipedia: Star Trek", asOf:"2026-12",
  count:12,
  a:{
    1:["The Next Generation|next generation|tng|star trek the next generation","The Original Series|original series|tos|star trek|star trek the original series"],
    2:["Voyager|star trek voyager","Deep Space Nine|deep space 9|ds9|star trek deep space nine","Discovery|star trek discovery"],
    3:["Picard|star trek picard","Enterprise|star trek enterprise","Strange New Worlds|star trek strange new worlds|snw"],
    4:["Lower Decks|star trek lower decks","Prodigy|star trek prodigy"],
    5:["The Animated Series|animated series|tas|star trek the animated series","Starfleet Academy|star trek starfleet academy"]
  },
  ask:{},
  no:{ "short treks":"Short Treks is a set of shorts" } },

{ id:"avengers-six", d:"culture",
  q:"Name one of the original six Avengers in the 2012 film",
  rule:"The six on screen", src:"Wikipedia: The Avengers (2012 film)", asOf:"2026-12",
  count:6,
  a:{
    1:["Iron Man|tony stark"],
    2:["Captain America|steve rogers|cap","Thor"],
    3:["Hulk|bruce banner|the incredible hulk"],
    4:["Black Widow|natasha romanoff|natasha"],
    5:["Hawkeye|clint barton"]
  },
  ask:{},
  no:{ "nick fury":"Fury runs the team rather than being one of the six", "loki":"Loki is the villain" } },

{ id:"infinity-stones", d:"culture",
  q:"Name an Infinity Stone",
  rule:"The six stones in the Marvel films", src:"Wikipedia: Infinity Stones", asOf:"2026-12",
  count:6,
  a:{
    1:["Time|time stone"],
    2:["Space|space stone|tesseract","Mind|mind stone"],
    3:["Reality|reality stone|aether"],
    4:["Power|power stone"],
    5:["Soul|soul stone"]
  },
  ask:{},
  no:{} },

{ id:"princesses", d:"culture",
  q:"Name an official Disney Princess",
  rule:"The 13 in Disney's Princess line-up", src:"Wikipedia: Disney Princess", asOf:"2026-12",
  count:13,
  a:{
    1:["Cinderella","Ariel"],
    2:["Belle","Jasmine","Snow White"],
    3:["Aurora|sleeping beauty|briar rose","Mulan","Rapunzel"],
    4:["Moana","Tiana","Pocahontas"],
    5:["Merida","Raya"]
  },
  ask:{},
  no:{ "elsa":"Elsa is not in the Disney Princess line-up", "anna":"Anna is not in the Disney Princess line-up" } },

{ id:"bennet", d:"culture",
  q:"Name one of the Bennet sisters in Pride and Prejudice",
  rule:"The five sisters", src:"Wikipedia: Pride and Prejudice", asOf:"2026-12",
  count:5,
  a:{
    1:["Elizabeth|lizzy|lizzie|eliza|elizabeth bennet"],
    2:["Jane|jane bennet"],
    3:["Lydia|lydia bennet"],
    4:["Mary|mary bennet"],
    5:["Kitty|catherine|kitty bennet|catherine bennet"]
  },
  ask:{},
  no:{} },

{ id:"von-trapp", d:"culture",
  q:"Name one of the von Trapp children in The Sound of Music",
  rule:"The seven, using the film's names", src:"Wikipedia: The Sound of Music (film)", asOf:"2026-12",
  count:7,
  a:{
    1:["Liesl|leisl"],
    2:["Gretl|gretel","Friedrich|frederick|fredrick"],
    3:["Kurt","Louisa|louise"],
    4:["Marta|martha"],
    5:["Brigitta|brigitte|brigita"]
  },
  ask:{},
  no:{ "maria":"Maria is the governess", "rolfe":"Rolfe is not one of the children" } },

{ id:"spice", d:"culture",
  q:"Name a Spice Girl",
  rule:"All five, by name or nickname", src:"Wikipedia: Spice Girls", asOf:"2026-12",
  count:5,
  a:{
    1:["Victoria Beckham|posh|posh spice|victoria|victoria adams|beckham"],
    2:["Geri Halliwell|ginger|ginger spice|geri|halliwell|geri horner"],
    3:["Mel B|scary|scary spice|melanie b|melanie brown"],
    4:["Emma Bunton|baby|baby spice|emma|bunton"],
    5:["Mel C|sporty|sporty spice|melanie c|melanie chisholm|chisholm"]
  },
  ask:{ "mel":"Which Mel? B or C", "melanie":"Which Melanie? B or C" },
  no:{} },

{ id:"one-direction", d:"culture",
  q:"Name a member of One Direction",
  rule:"All five", src:"Wikipedia: One Direction", asOf:"2026-12",
  count:5,
  a:{
    1:["Harry Styles|harry|styles"],
    2:["Zayn Malik|zayn|malik|zain"],
    3:["Niall Horan|niall|horan"],
    4:["Liam Payne|liam|payne"],
    5:["Louis Tomlinson|louis|tomlinson"]
  },
  ask:{},
  no:{} },

{ id:"bts", d:"culture",
  q:"Name a member of BTS",
  rule:"All seven, by stage or birth name", src:"Wikipedia: BTS", asOf:"2026-12",
  count:7,
  a:{
    1:["Jungkook|jung kook|jeon jungkook|jeon jung kook"],
    2:["Jimin|park jimin|park ji min","V|taehyung|kim taehyung|kim tae hyung"],
    3:["Jin|kim seokjin|kim seok jin|seokjin","Suga|min yoongi|min yoon gi|yoongi|agust d"],
    4:["RM|rap monster|namjoon|kim namjoon|kim nam joon"],
    5:["J-Hope|hoseok|jung hoseok|jung ho seok"]
  },
  ask:{},
  no:{} },

{ id:"jackson5", d:"culture",
  q:"Name a member of the original Jackson 5",
  rule:"The five brothers of the Motown line-up", src:"Wikipedia: The Jacksons", asOf:"2026-12",
  count:5,
  a:{
    1:["Michael|michael jackson"],
    2:["Jermaine|jermaine jackson"],
    3:["Tito|tito jackson"],
    4:["Jackie|jackie jackson"],
    5:["Marlon|marlon jackson"]
  },
  ask:{},
  no:{ "randy":"Randy joined later, not in the original five", "janet":"Janet was not in the group" } },

{ id:"pink-floyd-members", d:"culture",
  q:"Name someone who was a member of Pink Floyd",
  rule:"The five members of the recording band", src:"Wikipedia: Pink Floyd", asOf:"2026-12",
  count:5,
  a:{
    1:["Roger Waters|waters|roger"],
    2:["David Gilmour|gilmour|dave gilmour|david gilmore"],
    3:["Syd Barrett|barrett|syd"],
    4:["Nick Mason|mason|nick"],
    5:["Richard Wright|wright|rick wright"]
  },
  ask:{},
  no:{} },

{ id:"backstreet", d:"culture",
  q:"Name a Backstreet Boy",
  rule:"All five", src:"Wikipedia: Backstreet Boys", asOf:"2026-12",
  count:5,
  a:{
    1:["Nick Carter|nick|carter"],
    2:["AJ McLean|aj|mclean"],
    3:["Brian Littrell|brian|littrell"],
    4:["Kevin Richardson|kevin|richardson"],
    5:["Howie Dorough|howie|dorough|howie d"]
  },
  ask:{},
  no:{ "aaron carter":"Aaron Carter was not in the group" } },

{ id:"take-that", d:"culture",
  q:"Name a member of Take That",
  rule:"The original five", src:"Wikipedia: Take That", asOf:"2026-12",
  count:5,
  a:{
    1:["Robbie Williams|robbie"],
    2:["Gary Barlow|gary|barlow"],
    3:["Mark Owen|mark|owen"],
    4:["Jason Orange|jason|orange"],
    5:["Howard Donald|howard|donald"]
  },
  ask:{},
  no:{} },

{ id:"nsync", d:"culture",
  q:"Name a member of NSYNC",
  rule:"The five-man line-up", src:"Wikipedia: NSYNC", asOf:"2026-12",
  count:5,
  a:{
    1:["Justin Timberlake|justin|timberlake"],
    2:["JC Chasez|jc|chasez"],
    3:["Lance Bass|lance|bass"],
    4:["Joey Fatone|joey|fatone"],
    5:["Chris Kirkpatrick|chris|kirkpatrick"]
  },
  ask:{},
  no:{} },

{ id:"rumours", d:"culture",
  q:"Name a member of Fleetwood Mac who played on Rumours",
  rule:"The five on the 1977 album", src:"Wikipedia: Rumours (album)", asOf:"2026-12",
  count:5,
  a:{
    1:["Stevie Nicks|nicks|stevie"],
    2:["Mick Fleetwood|fleetwood|mick"],
    3:["Christine McVie|christine|christine perfect"],
    4:["Lindsey Buckingham|buckingham|lindsey|lindsay buckingham"],
    5:["John McVie|john"]
  },
  ask:{ "mcvie":"Which McVie? John or Christine" },
  no:{ "peter green":"Green had left before Rumours" } },

{ id:"led-zeppelin", d:"culture",
  q:"Name a Led Zeppelin studio album",
  rule:"The nine studio albums, including Coda", src:"Wikipedia: Led Zeppelin discography", asOf:"2026-12",
  count:9,
  a:{
    1:["Led Zeppelin IV|four symbols|zoso|untitled|iv|4","Physical Graffiti"],
    2:["Houses of the Holy","Led Zeppelin II|ii|2|led zeppelin 2"],
    3:["Led Zeppelin|i|1|led zeppelin i|led zeppelin 1","Led Zeppelin III|iii|3|led zeppelin 3"],
    4:["Presence","In Through the Out Door"],
    5:["Coda"]
  },
  ask:{},
  no:{ "how the west was won":"That is a live album", "song remains the same":"That is a live album", "mothership":"Mothership is a compilation" } },

{ id:"floyd-albums", d:"culture",
  q:"Name a Pink Floyd studio album",
  rule:"The 15 studio albums", src:"Wikipedia: Pink Floyd discography", asOf:"2026-12",
  count:15,
  a:{
    1:["The Dark Side of the Moon|dark side of the moon|dark side","The Wall|wall"],
    2:["Wish You Were Here","Animals","The Division Bell|division bell","A Momentary Lapse of Reason|momentary lapse of reason"],
    3:["The Piper at the Gates of Dawn|piper at the gates of dawn","Meddle","Atom Heart Mother","A Saucerful of Secrets|saucerful of secrets"],
    4:["The Final Cut|final cut","Ummagumma","More"],
    5:["Obscured by Clouds","The Endless River|endless river"]
  },
  ask:{},
  no:{ "pulse":"Pulse is a live album", "relics":"Relics is a compilation" } },

{ id:"queen-albums", d:"culture",
  q:"Name a Queen studio album",
  rule:"The 15 studio albums, including Flash Gordon and Made in Heaven", src:"Wikipedia: Queen discography", asOf:"2026-12",
  count:15,
  a:{
    1:["A Night at the Opera|night at the opera","News of the World"],
    2:["The Game|game","A Day at the Races|day at the races","Sheer Heart Attack","Innuendo"],
    3:["Jazz","The Works|works","A Kind of Magic|kind of magic","Queen"],
    4:["Queen II|queen 2","Hot Space","The Miracle|miracle"],
    5:["Made in Heaven","Flash Gordon|flash"]
  },
  ask:{},
  no:{ "greatest hits":"That is a compilation" } },

{ id:"swift", d:"culture",
  q:"Name a Taylor Swift studio album",
  rule:"The 12 studio albums; re-recordings count as the original", src:"Wikipedia: Taylor Swift albums discography", asOf:"2026-12",
  count:12,
  a:{
    1:["1989|1989 taylors version","Red|reds taylors version|red taylors version"],
    2:["Fearless|fearless taylors version","Folklore","Midnights"],
    3:["Lover","Reputation|rep","Speak Now|speak now taylors version"],
    4:["Evermore","The Tortured Poets Department|tortured poets department|ttpd"],
    5:["The Life of a Showgirl|life of a showgirl|showgirl","Taylor Swift|debut"]
  },
  ask:{},
  no:{} },

{ id:"michael-jackson", d:"culture",
  q:"Name a solo studio album by Michael Jackson",
  rule:"The ten solo studio albums released in his lifetime", src:"Wikipedia: Michael Jackson albums discography", asOf:"2026-12",
  count:10,
  a:{
    1:["Thriller","Bad"],
    2:["Off the Wall","Dangerous","HIStory|history past present and future|history past present and future book i"],
    3:["Invincible","Got to Be There"],
    4:["Ben","Music & Me|music and me"],
    5:["Forever, Michael|forever michael"]
  },
  ask:{},
  no:{ "blood on the dance floor":"That is a remix album", "michael":"Michael is a posthumous album", "xscape":"Xscape is a posthumous album" } },

{ id:"beyonce", d:"culture",
  q:"Name a solo studio album by Beyonce",
  rule:"Her solo studio albums; live and joint albums do not count", src:"Wikipedia: Beyoncé albums discography", asOf:"2026-12",
  count:8,
  a:{
    1:["Lemonade"],
    2:["Renaissance","Cowboy Carter|act ii"],
    3:["Dangerously in Love","I Am... Sasha Fierce|i am sasha fierce|sasha fierce"],
    4:["B'Day|bday","4|four"],
    5:["Beyonce|self titled"]
  },
  ask:{},
  no:{ "everything is love":"That is a joint album with Jay-Z", "homecoming":"Homecoming is a live album", "lion king the gift":"The Gift is a soundtrack album" } },

{ id:"abba", d:"culture",
  q:"Name an ABBA studio album",
  rule:"The nine studio albums", src:"Wikipedia: ABBA discography", asOf:"2026-12",
  count:9,
  a:{
    1:["Arrival","Voyage"],
    2:["Waterloo","Super Trouper"],
    3:["Voulez-Vous|voulez vous","ABBA"],
    4:["The Album|album|abba the album","The Visitors|visitors"],
    5:["Ring Ring"]
  },
  ask:{},
  no:{ "gold":"ABBA Gold is a compilation", "abba gold":"ABBA Gold is a compilation" } },

{ id:"radiohead", d:"culture",
  q:"Name a Radiohead studio album",
  rule:"The nine studio albums", src:"Wikipedia: Radiohead discography", asOf:"2026-12",
  count:9,
  a:{
    1:["OK Computer","Kid A"],
    2:["In Rainbows","The Bends|bends"],
    3:["Pablo Honey","Amnesiac"],
    4:["Hail to the Thief","A Moon Shaped Pool|moon shaped pool"],
    5:["The King of Limbs|king of limbs"]
  },
  ask:{},
  no:{ "my iron lung":"My Iron Lung is an EP" } },

{ id:"coldplay", d:"culture",
  q:"Name a Coldplay studio album",
  rule:"The ten studio albums", src:"Wikipedia: Coldplay discography", asOf:"2026-12",
  count:10,
  a:{
    1:["A Rush of Blood to the Head|rush of blood to the head|rush of blood","Parachutes"],
    2:["X&Y|x and y|xy","Viva la Vida or Death and All His Friends|viva la vida","Mylo Xyloto"],
    3:["Ghost Stories","A Head Full of Dreams|head full of dreams"],
    4:["Everyday Life","Music of the Spheres"],
    5:["Moon Music"]
  },
  ask:{},
  no:{} },

{ id:"bowie", d:"culture",
  q:"Name a David Bowie studio album",
  rule:"His solo studio albums; Tin Machine records do not count", src:"Wikipedia: David Bowie discography", asOf:"2026-12",
  count:27,
  a:{
    1:["The Rise and Fall of Ziggy Stardust and the Spiders from Mars|ziggy stardust|rise and fall of ziggy stardust","Heroes","Hunky Dory","Let's Dance|lets dance"],
    2:["Aladdin Sane","Low","Blackstar","Station to Station","Young Americans","Diamond Dogs","The Man Who Sold the World|man who sold the world"],
    3:["Scary Monsters (And Super Creeps)|scary monsters","Space Oddity|david bowie 1969","Lodger","The Next Day|next day","Tonight","Pin Ups|pinups","Never Let Me Down"],
    4:["Earthling","Outside|1 outside","Heathen","Reality","David Bowie"],
    5:["Black Tie White Noise","Hours|hours dot dot dot","The Buddha of Suburbia|buddha of suburbia","Toy"]
  },
  ask:{},
  no:{ "tin machine":"Tin Machine was a band album", "labyrinth":"Labyrinth is a soundtrack" } },

{ id:"gilbert-sullivan", d:"culture",
  q:"Name a Gilbert and Sullivan opera",
  rule:"Their 14 comic operas", src:"Wikipedia: Gilbert and Sullivan", asOf:"2026-12",
  count:14,
  a:{
    1:["The Mikado|mikado","The Pirates of Penzance|pirates of penzance"],
    2:["H.M.S. Pinafore|hms pinafore|pinafore","The Gondoliers|gondoliers","The Yeomen of the Guard|yeomen of the guard","Iolanthe"],
    3:["Patience","Trial by Jury","The Sorcerer|sorcerer"],
    4:["Ruddigore|ruddygore","Princess Ida","Utopia, Limited|utopia|utopia ltd"],
    5:["The Grand Duke|grand duke","Thespis"]
  },
  ask:{},
  no:{} },

{ id:"puccini", d:"culture",
  q:"Name an opera by Puccini",
  rule:"His operas, counting the three parts of Il trittico separately", src:"Wikipedia: List of compositions by Giacomo Puccini", asOf:"2026-12",
  count:12,
  a:{
    1:["La boheme|boheme","Madama Butterfly|madame butterfly|butterfly"],
    2:["Tosca","Turandot","Gianni Schicchi|schicchi"],
    3:["Manon Lescaut","La fanciulla del West|fanciulla del west|girl of the golden west|la fanciulla","La rondine|rondine"],
    4:["Suor Angelica|sister angelica","Il tabarro|tabarro|the cloak"],
    5:["Edgar","Le Villi|villi|le willis"]
  },
  ask:{},
  no:{ "il trittico":"Name one of its three operas", "trittico":"Name one of its three operas", "manon":"Manon is by Massenet; Puccini's is Manon Lescaut" } },

{ id:"carnival-animals", d:"culture",
  q:"Name an animal or group that titles a movement of The Carnival of the Animals",
  rule:"Any animal or performer named in a movement title", src:"Wikipedia: The Carnival of the Animals", asOf:"2026-12",
  count:13,
  a:{
    1:["Swan|the swan","Lion|royal march of the lion|lions"],
    2:["Elephant|elephants","Kangaroos|kangaroo","Fossils|fossil"],
    3:["Aquarium|fish","Hens and roosters|hens|roosters|hen|rooster|cockerels","Tortoises|tortoise"],
    4:["Pianists|pianist","Wild asses|wild donkeys|asses|hemiones|wild ass","Characters with long ears|long ears|donkeys|mules|people with long ears|personages with long ears"],
    5:["Cuckoo|cuckoo in the depths of the woods","Aviary|birds"]
  },
  ask:{},
  no:{} },

{ id:"holst", d:"culture",
  q:"Name a planet that titles a movement of Holst's The Planets",
  rule:"The seven movements", src:"Wikipedia: The Planets", asOf:"2026-12",
  count:7,
  a:{
    1:["Mars"],
    2:["Jupiter","Venus"],
    3:["Saturn","Neptune"],
    4:["Mercury"],
    5:["Uranus"]
  },
  ask:{},
  no:{ "earth":"Earth has no movement", "pluto":"Pluto has no movement in Holst's suite" } },

{ id:"rodgers-hammerstein", d:"culture",
  q:"Name a musical by Rodgers and Hammerstein",
  rule:"Stage shows, plus the film State Fair and TV Cinderella", src:"Wikipedia: Rodgers and Hammerstein", asOf:"2026-12",
  count:11,
  a:{
    1:["The Sound of Music|sound of music","Oklahoma!"],
    2:["South Pacific","The King and I|king and i","Carousel"],
    3:["Cinderella","Flower Drum Song","State Fair"],
    4:["Allegro","Me and Juliet"],
    5:["Pipe Dream"]
  },
  ask:{},
  no:{} },

{ id:"solfege", d:"culture",
  q:"Name a syllable of the do-re-mi scale",
  rule:"The seven syllables", src:"Wikipedia: Solfège", asOf:"2026-12",
  count:7,
  a:{
    1:["Do|doh|ut"],
    2:["Re|ray","Mi|me"],
    3:["Fa|fah","So|sol|soh"],
    4:["La|lah"],
    5:["Ti|te|si|tea"]
  },
  ask:{},
  no:{} },

{ id:"python", d:"culture",
  q:"Name a member of Monty Python",
  rule:"The six", src:"Wikipedia: Monty Python", asOf:"2026-12",
  count:6,
  a:{
    1:["John Cleese|cleese"],
    2:["Michael Palin|palin","Eric Idle|idle"],
    3:["Terry Gilliam|gilliam"],
    4:["Terry Jones|jones"],
    5:["Graham Chapman|chapman"]
  },
  ask:{ "terry":"Which Terry? Jones or Gilliam" },
  no:{ "carol cleveland":"Cleveland performed with them but was not one of the six", "neil innes":"Innes worked with them but was not one of the six" } },

{ id:"marx", d:"culture",
  q:"Name one of the Marx Brothers",
  rule:"The five who performed, by stage or given name", src:"Wikipedia: Marx Brothers", asOf:"2026-12",
  count:5,
  a:{
    1:["Groucho|julius"],
    2:["Harpo|adolph|arthur"],
    3:["Chico|leonard"],
    4:["Zeppo|herbert"],
    5:["Gummo|milton"]
  },
  ask:{},
  no:{ "karl":"Wrong Marx" } },

{ id:"rat-pack", d:"culture",
  q:"Name a member of the 1960s Rat Pack",
  rule:"The five headline men", src:"Wikipedia: Rat Pack", asOf:"2026-12",
  count:5,
  a:{
    1:["Frank Sinatra|sinatra|frank"],
    2:["Dean Martin|martin|dean"],
    3:["Sammy Davis Jr.|sammy davis|davis|sammy"],
    4:["Peter Lawford|lawford"],
    5:["Joey Bishop|bishop"]
  },
  ask:{},
  no:{} },

{ id:"pre-raphaelite", d:"culture",
  q:"Name a founding member of the Pre-Raphaelite Brotherhood",
  rule:"The seven founders", src:"Wikipedia: Pre-Raphaelite Brotherhood", asOf:"2026-12",
  count:7,
  a:{
    1:["Dante Gabriel Rossetti|rossetti|dante rossetti|dg rossetti"],
    2:["John Everett Millais|millais","William Holman Hunt|holman hunt|hunt"],
    3:["William Michael Rossetti|william rossetti","James Collinson|collinson"],
    4:["Thomas Woolner|woolner"],
    5:["Frederic George Stephens|stephens|fg stephens|frederick stephens"]
  },
  ask:{},
  no:{ "william morris":"Morris came later, not a founder", "burne jones":"Burne-Jones came later, not a founder", "ford madox brown":"Brown was close to them but not a member" } },

{ id:"group-of-seven", d:"culture",
  q:"Name a painter who belonged to Canada's Group of Seven",
  rule:"All ten who were ever members", src:"Wikipedia: Group of Seven (artists)", asOf:"2026-12",
  count:10,
  a:{
    1:["Lawren Harris|harris","A. Y. Jackson|ay jackson|jackson"],
    2:["J. E. H. MacDonald|jeh macdonald|macdonald","Arthur Lismer|lismer","Frederick Varley|varley|fred varley|f h varley"],
    3:["Franklin Carmichael|carmichael","Frank Johnston|johnston|franz johnston"],
    4:["A. J. Casson|aj casson|casson","Edwin Holgate|holgate"],
    5:["L. L. FitzGerald|fitzgerald|lemoine fitzgerald"]
  },
  ask:{},
  no:{ "tom thomson":"Thomson died before the group was formed", "thomson":"Thomson died before the group was formed", "emily carr":"Carr was never a member" } },

{ id:"romantics", d:"culture",
  q:"Name one of the six major English Romantic poets",
  rule:"The usual Big Six", src:"Wikipedia: Romantic poetry", asOf:"2026-12",
  count:6,
  a:{
    1:["William Wordsworth|wordsworth"],
    2:["John Keats|keats","Lord Byron|byron"],
    3:["Percy Bysshe Shelley|shelley|percy shelley"],
    4:["Samuel Taylor Coleridge|coleridge"],
    5:["William Blake|blake"]
  },
  ask:{},
  no:{ "mary shelley":"Mary Shelley is a novelist, not one of the six", "robert burns":"Burns was Scottish and is not one of the six", "john clare":"Clare is not counted among the Big Six" } },

{ id:"hebrew", d:"culture",
  q:"Name a letter of the Hebrew alphabet",
  rule:"The 22 letters; final forms are not separate", src:"Wikipedia: Hebrew alphabet", asOf:"2026-12",
  count:22,
  a:{
    1:["Aleph|alef","Bet|beth|bais|vet","Gimel|gimmel"],
    2:["Dalet|daled|daleth","Shin|sin","Chet|het|heth|cheth|khet","Lamed|lamed h|lamedh","Mem","Yod|yud|yodh"],
    3:["He|hei|heh","Tav|taw|tof|sav","Kaf|kaph|khaf|chaf|chaph","Nun","Pe|peh|fe|pei","Resh|reish"],
    4:["Vav|waw|vov","Zayin|zain|zayn","Tet|teth","Samekh|samech|samek"],
    5:["Ayin|ain","Tsadi|tzadi|tsade|tzaddi|tzadik|sadhe|tsadik","Qof|koph|kuf|kof|qoph"]
  },
  ask:{},
  no:{} },


{ id:"nobel", d:"culture",
  q:"Name a Nobel Prize category",
  rule:"The five original prizes plus economics", src:"Wikipedia: Nobel Prize", asOf:"2026-12",
  count:6,
  a:{
    1:["Peace"],
    2:["Literature","Physics"],
    3:["Chemistry"],
    4:["Medicine|physiology|physiology or medicine|medicine or physiology|physiology and medicine"],
    5:["Economics|economic sciences|economic science|economy"]
  },
  ask:{},
  no:{ "mathematics":"There is no Nobel for mathematics", "maths":"There is no Nobel for mathematics" } },

{ id:"mother-sauces", d:"culture",
  q:"Name one of the five French mother sauces",
  rule:"The five as usually listed today", src:"Wikipedia: French mother sauces", asOf:"2026-12",
  count:5,
  a:{
    1:["Bechamel|white sauce"],
    2:["Hollandaise"],
    3:["Veloute"],
    4:["Tomato|sauce tomate|tomate|tomato sauce"],
    5:["Espagnole|brown sauce"]
  },
  ask:{},
  no:{ "mayonnaise":"Mayonnaise is not one of the five usually listed" } },

{ id:"chinese-cuisines", d:"culture",
  q:"Name one of the Eight Great Cuisines of China",
  rule:"The eight regional traditions, by province or short name", src:"Wikipedia: Chinese cuisine", asOf:"2026-12",
  count:8,
  a:{
    1:["Sichuan|szechuan|szechwan|chuan"],
    2:["Cantonese|guangdong|yue","Hunan|xiang"],
    3:["Shandong|lu|shantung","Jiangsu|su|huaiyang"],
    4:["Fujian|min|hokkien|fukien","Zhejiang|zhe|chekiang"],
    5:["Anhui|hui|anhwei"]
  },
  ask:{},
  no:{ "beijing":"Beijing is not one of the eight", "shanghai":"Shanghai is not one of the eight" } }

]);
