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
  no:{ "elizabeth":"The Elizabeth line is not an Underground line", "elizabeth line":"The Elizabeth line is not an Underground line", "dlr":"The DLR is not an Underground line", "docklands light railway":"The DLR is not an Underground line", "overground":"London Overground is not the Underground", "london overground":"London Overground is not the Underground", "crossrail":"The Elizabeth line is not an Underground line" } }
]);
