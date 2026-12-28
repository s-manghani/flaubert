const chapter={
 "objects": {
  "Start": {
   "parent": null,
   "to": null,
   "room": true,
   "description": "<blockquote>{random:'It is in vain that you range around from science to science; each man learns only what he can learn' - Goethe, <i>Faust</i>, Part I, Scene 4:‘Style is achieved only by dint of atrocious labour' - Gustave Flaubert:‘I have the words already. What I am seeking is the perfect order of words in the sentence. There is an order in every way appropriate’ - James Joyce:‘<i>Bouvard and Pécuchet</i> can be regarded as the inauguration of a new form which has no precedents’ - Ezra Pound}<br><br>'There is in <i>Bouvard and Pécuchet</i> the signs of a kind of pragmatism - and the famous 'stupidity' of our two heroes has no other origin than their desire for the absolute, which they believe they can satisfy with manuals and superficial studies; they do not become wise (and do not completely become one with their creator) until they compile their 'Album' and their 'Dictionary', and stop aiming at a final conclusion.' - Raymond Queneau, 'Preface', <i>Bouvard and Pécuchet</I></blockquote>",
   "alias": "to <I>Bouvard and Pécuchet</I> {command:read footnote:‘text adventure’*}, an investigation into Gustave Flaubert's final novel",
   "descprefix": "Welcome"
  },
  "player": {
   "parent": "Start",
   "to": null,
   "room": false,
   "visible": false,
   "pov_look": "It seems premature to put any kind of label upon yourself. "
  },
  "note": {
   "parent": "Start",
   "to": null,
   "room": false,
   "takemsg": "You don’t need to take this. You can type AUTHOR NOTE at any time to retrieve it."
  },
  "novel": {
   "parent": "Start",
   "to": null,
   "room": false,
   "takemsg": "You pick up the book. ...while one should not judge a book by its cover, but you admire it nevertheless.",
   "dropmsg": "It is the sort of novel you just can't put down! Besides, you'll very likely want to refer to it from time to time.",
   "take": true,
   "drop": false
  },
  "footnote": {
   "parent": "Start",
   "to": null,
   "room": false,
   "visible": true,
   "look": "* While adopting the computer-based genre and formatting of text adventures (that peaked in interest in the 1980s), the notion of ‘adventure’ here is that of an uncertain undertaking, or exploration: It is <i>an adventure of/through a dedicated text</I> rather than merely a text-based adventure.<I> The purpose is not a game but an open reading...</I>",
   "scenery": true,
   "read": "* While adopting the computer-based genre and formatting of text adventures (that peaked in interest in the 1980s), the notion of ‘adventure’ here is that of an uncertain undertaking, or exploration: It is <i>an adventure of/through a dedicated text</I> rather than merely a text-based adventure.<I> The purpose is not a game but an open reading...</I>"
  },
  "CHAPTER 1": {
   "parent": null,
   "to": null,
   "room": true,
   "descprefix": true,
   "alias": "CHAPTER ONE",
   "description": "<I>In which introductions are made and a generous and unexpected inheritance changes everything.</I>"
  },
  "washrooms": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "alias": "the corridor leading to the washrooms",
   "description": "<br>There are three doors to choose from (two clearly marked, the other unmarked). {once:At a later date - in another time and place - you might think vaguely to yourself (or perhaps have read somewhere): 'If LADIES and GENTLEMEN were written in a language unknown .. their quandary would simply be the more exclusively a quandary over words, but no less read to take on signification'.}<br>"
  },
  "restaurant2": {
   "parent": "washrooms",
   "to": "restaurant",
   "room": false
  },
  "GOTOWashroom": {
   "parent": "washrooms",
   "to": "washroom",
   "room": false
  },
  "doors": {
   "parent": "washrooms",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "On the left is a door marked 'LADIES'. On the right is a door marked 'GENTLEMAN'. In the middle is an unmarked door. ",
   "alt": [
    "door"
   ]
  },
  "restaurant": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "description": "<br/>You cast your eye about the room, {random:as the piano player leads out to a gentle flourish: there is not an empty table to be seen}.{once:You look hesitantly for the direction of the washrooms. Perhaps you can ask the waiter.}",
   "alias": "a little restaurant, opposite the Hôtel de Ville"
  },
  "Waiter": {
   "parent": "restaurant",
   "to": null,
   "room": false,
   "visible": true
  },
  "GOTOwashrooms": {
   "parent": "restaurant",
   "to": "washrooms",
   "room": false,
   "visible": false
  },
  "GOTOBar": {
   "parent": "restaurant",
   "to": "coffee house",
   "room": false,
   "visible": false
  },
  "Boulevard Bourdon": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true
  },
  "Meeting": {
   "parent": "Boulevard Bourdon",
   "to": null,
   "room": true,
   "alias": "Boulevard Bourdon",
   "description": "<br/>In the searing heat of the Parisian summer the boulevard appears completely deserted. Stretching out ahead is the {command:look at canal:Canal Saint-Martin}, its water black as ink. In the middle is a boat loaded with timber, and on the bank are two rows of barrels. {once:Your appearance upon the boulevard is met by that of another coming from the opposite direction. You have come from the direction of the Bastille; while the other from that of the Jardin des Plantes. As soon as you reach the middle of the boulevard, you both sit down, at the same moment, on the same seat. You each take your hat off and place it beside yourself in order to wipe your forehead.} <br/>"
  },
  "hat": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "drop": false,
   "dropmsg": "You decide not to drop the hat, it is part of your identity.",
   "take": true,
   "takemsg": "You pick up the hat."
  },
  "cap": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "drop": false,
   "dropmsg": "You decide not to drop the cap, it is part of your identity.",
   "take": true,
   "takemsg": "You pick up the cap"
  },
  "person": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "look": "You do not like to stare, but you sense an introduction might be welcome. ",
   "take": true
  },
  "Bouvard": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "Bouvard",
   "take": false,
   "pov_look": "You are taller than Pécuchet."
  },
  "Pecuchet": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "Pécuchet",
   "pov_look": "You are shorter than Bouvard.<br/>",
   "take": false,
   "alt": [
    "Pecuchet"
   ]
  },
  "canal1": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "scenery": true,
   "alias": "canal",
   "alt": [
    "river",
    "Saint-Martin"
   ]
  },
  "boat": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "You see nothing particularly special. It is in the middle of the canal, loaded with timber."
  },
  "barrels": {
   "parent": "Meeting",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "You see nothing special.",
   "alt": [
    "barrel"
   ]
  },
  "Introduction": {
   "parent": "Boulevard Bourdon",
   "to": null,
   "room": true,
   "descprefix": "You are sat upon the bench in Boulevard Bourdon across from the {command:look at canal:Canal Saint-Martin}. ",
   "alias": " Granite {command:look at quay:quays} dazzle in the glare and beyond these are various builders' yards"
  },
  "quay": {
   "parent": "Introduction",
   "to": null,
   "room": false,
   "scenery": true,
   "take": false,
   "alt": [
    "quays"
   ]
  },
  "canal": {
   "parent": "Introduction",
   "to": null,
   "room": false,
   "scenery": true,
   "take": false
  },
  "GOTOrestaurant": {
   "parent": "Introduction",
   "to": "restaurant",
   "room": false,
   "visible": false,
   "scenery": false
  },
  "yards": {
   "parent": "Introduction",
   "to": null,
   "room": false,
   "scenery": true,
   "alt": [
    "yard",
    "builders yards",
    "builder's yards",
    "builder's yard",
    "builders yard",
    "builder's",
    "builders"
   ],
   "look": "The yards are some way from here. They appear ordinary enough. "
  },
  "washroom": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "alias": "dimly lit washroom. Above the basin is a {command:look at mirror:mirror}"
  },
  "washroom>restaurant": {
   "parent": "washroom",
   "to": "restaurant",
   "room": false
  },
  "mirror": {
   "parent": "washroom",
   "to": null,
   "room": false,
   "takemsg": "It is fixed to the wall. Besides it hardly seems something you'd want to take. ",
   "scenery": true
  },
  "toilet": {
   "parent": "washroom",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "There is not much to be gained from looking at that."
  },
  "sink": {
   "parent": "washroom",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "You don't really want to be looking around in here. ",
   "alt": [
    "basin"
   ]
  },
  "coffee house": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "visible": false,
   "alias": "coffee house",
   "description": "{once: It is a lively establishment. A waiter brings both of you a drink.}",
   "descprefix": "You are in"
  },
  "GOTORueStMartin": {
   "parent": "coffee house",
   "to": "Rue St Martin",
   "room": false,
   "visible": false
  },
  "billiard table": {
   "parent": "coffee house",
   "to": null,
   "room": false,
   "alt": [
    "billiard",
    "table"
   ],
   "takemsg": "You might look at it... but you can hardly pick up an entire billiard table! "
  },
  "Rue St Martin": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are at the apartment, "
  },
  "nightshirt": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "visible": false,
   "look": "It is a printed, cotton nightshirt. ",
   "take": true
  },
  "dictionary": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "take": true,
   "dropmsg": "You put it down, though it seems a pity as you like to browse the entries from time to time.",
   "alias": "Dictionary of Received Ideas",
   "visible": false
  },
  "Roret": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "visible": true,
   "alt": [
    "Roret's Encyclopædia",
    "Encyclopædia",
    "Roret's",
    "Roret's Encyclopedia",
    "Encyclopedia"
   ],
   "takemsg": "You couldn't possibly take all of the volumes, but they make a valuable addition to any library. ",
   "scenery": true
  },
  "Roret Vols": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "visible": false,
   "alt": [
    "Roret's Encyclopædia",
    "Roret's",
    "Encyclopædia",
    "Roret's Encyclopedia",
    "Encyclopedia"
   ],
   "alias": "Roret's Encyclopædia",
   "look": "There are many volumes of the notable 'manuals' or encyclopaedia compiled by the editor and publisher Nicolas-Edme Roret (1797- 1860). It is a pleasure to <a href=\"https://www.loc.gov/books/?fa=segmentof:musdi.020.0/&sb=shelf-id&st=gallery\" style=\"color:darkred\">glance over the many and varied pages</a>...<br/><br/>Launched in 1825 as a 'collection of textbooks forming an encyclopedia of science and the arts', the volumes group together small works, intended to be practical and aimed at the popularization of sciences, good manners, arts and crafts. A full set would contain more than 300 volumes approximately, one per subject, dealing with the history and practice of the most diverse trades. Each volume is decorated on the cover with a small woodcut related to the subject and contain many illustrations and technical details, and even in some cases an atlas and illustrated folding boards.<br/><br/><a href=\"https://www.encyclopedia.com\">Search more online</a>... <br/><br/>Also of interest is Anne-Françoise Garçon's <a href=\"https://halshs.archives-ouvertes.fr/file/index/docid/29498/filename/garcon.af_Roret.pdf\" style=\"color:darkred\">'Innover dans le texte. L’Encyclopédie Roret et la vulgarisation des techniques, 1830-1880'</a>. ",
   "takemsg": "You couldn't possibly take all of the volumes, but they make a valuable addition to any library. "
  },
  "Magnetist Manual 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "alias": "Magnetist's Manual",
   "scenery": true,
   "alt": [
    "Magnetist's Manual",
    "Magnetist Manual",
    "Manual",
    "Magnetist's",
    "Magnetist",
    "The Magnetist's Manual",
    "The Magnetist's",
    "The Magnetist",
    "The Manual"
   ],
   "take": true,
   "takemsg": "You never know when it might come in handy. ",
   "read": "You start feel a little sleepy reading only the first page!"
  },
  "Fenelon 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "alt": [
    "François Fénelon",
    "Fénelon",
    "François",
    "Francois Fenelon",
    "Francois"
   ],
   "alias": "The Existence of God",
   "take": true,
   "read": "In reasonable condition, it is a copy of <I><a href=\"http://www.gutenberg.org/files/11044/11044-h/11044-h.htm\" target=\"_blank\">The Existence of God</I></a> by the theologian and writer François Fénelon (1651 – 1715)."
  },
  "Magnetist Manual": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "Magnetist's Manual",
   "look": "It is a somewhat obscure 'how to' book on the topic of hypnotism. ",
   "alt": [
    "Magnetist's Manual",
    "Magnetist Manual",
    "Magnetist's",
    "Manual",
    "The Magnetist's Manual",
    "The Magnetist's",
    "The Magnetist",
    "The Manual"
   ],
   "take": true,
   "takemsg": "You never know when it might come in handy. ",
   "read": "You start feel a little sleepy reading only the first page!"
  },
  "Fenelon": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "alias": "The Existence of God",
   "alt": [
    "François Fénelon",
    "François",
    "Fénelon",
    "Francois Fénelon",
    "Francois",
    "Existence of God",
    "The Existence of God",
    "Existence"
   ],
   "look": "In reasonable condition, it is a copy of <I><a href=\"http://www.gutenberg.org/files/11044/11044-h/11044-h.htm\" target=\"_blank\">The Existence of God</I></a> by the theologian and writer François Fénelon (1651 – 1715).",
   "read": "In reasonable condition, it is a copy of <I><a href=\"http://www.gutenberg.org/files/11044/11044-h/11044-h.htm\" target=\"_blank\">The Existence of God</I></a> by the theologian and writer François Fénelon (1651 – 1715).",
   "take": true,
   "visible": false
  },
  "shoe brush 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "take": true
  },
  "lamp": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "The old lamp{once:, which by the signs of dust around it has been positioned in this spot for some time,} has indeed been the cause of the black stain upon the ceiling. ",
   "takemsg": "You think better of disturbing it."
  },
  "shoe brush": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "alias": "shoe-brush",
   "alt": [
    "shoe-brush",
    "brush"
   ],
   "take": true,
   "look": "There is nothing of special about the brush.",
   "visible": false
  },
  "old books": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "There are all manner of books, manuscripts, and pamphlets. You hardly know where to begin. ",
   "take": false,
   "takemsg": "You couldn't possibly choose between all of the book strewn about here. ",
   "alt": [
    "books"
   ]
  },
  "piles of paper": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "visible": true,
   "alt": [
    "piles",
    "paper"
   ]
  },
  "coconuts 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "take": true,
   "takemsg": "It is a bit of a juggle, but you pick up the two coconuts"
  },
  "coconuts": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "two coconuts",
   "take": true,
   "takemsg": "It is a bit of a juggle, but you pick up the two coconuts",
   "look": "A coconut is a coconut is a coconut..."
  },
  "medals": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "takemsg": "The medals hardly seem worth taking. ",
   "look": "In truth, they do not interest you a great deal. "
  },
  "Turkish cap 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "take": true,
   "alt": [
    "fez"
   ],
   "scenery": true
  },
  "Turkish cap": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "alias": "fez",
   "look": "It is a red fez, cylindrical and peakless, with a tassel attached. It seems a little too small to wear. ",
   "alt": [
    "fez"
   ],
   "visible": false
  },
  "shells 1": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "alias": "some shells",
   "take": true
  },
  "shells": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "take": true,
   "alias": "some shells",
   "visible": false
  },
  "desk": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "look": "There is no doubt about it, while an impressive pinewood desk, it is awkwardly placed in the centre of the room, leaving little room to move around. ",
   "move": "It is far too heavy to move, and besides, with all the other things strewn about the room, there really is no where else for it to go. ",
   "takemsg": "You can't possibly pick up a desk like that!",
   "alt": [
    "pinewood"
   ],
   "scenery": true
  },
  "bed": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "There is nothing of particular interest about the bed.",
   "takemsg": "Why would you even try?"
  },
  "shelves": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "scenery": true,
   "look": "There are all sorts of things piled upon the shelves, as there are all across the room.",
   "takemsg": "You can't take those, they are built into the room!"
  },
  "chairs": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "look": "They are three sturdy looking chairs, made of pinewood, but quite unusable given all of the things piled upon them. ",
   "takemsg": "You can't take the chairs, not least for all the things piled upon them.",
   "scenery": true
  },
  "armchair": {
   "parent": "Rue St Martin",
   "to": null,
   "room": false,
   "look": "It is an old, floral patterned armchair. Even if it weren't for all of books and papers piled upon it, it does not look the most comfortable of seats. ",
   "takemsg": "That is hardly possible!",
   "scenery": true
  },
  "GOTORueDeBéthune": {
   "parent": "Rue St Martin",
   "to": "Rue de Béthune",
   "room": false,
   "visible": false
  },
  "GOTORueHautefeuille2": {
   "parent": "Rue St Martin",
   "to": "Rue Hautefeuille",
   "room": false,
   "visible": false
  },
  "Rue de Béthune": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are at the rooms of ",
   "description": "<br>The room is well polished, there are cotton cambric curtains and mahogany furniture, and there is a balcony overlooking the river. The two principal ornaments are a liqueur service in the middle of a chest of drawers, and, in a row beside a {command:look at mirror:mirror}, {command:look at daguerreotypes:daguerreotypes} of friends. An {command:look at oil:oil painting} occupies the alcove.<br/>"
  },
  "Rue de Béthune>Rue St Martin": {
   "parent": "Rue de Béthune",
   "to": "Rue St Martin",
   "room": false
  },
  "oil painting": {
   "parent": "Rue de Béthune",
   "to": null,
   "room": false,
   "scenery": true,
   "takemsg": "The painting is securely fastened to the wall, as it has been for many years. ",
   "alt": [
    "painting",
    "portrait",
    "picture"
   ]
  },
  "GOTORueHautefeuille": {
   "parent": "Rue de Béthune",
   "to": "Rue Hautefeuille",
   "room": false,
   "visible": false
  },
  "Rue de Béthune>balcony": {
   "parent": "Rue de Béthune",
   "to": "balcony",
   "room": false
  },
  "chest of drawers": {
   "parent": "Rue de Béthune",
   "to": null,
   "room": false,
   "look": "Made of mahogany, it is a solid piece of furniture. ",
   "alt": [
    "drawers"
   ],
   "takemsg": "It is a solid piece of furniture. Not something you can pick up, nor even move. ",
   "scenery": true
  },
  "liqueur service": {
   "parent": "Rue de Béthune",
   "to": null,
   "room": false,
   "look": "There is a generous selection of brandy, whiskey, fortified wine, schnapps, and gin, along with coffee, cream and herbal liqueurs. ",
   "alt": [
    "drink",
    "brandy",
    "cream",
    "whiskey",
    "wine",
    "fortified",
    "schnapps",
    "gin",
    "coffee",
    "herbal",
    "coffee liqueur",
    "herbal liqueur",
    "cream liqueur",
    "fortified wine"
   ],
   "scenery": true
  },
  "daguerreotypes": {
   "parent": "Rue de Béthune",
   "to": null,
   "room": false,
   "alt": [
    "photographs",
    "photos",
    "friends"
   ],
   "scenery": true
  },
  "Rue Hautefeuille": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "alias": "the establishment of MM. Descambos Brothers{once:, manufacturers of Alsatian tissues}",
   "visible": false,
   "descprefix": "You are at Rue Hautefeuille, "
  },
  "Rue Hautefeuille>Rue de Béthune": {
   "parent": "Rue Hautefeuille",
   "to": "Rue de Béthune",
   "room": false
  },
  "Rue Hautefeuille>Rue St Martin": {
   "parent": "Rue Hautefeuille",
   "to": "Rue St Martin",
   "room": false
  },
  "Rue Hautefeuille>Natural History Museum": {
   "parent": "Rue Hautefeuille",
   "to": "Natural History Museum",
   "room": false
  },
  "letter": {
   "parent": "Rue Hautefeuille",
   "to": null,
   "room": false,
   "visible": false,
   "take": true
  },
  "Rue Hautefeuille>Admiralty": {
   "parent": "Rue Hautefeuille",
   "to": "Admiralty",
   "room": false
  },
  "notary reply": {
   "parent": "Rue Hautefeuille",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "Notary's letter of reply",
   "take": true,
   "alt": [
    "reply",
    "letter"
   ]
  },
  "Tardivel letter": {
   "parent": "Rue Hautefeuille",
   "to": null,
   "room": false,
   "visible": false,
   "alias": "letter (postmarked Tardivel)",
   "alt": [
    "Tardivel"
   ]
  },
  "balcony": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are on"
  },
  "balcony>Rue de Béthune": {
   "parent": "balcony",
   "to": "Rue de Béthune",
   "room": false
  },
  "Natural History Museum": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are in the galleries of the",
   "description": "As ever you view the stuffed quadrupeds with amazement, the butterflies with delight, and the metals with indifference. {once:The fossils set you both dreaming; the conchological specimens bore you. You examine the hot-houses through the glass, and shudder at the thought that all these leaves distilled poisons. What you admire about the cedar is that it was brought over in a hat.}<br/>"
  },
  "Natural History Museum>curiosity shops": {
   "parent": "Natural History Museum",
   "to": "curiosity shops",
   "room": false
  },
  "Natural History Museum>Rue Hautefeuille": {
   "parent": "Natural History Museum",
   "to": "Rue Hautefeuille",
   "room": false
  },
  "curiosity shops": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You stroll by",
   "alias": "old curiosity shops"
  },
  "curiosity shops>Natural History Museum": {
   "parent": "curiosity shops",
   "to": "Natural History Museum",
   "room": false
  },
  "old furniture": {
   "parent": "curiosity shops",
   "to": null,
   "room": false,
   "alt": [
    "furniture"
   ],
   "takemsg": "You can't just take a piece of furniture. Besides, you'd need to pay for it first. ",
   "buy": "There is no one about to pay, besides you hardly have need of it."
  },
  "GOTOCountryside": {
   "parent": "curiosity shops",
   "to": "countryside",
   "room": false,
   "visible": false
  },
  "Book_unlock": {
   "parent": "curiosity shops",
   "to": "bookshop",
   "room": false,
   "locked": true,
   "lockmessage": "The book shop does not appear to be open. You may wish to come back another time. "
  },
  "Hort_unlock": {
   "parent": "curiosity shops",
   "to": "horticultural suppliers",
   "room": false,
   "locked": true,
   "lockmessage": "The store is not open at the moment. You can try another time. "
  },
  "Barberou": {
   "parent": "curiosity shops",
   "to": null,
   "room": false,
   "visible": false,
   "look": "Dapper and prim, the former travelling salesman, now stockbroker, is well attired. "
  },
  "countryside": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are in the"
  },
  "GOTOAdmiralty": {
   "parent": "countryside",
   "to": "Admiralty",
   "room": false,
   "visible": false
  },
  "GOTORueHautefeuille3": {
   "parent": "countryside",
   "to": "Rue Hautefeuille",
   "room": false,
   "visible": false
  },
  "Admiralty": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are at"
  },
  "Admiralty>Rue Hautefeuille": {
   "parent": "Admiralty",
   "to": "Rue Hautefeuille",
   "room": false
  },
  "Admiralty>Rue St Martin": {
   "parent": "Admiralty",
   "to": "Rue St Martin",
   "room": false
  },
  "Admiralty>Rue de Béthune": {
   "parent": "Admiralty",
   "to": "Rue de Béthune",
   "room": false
  },
  "horticultural suppliers": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "descprefix": "You are at"
  },
  "horticultural suppliers>curiosity shops": {
   "parent": "horticultural suppliers",
   "to": "curiosity shops",
   "room": false
  },
  "bookshop": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true
  },
  "bookshop>curiosity shops": {
   "parent": "bookshop",
   "to": "curiosity shops",
   "room": false
  },
  "Dumouchel": {
   "parent": "bookshop",
   "to": null,
   "room": false,
   "visible": false,
   "look": "Conservatively dressed, with the air of an absentminded professor."
  },
  "Journey": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "alias": "journeying to Chavignolles",
   "descprefix": "You are"
  },
  "House": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true,
   "alias": "House in Chavignolles",
   "descprefix": "You are at your"
  },
  "GOTOgarden": {
   "parent": "House",
   "to": "garden",
   "room": false,
   "visible": false
  },
  "garden": {
   "parent": "CHAPTER 1",
   "to": null,
   "room": true
  },
  "garden>House": {
   "parent": "garden",
   "to": "House",
   "room": false
  }
 },
 "scripts": {
  "Start.enter": "1",
  "Start.firstenter": "2",
  "Start.onexit": "4",
  "note.look": "6",
  "note.read": "8",
  "novel.look": "10",
  "novel.read": "12",
  "novel.init": "29",
  "CHAPTER 1.beforeenter": "32",
  "CHAPTER 1.enter": "33",
  "washrooms.enter": "34",
  "washrooms.beforeenter": "35",
  "GOTOWashroom.script": "37",
  "restaurant.beforeenter": "65",
  "restaurant.enter": "70",
  "restaurant.firstenter": "71",
  "Waiter.look": "74",
  "Waiter.speak": "112",
  "Waiter.washroom": "142",
  "Waiter.menu": "150",
  "GOTOBar.script": "163",
  "Meeting.firstenter": "172",
  "hat.look": "174",
  "hat.init": "186",
  "hat.ontake": "188",
  "hat.onafterwear": "206",
  "hat.onafterremove": "208",
  "cap.look": "210",
  "cap.init": "222",
  "cap.ontake": "224",
  "cap.onafterwear": "242",
  "cap.onafterremove": "244",
  "person.speak": "246",
  "Bouvard.speak": "256",
  "Bouvard.look": "260",
  "Pecuchet.speak": "282",
  "Pecuchet.look": "286",
  "Pecuchet.letter": "315",
  "canal1.look": "317",
  "Introduction.enter": "325",
  "Introduction.onexit": "330",
  "Introduction.firstenter": "332",
  "quay.look": "334",
  "canal.look": "353",
  "GOTOrestaurant.script": "358",
  "washroom.enter": "369",
  "washroom.firstenter": "370",
  "mirror.look": "372",
  "coffee house.enter": "397",
  "coffee house.beforeenter": "399",
  "GOTORueStMartin.script": "401",
  "billiard table.look": "415",
  "billiard table.take": "452",
  "Rue St Martin.beforeenter": "459",
  "Rue St Martin.description": "479",
  "Rue St Martin.beforefirstenter": "491",
  "Rue St Martin.enter": "497",
  "Rue St Martin.firstenter": "529",
  "nightshirt.init": "530",
  "nightshirt.onafterwear": "531",
  "nightshirt.onafterremove": "533",
  "dictionary.look": "535",
  "dictionary.read": "537",
  "dictionary.use": "539",
  "Roret.look": "541",
  "Magnetist Manual 1.look": "545",
  "Magnetist Manual 1.ontake": "549",
  "Fenelon 1.look": "555",
  "Fenelon 1.ontake": "559",
  "shoe brush 1.ontake": "565",
  "shoe brush 1.look": "571",
  "shoe brush 1.use": "575",
  "shoe brush.use": "577",
  "shoe brush.brushshoes": "584",
  "piles of paper.look": "591",
  "coconuts 1.ontake": "600",
  "coconuts 1.look": "606",
  "Turkish cap 1.ontake": "610",
  "Turkish cap 1.look": "616",
  "shells 1.ontake": "620",
  "shells 1.look": "626",
  "shells.look": "635",
  "GOTORueDeBéthune.script": "642",
  "Rue de Béthune.firstenter": "656",
  "Rue de Béthune.enter": "660",
  "Rue de Béthune.beforeenter": "661",
  "Rue de Béthune.beforefirstenter": "684",
  "Rue de Béthune>Rue St Martin.script": "686",
  "oil painting.look": "700",
  "oil painting.dummy": "744",
  "liqueur service.drink": "785",
  "liqueur service.use": "795",
  "daguerreotypes.look": "805",
  "Rue Hautefeuille.firstenter": "812",
  "Rue Hautefeuille.beforefirstenter": "850",
  "Rue Hautefeuille.beforeenter": "854",
  "Rue Hautefeuille.enter": "870",
  "Rue Hautefeuille.onexit": "920",
  "letter.look": "927",
  "letter.read": "929",
  "notary reply.read": "931",
  "notary reply.look": "933",
  "notary reply.init": "935",
  "Tardivel letter.read": "936",
  "Tardivel letter.look": "938",
  "balcony.description": "940",
  "balcony.enter": "947",
  "balcony.beforeenter": "968",
  "Natural History Museum.beforefirstenter": "974",
  "Natural History Museum.onexit": "975",
  "Natural History Museum.enter": "976",
  "Natural History Museum.beforeenter": "977",
  "Natural History Museum.firstenter": "988",
  "curiosity shops.beforefirstenter": "990",
  "curiosity shops.onexit": "993",
  "curiosity shops.beforeenter": "994",
  "old furniture.look": "1005",
  "Book_unlock.script": "1011",
  "Hort_unlock.script": "1020",
  "Barberou.speak": "1029",
  "countryside.description": "1119",
  "countryside.firstenter": "1135",
  "countryside.beforeenter": "1139",
  "countryside.enter": "1155",
  "countryside.onexit": "1162",
  "Admiralty.firstenter": "1169",
  "Admiralty.beforefirstenter": "1170",
  "Admiralty.beforeenter": "1171",
  "Admiralty.enter": "1240",
  "horticultural suppliers.firstenter": "1282",
  "horticultural suppliers.beforefirstenter": "1285",
  "horticultural suppliers.enter": "1287",
  "horticultural suppliers.onexit": "1288",
  "bookshop.firstenter": "1292",
  "bookshop.beforefirstenter": "1316",
  "bookshop.enter": "1318",
  "bookshop.onexit": "1319",
  "Dumouchel.speak": "1323",
  "Journey.beforeenter": "1385",
  "House.description": "1398",
  "House.enter": "1405",
  "House.onexit": "1442",
  "House.beforeenter": "1448",
  "GOTOgarden.script": "1455",
  "garden.description": "1458",
  "garden.enter": "1465",
  "garden.beforeenter": "1466",
  "instructions": "1474",
  "hint": "1476",
  "score": "1518",
  "Call friend": "1526",
  "Clear": "1536",
  "serif off": "1539",
  "serif on": "1543",
  "font small": "1547",
  "font medium": "1551",
  "font large": "1555",
  "settings": "1559",
  "Progress": "1561",
  "authorCmd": "1569",
  "Dictionary": "1571",
  "Acknowledgements": "1573",
  "Novel": "1575",
  "Gender": "1620",
  "Speak_B_Ch1": "1671",
  "Speak_P_Ch1": "1901",
  "Notary_Letters": "2116",
  "Notary_reply": "2213",
  "Tardivel_letter": "2263",
  "Hints_Ch1": "2300",
  "Hints_Ch1_locations": "2326",
  "Ch1_hats": "2465",
  "Ch1_exclamation": "2493",
  "Ch1_exclamation_2": "2504",
  "Ch1_wheels": "2513",
  "Ch1_restaurant": "2526",
  "Ch1_bar": "2555",
  "Ch1_Rue_St_Martin": "2581",
  "Ch1_will": "2616",
  "Ch1_letter": "2650",
  "Ch1_letter_recover": "2654",
  "Ch1_notary_reply": "2658",
  "CH1_Tardivel_letter": "2669",
  "CH1_Savigny": "2682",
  "Ch1_Inheritance": "2730",
  "Ch1_cook": "2747",
  "Ch1_End": "2754",
  "Start_help": "2766"
 },
 "blocks": {
  "1": [],
  "2": [
   [
    "EnableTimer",
    [
     "Start_help"
    ],
    null,
    3
   ]
  ],
  "4": [
   [
    "DisableTimer",
    [
     "Start_help"
    ],
    null,
    5
   ]
  ],
  "6": [
   [
    "Acknowledgements",
    [],
    null,
    7
   ]
  ],
  "8": [
   [
    "Acknowledgements",
    [],
    null,
    9
   ]
  ],
  "10": [
   [
    "Novel",
    [],
    null,
    11
   ]
  ],
  "12": [
   [
    "if",
    [
     "(GetBoolean(novel, \"novel_entered\"))"
    ],
    "13",
    14
   ],
   [
    "else",
    [
     ""
    ],
    "16",
    17
   ]
  ],
  "13": [
   [
    "Novel",
    [],
    null,
    15
   ]
  ],
  "16": [
   [
    "AddToInventory",
    [
     "novel"
    ],
    null,
    18
   ],
   [
    "SetObjectFlagOn",
    [
     "novel",
     "novel_entered"
    ],
    null,
    19
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "Ch1"
    ],
    null,
    20
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "Dialogue"
    ],
    null,
    21
   ],
   [
    "SetObjectFlagOn",
    [
     "novel",
     "refrain"
    ],
    null,
    22
   ],
   [
    "ClearScreen",
    [],
    null,
    23
   ],
   [
    "PrintCentered",
    [
     "<br/><br/><b>CHAPTER ONE</b><br/><br/><blockquote><blockquote><blockquote><I>In which introductions are made and a generous and unexpected inheritance changes everything.</I><br/></blockquote></blockquote></blockquote><br/><br/>"
    ],
    null,
    24
   ],
   [
    "wait",
    [],
    "25",
    26
   ]
  ],
  "25": [
   [
    "ClearScreen",
    [],
    null,
    27
   ],
   [
    "MoveObject",
    [
     "player",
     "Meeting"
    ],
    null,
    28
   ]
  ],
  "29": [
   [
    "SetObjectFlagOff",
    [
     "novel",
     "novel_taken"
    ],
    null,
    30
   ],
   [
    "SetObjectFlagOff",
    [
     "novel",
     "novel_entered"
    ],
    null,
    31
   ]
  ],
  "32": [],
  "33": [],
  "34": [],
  "35": [
   [
    "ClearScreen",
    [],
    null,
    36
   ]
  ],
  "37": [
   [
    "firsttime",
    [],
    "38",
    39
   ],
   [
    "otherwise",
    [],
    "62",
    63
   ]
  ],
  "38": [
   [
    "ShowMenu",
    [
     "(\"Which door do you want to take?\", washroom, false)"
    ],
    "40",
    41
   ]
  ],
  "40": [
   [
    "switch",
    [
     "(result)"
    ],
    "42",
    43
   ],
   [
    "SetObjectFlagOff",
    [
     "Waiter",
     "menu"
    ],
    null,
    53
   ],
   [
    "SetObjectFlagOn",
    [
     "Waiter",
     "order"
    ],
    null,
    54
   ],
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "Ch1_restaurant_1"
    ],
    null,
    55
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "56",
    57
   ],
   [
    "else",
    [
     ""
    ],
    "59",
    60
   ]
  ],
  "42": [
   [
    "case",
    [
     "(\"Ladies\")"
    ],
    "44",
    45
   ],
   [
    "case",
    [
     "(\"Unmarked\")"
    ],
    "47",
    48
   ],
   [
    "case",
    [
     "(\"Gentleman\")"
    ],
    "50",
    51
   ]
  ],
  "44": [
   [
    "SetObjectFlagOn",
    [
     "washroom",
     "female"
    ],
    null,
    46
   ]
  ],
  "47": [
   [
    "SetObjectFlagOn",
    [
     "washroom",
     "unmarked"
    ],
    null,
    49
   ]
  ],
  "50": [
   [
    "SetObjectFlagOn",
    [
     "washroom",
     "male"
    ],
    null,
    52
   ]
  ],
  "56": [
   [
    "MoveObject",
    [
     "Bouvard",
     "washroom"
    ],
    null,
    58
   ]
  ],
  "59": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "washroom"
    ],
    null,
    61
   ]
  ],
  "62": [
   [
    "msg",
    [
     "The washrooms all appear to be busy."
    ],
    null,
    64
   ]
  ],
  "65": [
   [
    "DisableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    66
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    67
   ],
   [
    "DisableTimer",
    [
     "Ch1_wheels"
    ],
    null,
    68
   ],
   [
    "DisableTimer",
    [
     "Ch1_twilight"
    ],
    null,
    69
   ]
  ],
  "70": [],
  "71": [
   [
    "SetObjectFlagOn",
    [
     "Waiter",
     "menu"
    ],
    null,
    72
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "Ch1_restaurant_1"
    ],
    null,
    73
   ]
  ],
  "74": [
   [
    "if",
    [
     "(game.pov.parent = restaurant)"
    ],
    "75",
    76
   ],
   [
    "else",
    [
     "if (game.pov.parent = coffee house)"
    ],
    "83",
    84
   ]
  ],
  "75": [
   [
    "firsttime",
    [],
    "77",
    78
   ],
   [
    "otherwise",
    [],
    "80",
    81
   ]
  ],
  "77": [
   [
    "msg",
    [
     "His movement is quick and forward, a little too precise you might say. He plays his role well. There is nothing here to surprise you. "
    ],
    null,
    79
   ]
  ],
  "80": [
   [
    "msg",
    [
     " He remains diligent in his role. "
    ],
    null,
    82
   ]
  ],
  "83": [
   [
    "if",
    [
     "(GetBoolean(billiard table, \"played\"))"
    ],
    "85",
    86
   ],
   [
    "else",
    [
     ""
    ],
    "103",
    104
   ]
  ],
  "85": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"seen\"))"
    ],
    "87",
    88
   ],
   [
    "else",
    [
     ""
    ],
    "95",
    96
   ]
  ],
  "87": [
   [
    "firsttime",
    [],
    "89",
    90
   ],
   [
    "otherwise",
    [],
    "92",
    93
   ]
  ],
  "89": [
   [
    "msg",
    [
     "He exerts himself, above and beyond, having diligently run to fetch the billiard balls each time they strayed into the far corners of the room."
    ],
    null,
    91
   ]
  ],
  "92": [
   [
    "msg",
    [
     "He remains diligent in his role. "
    ],
    null,
    94
   ]
  ],
  "95": [
   [
    "firsttime",
    [],
    "97",
    98
   ],
   [
    "otherwise",
    [],
    "100",
    101
   ]
  ],
  "97": [
   [
    "msg",
    [
     "Yet another waiter who plays their role well (and could even be the very same waiter from the restaurant for you all you know!). In this case, he has gone beyond the call of duty, having diligently run to fetch the billiard balls each time they strayed into the far corners of the room."
    ],
    null,
    99
   ]
  ],
  "100": [
   [
    "msg",
    [
     " He remains diligent in his role. "
    ],
    null,
    102
   ]
  ],
  "103": [
   [
    "firsttime",
    [],
    "105",
    106
   ],
   [
    "otherwise",
    [],
    "109",
    110
   ]
  ],
  "105": [
   [
    "msg",
    [
     "Yet another waiter who plays their role well (and could even be the very same waiter from the restaurant for you all you know!)."
    ],
    null,
    107
   ],
   [
    "SetObjectFlagOn",
    [
     "Waiter",
     "seen"
    ],
    null,
    108
   ]
  ],
  "109": [
   [
    "msg",
    [
     "He remains diligent in his role. "
    ],
    null,
    111
   ]
  ],
  "112": [
   [
    "if",
    [
     "(game.pov.parent = restaurant)"
    ],
    "113",
    114
   ],
   [
    "else",
    [
     "if (game.pov.parent = coffee house)"
    ],
    "134",
    135
   ]
  ],
  "113": [
   [
    "firsttime",
    [],
    "115",
    116
   ],
   [
    "otherwise",
    [],
    "119",
    120
   ]
  ],
  "115": [
   [
    "msg",
    [
     "You call to the waiter and, before you even need say a word, you are pointed discreetly in the direction of the {command:go to washrooms:washrooms}."
    ],
    null,
    117
   ],
   [
    "MakeExitVisible",
    [
     "GOTOwashrooms"
    ],
    null,
    118
   ]
  ],
  "119": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"order\"))"
    ],
    "121",
    122
   ],
   [
    "else",
    [
     ""
    ],
    "131",
    132
   ]
  ],
  "121": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "123",
    124
   ],
   [
    "else",
    [
     ""
    ],
    "126",
    127
   ],
   [
    "EnableTimer",
    [
     "Ch1_restaurant"
    ],
    null,
    129
   ],
   [
    "SetObjectFlagOff",
    [
     "Waiter",
     "order"
    ],
    null,
    130
   ]
  ],
  "123": [
   [
    "msg",
    [
     "You ask for the menu."
    ],
    null,
    125
   ]
  ],
  "126": [
   [
    "msg",
    [
     "Before you can say anything, Bouvard asks for the menu. "
    ],
    null,
    128
   ]
  ],
  "131": [
   [
    "msg",
    [
     "The waiter appears occupied just at the moment. "
    ],
    null,
    133
   ]
  ],
  "134": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"bar\"))"
    ],
    "136",
    137
   ],
   [
    "else",
    [
     ""
    ],
    "139",
    140
   ]
  ],
  "136": [
   [
    "msg",
    [
     "You can't seem to get his attention. {once:Having chased after countless billiard balls the waiter is perhaps not in the mood to talk. You might find it best to just leave.}"
    ],
    null,
    138
   ]
  ],
  "139": [
   [
    "msg",
    [
     "The waiter appears occupied just at the moment. "
    ],
    null,
    141
   ]
  ],
  "142": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"order\"))"
    ],
    "143",
    144
   ],
   [
    "else",
    [
     ""
    ],
    "146",
    147
   ]
  ],
  "143": [
   [
    "msg",
    [
     "'Yes, indeed', the waiter replies, 'I believe I showed you earlier. The {command:go to washrooms:washrooms} are still where they were'."
    ],
    null,
    145
   ]
  ],
  "146": [
   [
    "msg",
    [
     "'Indeed,', the waiter replies politely, pointing you in the right direction of the {command:go to washrooms:washrooms}."
    ],
    null,
    148
   ],
   [
    "MakeExitVisible",
    [
     "GOTOwashrooms"
    ],
    null,
    149
   ]
  ],
  "150": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"order\"))"
    ],
    "151",
    152
   ],
   [
    "else",
    [
     ""
    ],
    "160",
    161
   ]
  ],
  "151": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "153",
    154
   ],
   [
    "else",
    [
     ""
    ],
    "156",
    157
   ],
   [
    "EnableTimer",
    [
     "Ch1_restaurant"
    ],
    null,
    159
   ]
  ],
  "153": [
   [
    "msg",
    [
     "You ask for the menu."
    ],
    null,
    155
   ]
  ],
  "156": [
   [
    "msg",
    [
     "Before you can say anything, Bouvard asks for the menu. "
    ],
    null,
    158
   ]
  ],
  "160": [
   [
    "msg",
    [
     "The waiter appears occupied just at the moment. "
    ],
    null,
    162
   ]
  ],
  "163": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "164",
    165
   ],
   [
    "else",
    [
     ""
    ],
    "168",
    169
   ]
  ],
  "164": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "coffee house"
    ],
    null,
    166
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "coffee house"
    ],
    null,
    167
   ]
  ],
  "168": [
   [
    "MoveObject",
    [
     "Bouvard",
     "coffee house"
    ],
    null,
    170
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "coffee house"
    ],
    null,
    171
   ]
  ],
  "172": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    173
   ]
  ],
  "174": [
   [
    "if",
    [
     "(GetBoolean(hat, \"hat_taken\"))"
    ],
    "175",
    176
   ],
   [
    "else",
    [
     ""
    ],
    "183",
    184
   ]
  ],
  "175": [
   [
    "if",
    [
     "(GetBoolean(hat, \"hat_worn\"))"
    ],
    "177",
    178
   ],
   [
    "else",
    [
     ""
    ],
    "180",
    181
   ]
  ],
  "177": [
   [
    "msg",
    [
     "You can't see it while you are wearing it, at least not without a mirror. "
    ],
    null,
    179
   ]
  ],
  "180": [
   [
    "msg",
    [
     "It is your trusted hat."
    ],
    null,
    182
   ]
  ],
  "183": [
   [
    "msg",
    [
     "Written on the inside of the brim is the name 'Bouvard'."
    ],
    null,
    185
   ]
  ],
  "186": [
   [
    "SetObjectFlagOff",
    [
     "hat",
     "hat_taken"
    ],
    null,
    187
   ]
  ],
  "188": [
   [
    "DisableTimer",
    [
     "Ch1_hats"
    ],
    null,
    189
   ],
   [
    "SetObjectFlagOn",
    [
     "hat",
     "hat_taken"
    ],
    null,
    190
   ],
   [
    "ChangePOV",
    [
     "Bouvard"
    ],
    null,
    191
   ],
   [
    "AddToInventory",
    [
     "hat"
    ],
    null,
    192
   ],
   [
    "AddToInventory",
    [
     "novel"
    ],
    null,
    193
   ],
   [
    "ClearScreen",
    [],
    null,
    194
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Introduction"
    ],
    null,
    195
   ],
   [
    "MakeObjectVisible",
    [
     "Pecuchet"
    ],
    null,
    196
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    197
   ],
   [
    "MoveObject",
    [
     "cap",
     "Pecuchet"
    ],
    null,
    198
   ],
   [
    "MakeObjectVisible",
    [
     "Bouvard"
    ],
    null,
    199
   ],
   [
    "if",
    [
     "(GetBoolean(person, \"meeting_spoken\"))"
    ],
    "200",
    201
   ],
   [
    "else",
    [
     ""
    ],
    "203",
    204
   ]
  ],
  "200": [
   [
    "msg",
    [
     "You duly pick up your hat and offer an introduction, noting what a pleasure it is to have chanced upon such a meeting: <br/><br/>'My name is Bouvard', you say.<br/><br/>'My name is {command:speak to Pecuchet:Pécuchet},' comes the reply, 'and indeed what a pleasure it is!'<br/><br/>"
    ],
    null,
    202
   ]
  ],
  "203": [
   [
    "msg",
    [
     "Upon picking up your hat you offer your introduction, noting what a pleasure it is to have chanced upon such a meeting: <br/><br/>'My name is Bouvard', you say.<br/><br/>'My name is {command:speak to Pecuchet:Pécuchet},' comes the reply, 'and indeed what a pleasure it is!'"
    ],
    null,
    205
   ]
  ],
  "206": [
   [
    "SetObjectFlagOn",
    [
     "hat",
     "hat_worn"
    ],
    null,
    207
   ]
  ],
  "208": [
   [
    "SetObjectFlagOff",
    [
     "hat",
     "hat_worn"
    ],
    null,
    209
   ]
  ],
  "210": [
   [
    "if",
    [
     "(GetBoolean(cap, \"cap_taken\"))"
    ],
    "211",
    212
   ],
   [
    "else",
    [
     ""
    ],
    "219",
    220
   ]
  ],
  "211": [
   [
    "if",
    [
     "(GetBoolean(cap, \"cap_worn\"))"
    ],
    "213",
    214
   ],
   [
    "else",
    [
     ""
    ],
    "216",
    217
   ]
  ],
  "213": [
   [
    "msg",
    [
     "You can't see it while you are wearing it, at least not without a mirror. "
    ],
    null,
    215
   ]
  ],
  "216": [
   [
    "msg",
    [
     "It is your trusted cap."
    ],
    null,
    218
   ]
  ],
  "219": [
   [
    "msg",
    [
     "Written on the inside of the brim is the name 'Pécuchet'."
    ],
    null,
    221
   ]
  ],
  "222": [
   [
    "SetObjectFlagOff",
    [
     "cap",
     "cap_taken"
    ],
    null,
    223
   ]
  ],
  "224": [
   [
    "DisableTimer",
    [
     "Ch1_hats"
    ],
    null,
    225
   ],
   [
    "SetObjectFlagOn",
    [
     "cap",
     "cap_taken"
    ],
    null,
    226
   ],
   [
    "ChangePOV",
    [
     "Pecuchet"
    ],
    null,
    227
   ],
   [
    "AddToInventory",
    [
     "cap"
    ],
    null,
    228
   ],
   [
    "AddToInventory",
    [
     "novel"
    ],
    null,
    229
   ],
   [
    "ClearScreen",
    [],
    null,
    230
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Introduction"
    ],
    null,
    231
   ],
   [
    "MakeObjectVisible",
    [
     "Bouvard"
    ],
    null,
    232
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    233
   ],
   [
    "MoveObject",
    [
     "hat",
     "Bouvard"
    ],
    null,
    234
   ],
   [
    "MakeObjectVisible",
    [
     "Pecuchet"
    ],
    null,
    235
   ],
   [
    "if",
    [
     "(GetBoolean(person, \"meeting_spoken\"))"
    ],
    "236",
    237
   ],
   [
    "else",
    [
     ""
    ],
    "239",
    240
   ]
  ],
  "236": [
   [
    "msg",
    [
     "You duly pick up your hat and offer an introduction, noting what a pleasure it is to have chanced upon such a meeting: <br/><br/>'My name is Pécuchet', you say.<br/><br/>'My name is {command:speak to Bouvard:Bouvard},' comes the reply, 'and indeed what a pleasure it is!'"
    ],
    null,
    238
   ]
  ],
  "239": [
   [
    "msg",
    [
     "Upon picking up your hat you offer your introduction, noting what a pleasure it is to have chanced upon such a meeting: <br/><br/>'My name is Pécuchet', you say.<br/><br/>'My name is {command:speak to Bouvard:Bouvard},' comes the reply, 'and indeed what a pleasure it is!'"
    ],
    null,
    241
   ]
  ],
  "242": [
   [
    "SetObjectFlagOn",
    [
     "cap",
     "cap_worn"
    ],
    null,
    243
   ]
  ],
  "244": [
   [
    "SetObjectFlagOff",
    [
     "cap",
     "cap_worn"
    ],
    null,
    245
   ]
  ],
  "246": [
   [
    "msg",
    [
     "<br/>{once:'Look here!' you say. 'We both had the same idea to write our names in our hats!'<br/><br/>'Yes, indeed,' the person replies, 'for someone at the office might walk off with mine'.<br/><br/>'Tis the same way with me. I work in an office too.'<br/><br/>You gaze at one another. You are quite charmed by the person's agreeable appearance.} Your new acquaintance makes a polite gesture for you to retrieve your headpiece.<br/><br/>'After you...'<br/><br/> "
    ],
    null,
    247
   ],
   [
    "SetObjectFlagOn",
    [
     "person",
     "meeting_spoken"
    ],
    null,
    248
   ],
   [
    "firsttime",
    [],
    "249",
    250
   ],
   [
    "otherwise",
    [],
    "253",
    254
   ]
  ],
  "249": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    251
   ],
   [
    "EnableTimer",
    [
     "Ch1_hats"
    ],
    null,
    252
   ]
  ],
  "253": [
   [
    "IncreaseScore",
    [
     "0"
    ],
    null,
    255
   ]
  ],
  "256": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Dialogue\"))"
    ],
    "257",
    258
   ]
  ],
  "257": [
   [
    "Speak_B_Ch1",
    [],
    null,
    259
   ]
  ],
  "260": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "261",
    262
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "267",
    268
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "273",
    274
   ],
   [
    "else",
    [
     ""
    ],
    "279",
    280
   ]
  ],
  "261": [
   [
    "msg",
    [
     "Bouvard's agreeable appearance is quite charming. {once:Standing taller than you, his attire is linen, with waistcoat unbuttoned and cravat in hand. His blue eyes, always half-closed, shine out from his fresh-coloured face. His trousers, with big flaps, creased at the end over beaver shoes, take the shape of his stomach, making the shirt bulge out at the waist; and his fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. His lips are pursed in a kind of continuous whistle.}"
    ],
    null,
    263
   ],
   [
    "firsttime",
    [],
    "264",
    265
   ]
  ],
  "264": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    266
   ]
  ],
  "267": [
   [
    "msg",
    [
     "Bouvard's agreeable appearance is quite charming. {once:Standing taller than you, her attire is linen, with waistcoat unbuttoned and cravat in hand. Her blue eyes, always half-closed, shine out from her fresh-coloured face. Her trousers, with big flaps, creased at the end over beaver shoes, take the shape of her stomach, making the shirt bulge out at the waist; and her fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. Her lips are pursed in a kind of continuous whistle.}"
    ],
    null,
    269
   ],
   [
    "firsttime",
    [],
    "270",
    271
   ]
  ],
  "270": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    272
   ]
  ],
  "273": [
   [
    "msg",
    [
     "Bouvard's agreeable appearance is quite charming. {once:Standing taller than you, their attire is linen, with waistcoat unbuttoned and cravat in hand. Their blue eyes, always half-closed, shine out from their fresh-coloured face. Their trousers, with big flaps, creased at the end over beaver shoes, take the shape of their stomach, making the shirt bulge out at the waist; and their fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. Their lips are pursed in a kind of continuous whistle.} "
    ],
    null,
    275
   ],
   [
    "firsttime",
    [],
    "276",
    277
   ]
  ],
  "276": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    278
   ]
  ],
  "279": [
   [
    "msg",
    [
     "It is premature to be looking too intently. Try to get a good look at yourself first. <br/>"
    ],
    null,
    281
   ]
  ],
  "282": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Dialogue\"))"
    ],
    "283",
    284
   ]
  ],
  "283": [
   [
    "Speak_P_Ch1",
    [],
    null,
    285
   ]
  ],
  "286": [
   [
    "firsttime",
    [],
    "287",
    288
   ],
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"nightshirt\"))"
    ],
    "290",
    291
   ],
   [
    "else",
    [
     ""
    ],
    "301",
    302
   ]
  ],
  "287": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    289
   ]
  ],
  "290": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "292",
    293
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "295",
    296
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "298",
    299
   ]
  ],
  "292": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a printed cotton nightshirt, one would have thought he wore a wig, so flat and black are the locks which adorned the high skull. His face seems entirely in profile, on account of the nose, which descends very low. His legs are entirely out of proportion with the length of the torso. He has a loud, booming voice.}<br/>"
    ],
    null,
    294
   ]
  ],
  "295": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a printed cotton nightshirt, one would have thought she wore a wig, so flat and black are the locks which adorned the high skull. Her face seems entirely in profile, on account of the nose, which descends very low. Her legs are entirely out of proportion with the length of the torso. She has a loud, booming voice.}<br/>"
    ],
    null,
    297
   ]
  ],
  "298": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a printed cotton nightshirt, one would have thought they wore a wig, so flat and black are the locks which adorned the high skull. Their face seems entirely in profile, on account of the nose, which descends very low. Their legs are entirely out of proportion with the length of the torso. They have a loud, booming voice.}<br/>"
    ],
    null,
    300
   ]
  ],
  "301": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "303",
    304
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "306",
    307
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "309",
    310
   ],
   [
    "else",
    [
     ""
    ],
    "312",
    313
   ]
  ],
  "303": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a brown frock-coat, one would have thought he wore a wig, so flat and black are the locks which adorned the high skull. His face seems entirely in profile, on account of the nose, which descends very low. His legs, confined in tight twill trousers, are entirely out of proportion with the length of the torso. He has a loud, booming voice.}<br/>"
    ],
    null,
    305
   ]
  ],
  "306": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a brown frock-coat, one would have thought she wore a wig, so flat and black are the locks which adorned the high skull. Her face seems entirely in profile, on account of the nose, which descends very low. Her legs, confined in tight twill trousers, are entirely out of proportion with the length of the torso. She has a loud, booming voice.}<br/>"
    ],
    null,
    308
   ]
  ],
  "309": [
   [
    "msg",
    [
     "You admire Pécuchet’s serious demeanor. {once:Standing shorter than you, a little bent, and enveloped in a brown frock-coat, one would have thought they wore a wig, so flat and black are the locks which adorned the high skull. Their face seems entirely in profile, on account of the nose, which descends very low. Their legs, confined in tight twill trousers, are entirely out of proportion with the length of the torso. They have a loud, booming voice.}<br/>"
    ],
    null,
    311
   ]
  ],
  "312": [
   [
    "msg",
    [
     "It is premature to be looking too intently. Try to get a good look at yourself first. <br/>"
    ],
    null,
    314
   ]
  ],
  "315": [
   [
    "Notary_Letters",
    [],
    null,
    316
   ]
  ],
  "317": [
   [
    "firsttime",
    [],
    "318",
    319
   ],
   [
    "otherwise",
    [],
    "322",
    323
   ]
  ],
  "318": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    320
   ],
   [
    "msg",
    [
     "The canal is enclosed by two locks, its inky black water stretches out in a straight line. Beyond the canal, between the houses which separate the timber-yards, the great pure sky breaks into ultramarine pieces; and under the reverberating light of the sun, the white façades, the slate roofs, and the granite wharves glow dazzlingly. In the distance arises a confused noise in the sultry atmosphere; and the idleness of Sunday, as well as the melancholy engendered by the summer heat, seems to hang heavy with a universal languor."
    ],
    null,
    321
   ]
  ],
  "322": [
   [
    "msg",
    [
     "The canal is enclosed by two locks, its inky black water stretches out in a straight line. "
    ],
    null,
    324
   ]
  ],
  "325": [
   [
    "DisableTimer",
    [
     "Ch1_hats"
    ],
    null,
    326
   ],
   [
    "EnableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    327
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "Ch1_intro"
    ],
    null,
    328
   ],
   [
    "SetObjectFlagOn",
    [
     "Introduction",
     "hint_intro1"
    ],
    null,
    329
   ]
  ],
  "330": [
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "Ch_intro"
    ],
    null,
    331
   ]
  ],
  "332": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    333
   ]
  ],
  "334": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "335",
    336
   ],
   [
    "else",
    [
     ""
    ],
    "344",
    345
   ]
  ],
  "335": [
   [
    "msg",
    [
     "At the edge of the quay you see a prostitute with a solider - sallow, with black hair, and marked with smallpox. {once:She leans on the soldier's arm, dragging her feet along, and swaying on her hips. When she is a short distance from you both, you indulge in a coarse remark. Pécuchet turns red in the face, and, no doubt to avoid answering, gives a look to indicate the fact that a priest is coming in your direction.<br/><br/>The ecclesiastic slowly walks down the avenue lined by thin elm trees. Out of prejudice against Jesuits, you express relief once the priest's three-cornered hat can no longer be seen. Pécuchet, without absolving them from blame, exhibits some deference for religion.}"
    ],
    null,
    337
   ],
   [
    "firsttime",
    [],
    "338",
    339
   ],
   [
    "otherwise",
    [],
    "341",
    342
   ]
  ],
  "338": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    340
   ]
  ],
  "341": [
   [
    "IncreaseScore",
    [
     "0"
    ],
    null,
    343
   ]
  ],
  "344": [
   [
    "msg",
    [
     "At the edge of the quay you see a prostitute with a solider - sallow, with black hair, and marked with smallpox. {once:She leans on the soldier's arm, dragging her feet along, and swaying on her hips. When she is a short distance from you both, Bouvard indulges in a coarse remark. You turn red in the face, and, no doubt to avoid answering, give a look to indicate the fact that a priest is coming in your direction.<br/><br/>The ecclesiastic slowly walks down the avenue lined by thin elm trees. Out of prejudice against Jesuits, Bouvard expresses relief once the priest's three-cornered hat can no longer be seen. Without absolving them from blame, you exhibit some deference for religion.}"
    ],
    null,
    346
   ],
   [
    "firsttime",
    [],
    "347",
    348
   ],
   [
    "otherwise",
    [],
    "350",
    351
   ]
  ],
  "347": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    349
   ]
  ],
  "350": [
   [
    "IncreaseScore",
    [
     "0"
    ],
    null,
    352
   ]
  ],
  "353": [
   [
    "msg",
    [
     "Your eyes wander over the heaps of stones for building, over the hideous water in which a truss of straw is floating, over a factory chimney rising towards the horizon. {once:The sewers send forth their poisonous exhalations. You both turn to the opposite side, and here see only the walls of the public granary.}"
    ],
    null,
    354
   ],
   [
    "firsttime",
    [],
    "355",
    356
   ]
  ],
  "355": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    357
   ]
  ],
  "358": [
   [
    "ClearScreen",
    [],
    null,
    359
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "Ch1_restaurant_1"
    ],
    null,
    360
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "361",
    362
   ],
   [
    "else",
    [
     ""
    ],
    "365",
    366
   ]
  ],
  "361": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "restaurant"
    ],
    null,
    363
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "restaurant"
    ],
    null,
    364
   ]
  ],
  "365": [
   [
    "MoveObject",
    [
     "Bouvard",
     "restaurant"
    ],
    null,
    367
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "restaurant"
    ],
    null,
    368
   ]
  ],
  "369": [],
  "370": [
   [
    "Gender",
    [],
    null,
    371
   ]
  ],
  "372": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "373",
    374
   ],
   [
    "else",
    [
     ""
    ],
    "384",
    385
   ]
  ],
  "373": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "375",
    376
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "378",
    379
   ],
   [
    "else",
    [
     ""
    ],
    "381",
    382
   ]
  ],
  "375": [
   [
    "msg",
    [
     "You look back at yourself in your linen attire, with waistcoat unbuttoned and cravat in hand. {once:Your blue eyes shine out from your fresh-coloured face and your fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. You say to yourself: '<i>He is quite charming</I>!'}"
    ],
    null,
    377
   ]
  ],
  "378": [
   [
    "msg",
    [
     "You look back at yourself in your linen attire, with waistcoat unbuttoned and cravat in hand. {once:Your blue eyes shine out from your fresh-coloured face and your fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. You say to yourself:  '<I>She is quite charming</I>!'}"
    ],
    null,
    380
   ]
  ],
  "381": [
   [
    "msg",
    [
     "You look back at yourself in your linen attire, with waistcoat unbuttoned and cravat in hand. {once:Your blue eyes shine out from your fresh-coloured face and your fair hair, which of its own accord grows in tiny curls, gives a somewhat childish look. You say to yourself: ' '<I>You are quite charming</I>!'}"
    ],
    null,
    383
   ]
  ],
  "384": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "386",
    387
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "389",
    390
   ],
   [
    "else",
    [
     ""
    ],
    "392",
    393
   ]
  ],
  "386": [
   [
    "msg",
    [
     "You look back at yourself, a little bent, enveloped in your brown frock-coat. Your face appears as if entirely in profile on account of your nose, which descends very low. You say to yourself: '<I>He has quite the serious demeanor</I>!'"
    ],
    null,
    388
   ]
  ],
  "389": [
   [
    "msg",
    [
     "You look back at yourself, a little bent, enveloped in your brown frock-coat. {once:Your face appears as if entirely in profile on account of your nose, which descends very low. You say to yourself: <I>She has quite the serious demeanor</I>!'}"
    ],
    null,
    391
   ]
  ],
  "392": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "394",
    395
   ],
   [
    "msg",
    [
     "You look back at yourself, a little bent, enveloped in your brown frock-coat. {once:Your face appears as if entirely in profile on account of your nose, which descends very low. You say to yourself: '<I>You have quite the serious demeanor</I>!'}"
    ],
    null,
    396
   ]
  ],
  "394": [],
  "397": [
   [
    "EnableTimer",
    [
     "Ch1_bar"
    ],
    null,
    398
   ]
  ],
  "399": [
   [
    "MoveObject",
    [
     "Waiter",
     "coffee house"
    ],
    null,
    400
   ]
  ],
  "401": [
   [
    "ClearScreen",
    [],
    null,
    402
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "403",
    404
   ],
   [
    "else",
    [
     ""
    ],
    "408",
    409
   ]
  ],
  "403": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    405
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue St Martin"
    ],
    null,
    406
   ],
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    407
   ]
  ],
  "408": [
   [
    "AddToInventory",
    [
     "nightshirt"
    ],
    null,
    410
   ],
   [
    "WearGarment",
    [
     "nightshirt"
    ],
    null,
    411
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue St Martin"
    ],
    null,
    412
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    413
   ],
   [
    "MakeObjectVisible",
    [
     "nightshirt"
    ],
    null,
    414
   ]
  ],
  "415": [
   [
    "firsttime",
    [],
    "416",
    417
   ],
   [
    "otherwise",
    [],
    "449",
    450
   ]
  ],
  "416": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    418
   ],
   [
    "SetObjectFlagOn",
    [
     "billiard table",
     "played"
    ],
    null,
    419
   ],
   [
    "SetObjectFlagOn",
    [
     "Waiter",
     "bar"
    ],
    null,
    420
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "421",
    422
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "435",
    436
   ]
  ],
  "421": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "423",
    424
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "427",
    428
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "431",
    432
   ]
  ],
  "423": [
   [
    "msg",
    [
     "You fancy trying balancing feats with a billiard-cue and two ivory balls, as one of your friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. Pécuchet picks a quarrel with him, and when the coffee-house keeper then comes on the scene, refuses to listen to his pleas and even quibbles over the bill.<br/><br/>Pécuchet proposes to finish the evening quietly at his abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    425
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    426
   ]
  ],
  "427": [
   [
    "msg",
    [
     "You fancy trying balancing feats with a billiard-cue and two ivory balls, as one of your friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. Pécuchet picks a quarrel with him, and when the coffee-house keeper then comes on the scene, refuses to listen to his pleas and even quibbles over the bill.<br/><br/>Pécuchet proposes to finish the evening quietly at her abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    429
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    430
   ]
  ],
  "431": [
   [
    "msg",
    [
     "You fancy trying balancing feats with a billiard-cue and two ivory balls, as one of your friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. Pécuchet picks a quarrel with him, and when the coffee-house keeper then comes on the scene, refuses to listen to his pleas and even quibbles over the bill.<br/><br/>Pécuchet propose to finish the evening quietly at their abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    433
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    434
   ]
  ],
  "435": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "437",
    438
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "441",
    442
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "445",
    446
   ]
  ],
  "437": [
   [
    "msg",
    [
     "Bouvard fancies trying balancing feats with a billiard-cue and two ivory balls, as one of his friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. You pick a quarrel with him, and when the coffee-house keeper then comes on the scene, refuse to listen to his pleas and even quibble over the bill.<br/><br/>You propose to finish the evening quietly at your abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    439
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    440
   ]
  ],
  "441": [
   [
    "msg",
    [
     "Bouvard fancies trying balancing feats with a billiard-cue and two ivory balls, as one of her friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. You pick a quarrel with him, and when the coffee-house keeper then comes on the scene, refuse to listen to his pleas and even quibble over the bill.<br/><br/>You propose to finish the evening quietly at your abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    443
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    444
   ]
  ],
  "445": [
   [
    "msg",
    [
     "Bouvard fancies trying balancing feats with a billiard-cue and two ivory balls, as one of their friends, Barberou, might perform. They invariably fall, and, rolling along the floor between people’s legs, get lost in some distant corner. The waiter, who rises every time to search for them on all-fours under the benches, ends up making a complaint. You pick a quarrel with him, and when the coffee-house keeper then comes on the scene, refuse to listen to his pleas and even quibble over the bill.<br/><br/>You propose to finish the evening quietly at your abode, which is quite near, in the {command:go to Rue St Martin:Rue St. Martin}."
    ],
    null,
    447
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueStMartin"
    ],
    null,
    448
   ]
  ],
  "449": [
   [
    "msg",
    [
     "A number of the billiard balls are missing. You sense it best to keep away from the table from now on. "
    ],
    null,
    451
   ]
  ],
  "452": [
   [
    "firsttime",
    [],
    "453",
    454
   ],
   [
    "otherwise",
    [],
    "456",
    457
   ]
  ],
  "453": [
   [
    "msg",
    [
     "You might look at it... but you can hardly pick up an entire billiard table! "
    ],
    null,
    455
   ]
  ],
  "456": [
   [
    "msg",
    [
     "Nice try!"
    ],
    null,
    458
   ]
  ],
  "459": [
   [
    "if",
    [
     "(GetBoolean(Rue St Martin, \"visited\"))"
    ],
    "460",
    461
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"finally\"))"
    ],
    "474",
    475
   ]
  ],
  "460": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "462",
    463
   ],
   [
    "else",
    [
     ""
    ],
    "464",
    465
   ]
  ],
  "462": [],
  "464": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "466",
    467
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "469",
    470
   ],
   [
    "else",
    [
     ""
    ],
    "472",
    473
   ]
  ],
  "466": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    468
   ]
  ],
  "469": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue St Martin"
    ],
    null,
    471
   ]
  ],
  "472": [],
  "474": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "476",
    477
   ]
  ],
  "476": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    478
   ]
  ],
  "479": [
   [
    "firsttime",
    [],
    "480",
    481
   ],
   [
    "otherwise",
    [],
    "488",
    489
   ]
  ],
  "480": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "482",
    483
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "485",
    486
   ]
  ],
  "482": [
   [
    "msg",
    [
     "<br>As soon as you enter the apartment Pécuchet puts on a kind of cotton nightshirt and shows you about the apartment.<br><br/>A pinewood {command:look at desk:desk}, placed exactly in the centre of the room, causes inconvenience by its sharp corners. All around, scattered in haphazard piles - on the {command:look at shelves:shelves}, on the three {command:look at chairs:chairs}, on the old {command:look at armchair:armchair}, and in the corners - are a number of volumes of the {command:look at Roret:Roret's <I>Encyclopædia</I>}, {command:look at Manual:<I>The Magnetist's Manual</I>}, a {command:look at Fenelon:Fénelon}, and other {command:look at old books:old books}, {command:look at piles:piles of paper}, two {command:look at coconuts:coconuts}, various {command:look at medals:medals}, a {command:look at Turkish:Turkish cap}, and {command:look at shells:shells} brought back from Le Havre. A layer of dust coats the walls, which otherwise had been painted yellow. The {command:look at shoe:shoe-brush} is lying at the side of the {command:look at bed:bed}, the coverings of which hang down. On the ceiling can be seen a large black stain, produced by the smoke of the {command:look at lamp:lamp}.<br>"
    ],
    null,
    484
   ]
  ],
  "485": [
   [
    "msg",
    [
     "<br>As soon as you enter the apartment you put on a cotton nightshirt and show Bouvard about the apartment.<br><br/>A pinewood {command:look at desk:desk}, placed exactly in the centre of the room, causes inconvenience by its sharp corners. All around, scattered in haphazard piles - on the {command:look at shelves:shelves}, on the three {command:look at chairs:chairs}, on the old {command:look at armchair:armchair}, and in the corners - are a number of volumes of the {command:look at Roret:Roret's <I>Encyclopædia</I>}, {command:look at Manual:<I>The Magnetist's Manual</I>}, a {command:look at Fenelon:Fénelon}, and other {command:look at old books:old books}, {command:look at piles:piles of paper}, two {command:look at coconuts:coconuts}, various {command:look at medals:medals}, a {command:look at Turkish:Turkish cap}, and {command:look at shells:shells} brought back from Le Havre. A layer of dust coats the walls, which otherwise had been painted yellow. The {command:look at shoe:shoe-brush} is lying at the side of the {command:look at bed:bed}, the coverings of which hang down. On the ceiling can be seen a large black stain, produced by the smoke of the {command:look at lamp:lamp}.<br>"
    ],
    null,
    487
   ]
  ],
  "488": [
   [
    "msg",
    [
     "A pinewood {command:look at desk:desk}, placed exactly in the centre of the room, causes inconvenience by its sharp corners. All around, scattered in haphazard piles - on the {command:look at shelves:shelves}, on the three {command:look at chairs:chairs}, on the old {command:look at armchair:armchair}, and in the corners - are a number of {command:look at old books:old books}, along with all manner of other things. A layer of dust coats the walls, which otherwise had been painted yellow. On the ceiling can be seen a large black stain, produced by the smoke of the {command:look at lamp:lamp}.<br><br/>"
    ],
    null,
    490
   ]
  ],
  "491": [
   [
    "SetObjectFlagOn",
    [
     "Rue St Martin",
     "evening"
    ],
    null,
    492
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    493
   ],
   [
    "SetObjectFlagOn",
    [
     "Rue St Martin",
     "fresh_air"
    ],
    null,
    494
   ],
   [
    "SetObjectFlagOn",
    [
     "Rue St Martin",
     "visited"
    ],
    null,
    495
   ],
   [
    "SetObjectFlagOn",
    [
     "Rue St Martin",
     "hint"
    ],
    null,
    496
   ]
  ],
  "497": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"finally\"))"
    ],
    "498",
    499
   ]
  ],
  "498": [
   [
    "ClearScreen",
    [],
    null,
    500
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "501",
    502
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "508",
    509
   ]
  ],
  "501": [
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    503
   ],
   [
    "msg",
    [
     "You pace about the room until two in the morning. You will never return here: so much the better! And yet, in order to leave behind something of yourself, you carve your name on the plaster over the fireplace.<br/><br/>The larger portion of the luggage left the night before. The garden implements, the bedsteads, the mattresses, the tables, the chairs, the bathtub, and three casks of Burgundy will go by the Seine, as far as Le Havre, and from there will be despatched to Caen, where Bouvard, awaiting their arrival, will have them brought on to Chavignolles.<br/><br/>But Bouvard’s father's portrait, the armchairs the liqueur-case, the old books, the time-piece, all the precious objects are loaded onto a removal waggon, which will proceed through Nonancourt, Verneuil, and Falaise. You will to accompany it.<br/><br/>You install yourself beside the driver, upon the seat, and, wrapped up in your oldest frock-coat, with a comforter, mittens, and your office foot-warmer, and, on Sunday, the 20th of March, at daybreak, set  forth from the capital."
    ],
    null,
    504
   ],
   [
    "wait",
    [],
    "505",
    506
   ]
  ],
  "505": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Journey"
    ],
    null,
    507
   ]
  ],
  "508": [
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    510
   ],
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "511",
    512
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "517",
    518
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "523",
    524
   ]
  ],
  "511": [
   [
    "msg",
    [
     "Pécuchet paces about the room until two in the morning. He will never return here: so much the better! And yet, in order to leave behind something of himself, he carves his name on the plaster over the fireplace.<br/><br/>The larger portion of the luggage left the night before. The garden implements, the bedsteads, the mattresses, the tables, the chairs, the bathtub, and three casks of Burgundy will go by the Seine, as far as Le Havre, and from there will be despatched to Caen, where you, awaiting their arrival, will have them brought on to Chavignolles.<br/><br/>But your father's portrait, the armchairs the liqueur-case, the old books, the time-piece, all the precious objects are loaded onto a removal waggon, which will proceed through Nonancourt, Verneuil, and Falaise. Pécuchet will to accompany it.<br/><br/>He installs himself beside the driver, upon the seat, and, wrapped up in his oldest frock-coat, with a comforter, mittens, and his office foot-warmer, and, on Sunday, the 20th of March, at daybreak, sets forth from the capital.<br/>"
    ],
    null,
    513
   ],
   [
    "wait",
    [],
    "514",
    515
   ]
  ],
  "514": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Journey"
    ],
    null,
    516
   ]
  ],
  "517": [
   [
    "msg",
    [
     "Pécuchet paces about the room until two in the morning. She will never return here: so much the better! And yet, in order to leave behind something of herself, she carves her name on the plaster over the fireplace.<br/><br/>The larger portion of the luggage left the night before. The garden implements, the bedsteads, the mattresses, the tables, the chairs, the bathtub, and three casks of Burgundy will go by the Seine, as far as Le Havre, and from there will be despatched to Caen, where you, awaiting their arrival, will have them brought on to Chavignolles.<br/><br/>But your father's portrait, the armchairs the liqueur-case, the old books, the time-piece, all the precious objects are loaded onto a removal waggon, which will proceed through Nonancourt, Verneuil, and Falaise. Pécuchet will to accompany it.<br/><br/>She installs herself beside the driver, upon the seat, and, wrapped up in her oldest frock-coat, with a comforter, mittens, and her office foot-warmer, and, on Sunday, the 20th of March, at daybreak, sets forth from the capital."
    ],
    null,
    519
   ],
   [
    "wait",
    [],
    "520",
    521
   ]
  ],
  "520": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Journey"
    ],
    null,
    522
   ]
  ],
  "523": [
   [
    "msg",
    [
     "Pécuchet paces about the room until two in the morning. They will never return here: so much the better! And yet, in order to leave behind something of themselves, they carve their name on the plaster over the fireplace.<br/><br/>The larger portion of the luggage left the night before. The garden implements, the bedsteads, the mattresses, the tables, the chairs, the bathtub, and three casks of Burgundy will go by the Seine, as far as Le Havre, and from there will be despatched to Caen, where you, awaiting their arrival, will have them brought on to Chavignolles.<br/><br/>But your father's portrait, the armchairs the liqueur-case, the old books, the time-piece, all the precious objects are loaded onto a removal waggon, which will proceed through Nonancourt, Verneuil, and Falaise. Pécuchet will to accompany it.<br/><br/>They install themselves beside the driver, upon the seat, and, wrapped up in their oldest frock-coat, with a comforter, mittens, and their office foot-warmer, and, on Sunday, the 20th of March, at daybreak, set forth from the capital.<br/>"
    ],
    null,
    525
   ],
   [
    "wait",
    [],
    "526",
    527
   ]
  ],
  "526": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Journey"
    ],
    null,
    528
   ]
  ],
  "529": [],
  "530": [],
  "531": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    532
   ]
  ],
  "533": [
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    534
   ]
  ],
  "535": [
   [
    "Dictionary",
    [],
    null,
    536
   ]
  ],
  "537": [
   [
    "Dictionary",
    [],
    null,
    538
   ]
  ],
  "539": [
   [
    "Dictionary",
    [],
    null,
    540
   ]
  ],
  "541": [
   [
    "MakeObjectInvisible",
    [
     "Roret"
    ],
    null,
    542
   ],
   [
    "msg",
    [
     "There are many volumes of the notable 'manuals' or encyclopaedia compiled by the editor and publisher Nicolas-Edme Roret (1797- 1860). It is a pleasure to <a href=\"https://www.loc.gov/books/?fa=segmentof:musdi.020.0/&sb=shelf-id&st=gallery\" style=\"color:darkred\">glance over the many and varied pages</a>...<br/><br/>Launched in 1825 as a 'collection of textbooks forming an encyclopedia of science and the arts', the volumes group together small works, intended to be practical and aimed at the popularization of sciences, good manners, arts and crafts. A full set would contain more than 300 volumes approximately, one per subject, dealing with the history and practice of the most diverse trades. Each volume is decorated on the cover with a small woodcut related to the subject and contain many illustrations and technical details, and even in some cases an atlas and illustrated folding boards.<br/><br/><a href=\"https://www.encyclopedia.com\" style=\"color:darkred\">Search more online</a>... <br/><br/>Also of interest is Anne-Françoise Garçon's <a href=\"https://halshs.archives-ouvertes.fr/file/index/docid/29498/filename/garcon.af_Roret.pdf\" style=\"color:darkred\">'Innover dans le texte. L’Encyclopédie Roret et la vulgarisation des techniques, 1830-1880'</a>. "
    ],
    null,
    543
   ],
   [
    "MakeObjectVisible",
    [
     "Roret Vols"
    ],
    null,
    544
   ]
  ],
  "545": [
   [
    "MakeObjectInvisible",
    [
     "Magnetist Manual 1"
    ],
    null,
    546
   ],
   [
    "MakeObjectVisible",
    [
     "Magnetist Manual"
    ],
    null,
    547
   ],
   [
    "msg",
    [
     "It is a somewhat obscure 'how to' book on the topic of hypnotism."
    ],
    null,
    548
   ]
  ],
  "549": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Magnetist Manual 1))"
    ],
    "550",
    551
   ]
  ],
  "550": [
   [
    "MakeObjectInvisible",
    [
     "Magnetist Manual 1"
    ],
    null,
    552
   ],
   [
    "MakeObjectVisible",
    [
     "Magnetist Manual"
    ],
    null,
    553
   ],
   [
    "AddToInventory",
    [
     "Magnetist Manual"
    ],
    null,
    554
   ]
  ],
  "555": [
   [
    "MakeObjectVisible",
    [
     "Fenelon"
    ],
    null,
    556
   ],
   [
    "MakeObjectInvisible",
    [
     "Fenelon 1"
    ],
    null,
    557
   ],
   [
    "msg",
    [
     "In reasonable condition, it is a copy of <I><a href=\"http://www.gutenberg.org/files/11044/11044-h/11044-h.htm\" target=\"_blank\">The Existence of God</I></a> by the theologian and writer François Fénelon (1651 – 1715)."
    ],
    null,
    558
   ]
  ],
  "559": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Fenelon 1))"
    ],
    "560",
    561
   ]
  ],
  "560": [
   [
    "MakeObjectInvisible",
    [
     "Fenelon 1"
    ],
    null,
    562
   ],
   [
    "MakeObjectVisible",
    [
     "Fenelon"
    ],
    null,
    563
   ],
   [
    "AddToInventory",
    [
     "Fenelon"
    ],
    null,
    564
   ]
  ],
  "565": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), shoe brush 1))"
    ],
    "566",
    567
   ]
  ],
  "566": [
   [
    "MakeObjectInvisible",
    [
     "shoe brush 1"
    ],
    null,
    568
   ],
   [
    "MakeObjectVisible",
    [
     "shoe brush"
    ],
    null,
    569
   ],
   [
    "AddToInventory",
    [
     "shoe brush"
    ],
    null,
    570
   ]
  ],
  "571": [
   [
    "MakeObjectInvisible",
    [
     "shoe brush 1"
    ],
    null,
    572
   ],
   [
    "MakeObjectVisible",
    [
     "shoe brush"
    ],
    null,
    573
   ],
   [
    "msg",
    [
     "The brush lies by the side of the bed. There is nothing special about it. "
    ],
    null,
    574
   ]
  ],
  "575": [
   [
    "msg",
    [
     "You'd need to take the brush to be able to use it. "
    ],
    null,
    576
   ]
  ],
  "577": [
   [
    "if",
    [
     "(Got(shoe brush))"
    ],
    "578",
    579
   ],
   [
    "else",
    [
     ""
    ],
    "581",
    582
   ]
  ],
  "578": [
   [
    "msg",
    [
     "A good shine upon your shoes never fails to please. "
    ],
    null,
    580
   ]
  ],
  "581": [
   [
    "msg",
    [
     "You'd need to take the brush to be able to use it. "
    ],
    null,
    583
   ]
  ],
  "584": [
   [
    "if",
    [
     "(Got(shoe brush))"
    ],
    "585",
    586
   ],
   [
    "else",
    [
     ""
    ],
    "588",
    589
   ]
  ],
  "585": [
   [
    "msg",
    [
     "A good shine upon your shoes never fails to please. "
    ],
    null,
    587
   ]
  ],
  "588": [
   [
    "msg",
    [
     "You'd need to take the brush to be able to use it. "
    ],
    null,
    590
   ]
  ],
  "591": [
   [
    "firsttime",
    [],
    "592",
    593
   ],
   [
    "otherwise",
    [],
    "597",
    598
   ]
  ],
  "592": [
   [
    "msg",
    [
     "It is hard to know where to start, but peering through some of the many piles of papers you spot what seems to be a near-complete manuscript for <I> Dictionary of Received Items</I>."
    ],
    null,
    594
   ],
   [
    "MakeObjectVisible",
    [
     "dictionary"
    ],
    null,
    595
   ],
   [
    "SetObjectFlagOn",
    [
     "dictionary",
     "found"
    ],
    null,
    596
   ]
  ],
  "597": [
   [
    "msg",
    [
     "There are many more piles of papers all over the room, it is hard to know where to start. You decide it is probably best not to disturb things for risk one pile will slide into another!"
    ],
    null,
    599
   ]
  ],
  "600": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), coconuts 1))"
    ],
    "601",
    602
   ]
  ],
  "601": [
   [
    "MakeObjectInvisible",
    [
     "coconuts 1"
    ],
    null,
    603
   ],
   [
    "MakeObjectVisible",
    [
     "coconuts"
    ],
    null,
    604
   ],
   [
    "AddToInventory",
    [
     "coconuts"
    ],
    null,
    605
   ]
  ],
  "606": [
   [
    "MakeObjectInvisible",
    [
     "coconuts 1"
    ],
    null,
    607
   ],
   [
    "MakeObjectVisible",
    [
     "coconuts"
    ],
    null,
    608
   ],
   [
    "msg",
    [
     "You see a couple of coconuts. "
    ],
    null,
    609
   ]
  ],
  "610": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Turkish cap 1))"
    ],
    "611",
    612
   ]
  ],
  "611": [
   [
    "MakeObjectInvisible",
    [
     "Turkish cap 1"
    ],
    null,
    613
   ],
   [
    "MakeObjectVisible",
    [
     "Turkish cap"
    ],
    null,
    614
   ],
   [
    "AddToInventory",
    [
     "Turkish cap"
    ],
    null,
    615
   ]
  ],
  "616": [
   [
    "MakeObjectInvisible",
    [
     "Turkish cap 1"
    ],
    null,
    617
   ],
   [
    "MakeObjectVisible",
    [
     "Turkish cap"
    ],
    null,
    618
   ],
   [
    "msg",
    [
     "It is a red fez, cylindrical and peakless, with a tassel attached."
    ],
    null,
    619
   ]
  ],
  "620": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), shells 1))"
    ],
    "621",
    622
   ]
  ],
  "621": [
   [
    "MakeObjectInvisible",
    [
     "shells 1"
    ],
    null,
    623
   ],
   [
    "MakeObjectVisible",
    [
     "shells"
    ],
    null,
    624
   ],
   [
    "AddToInventory",
    [
     "shells"
    ],
    null,
    625
   ]
  ],
  "626": [
   [
    "MakeObjectInvisible",
    [
     "shells 1"
    ],
    null,
    627
   ],
   [
    "MakeObjectVisible",
    [
     "shells"
    ],
    null,
    628
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "629",
    630
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "632",
    633
   ]
  ],
  "629": [
   [
    "msg",
    [
     "They are a collection of small, mottled shells originally picked up in Le Havre by Pécuchet's friend Dumouchel."
    ],
    null,
    631
   ]
  ],
  "632": [
   [
    "msg",
    [
     "They are a collection of small, mottled shells originally picked up in Le Havre by your friend Dumouchel."
    ],
    null,
    634
   ]
  ],
  "635": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "636",
    637
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "639",
    640
   ]
  ],
  "636": [
   [
    "msg",
    [
     "They are a collection of small, mottled shells originally picked up in Le Havre by Pécuchet's friend Dumouchel."
    ],
    null,
    638
   ]
  ],
  "639": [
   [
    "msg",
    [
     "They are a collection of small, mottled shells originally picked up in Le Havre by your friend Dumouchel."
    ],
    null,
    641
   ]
  ],
  "642": [
   [
    "ClearScreen",
    [],
    null,
    643
   ],
   [
    "firsttime",
    [],
    "644",
    645
   ],
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "649",
    650
   ],
   [
    "else",
    [
     ""
    ],
    "652",
    653
   ]
  ],
  "644": [
   [
    "SetObjectFlagOff",
    [
     "Rue St Martin",
     "fresh_air"
    ],
    null,
    646
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    647
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    648
   ]
  ],
  "649": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    651
   ]
  ],
  "652": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    654
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    655
   ]
  ],
  "656": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    657
   ],
   [
    "SetObjectFlagOn",
    [
     "oil painting",
     "unseen"
    ],
    null,
    658
   ],
   [
    "SetObjectFlagOn",
    [
     "Rue de Béthune",
     "visited"
    ],
    null,
    659
   ]
  ],
  "660": [],
  "661": [
   [
    "if",
    [
     "(GetBoolean(Tardivel letter, \"post_Savigny\"))"
    ],
    "662",
    663
   ],
   [
    "else",
    [
     "if (GetBoolean(Rue de Béthune, \"visited\"))"
    ],
    "666",
    667
   ],
   [
    "else",
    [
     ""
    ],
    "680",
    681
   ]
  ],
  "662": [
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "post_Savigny"
    ],
    null,
    664
   ],
   [
    "EnableTimer",
    [
     "Ch1_Inheritance"
    ],
    null,
    665
   ]
  ],
  "666": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "668",
    669
   ],
   [
    "else",
    [
     ""
    ],
    "670",
    671
   ]
  ],
  "668": [],
  "670": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "672",
    673
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "675",
    676
   ],
   [
    "else",
    [
     ""
    ],
    "678",
    679
   ]
  ],
  "672": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    674
   ]
  ],
  "675": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    677
   ]
  ],
  "678": [],
  "680": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    682
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    683
   ]
  ],
  "684": [
   [
    "MoveObject",
    [
     "mirror",
     "Rue de Béthune"
    ],
    null,
    685
   ]
  ],
  "686": [
   [
    "if",
    [
     "(not GetBoolean(Rue St Martin, \"evening\"))"
    ],
    "687",
    688
   ],
   [
    "else",
    [
     ""
    ],
    "697",
    698
   ]
  ],
  "687": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "689",
    690
   ],
   [
    "else",
    [
     ""
    ],
    "693",
    694
   ]
  ],
  "689": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    691
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue St Martin"
    ],
    null,
    692
   ]
  ],
  "693": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue St Martin"
    ],
    null,
    695
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue St Martin"
    ],
    null,
    696
   ]
  ],
  "697": [
   [
    "msg",
    [
     "It is late and you have only just come from there. You can return to Rue Saint Martin another time. "
    ],
    null,
    699
   ]
  ],
  "700": [
   [
    "firsttime",
    [],
    "701",
    702
   ],
   [
    "if",
    [
     "(GetBoolean(oil painting, \"unseen\"))"
    ],
    "704",
    705
   ],
   [
    "else",
    [
     ""
    ],
    "741",
    742
   ]
  ],
  "701": [
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    703
   ]
  ],
  "704": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "706",
    707
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "718",
    719
   ]
  ],
  "706": [
   [
    "if",
    [
     "(not ListContains(ScopeVisible(), Pecuchet))"
    ],
    "708",
    709
   ],
   [
    "else",
    [
     "if (ListContains(ScopeVisible(), Pecuchet))"
    ],
    "711",
    712
   ]
  ],
  "708": [
   [
    "msg",
    [
     "You would like to show the painting to Pécuchet."
    ],
    null,
    710
   ]
  ],
  "711": [
   [
    "SetObjectFlagOff",
    [
     "oil painting",
     "unseen"
    ],
    null,
    713
   ],
   [
    "msg",
    [
     "‘My uncle!’, you say. The taper which you hold in your hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>Pécuchet cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ you reply carelessly, adding that your baptismal name was François-Denys-Bartholemée. Pécuchet's given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your {command:go to Rue Hautefeuille:employers' addresses}, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ you cry on the stairs. Pécuchet descends the steps without answering this coarse jest."
    ],
    null,
    714
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    715
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    716
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "CHAPTER 1"
    ],
    null,
    717
   ]
  ],
  "718": [
   [
    "if",
    [
     "(not ListContains(ScopeVisible(), Bouvard))"
    ],
    "720",
    721
   ],
   [
    "else",
    [
     "if (ListContains(ScopeVisible(), Bouvard))"
    ],
    "723",
    724
   ]
  ],
  "720": [
   [
    "msg",
    [
     "You would like Bouvard to tell you about the painting."
    ],
    null,
    722
   ]
  ],
  "723": [
   [
    "SetObjectFlagOff",
    [
     "oil painting",
     "unseen"
    ],
    null,
    725
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "726",
    727
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "731",
    732
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "736",
    737
   ]
  ],
  "726": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which he holds in his hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that his baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your {command:go to Rue Hautefeuille:employers' addresses}, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    728
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    729
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    730
   ]
  ],
  "731": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which she holds in her hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that her baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your {command:go to Rue Hautefeuille:employers' addresses}, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    733
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    734
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    735
   ]
  ],
  "736": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which they hold in their hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that their baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your {command:go to Rue Hautefeuille:employers' addresses}, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    738
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    739
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    740
   ]
  ],
  "741": [
   [
    "msg",
    [
     "The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/>"
    ],
    null,
    743
   ]
  ],
  "744": [
   [
    "if",
    [
     "(GetBoolean(oil painting, \"unseen\"))"
    ],
    "745",
    746
   ],
   [
    "else",
    [
     ""
    ],
    "782",
    783
   ]
  ],
  "745": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "747",
    748
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "759",
    760
   ]
  ],
  "747": [
   [
    "if",
    [
     "(not ListContains(ScopeVisible(), Pecuchet))"
    ],
    "749",
    750
   ],
   [
    "else",
    [
     "if (ListContains(ScopeVisible(), Pecuchet))"
    ],
    "752",
    753
   ]
  ],
  "749": [
   [
    "msg",
    [
     "You would like to show the painting to Pécuchet."
    ],
    null,
    751
   ]
  ],
  "752": [
   [
    "SetObjectFlagOff",
    [
     "oil painting",
     "unseen"
    ],
    null,
    754
   ],
   [
    "msg",
    [
     "‘My uncle!’, you say. The taper which you hold in your hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>Pécuchet cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ you reply carelessly, adding that your baptismal name was François-Denys-Bartholemée. Pécuchet's given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your employers' addresses, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ you cry on the stairs. Pécuchet descends the steps without answering this coarse jest."
    ],
    null,
    755
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    756
   ],
   [
    "MakeObjectInvisible",
    [
     "Pecuchet"
    ],
    null,
    757
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    758
   ]
  ],
  "759": [
   [
    "if",
    [
     "(not ListContains(ScopeVisible(), Bouvard))"
    ],
    "761",
    762
   ],
   [
    "else",
    [
     "if (ListContains(ScopeVisible(), Bouvard))"
    ],
    "764",
    765
   ]
  ],
  "761": [
   [
    "msg",
    [
     "You would like Bouvard to tell you about the painting."
    ],
    null,
    763
   ]
  ],
  "764": [
   [
    "SetObjectFlagOff",
    [
     "oil painting",
     "unseen"
    ],
    null,
    766
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "767",
    768
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "772",
    773
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "777",
    778
   ]
  ],
  "767": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which he holds in his hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that his baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your employers' addresses, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    769
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    770
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    771
   ]
  ],
  "772": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which she holds in her hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that her baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your employers' addresses, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    774
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    775
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    776
   ]
  ],
  "777": [
   [
    "msg",
    [
     "‘My uncle!’, says Bouvard. The taper which they hold in their hand sheds its light on the portrait of a gentleman.<br/><br/>The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/><br/>You cannot keep from saying, ‘One would rather take him for your father!’<br/><br/>‘He is my godfather,’ Bouvard replies carelessly, adding that their baptismal name was François-Denys-Bartholemée. Your given names were Juste Romain Cyrille. Your ages are identical – forty-seven years. This coincidence causes you both satisfaction, but surprise too, each having thought the other much older. You both speak admiringly of Providence, which sometimes works in marvellous ways.<br/><br/>‘For, in fact, if we had not gone out a while ago to take a walk we might have died before knowing each other.’ <br/><br/>And after giving each other your employers' addresses, you exchange a cordial good-night.<br/><br/>‘Don't go chasing Ladies, now!’ Bouvard cries out as you are about to leave. You do not answer this coarse jest.<br/>"
    ],
    null,
    779
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille"
    ],
    null,
    780
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille2"
    ],
    null,
    781
   ]
  ],
  "782": [
   [
    "msg",
    [
     "The portrait shows a man whose face is enlarged by red whiskers, and crowned by a forelock curling at its ends. He is ensconced in a huge cravat, a shirt with a triple collar, velvet waistcoat and black coat. You imagine there are diamonds on his shirt-frill. His eyes seem fastened to his cheekbones, and he smiles with a vaguely cunning air.<br/>"
    ],
    null,
    784
   ]
  ],
  "785": [
   [
    "firsttime",
    [],
    "786",
    787
   ],
   [
    "otherwise",
    [],
    "792",
    793
   ]
  ],
  "786": [
   [
    "msg",
    [
     "You help yourself to a drink, which you heartily enjoy, but it goes straight to your head.  "
    ],
    null,
    788
   ],
   [
    "SetTimeout",
    [
     "2"
    ],
    "789",
    790
   ]
  ],
  "789": [
   [
    "TextFX_Typewriter",
    [
     "You feel a little woozy."
    ],
    null,
    791
   ]
  ],
  "792": [
   [
    "msg",
    [
     "As tempting as it is, you refrain. The last time it rather went to your head!"
    ],
    null,
    794
   ]
  ],
  "795": [
   [
    "firsttime",
    [],
    "796",
    797
   ],
   [
    "otherwise",
    [],
    "802",
    803
   ]
  ],
  "796": [
   [
    "msg",
    [
     "You help yourself to a drink, which you heartily enjoy, but it goes straight to your head. "
    ],
    null,
    798
   ],
   [
    "SetTimeout",
    [
     "2"
    ],
    "799",
    800
   ]
  ],
  "799": [
   [
    "TextFX_Typewriter",
    [
     "You feel a little woozy."
    ],
    null,
    801
   ]
  ],
  "802": [
   [
    "msg",
    [
     "As tempting as it is, you refrain. The last time it rather went to your head!"
    ],
    null,
    804
   ]
  ],
  "805": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "806",
    807
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "809",
    810
   ]
  ],
  "806": [
   [
    "msg",
    [
     "{once:One of these shimmering images is of your friend name Barberou.} Despite the somewhat staid poses and serious faces of various friends, including the one of Barberou, you marvel at these 'apparitions' in space, which, like mirages, arise each time your eyes properly focus.<br/><br/>"
    ],
    null,
    808
   ]
  ],
  "809": [
   [
    "msg",
    [
     "{once: One of these shimmering images is of Bouvard's friend named Barberou.} Despite the somewhat staid poses and serious faces of various friends, including the one of Barberou, you marvel at these 'apparitions' in space, which, like mirages, arise each time your eyes properly focus."
    ],
    null,
    811
   ]
  ],
  "812": [
   [
    "SetObjectFlagOn",
    [
     "Rue Hautefeuille",
     "visited"
    ],
    null,
    813
   ],
   [
    "SetObjectFlagOff",
    [
     "Rue St Martin",
     "evening"
    ],
    null,
    814
   ],
   [
    "SetObjectFlagOn",
    [
     "Admiralty",
     "pre_countryside"
    ],
    null,
    815
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    816
   ],
   [
    "MakeObjectVisible",
    [
     "Barberou"
    ],
    null,
    817
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "first"
    ],
    null,
    818
   ],
   [
    "MakeObjectVisible",
    [
     "Dumouchel"
    ],
    null,
    819
   ],
   [
    "SetObjectFlagOn",
    [
     "Dumouchel",
     "first"
    ],
    null,
    820
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "npc_patrol"
    ],
    null,
    821
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "822",
    823
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "836",
    837
   ]
  ],
  "822": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "824",
    825
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "828",
    829
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "832",
    833
   ]
  ],
  "824": [
   [
    "msg",
    [
     "A voice calls out: ‘Bouvard! Bouvard!’<br/><br/>You glance through the window-panes and recognise Pécuchet, who articulates more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ says {command:speak to Pecuchet:Pécuchet}, pointing at his chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented him from sleeping, so much so that, unable to stand it any longer, he had flung off his flannel shirt. In the morning he recalled his action, which fortunately had no serious consequences, and he came to inform you about it, showing you in this way that he placed you very high in his esteem."
    ],
    null,
    826
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    827
   ]
  ],
  "828": [
   [
    "msg",
    [
     "A voice calls out: ‘Bouvard! Bouvard!’<br/><br/>You glance through the window-panes and recognise Pécuchet, who articulates more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ says {command:speak to Pecuchet:Pécuchet}, pointing at her chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented her from sleeping, so much so that, unable to stand it any longer, she had flung off her flannel shirt. In the morning she recalled her action, which fortunately had no serious consequences, and she came to inform you about it, showing you in this way that she placed you very high in her esteem."
    ],
    null,
    830
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    831
   ]
  ],
  "832": [
   [
    "msg",
    [
     "A voice calls out: ‘Bouvard! Bouvard!’<br/><br/>You glance through the window-panes and recognise Pécuchet, who articulates more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ says {command:speak to Pecuchet:Pécuchet}, pointing at their chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented them from sleeping, so much so that, unable to stand it any longer, they had flung off their flannel shirt. In the morning they recalled their action, which fortunately had no serious consequences, and they came to inform you about it, showing you in this way that they placed you very high in their esteem."
    ],
    null,
    834
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    835
   ]
  ],
  "836": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "838",
    839
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "842",
    843
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "846",
    847
   ]
  ],
  "838": [
   [
    "msg",
    [
     "You call out: ‘Bouvard! Monsieur Bouvard!’<br/><br/>Bouvard glances through the window-panes and recognises you, as you articulate more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ you say, pointing at your chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented you from sleeping, so much so that, unable to stand it any longer, you had flung off your flannel shirt. In the morning you recalled your action, which fortunately had no serious consequences, and you came to inform {command:speak to Bouvard: Bouvard} about it, showing him in this way that you placed him very high in your esteem."
    ],
    null,
    840
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    841
   ]
  ],
  "842": [
   [
    "msg",
    [
     "You call out: ‘Bouvard! Bouvard!’<br/><br/>Bouvard glances through the window-panes and recognises you, as you articulate more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ you say, pointing at your chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented you from sleeping, so much so that, unable to stand it any longer, you had flung off your flannel shirt. In the morning you recalled your action, which fortunately had no serious consequences, and you came to inform {command:speak to Bouvard: Bouvard} about it, showing her in this way that you placed her very high in your esteem."
    ],
    null,
    844
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    845
   ]
  ],
  "846": [
   [
    "msg",
    [
     "You call out: ‘Bouvard! Bouvard!’<br/><br/>Bouvard glances through the window-panes and recognises you, as you articulate more loudly: ‘I am not ill! I took it off!’<br/><br/>‘What’s that?’<br/><br/>‘This!’ you say, pointing at your chest.<br/><br/>All the talk of the day before, together with the temperature of the apartment and the labours of digestion, had prevented you from sleeping, so much so that, unable to stand it any longer, you had flung off your flannel shirt. In the morning you recalled your action, which fortunately had no serious consequences, and you came to inform {command:speak to Bouvard: Bouvard} about it, showing them in this way that you placed them very high in your esteem."
    ],
    null,
    848
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    849
   ]
  ],
  "850": [
   [
    "ClearScreen",
    [],
    null,
    851
   ],
   [
    "SetObjectFlagOff",
    [
     "novel",
     "refrain"
    ],
    null,
    852
   ],
   [
    "msg",
    [
     "<br><br/>The next day…"
    ],
    null,
    853
   ]
  ],
  "854": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "855",
    856
   ],
   [
    "else",
    [
     ""
    ],
    "858",
    859
   ]
  ],
  "855": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    857
   ]
  ],
  "858": [
   [
    "if",
    [
     "(GetBoolean(Rue Hautefeuille, \"visited\"))"
    ],
    "860",
    861
   ]
  ],
  "860": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "862",
    863
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "865",
    866
   ],
   [
    "else",
    [
     ""
    ],
    "868",
    869
   ]
  ],
  "862": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue Hautefeuille"
    ],
    null,
    864
   ]
  ],
  "865": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue Hautefeuille"
    ],
    null,
    867
   ]
  ],
  "868": [],
  "870": [
   [
    "if",
    [
     "(GetBoolean(countryside, \"visited\"))"
    ],
    "871",
    872
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"forgotten_B\"))"
    ],
    "878",
    879
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"retired\"))"
    ],
    "886",
    887
   ],
   [
    "else",
    [
     ""
    ],
    "918",
    919
   ]
  ],
  "871": [
   [
    "msg",
    [
     "Afternoon 20th of January, 1839. <br/><br/>While at your desk, you receive a {command:look at letter:letter} left by the postman."
    ],
    null,
    873
   ],
   [
    "MakeObjectVisible",
    [
     "letter"
    ],
    null,
    874
   ],
   [
    "AddToInventory",
    [
     "letter"
    ],
    null,
    875
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "one"
    ],
    null,
    876
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "visited"
    ],
    null,
    877
   ]
  ],
  "878": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "880",
    881
   ]
  ],
  "880": [
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "forgotten_B"
    ],
    null,
    882
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "rescue"
    ],
    null,
    883
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    884
   ],
   [
    "msg",
    [
     "You both swear to keep silent about everything, but your faces speak volumes and your colleagues think you both odd. Writing as usual, spread over your desk, with your elbows out in order the better to round the letters, you vent a strange whistle while batting your heavy eyelids with a waggish air. <br/><br/>After eighteen months of inquiries you still have not found anything. You have travelled to all the outskirts of Paris, from Amiens to Evreux, and from Fontainebleau to Havre. You both want countryside that is real countryside. It need not be too picturesque, but a limited horizon saddens you both. You want to be away from other houses, yet dread solitude. On occasion you almost reach a decision, yet fearing the other will regret it later, you change your minds, the place having appeared unhealthy, or exposed to the sea winds, or too close to a factory, or difficult to reach.<br/>"
    ],
    null,
    885
   ]
  ],
  "886": [
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "retired"
    ],
    null,
    888
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    889
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "farewell"
    ],
    null,
    890
   ],
   [
    "SetObjectFlagOn",
    [
     "Dumouchel",
     "farewell"
    ],
    null,
    891
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "first"
    ],
    null,
    892
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "second"
    ],
    null,
    893
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "first"
    ],
    null,
    894
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "second"
    ],
    null,
    895
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "896",
    897
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "907",
    908
   ]
  ],
  "896": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "898",
    899
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "901",
    902
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "904",
    905
   ]
  ],
  "898": [
   [
    "msg",
    [
     "You are no longer a copy-clerk. At first you had continued your functions through distrust of the future, but had resigned once you were certain of the inheritance. However, you willingly come back to MM. Descambos Brothers, and on the night before departure you buy a round of drinks for all the clerks.<br/><br/>Pécuchet, on the contrary, was always morose towards his colleagues, and went off on the last day slamming the door behind him. He has to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel.<br/>"
    ],
    null,
    900
   ]
  ],
  "901": [
   [
    "msg",
    [
     "You are no longer a copy-clerk. At first you had continued your functions through distrust of the future, but had resigned once you were certain of the inheritance. However, you willingly come back to MM. Descambos Brothers, and on the night before departure you buy a round of drinks for all the clerks.<br/><br/>Pécuchet, on the contrary, was always morose towards her colleagues, and went off on the last day slamming the door behind her. She has to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel.<br/>"
    ],
    null,
    903
   ]
  ],
  "904": [
   [
    "msg",
    [
     "You are no longer a copy-clerk. At first you had continued your functions through distrust of the future, but had resigned once you were certain of the inheritance. However, you willingly come back to MM. Descambos Brothers, and on the night before departure you buy a round of drinks for all the clerks.<br/><br/>Pécuchet, on the contrary, was always morose towards their colleagues, and went off on the last day slamming the door behind them. They have to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel.<br/>"
    ],
    null,
    906
   ]
  ],
  "907": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "909",
    910
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "912",
    913
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "915",
    916
   ]
  ],
  "909": [
   [
    "msg",
    [
     "Bouvard was no longer a copy-clerk. At first he had continued his functions through distrust of the future, but had resigned once he was certain of the inheritance. However, he willingly comes back to MM. Descambos Brothers, and on the night before departure buys a round of drinks for all the clerks.<br/><br/>By contrast, you were always morose towards your colleagues, and left on the last day slamming the door behind you. You have to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel.<br/>"
    ],
    null,
    911
   ]
  ],
  "912": [
   [
    "msg",
    [
     "Bouvard was no longer a copy-clerk. At first she had continued her functions through distrust of the future, but had resigned once she was certain of the inheritance. However, she willingly comes back to MM. Descambos Brothers, and on the night before departure buys a round of drinks for all the clerks.<br/><br/>By contrast, you were always morose towards your colleagues, and left on the last day slamming the door behind you. You have to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel.<br/>"
    ],
    null,
    914
   ]
  ],
  "915": [
   [
    "msg",
    [
     "Bouvard was no longer a copy-clerk. At first they had continued their functions through distrust of the future, but had resigned once they were certain of the inheritance. However, they willingly come back to MM. Descambos Brothers, and on the night before departure buys a round of drinks for all the clerks.<br/><br/>By contrast, you were always morose towards your colleagues, and left on the last day slamming the door behind you. You have to look after the packing, run a heap of errands, make some further purchases, and say goodbye to Dumouchel. "
    ],
    null,
    917
   ]
  ],
  "918": [],
  "920": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"dizzy\"))"
    ],
    "921",
    922
   ]
  ],
  "921": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue Hautefeuille"
    ],
    null,
    923
   ],
   [
    "HidePreviousTurnOutput",
    [],
    null,
    924
   ],
   [
    "ClearScreen",
    [],
    null,
    925
   ],
   [
    "msg",
    [
     "You need a moment to steady yourself. "
    ],
    null,
    926
   ]
  ],
  "927": [
   [
    "Notary_Letters",
    [],
    null,
    928
   ]
  ],
  "929": [
   [
    "Notary_Letters",
    [],
    null,
    930
   ]
  ],
  "931": [
   [
    "Notary_reply",
    [],
    null,
    932
   ]
  ],
  "933": [
   [
    "Notary_reply",
    [],
    null,
    934
   ]
  ],
  "935": [],
  "936": [
   [
    "Tardivel_letter",
    [],
    null,
    937
   ]
  ],
  "938": [
   [
    "Tardivel_letter",
    [],
    null,
    939
   ]
  ],
  "940": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"finally\"))"
    ],
    "941",
    942
   ],
   [
    "else",
    [
     ""
    ],
    "944",
    945
   ]
  ],
  "941": [
   [
    "msg",
    [
     "You have a view of the river and can look out across much of the city. "
    ],
    null,
    943
   ]
  ],
  "944": [
   [
    "msg",
    [
     "You have a view of the river and can look out across much of the city. {once:<br><br>At a later date - in another time and place - you might ponder the rhythms of the city: 'Rhythms. Rhythms. They reveal and they hide. Much more diverse than in music, or the so-called civil code of successions, relatively simple texts in relation to the City. Rhythms: the music of the City, a scene that listens to itself, an image in the present of a discontinuous sum. Rhythms perceived from the invisible window, pierced into the wall of the façade ... But next to the other windows, it <I>is</I> also within a rhythm that escapes it...'<br>}"
    ],
    null,
    946
   ]
  ],
  "947": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"finally\"))"
    ],
    "948",
    949
   ]
  ],
  "948": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    950
   ],
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "finally"
    ],
    null,
    951
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "952",
    953
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "955",
    956
   ]
  ],
  "952": [
   [
    "msg",
    [
     "Looking over the balcony you inhale a deep breath of air, saying to yourself, ‘At last!’ The lights along the quays quiver in the water, the rolling of omnibuses in the distance gradually cease. You recall happy days spent in this great city, supper-parties at restaurants, evenings at the theatre, the landlady’s gossiping, all old habits; and you experience a sinking of the heart, a sadness which you dare not acknowledge even to yourself.<br/>"
    ],
    null,
    954
   ]
  ],
  "955": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "957",
    958
   ]
  ],
  "957": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "959",
    960
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "962",
    963
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "965",
    966
   ]
  ],
  "959": [
   [
    "msg",
    [
     "Looking over the balcony Bouvard inhales a deep breath of air, saying to himself, ‘At last!’ The lights along the quays quiver in the water, the rolling of omnibuses in the distance gradually cease. Bouvard recalls happy days spent in this great city, supper-parties at restaurants, evenings at the theatre, the landlady’s gossiping, all old habits; and, it is as if, he is experiencing a sinking of the heart, a sadness which he dare not acknowledge even to himself."
    ],
    null,
    961
   ]
  ],
  "962": [
   [
    "msg",
    [
     "Looking over the balcony Bouvard inhales a deep breath of air, saying to herself, ‘At last!’ The lights along the quays quiver in the water, the rolling of omnibuses in the distance gradually cease. Bouvard recalls happy days spent in this great city, supper-parties at restaurants, evenings at the theatre, the landlady’s gossiping, all old habits; and, it is as if, she is experiencing a sinking of the heart, a sadness which she dare not acknowledge even to herself."
    ],
    null,
    964
   ]
  ],
  "965": [
   [
    "msg",
    [
     "Looking over the balcony Bouvard inhales a deep breath of air, saying to themselves, ‘At last!’ The lights along the quays quiver in the water, the rolling of omnibuses in the distance gradually cease. Bouvard recalls happy days spent in this great city, supper-parties at restaurants, evenings at the theatre, the landlady’s gossiping, all old habits; and, it is as if, they are experiencing a sinking of the heart, a sadness which they dare not acknowledge even to themselves."
    ],
    null,
    967
   ]
  ],
  "968": [
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "969",
    970
   ],
   [
    "else",
    [
     ""
    ],
    "972",
    973
   ]
  ],
  "969": [
   [
    "MoveObject",
    [
     "Bouvard",
     "balcony"
    ],
    null,
    971
   ]
  ],
  "972": [],
  "974": [],
  "975": [],
  "976": [],
  "977": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "978",
    979
   ],
   [
    "else",
    [
     ""
    ],
    "980",
    981
   ]
  ],
  "978": [],
  "980": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "982",
    983
   ],
   [
    "else",
    [
     ""
    ],
    "985",
    986
   ]
  ],
  "982": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Natural History Museum"
    ],
    null,
    984
   ]
  ],
  "985": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Natural History Museum"
    ],
    null,
    987
   ]
  ],
  "988": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    989
   ]
  ],
  "990": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    991
   ],
   [
    "msg",
    [
     "<br><br/>Your meeting of one another has come to take on the significance of an <i>adventure</i>. From the start you have been bound together by hidden threads. Besides, how can we explain why any two people hit it off? Why is a certain peculiarity, a certain imperfection, indifferent or hateful in one person and a fascination in another? That which we call ‘love at first sight’ is true as regards all the passions.<br/><br/>In getting to know one another you visit all number of places: the School of Arts and Crafts, St. Denis, the Gobelins, the Invalides, and all the public collections. When asked for your passports, you make a pretence of having lost them, passing yourselves off as two strangers, two Englishmen. At the Louvre you try to get enthusiastic about Raphael. At the national library you desire to know the exact number of volumes.<br/>"
    ],
    null,
    992
   ]
  ],
  "993": [],
  "994": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "995",
    996
   ],
   [
    "else",
    [
     ""
    ],
    "997",
    998
   ]
  ],
  "995": [],
  "997": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "999",
    1000
   ],
   [
    "else",
    [
     ""
    ],
    "1002",
    1003
   ]
  ],
  "999": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "curiosity shops"
    ],
    null,
    1001
   ]
  ],
  "1002": [
   [
    "MoveObject",
    [
     "Bouvard",
     "curiosity shops"
    ],
    null,
    1004
   ]
  ],
  "1005": [
   [
    "msg",
    [
     "As you admire the old piece of furniture you regret not having lived during the period when it was used, though you are both absolutely ignorant of the period it is from. In accordance with certain names, you imagine countries only the more beautiful in proportion to your utter lack of definite information about them. Works whose titles are unintelligible to you, appear to your minds to contain some mysterious knowledge. And the more ideas you have, the more you suffer. <br/><br/>A mail-coach passing you in the street, makes you feel the need to go off with it. The flower market by the river makes you both sigh for {command:go to countryside:the country...}"
    ],
    null,
    1006
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1007
   ],
   [
    "MakeObjectInvisible",
    [
     "old furniture"
    ],
    null,
    1008
   ],
   [
    "MakeExitVisible",
    [
     "GOTOCountryside"
    ],
    null,
    1009
   ],
   [
    "SetObjectFlagOn",
    [
     "curiosity shops",
     "hint1"
    ],
    null,
    1010
   ]
  ],
  "1011": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1012",
    1013
   ],
   [
    "else",
    [
     ""
    ],
    "1016",
    1017
   ]
  ],
  "1012": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "bookshop"
    ],
    null,
    1014
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "bookshop"
    ],
    null,
    1015
   ]
  ],
  "1016": [
   [
    "MoveObject",
    [
     "Bouvard",
     "bookshop"
    ],
    null,
    1018
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "bookshop"
    ],
    null,
    1019
   ]
  ],
  "1020": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1021",
    1022
   ],
   [
    "else",
    [
     ""
    ],
    "1025",
    1026
   ]
  ],
  "1021": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "horticultural suppliers"
    ],
    null,
    1023
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "horticultural suppliers"
    ],
    null,
    1024
   ]
  ],
  "1025": [
   [
    "MoveObject",
    [
     "Bouvard",
     "horticultural suppliers"
    ],
    null,
    1027
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "horticultural suppliers"
    ],
    null,
    1028
   ]
  ],
  "1029": [
   [
    "if",
    [
     "(GetBoolean(Barberou, \"first\"))"
    ],
    "1030",
    1031
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"rescue\"))"
    ],
    "1054",
    1055
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"farewell\"))"
    ],
    "1082",
    1083
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"second\"))"
    ],
    "1101",
    1102
   ],
   [
    "else",
    [
     ""
    ],
    "1111",
    1112
   ]
  ],
  "1030": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1032",
    1033
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1043",
    1044
   ]
  ],
  "1032": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Pecuchet))"
    ],
    "1034",
    1035
   ],
   [
    "else",
    [
     ""
    ],
    "1040",
    1041
   ]
  ],
  "1034": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1036
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "first"
    ],
    null,
    1037
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "second"
    ],
    null,
    1038
   ],
   [
    "msg",
    [
     "As a friendly gesture, you introduce Pécuchet to your friend Barberou - once a travelling salesman, now a stockbroker, very good-natured, a patriot and ladies' man, who affects popular slang in his speech. As it turns out Pécuchet finds him irritating."
    ],
    null,
    1039
   ]
  ],
  "1040": [
   [
    "msg",
    [
     "You talk animatedly with Barberou, though time is never enough!"
    ],
    null,
    1042
   ]
  ],
  "1043": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "1045",
    1046
   ],
   [
    "else",
    [
     ""
    ],
    "1051",
    1052
   ]
  ],
  "1045": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1047
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "first"
    ],
    null,
    1048
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "second"
    ],
    null,
    1049
   ],
   [
    "msg",
    [
     "As a friendly gesture, Bouvard introduces you to Barberou - once a travelling salesman, now a stockbroker, very good-natured, a patriot and ladies' man, who affects popular slang in his speech. As it turns out you find him irritating. "
    ],
    null,
    1050
   ]
  ],
  "1051": [
   [
    "msg",
    [
     "You talk briefly with Barberou, not really sure what to say."
    ],
    null,
    1053
   ]
  ],
  "1054": [
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    1056
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "rescue"
    ],
    null,
    1057
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "retired"
    ],
    null,
    1058
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "finally"
    ],
    null,
    1059
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1060",
    1061
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "1071",
    1072
   ]
  ],
  "1060": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1062",
    1063
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1065",
    1066
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1068",
    1069
   ]
  ],
  "1062": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Bouvard, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. Bouvard does not want to give more than a 120,000.<br/><br/>You combat his obstinacy, begging of him to give way, and finally declare that you will make up the difference yourself. This is your entire fortune, coming from your mother’s estate and your own savings. You had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before your retirement."
    ],
    null,
    1064
   ]
  ],
  "1065": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Bouvard, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. Bouvard does not want to give more than a 120,000.<br/><br/>ou combat her obstinacy, begging of her to give way, and finally declare that you will make up the difference yourself. This is your entire fortune, coming from your mother’s estate and your own savings. You had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before your retirement.<br/>"
    ],
    null,
    1067
   ]
  ],
  "1068": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Bouvard, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. Bouvard does not want to give more than a 120,000.<br/><br/>You combat their obstinacy, begging of them to give way, and finally declare that you will make up the difference yourself. This is your entire fortune, coming from your mother’s estate and your own savings. You had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before your retirement.<br/>"
    ],
    null,
    1070
   ]
  ],
  "1071": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "1073",
    1074
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "1076",
    1077
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "1079",
    1080
   ]
  ],
  "1073": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Pécuchet, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. You do not want to give more than a 120,000.<br/><br/>Pécuchet combats your obstinacy, begging of you to give way, and finally declares that he will make up the difference himself. This is his entire fortune, coming from his mother’s estate and his own savings. He had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before Pécuchet’s retirement.<br/>"
    ],
    null,
    1075
   ]
  ],
  "1076": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Pécuchet, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. You do not want to give more than a 120,000.<br/><br/>Pécuchet combats your obstinacy, begging of you to give way, and finally declares that she will make up the difference herself. This is her entire fortune, coming from her mother’s estate and her own savings. She had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before Pécuchet’s retirement."
    ],
    null,
    1078
   ]
  ],
  "1079": [
   [
    "msg",
    [
     "Barberou has come to your rescue. On this particularly fine day, knowing of both your dreams, he lets it be known that he has been told about an estate at Chavignolles, between Caen and Falaise. It comprises of a farm of thirty-eight hectares, with a kind of château, and a garden in a very productive state.<br/><br/>With Pécuchet, you proceed immediately to the Calvados region and are both enraptured. For the farm, together with the house (one would not be sold without the other), only a 143,000 francs is asked. You do not want to give more than a 120,000.<br/><br/>Pécuchet combats your obstinacy, begging of you to give way, and finally declares that they will make up the difference themselves. This is their entire fortune, coming from their mother’s estate and their own savings. They had never breathed a word about this before, reserving the capital for a great occasion.<br/><br/>The entire amount is paid up around the end of 1840, six months before Pécuchet’s retirement.<br/>"
    ],
    null,
    1081
   ]
  ],
  "1082": [
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "farewell"
    ],
    null,
    1084
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "departed"
    ],
    null,
    1085
   ],
   [
    "MakeObjectInvisible",
    [
     "Barberou"
    ],
    null,
    1086
   ],
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "npc_patrol"
    ],
    null,
    1087
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "farewell_made"
    ],
    null,
    1088
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1089
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1090",
    1091
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1093",
    1094
   ]
  ],
  "1090": [
   [
    "msg",
    [
     "You bid farewell to Barberou, who exhibits real emotion in taking leave of you. Having abandoned a domino-party, he promises to come to see you ‘over there,’ orders aniseed cordials, and embraces you.<br/>"
    ],
    null,
    1092
   ]
  ],
  "1093": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "1095",
    1096
   ],
   [
    "else",
    [
     ""
    ],
    "1098",
    1099
   ]
  ],
  "1095": [
   [
    "msg",
    [
     "You say goodbye to Barberou, who then exhibits real emotion in taking leave of Bouvard. Having abandoned a domino game, he promises to come to see you both ‘over there,’ orders aniseed cordials, and embraces Bouvard.<br/>"
    ],
    null,
    1097
   ]
  ],
  "1098": [
   [
    "msg",
    [
     "You say goodbye to Barberou, who also, in exhibiting real emotion, sends his regards to Bouvard; and promises to come to see you both ‘over there’.<br/>"
    ],
    null,
    1100
   ]
  ],
  "1101": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1103",
    1104
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1107",
    1108
   ]
  ],
  "1103": [
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "second"
    ],
    null,
    1105
   ],
   [
    "msg",
    [
     "You offer your deep thanks to Barberou for having recently admitted you backstage at a little theatre."
    ],
    null,
    1106
   ]
  ],
  "1107": [
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "second"
    ],
    null,
    1109
   ],
   [
    "msg",
    [
     "You remember to politely thank Barberou for having recently admitted you backstage at a little theatre. "
    ],
    null,
    1110
   ]
  ],
  "1111": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1113",
    1114
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1116",
    1117
   ]
  ],
  "1113": [
   [
    "msg",
    [
     "You talk animatedly with Barberou, though time is never enough!"
    ],
    null,
    1115
   ]
  ],
  "1116": [
   [
    "msg",
    [
     "You talk briefly with Barberou, not really sure what to say."
    ],
    null,
    1118
   ]
  ],
  "1119": [
   [
    "firsttime",
    [],
    "1120",
    1121
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1123",
    1124
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1128",
    1129
   ],
   [
    "else",
    [
     ""
    ],
    "1133",
    1134
   ]
  ],
  "1120": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1122
   ]
  ],
  "1123": [
   [
    "msg",
    [
     "<br>{once:Sunday. }You {once:start on a walking tour early in the morning, and passing through Meudon, Bellevue, Suresnes, and Auteuil, you }wander about all day among the vineyards, picking wild poppies by the sides of fields, resting on the grass, drinking milk, and eating under the acacias in the gardens of country inns. {once:You return very late, dusty, worn-out, and enchanted. You take many more such walks over time, but feel so sad the next day in each case that you end up depriving yourselves of them.<br/><br/>The monotony of the desk has become odious to you both. Always scraping and making good the paper, the same inkwell, the same pens, and the same companions! Looking on the latter as stupid fellows, you talk to them less and less. You are teased for this. Each day you now both arrive late, and receive reprimands.}<br/>"
    ],
    null,
    1125
   ],
   [
    "SetObjectFlagOn",
    [
     "countryside",
     "visited"
    ],
    null,
    1126
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueHautefeuille3"
    ],
    null,
    1127
   ]
  ],
  "1128": [
   [
    "msg",
    [
     "<br>{once:Sunday. }You {once:start on a walking tour early in the morning, and passing through Meudon, Bellevue, Suresnes, and Auteuil, you }wander about all day among the vineyards, picking wild poppies by the sides of fields, resting on the grass, drinking milk, and eating under the acacias in the gardens of country inns. {once:You return very late, dusty, worn-out, and enchanted. You take many more such walks over time, but feel so sad the next day in each case that you end up depriving yourselves of them.<br/><br/>The monotony of the desk has become odious to you both. Always scraping and making good the paper, the same inkwell, the same pens, and the same companions! Looking on the latter as stupid fellows, you talk to them less and less. You are teased for this. Each day you now both arrive late, and receive reprimands.}<br/>"
    ],
    null,
    1130
   ],
   [
    "SetObjectFlagOn",
    [
     "countryside",
     "visited"
    ],
    null,
    1131
   ],
   [
    "MakeExitVisible",
    [
     "GOTOAdmiralty"
    ],
    null,
    1132
   ]
  ],
  "1133": [],
  "1135": [
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "npc_patrol"
    ],
    null,
    1136
   ],
   [
    "MakeObjectInvisible",
    [
     "Barberou"
    ],
    null,
    1137
   ],
   [
    "MakeObjectInvisible",
    [
     "Dumouchel"
    ],
    null,
    1138
   ]
  ],
  "1139": [
   [
    "MakeExitInvisible",
    [
     "GOTOCountryside"
    ],
    null,
    1140
   ],
   [
    "SetObjectFlagOn",
    [
     "countryside",
     "hint"
    ],
    null,
    1141
   ],
   [
    "SetObjectFlagOff",
    [
     "curiosity shops",
     "hint1"
    ],
    null,
    1142
   ],
   [
    "SetObjectFlagOn",
    [
     "curiosity shops",
     "hint2"
    ],
    null,
    1143
   ],
   [
    "ClearScreen",
    [],
    null,
    1144
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1145",
    1146
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1149",
    1150
   ],
   [
    "else",
    [
     ""
    ],
    "1153",
    1154
   ]
  ],
  "1145": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "countryside"
    ],
    null,
    1147
   ],
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "letter"
    ],
    null,
    1148
   ]
  ],
  "1149": [
   [
    "MoveObject",
    [
     "Bouvard",
     "countryside"
    ],
    null,
    1151
   ],
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "letter2"
    ],
    null,
    1152
   ]
  ],
  "1153": [],
  "1155": [
   [
    "SetObjectFlagOff",
    [
     "Admiralty",
     "pre_countryside"
    ],
    null,
    1156
   ],
   [
    "SetObjectFlagOn",
    [
     "Admiralty",
     "post_countryside"
    ],
    null,
    1157
   ],
   [
    "SetObjectFlagOn",
    [
     "countryside",
     "visited"
    ],
    null,
    1158
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1159",
    1160
   ]
  ],
  "1159": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "breathless"
    ],
    null,
    1161
   ]
  ],
  "1162": [
   [
    "ClearScreen",
    [],
    null,
    1163
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hints"
    ],
    null,
    1164
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint1"
    ],
    null,
    1165
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1166",
    1167
   ]
  ],
  "1166": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "work"
    ],
    null,
    1168
   ]
  ],
  "1169": [],
  "1170": [],
  "1171": [
   [
    "if",
    [
     "(GetBoolean(letter, \"two\"))"
    ],
    "1172",
    1173
   ],
   [
    "else",
    [
     "if (GetBoolean(Admiralty, \"pre_countryside\"))"
    ],
    "1185",
    1186
   ],
   [
    "else",
    [
     "if (GetBoolean(Admiralty, \"post_countryside\"))"
    ],
    "1233",
    1234
   ],
   [
    "else",
    [
     ""
    ],
    "1238",
    1239
   ]
  ],
  "1172": [
   [
    "firsttime",
    [],
    "1174",
    1175
   ]
  ],
  "1174": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1176",
    1177
   ]
  ],
  "1176": [
   [
    "ClearScreen",
    [],
    null,
    1178
   ],
   [
    "msg",
    [
     "In spite of your corpulence, you rush, all breathless, to the Admiralty office and ask for Pécuchet.<br/>"
    ],
    null,
    1179
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1180
   ],
   [
    "MakeObjectVisible",
    [
     "Pecuchet"
    ],
    null,
    1181
   ],
   [
    "msg",
    [
     "Pécuchet appears.<br/><br/>‘My uncle is dead! I am his heir!’<br/><br/>‘It isn't possible!’<br/><br/>You prepare to read out the {command:look at letter:letter}…"
    ],
    null,
    1182
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1183
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "work"
    ],
    null,
    1184
   ]
  ],
  "1185": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1187",
    1188
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1210",
    1211
   ]
  ],
  "1187": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "1189",
    1190
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "1196",
    1197
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "1203",
    1204
   ]
  ],
  "1189": [
   [
    "firsttime",
    [],
    "1191",
    1192
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1195
   ]
  ],
  "1191": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. You walk with long strides, while Pécuchet, taking innumerable steps, with his frock-coat flapping at the heels, seems to slip along on rollers. In the same way, your peculiar tastes are in harmony. You smoke a pipe, love cheese, and regularly take a half-glass of brandy. Pécuchet takes snuff, at dessert eats only preserves, and soaks a piece of sugar in his coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1193
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1194
   ]
  ],
  "1196": [
   [
    "firsttime",
    [],
    "1198",
    1199
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1202
   ]
  ],
  "1198": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. You walk with long strides, while Pécuchet, taking innumerable steps, with her frock-coat flapping at the heels, seems to slip along on rollers. In the same way, your peculiar tastes are in harmony. You smoke a pipe, love cheese, and regularly take a half-glass of brandy. Pécuchet takes snuff, at dessert eats only preserves, and soaks a piece of sugar in her coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1200
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1201
   ]
  ],
  "1203": [
   [
    "firsttime",
    [],
    "1205",
    1206
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1209
   ]
  ],
  "1205": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. You walk with long strides, while Pécuchet, taking innumerable steps, with their frock-coat flapping at the heels, seems to slip along on rollers. In the same way, your peculiar tastes are in harmony. You smoke a pipe, love cheese, and regularly take a half-glass of brandy. Pécuchet takes snuff, at dessert eats only preserves, and soaks a piece of sugar in their coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1207
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1208
   ]
  ],
  "1210": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1212",
    1213
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1219",
    1220
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1226",
    1227
   ]
  ],
  "1212": [
   [
    "firsttime",
    [],
    "1214",
    1215
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Admiralty"
    ],
    null,
    1218
   ]
  ],
  "1214": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. Bouvard walks with long strides, while you, taking innumerable steps, with your frock-coat flapping at the heels, seem to slip along on rollers. In the same way, your peculiar tastes are in harmony. Bouvard smokes a pipe, loves cheese, and regularly takes a half-glass of brandy. You take snuff, at dessert eat only preserves, and soak a piece of sugar in your coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1216
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1217
   ]
  ],
  "1219": [
   [
    "firsttime",
    [],
    "1221",
    1222
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Admiralty"
    ],
    null,
    1225
   ]
  ],
  "1221": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. Bouvard walks with long strides, while you, taking innumerable steps, with your frock-coat flapping at the heels, seem to slip along on rollers. In the same way, your peculiar tastes are in harmony. Bouvard smokes a pipe, loves cheese, and regularly takes a half-glass of brandy. You take snuff, at dessert eat only preserves, and soak a piece of sugar in your coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1223
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1224
   ]
  ],
  "1226": [
   [
    "firsttime",
    [],
    "1228",
    1229
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1232
   ]
  ],
  "1228": [
   [
    "msg",
    [
     "<br>You come to see each other at your respective offices most days. As soon as one makes an appearance, the other shuts up the writing-desk, and you head off together into the streets. Bouvard walks with long strides, while you, taking innumerable steps, with your frock-coat flapping at the heels, seem to slip along on rollers. In the same way, your peculiar tastes are in harmony. Bouvard smokes a pipe, loves cheese, and regularly takes a half-glass of brandy. You take snuff, at dessert eat only preserves, and soak a piece of sugar in your coffee. The one is self-confident, flighty, generous; the other prudent, thoughtful, and thrifty."
    ],
    null,
    1230
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1231
   ]
  ],
  "1233": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1235",
    1236
   ]
  ],
  "1235": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Admiralty"
    ],
    null,
    1237
   ]
  ],
  "1238": [],
  "1240": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"breathless\"))"
    ],
    "1241",
    1242
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"forgotten_P\"))"
    ],
    "1272",
    1273
   ]
  ],
  "1241": [
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "breathless"
    ],
    null,
    1243
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "visited"
    ],
    null,
    1244
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1245",
    1246
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1254",
    1255
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1263",
    1264
   ]
  ],
  "1245": [
   [
    "msg",
    [
     "In spite of his corpulence, Bouvard comes rushing into the Admiralty office, all breathless, and asks for you."
    ],
    null,
    1247
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Admiralty"
    ],
    null,
    1248
   ],
   [
    "msg",
    [
     "‘My uncle is dead! I am his heir!’ - he exclaims.<br/><br/>‘It isn't possible!’<br/><br/>He hands you a {command:look at letter:letter}…"
    ],
    null,
    1249
   ],
   [
    "AddToInventory",
    [
     "letter"
    ],
    null,
    1250
   ],
   [
    "MakeObjectVisible",
    [
     "letter"
    ],
    null,
    1251
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "two"
    ],
    null,
    1252
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1253
   ]
  ],
  "1254": [
   [
    "msg",
    [
     "In spite of her corpulence, Bouvard comes rushing into the Admiralty office, all breathless, and asks for you."
    ],
    null,
    1256
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Admiralty"
    ],
    null,
    1257
   ],
   [
    "msg",
    [
     "‘My uncle is dead! I am his heir!’ - she exclaims.<br/><br/>‘It isn't possible!’<br/><br/>She hands you a {command:look at letter:letter}…"
    ],
    null,
    1258
   ],
   [
    "AddToInventory",
    [
     "letter"
    ],
    null,
    1259
   ],
   [
    "MakeObjectVisible",
    [
     "letter"
    ],
    null,
    1260
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "two"
    ],
    null,
    1261
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1262
   ]
  ],
  "1263": [
   [
    "msg",
    [
     "In spite of their corpulence, Bouvard comes rushing into the Admiralty office, all breathless, and asks for you."
    ],
    null,
    1265
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Admiralty"
    ],
    null,
    1266
   ],
   [
    "msg",
    [
     "‘My uncle is dead! I am his heir!’ - they exclaim.<br/><br/>‘It isn't possible!’<br/><br/>They hand you a {command:look at letter:letter}…"
    ],
    null,
    1267
   ],
   [
    "AddToInventory",
    [
     "letter"
    ],
    null,
    1268
   ],
   [
    "MakeObjectVisible",
    [
     "letter"
    ],
    null,
    1269
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "two"
    ],
    null,
    1270
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1271
   ]
  ],
  "1272": [
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1274",
    1275
   ]
  ],
  "1274": [
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "forgotten_P"
    ],
    null,
    1276
   ],
   [
    "SetObjectFlagOn",
    [
     "Barberou",
     "rescue"
    ],
    null,
    1277
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    1278
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "first"
    ],
    null,
    1279
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "second"
    ],
    null,
    1280
   ],
   [
    "msg",
    [
     "You both swear to keep silent about everything, but your faces speak volumes and your colleagues think you both odd. You perch as usual on the tall straw foot-stool, always careful in forming the downstrokes of your long handwriting, but all the while flaring your nostrils and pressing your lips together as if afraid of letting your secret slip.<br/><br/>After eighteen months of inquiries you still have not found anything. You have travelled to all the outskirts of Paris, from Amiens to Evreux, and from Fontainebleau to Havre. You both want countryside that is real countryside. It need not be too picturesque, but a limited horizon saddens you both. You want to be away from other houses, yet dread solitude. On occasion you almost reach a decision, yet fearing the other will regret it later, you change your minds, the place having appeared unhealthy, or exposed to the sea winds, or too close to a factory, or difficult to reach.<br/>"
    ],
    null,
    1281
   ]
  ],
  "1282": [
   [
    "msg",
    [
     "In looking ahead to your new life you purchase here horticultural implements, then a heap of things ‘that might perhaps be useful,’ such as a tool-chest (there is always need of one in a house), next, scales, a surveyor's chain, a bathing-tub in case you get ill, a thermometer, and even a barometer (‘Gay-Lussac system’) for physical experiences, should it take your fancy. <br/><br/>'We'll do whatever we like! We'll let our beards grow!'<br/><br/>Already you can see yourselves in shirt-sleeves at the edge of a flowerbed, pruning rose trees, and digging, dressing, settling the ground, growing tulips in pots. You will awaken at the singing of the lark to follow the plough; you will go with baskets to gather apples, look on at butter-making, the thrashing of corn, sheep-shearing, bee-culture, and feel delight in the lowing of cows and in the scent of new-mown hay. <br/><br/>No more writing! No more heads of departments! No more rent to pay! For you will have a dwelling all of their own! And you will eat the hens from your own poultry-yard, the vegetables of your own garden, and you will dine without taking off your wooden shoes! <br/>"
    ],
    null,
    1283
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    1284
   ]
  ],
  "1285": [
   [
    "SetObjectFlagOn",
    [
     "horticultural suppliers",
     "open"
    ],
    null,
    1286
   ]
  ],
  "1287": [],
  "1288": [
   [
    "if",
    [
     "(GetBoolean(bookshop, \"open\"))"
    ],
    "1289",
    1290
   ]
  ],
  "1289": [
   [
    "SetObjectFlagOff",
    [
     "curiosity shops",
     "hint3"
    ],
    null,
    1291
   ]
  ],
  "1292": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1293
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1294",
    1295
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "1305",
    1306
   ]
  ],
  "1294": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1296",
    1297
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1299",
    1300
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1302",
    1303
   ]
  ],
  "1296": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>Bouvard settles the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, you reply. <br/><br/>You make all these arrangements in advance. Bouvard will bring his furniture, you will bring your big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. <br/>"
    ],
    null,
    1298
   ]
  ],
  "1299": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>Bouvard settles the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, you reply. <br/><br/>You make all these arrangements in advance. Bouvard will bring her furniture, you will bring your big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. "
    ],
    null,
    1301
   ]
  ],
  "1302": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>Bouvard settles the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, you reply. <br/><br/>You make all these arrangements in advance. Bouvard will bring their furniture, you will bring your big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. <br/>"
    ],
    null,
    1304
   ]
  ],
  "1305": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "1307",
    1308
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "1310",
    1311
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "1313",
    1314
   ]
  ],
  "1307": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>You settle the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, Pécuchet replies. <br/><br/>You make all these arrangements in advance. You will bring your furniture, Pécuchet his big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. <br/>"
    ],
    null,
    1309
   ]
  ],
  "1310": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>You settle the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, Pécuchet replies. <br/><br/>You make all these arrangements in advance. You will bring your furniture, Pécuchet her big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. <br/>"
    ],
    null,
    1312
   ]
  ],
  "1313": [
   [
    "msg",
    [
     "On entering, you both agree it would not be a bad thing (for a person cannot always be working out of doors) to have some good literary works. You search for some, yet rather at a loss to know if a given book is really worthy of being ‘a library book.’<br/><br/>You settle the matter: ‘Oh! We shall not want a library’. ‘Besides, we already have mine’, Pécuchet replies. <br/><br/>You make all these arrangements in advance. You will bring your furniture, Pécuchet their big black table; you will reuse the curtains, and, with a few kitchen utensils, this will be quite sufficient. "
    ],
    null,
    1315
   ]
  ],
  "1316": [
   [
    "SetObjectFlagOn",
    [
     "bookshop",
     "open"
    ],
    null,
    1317
   ]
  ],
  "1318": [],
  "1319": [
   [
    "if",
    [
     "(GetBoolean(horticultural suppliers, \"open\"))"
    ],
    "1320",
    1321
   ]
  ],
  "1320": [
   [
    "SetObjectFlagOff",
    [
     "curiosity shops",
     "hint3"
    ],
    null,
    1322
   ]
  ],
  "1323": [
   [
    "if",
    [
     "(GetBoolean(Dumouchel, \"first\"))"
    ],
    "1324",
    1325
   ],
   [
    "else",
    [
     "if (GetBoolean(Dumouchel, \"farewell\"))"
    ],
    "1348",
    1349
   ],
   [
    "else",
    [
     "if (GetBoolean(Dumouchel, \"second\"))"
    ],
    "1367",
    1368
   ],
   [
    "else",
    [
     ""
    ],
    "1377",
    1378
   ]
  ],
  "1324": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1326",
    1327
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1337",
    1338
   ]
  ],
  "1326": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Pecuchet))"
    ],
    "1328",
    1329
   ],
   [
    "else",
    [
     ""
    ],
    "1334",
    1335
   ]
  ],
  "1328": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1330
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "first"
    ],
    null,
    1331
   ],
   [
    "SetObjectFlagOn",
    [
     "Dumouchel",
     "second"
    ],
    null,
    1332
   ],
   [
    "msg",
    [
     "Pécuchet introduces you to Dumouchel - an author (for he has published a brief mnemonic) who teaches literature in a primary school, has orthodox opinions, and dresses conservatively. Inevitably, he bores you to tears. "
    ],
    null,
    1333
   ]
  ],
  "1334": [
   [
    "msg",
    [
     "You talk briefly with Dumouchel, not really sure what to say."
    ],
    null,
    1336
   ]
  ],
  "1337": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "1339",
    1340
   ],
   [
    "else",
    [
     ""
    ],
    "1345",
    1346
   ]
  ],
  "1339": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1341
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "first"
    ],
    null,
    1342
   ],
   [
    "SetObjectFlagOn",
    [
     "Dumouchel",
     "second"
    ],
    null,
    1343
   ],
   [
    "msg",
    [
     "You introduce Bouvard to your friend Dumouchel - an author (for he has published a brief mnemonic) who teaches literature in a primary school, has orthodox opinions, and dresses conservatively. Inevitably, he bores Bouvard to tears. "
    ],
    null,
    1344
   ]
  ],
  "1345": [
   [
    "msg",
    [
     "You talk animatedly with Dumouchel, though time is never enough!"
    ],
    null,
    1347
   ]
  ],
  "1348": [
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "farewell"
    ],
    null,
    1350
   ],
   [
    "SetObjectFlagOn",
    [
     "Dumouchel",
     "departed"
    ],
    null,
    1351
   ],
   [
    "MakeObjectInvisible",
    [
     "Dumouchel"
    ],
    null,
    1352
   ],
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "npc_patrol"
    ],
    null,
    1353
   ],
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "finally"
    ],
    null,
    1354
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1355
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1356",
    1357
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "1359",
    1360
   ]
  ],
  "1356": [
   [
    "msg",
    [
     "You say goodbye to Dumouchel. The professor proposes an epistolary interchange between you both, whereby he can keep you abreast of new literatures; and, after fresh felicitations, wishes you good health.<br/>"
    ],
    null,
    1358
   ]
  ],
  "1359": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Pecuchet))"
    ],
    "1361",
    1362
   ],
   [
    "else",
    [
     ""
    ],
    "1364",
    1365
   ]
  ],
  "1361": [
   [
    "msg",
    [
     "You say goodbye to Dumouchel. The professor then proposes to Pécuchet an epistolary interchange between them, whereby he can offer views upon developments in the world of literature; and, after fresh felicitations, wishes you both good health.<br/>"
    ],
    null,
    1363
   ]
  ],
  "1364": [
   [
    "msg",
    [
     "You say goodbye to Dumouchel. The professor suggests he can maintain an epistolary interchange with Pécuchet, whereby he can offer views upon developments in the world of literature; and, after fresh felicitations, wishes you both good health.<br/>"
    ],
    null,
    1366
   ]
  ],
  "1367": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1369",
    1370
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1373",
    1374
   ]
  ],
  "1369": [
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "second"
    ],
    null,
    1371
   ],
   [
    "msg",
    [
     "You speak briefly with Dumouchel and thank him politely when he provides you both tickets for a sitting at the Académie Française. "
    ],
    null,
    1372
   ]
  ],
  "1373": [
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "second"
    ],
    null,
    1375
   ],
   [
    "msg",
    [
     "You speak with Dumouchel and are exceedingly grateful when he provides you both tickets for a sitting at the Académie Française. "
    ],
    null,
    1376
   ]
  ],
  "1377": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1379",
    1380
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1382",
    1383
   ]
  ],
  "1379": [
   [
    "msg",
    [
     "You talk briefly with Dumouchel, not really sure what to say."
    ],
    null,
    1381
   ]
  ],
  "1382": [
   [
    "msg",
    [
     "You talk animatedly with Dumouchel, though time is never enough!"
    ],
    null,
    1384
   ]
  ],
  "1385": [
   [
    "ClearScreen",
    [],
    null,
    1386
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "journey"
    ],
    null,
    1387
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1388",
    1389
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "1393",
    1394
   ]
  ],
  "1388": [
   [
    "IncreaseScore",
    [
     "6"
    ],
    null,
    1390
   ],
   [
    "msg",
    [
     "The movement and the novelty of the journey occupies your attention during the first few hours. Then the horses slacken their pace, which leads to disputes between the carter and the driver. They select revolting inns, and, even though they guarantee everything, out of excessive caution you sleep in the same lodgings.<br/><br/>Next day you start again at dawn; and the road, always the same, stretches out, unendingly towards the horizon. Yards of stones come one after each other, the ditches are full of water, the country reveals itself in wide tracts of green, monotonous and cold; clouds chase through the sky. From time to time there is a fall of rain. On the third day the wind rises. The awning of the waggon, badly fastened on, claps with the wind like the sails of a ship. You lower your face under your cap, and every time you open your snuff-box it is necessary, in order to protect your eyes, to turn away completely.<br/><br/>With every jolt you hear all the baggage swinging behind you, and shout out your concerns. Seeing this gets you nowhere, you change tactics. You assume the air of good-fellowship, and make a display of civilities. During troublesome ascents you assist the men in shouldering the wheels. You even go so far as to pay for the coffee and brandy after meals. From then on, the pace is brisk; so much so that near Gauburge the axle breaks and the waggon remains on a tilt. You immediately inspect the inside of the waggon: the sets of porcelain lay in bits. You throw up your arms, gnashing your teeth, and curse these two idiots; and the next day is lost owing to the driver getting drunk. You do not have the energy to complain, your cup of bitterness being too full.<br/><br/>At Falaise, on the ninth day of the journey, you take a fresh horse, and even till sunset you kept rolling steadily on. Beyond Bretteville, having left the high-road, you veer onto a cross-road, fancying that every moment you will see the gable-ends of Chavignolles. However, the ruts become scarcer, then vanish, and you find yourself in the middle of ploughed fields. The night is falling. What is to become of you all? At last you abandon the waggon, and, squelching in the mire, move on ahead to see what you can find. As you draw near to the farm the dogs bark. You call out as loudly as you can, asking directions. There is no answer. Growing afraid, you turn back to the open ground. Suddenly two lanterns flash. You perceive a cabriolet and rush forward to meet it. {command:Speak to Bouvard:Bouvard} is inside."
    ],
    null,
    1391
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    1392
   ]
  ],
  "1393": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1395
   ],
   [
    "msg",
    [
     "You leave Paris a full two days later in order to dine once more with Barberou. You arrive at the coach-yard at the last moment, then awaken staring up at the cathedral of Rouen: you had taken the wrong coach. All the places for Caen are booked that evening. Not knowing what else to do, you go to the Théâtre des Arts, where you smile at your neighbours, telling them you have retired from business and had lately purchased an estate in the region. When you start for Caen on Friday, your packages haven’t arrived. You receive them on Sunday, and despatch them in a cart, having given notice to the farmer who was working the land that you will follow in the course of a few hours.<br/><br/>It is dark as you draw near to the farm house. Dogs bark. Suddenly, caught in the light of cabriolet’s two lanterns you see a figure in the road up ahead. It is {command:Speak to Pecuchet: Pécuchet}. "
    ],
    null,
    1396
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    1397
   ]
  ],
  "1398": [
   [
    "if",
    [
     "(GetBoolean(House, \"arrived\"))"
    ],
    "1399",
    1400
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"sleep\"))"
    ],
    "1402",
    1403
   ]
  ],
  "1399": [
   [
    "msg",
    [
     "A great fire of brushwood and pine-apples is blazing in the dining-room. "
    ],
    null,
    1401
   ]
  ],
  "1402": [
   [
    "msg",
    [
     "Your two bedrooms have between them a little door, which had been hidden by the wall papering. {once:By knocking a chest of drawers up against it, nails were shaken out, and to your surprise you find it gaping open.} <br/>"
    ],
    null,
    1404
   ]
  ],
  "1405": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"journey\"))"
    ],
    "1406",
    1407
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"sleep\"))"
    ],
    "1413",
    1414
   ]
  ],
  "1406": [
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "journey"
    ],
    null,
    1408
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1409
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "garden"
    ],
    null,
    1410
   ],
   [
    "msg",
    [
     "<br>There are two places set. The furniture, which had come by the cart, is piled up near the vestibule. Nothing is wanting. You both sit down to table.<br/><br/>Onion soup has been prepared, also chicken, bacon, and hard-boiled eggs. There is also a large loaf, which is hard to cut, and the cream, the nuts; all of it delights you. There are gaps in the flooring, and the damp oozes through the walls. However, you cast around a look of satisfaction, while eating on the little table on which a candle is burning. Your faces have been reddened by the strong air. <br/><br/>Your stomachs having ballooned you both lean back in your chairs, which creak with the weight. <br/>"
    ],
    null,
    1411
   ],
   [
    "EnableTimer",
    [
     "Ch1_cook"
    ],
    null,
    1412
   ]
  ],
  "1413": [
   [
    "ClearScreen",
    [],
    null,
    1415
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1416",
    1417
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1429",
    1430
   ]
  ],
  "1416": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1418
   ],
   [
    "EnableTimer",
    [
     "Ch1_End"
    ],
    null,
    1419
   ],
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "1420",
    1421
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "1423",
    1424
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "1426",
    1427
   ]
  ],
  "1420": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — You on your back, with your mouth open, your head bare; Pécuchet on his right side, his knees pulled into the chest, his head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows.<br/>"
    ],
    null,
    1422
   ]
  ],
  "1423": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — You on your back, with your mouth open, your head bare; Pécuchet on her right side, her knees pulled into the chest, her head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows."
    ],
    null,
    1425
   ]
  ],
  "1426": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — You on your back, with your mouth open, your head bare; Pécuchet on their right side, their knees pulled into the chest, their head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows.<br/>"
    ],
    null,
    1428
   ]
  ],
  "1429": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1431
   ],
   [
    "EnableTimer",
    [
     "Ch1_End"
    ],
    null,
    1432
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1433",
    1434
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1436",
    1437
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1439",
    1440
   ]
  ],
  "1433": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — Bouvard on his back, with his mouth open, his head bare; you on your right side, your knees pulled into your chest, your head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows.<br/>"
    ],
    null,
    1435
   ]
  ],
  "1436": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — Bouvard on her back, with her mouth open, her head bare; you on your right side, your knees pulled into your chest, your head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows.<br/>"
    ],
    null,
    1438
   ]
  ],
  "1439": [
   [
    "msg",
    [
     "<br>Undressed and in bed, you keep babbling to one another for some time, before then falling asleep — Bouvard on their back, with their mouth open, their head bare; you on your right side, your knees pulled into your chest, your head muffled in a cotton night-cap. The pair of you snore under the moonlight which streams through the windows.<br/>"
    ],
    null,
    1441
   ]
  ],
  "1442": [
   [
    "MakeExitInvisible",
    [
     "GOTOgarden"
    ],
    null,
    1443
   ],
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "garden"
    ],
    null,
    1444
   ],
   [
    "SetObjectFlagOff",
    [
     "House",
     "arrived"
    ],
    null,
    1445
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "sleep"
    ],
    null,
    1446
   ],
   [
    "DisableTimer",
    [
     "Ch1_cook"
    ],
    null,
    1447
   ]
  ],
  "1448": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1449",
    1450
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1452",
    1453
   ]
  ],
  "1449": [
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    1451
   ]
  ],
  "1452": [
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    1454
   ]
  ],
  "1455": [
   [
    "MoveObject",
    [
     "Bouvard",
     "garden"
    ],
    null,
    1456
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "garden"
    ],
    null,
    1457
   ]
  ],
  "1458": [
   [
    "firsttime",
    [],
    "1459",
    1460
   ],
   [
    "otherwise",
    [],
    "1462",
    1463
   ]
  ],
  "1459": [
   [
    "msg",
    [
     ""
    ],
    null,
    1461
   ]
  ],
  "1462": [
   [
    "msg",
    [
     "The ends of the grass are pearled with dew. The night is perfectly black, and everything remains motionless in a profound silence, an infinite stillness. {once:In the distance a cock was crowing.}"
    ],
    null,
    1464
   ]
  ],
  "1465": [],
  "1466": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1467
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1468",
    1469
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1471",
    1472
   ]
  ],
  "1468": [
   [
    "msg",
    [
     "<br>You take up a candle, and, screening it with an old newspaper, walk along the paths. You take pleasure in mentioning aloud the names of the vegetables.<br/><br/>‘Look here—carrots! Ah!—cabbages!’<br/><br/>Next, you inspect the espaliers. Pécuchet tries to look for buds. Spiders, here and there, scamper quickly over the wall, and the shadows of your two bodies appear magnified, repeating your gestures. <br/>"
    ],
    null,
    1470
   ]
  ],
  "1471": [
   [
    "msg",
    [
     "<br>You take up a candle, and, screening it with an old newspaper, walk along the paths. You take pleasure in mentioning aloud the names of the vegetables.<br/><br/>‘Look here—carrots! Ah!—cabbages!’<br/><br/>Next, you inspect the espaliers. You try to look for buds. Spiders, here and there, scamper quickly over the wall, and the shadows of your two bodies appear magnified, repeating your gestures. <br/>"
    ],
    null,
    1473
   ]
  ],
  "1474": [
   [
    "msg",
    [
     "<br><br/><br/>{once:Text adventure games were among the earliest computer games, from a time when computers could only display text. You play the game by typing commands, which typically takes the format of <I>verb object</i>, such as 'take book' or 'speak to person'. In this version of Flaubert's novel you assume the point of view of one of the two companions, Bouvard or Pécuchet. }Remember to SPEAK TO your fellow companion regularly as this will often advance the narrative. You can also use the HINT command to receive contextual prompts.<br/><br/>- Objects: Try LOOK AT..., SPEAK TO..., TAKE..., DROP..., <br/><br/>- Inventory: See which items you are carrying by typing I, INV or INVENTORY (or look at the inventory panel on the right of the screen, or by clicking the plus sign at the bottom of the screen on a mobile device).<br/><br/>- Moving around: Locations appear in the 'people and places' panel and will usually be mentioned in the main text. When available use the GO TO command to move to the required location. <br/><br/>- Characters: you can LOOK AT and SPEAK TO other characters. Try to speak to your companion regularly to advance the narrative. <br/><br/>- Shortcuts: Press the up arrow and down arrow to scroll through commands you have already typed in. Try X as a shortcut for LOOK AT...<br/><br/>- You can SAVE your progress at any point. To resume the game at the save point you need to select 'restart' from the <a href=\"https://textadventures.co.uk/games/view/9u86bvrv6egvwctnw0hwcg/bouvard-and-pecuchet\" style=\"color:darkred\">homepage</a>. NB. This feature requires you to register with textadventures.co.uk. <br/><br/>NB. If you are viewing this on a small screen (such as a mobile phone) it can be useful to use the LOOK function from time to time, or CLEAR to tidy up the screen display. {once:This will refresh the scene and remind you what people, places and objects are currently visible. If you are using a mobile phone you can use the '+' sign at the bottom of the screen to access the information panels, which can be used to view items and locations etc.}<br/><br/>Accessibility: type {command:settings:SETTINGS} to adjust the font size and style. <br/><br/>You can review the game credits and acknowledgements by typing {command:author note:AUTHOR NOTE}. {once:This is a rendering of the first chapter of Flaubert's novel, <I>Bouvard & Pécuchet</I>, with the aim to develop the full novel in due course. All queries and feedback are welcome: <a href=\"mailto:sh.manghani@outlook.com\" style=\"color:maroon\">sh.manghani@outlook.com</a>. }If you are really stuck you can read the full <a href=\"https://1drv.ms/b/s!Ah2h8pqu5zHKgnsno0M06mmoWin2?e=efaziD\" style=\"color:darkred\">solution</a>."
    ],
    null,
    1475
   ]
  ],
  "1476": [
   [
    "if",
    [
     "(GetBoolean(player, \"Ch1\"))"
    ],
    "1477",
    1478
   ],
   [
    "else",
    [
     "if (game.pov.parent = Start)"
    ],
    "1507",
    1508
   ],
   [
    "else",
    [
     ""
    ],
    "1515",
    1516
   ]
  ],
  "1477": [
   [
    "if",
    [
     "(GetBoolean(player, \"hints\"))"
    ],
    "1479",
    1480
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"rescue\"))"
    ],
    "1482",
    1483
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"farewell\"))"
    ],
    "1485",
    1486
   ],
   [
    "else",
    [
     "if (GetBoolean(Dumouchel, \"farewell\"))"
    ],
    "1488",
    1489
   ],
   [
    "else",
    [
     "if (GetBoolean(Barberou, \"farewell_made\"))"
    ],
    "1491",
    1492
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"forgotten_B\"))"
    ],
    "1495",
    1496
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"forgotten_P\"))"
    ],
    "1498",
    1499
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"retired\"))"
    ],
    "1501",
    1502
   ],
   [
    "else",
    [
     ""
    ],
    "1504",
    1505
   ]
  ],
  "1479": [
   [
    "Hints_Ch1",
    [],
    null,
    1481
   ]
  ],
  "1482": [
   [
    "msg",
    [
     "Barberou might be able to help find a country home... "
    ],
    null,
    1484
   ]
  ],
  "1485": [
   [
    "msg",
    [
     "You should say farewell to the friends you will leave behind. "
    ],
    null,
    1487
   ]
  ],
  "1488": [
   [
    "msg",
    [
     "You should say farewell to the friends you will leave behind. "
    ],
    null,
    1490
   ]
  ],
  "1491": [
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "farewell_made"
    ],
    null,
    1493
   ],
   [
    "msg",
    [
     "Time for you both to head to your apartments, before leaving Paris for good..."
    ],
    null,
    1494
   ]
  ],
  "1495": [
   [
    "msg",
    [
     "You may be leaving soon, but you should show your face at work. "
    ],
    null,
    1497
   ]
  ],
  "1498": [
   [
    "msg",
    [
     "You may be leaving soon, but you should show your face at work. "
    ],
    null,
    1500
   ]
  ],
  "1501": [
   [
    "msg",
    [
     "You can tell your work place you are leaving for good! "
    ],
    null,
    1503
   ]
  ],
  "1504": [
   [
    "Hints_Ch1_locations",
    [],
    null,
    1506
   ]
  ],
  "1507": [
   [
    "firsttime",
    [],
    "1509",
    1510
   ],
   [
    "otherwise",
    [],
    "1512",
    1513
   ]
  ],
  "1509": [
   [
    "msg",
    [
     "There is no such thing as 'outside the text': Just type '{command:read novel:read novel}' to get started..."
    ],
    null,
    1511
   ]
  ],
  "1512": [
   [
    "msg",
    [
     "Somehow you are still here {command:read novel:outside the text}... "
    ],
    null,
    1514
   ]
  ],
  "1515": [
   [
    "msg",
    [
     "There are no hints at present. "
    ],
    null,
    1517
   ]
  ],
  "1518": [
   [
    "CalProgress",
    [],
    null,
    1519
   ],
   [
    "if",
    [
     "(game.progress2 >=100.0)"
    ],
    "1520",
    1521
   ],
   [
    "else",
    [
     ""
    ],
    "1523",
    1524
   ]
  ],
  "1520": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 of Flaubert’s original text. Congratulations!"
    ],
    null,
    1522
   ]
  ],
  "1523": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 <br/>This is an indication of how much of Flaubert’s original text you have read. Remember to <b>look at</b> your surroundings (including elements in scenery descriptions) and to <b>speak to</b> those around you to ensure you get to read the full text. "
    ],
    null,
    1525
   ]
  ],
  "1526": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "1527",
    1528
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "1530",
    1531
   ],
   [
    "else",
    [
     ""
    ],
    "1533",
    1534
   ]
  ],
  "1527": [
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    1529
   ]
  ],
  "1530": [
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    1532
   ]
  ],
  "1533": [
   [
    "msg",
    [
     "You can’t call for your friend right now."
    ],
    null,
    1535
   ]
  ],
  "1536": [
   [
    "ClearScreen",
    [],
    null,
    1537
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1538
   ]
  ],
  "1539": [
   [
    "SetFontName",
    [
     "Arial",
     "Helvetica",
     "sans-serif"
    ],
    null,
    1540
   ],
   [
    "ClearScreen",
    [],
    null,
    1541
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1542
   ]
  ],
  "1543": [
   [
    "SetFontName",
    [
     "Georgia",
     "serif"
    ],
    null,
    1544
   ],
   [
    "ClearScreen",
    [],
    null,
    1545
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1546
   ]
  ],
  "1547": [
   [
    "SetFontSize",
    [
     "11"
    ],
    null,
    1548
   ],
   [
    "ClearScreen",
    [],
    null,
    1549
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1550
   ]
  ],
  "1551": [
   [
    "SetFontSize",
    [
     "13"
    ],
    null,
    1552
   ],
   [
    "ClearScreen",
    [],
    null,
    1553
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1554
   ]
  ],
  "1555": [
   [
    "SetFontSize",
    [
     "15"
    ],
    null,
    1556
   ],
   [
    "ClearScreen",
    [],
    null,
    1557
   ],
   [
    "ShowRoomDescription",
    [],
    null,
    1558
   ]
  ],
  "1559": [
   [
    "msg",
    [
     "You can select between small, medium and large size text, using the commands: <br/>{command:font small:FONT SMALL}<br/>{command:font medium:FONT MEDIUM}<br/>{command:font large:FONT LARGE}<br/><br/>You can also switch between a serif and sans serif font, using the commands:<br/>{command:serif on:SERIF ON}<br/>{command:serif off:SERIF OFF}<br/><br/>The default mode is a serif font, small size."
    ],
    null,
    1560
   ]
  ],
  "1561": [
   [
    "CalProgress",
    [],
    null,
    1562
   ],
   [
    "if",
    [
     "(game.progress2 >=100.0)"
    ],
    "1563",
    1564
   ],
   [
    "else",
    [
     ""
    ],
    "1566",
    1567
   ]
  ],
  "1563": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 of Flaubert’s original text. Congratulations!"
    ],
    null,
    1565
   ]
  ],
  "1566": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 <br/>This is an indication of how much of Flaubert’s original text you have read. Remember to <b>look at</b> your surroundings (including elements in scenery descriptions) and to <b>speak to</b> those around you to ensure you get to read the full text. "
    ],
    null,
    1568
   ]
  ],
  "1569": [
   [
    "Acknowledgements",
    [],
    null,
    1570
   ]
  ],
  "1571": [
   [
    "msg",
    [
     "{once:The folio of papers is a manuscript for a <i>Dictionary of Received Ideas</I>. There are well over 500 entries to browse. Some of the entries ring so true, others seems bizarre or humorous, and many make you wince for their irony and prejudice.} You glance over a set of entries under the letter {random:'A'…{random:<br/><blockquote><b>ABELARD</b> No need to have any idea of his philosophy, nor even to know the titles of his works. Refer discreetly to the mutilation inflicted on him by Fulbert. The grave of Abelard and Héloïse; if someone proves to you that it is apocryphal, exclaim - ‘You are robbing me of my illusions!’<BR><BR><b>ABSALOM</b> If he had worn a wig, Joab could not have murdered him. Facetious name for a bald friend. <BR><BR><b>ABSINTHE</b> Extra violent poison - one glass and you're a dead man. Newspapermen drink it while writing their copy. Has killed more soldiers than the Bedouins. <BR><BR><b>ACADEMY, FRENCH</b> Run it down but try to belong to it if you can<BR><BR><b>ACCIDENT</b> Always ‘regrettable’ or ‘unfortunate’ (as if a mishap could ever be a cause for rejoicing).:<blockquote><b>ACHILLES</b> Add ‘fleet-footed’ - people will think you've read Homer.<BR><BR><b>ACTRESSES</b> The ruin of young men of good family. Are terribly lascivious, engage in orgies, run through fortunes, and end up in the workhouse. ‘I beg to differ - some make excellent mothers!’<BR><BR><b>ADMIRAL</b> Always brave. Their sole expletive - ‘Shiver my timbers!’<BR><BR><b>ADVERTISING</b> A source of wealth.<BR><BR><b>AGRICULTURE</b> One of the two breasts of the state (the state is masculine but never mind). Should be encouraged. Short of manpower.:<blockquote><b>AIR</B> Always beware of fresh air. The air is always at variance with the temperature. If the temperature is warm, the air is cold, and vice versa.<BR><BR><b>ALABASTER</b> Used to describe the most beautiful parts of a woman’s body.<BR><BR><b>ALBION</b> Always ‘white’, ‘perfidious’ or ‘positivist’. Napoleon only just failed to conquer it. Praise it - ‘freedom-loving England.’<BR><BR><b>ALCIBIADES</b> Famous for his dog’s tail. The typical debauchee. Consorted with Aspasis.<BR><BR><b>ALCOHOLISM</b> Cause of all modem diseases (See <b>ABSINTHE</b> and <b>TOBACCO</b>.):<blockquote><b>AMBITION</b> Always ‘insane’ unless it is ‘noble’.<BR><BR><b>AMBITIOUS</b> In the provinces, anyone who gets himself talked about. ‘I’m not ambitious’ means selfish or incompetent.<BR><BR><b>AMERICA</b> Fine example of injustice - Columbus discovered it and it is named after Amerigo Vespucci. If it weren’t for the discovery of America, we shouldn’t have syphilis and Phylloxera. Praise it all the same, especially if you’ve never been there. Expatiate on self-government.<BR><BR><b>ANDROCLES</b> Mention his lion if anyone speaks of animal tamers.<BR><BR><b>ANGEL</b> Creates a good effect in love and literature.:<blockquote><b>ANGER</b> Stirs the blood - it is healthy to be angry now and then.<BR><BR><b>ANIMALS</b> ‘If only animals could speak! There are some which are more intelligent than men.’<BR><BR><b>ANT</b> Model to hold up to a spendthrift. Suggested the idea of savings banks.<BR><BR><b>ANTICHRIST</b> Voltaire, Renan…<BR><BR><b>ANTIQUES</b> Are always modern fakes.<BR><BR><b>ANTIQUITY</b> (AND EVERYTHING CONNECTED WITH IT) Dull and boring.<BR><BR><b>APLOMB</b> Always ‘perfect’ or ‘diabolical’.:<blockquote><b>APRICOTS</b> ‘We shan’t have any again this year.’<BR><BR><b>ARCHIMEDES</b> On hearing his name, say - ‘Eureka!’ Or else - ‘Give me a fulcrum and I will lift the world.’ There is also Archimedes’ screw, but you aren’t expected to know what it is.<BR><BR><b>ARCHITECTS</b> All idiots; they always forget to put staircases in houses.<BR><BR><b>ARCHITECTURE</b> There are only four types of architecture. Leaving aside, of course, the Egyptian, Cyclopean, Assyrian, lndian, Chinese, Gothic, Romanesque, etc.:<blockquote><b>ARISTOCRACY</b> Despise and envy it.<BR><BR><b>ARMY</b> The bulwark of society.<BR><BR><b>ARSENIC</b> Is to be found in everything (mention Madame Lafarge). And yet certain peoples eat it.<BR><BR><b>ART</b> Leads to the workhouse. What use is it since machines can make things better and quicker?<BR><BR><b>ARTISTS</b> All charlatans. Praise their disinterestedness (<i>old-fashioned,</i>). Express surprise that they dress like everyone else (<i>old-fashioned</i>). They earn huge sums, but squander them. Often asked to dine out. A woman artist must be a whore. What artists do can’t be called work.:<blockquote><b>ASP</b> Animal known through Cleopatra’s basket of figs.<BR><BR><b>ASTRONOMY</b> An admirable science. Useful only to sailors. In speaking of it, poke fun at astrology.<BR><BR><b>ATHEISTS</b> A nation of atheists cannot survive.<BR><BR><b>AUTHORS</b> One should ‘know a few authors’ - no need to know their names.}:'B'…{random:<blockquote><b>BACCALAUREATE</b> Thunder against it.<BR><BR><b>BACHELORS</b> All selfish and immoral. Should be taxed. Doomed to a lonely old age.<BR><BR><b>BACK</b> A slap on the back can give you tuberculosis.<BR><BR><b>BAGNOLET</b> Town famous for its blind people.<BR><BR><b>BALDNESS</b> Always ‘premature’. Caused by youthful excesses, or the hatching of great thoughts.:<blockquote><b>BALLOONS</b> Thanks to them, man will one day reach the moon. But it will be a long time before they can be steered.<BR><BR><b>BANDITS</b> Always ‘ferocious’.<BR><BR><b>BANKERS</b> All rich. Sharks and swindlers.<BR><BR><b>BANQUET</b> Always ‘a festive occasion’. Nobody will ever forget it, and the guests never leave without promising to meet again at the one next year. Some joker must refer to 'the banquet of life’.<BR><BR><b>BARBER</b> Call him a ‘tonsorial artist’ or a ‘Figaro’. Louis Xl’s barber. Barbers used to bleed you.:<blockquote><b>BASES</b> (OF SOCIETY). <i>Id est</i> property, the family, religion, respect for authority. Show anger if these are attacked.<BR><BR><b>BASILICA</b> Grandiose synonym for church. Always ‘imposing’.<BR><BR><b>BASQUES</b> The people who are best at running.<BR><BR><b>BATTLE</b> Always ‘bloody’. There are always two sets of victors: those who won and those who lost.<BR><BR><b>BEAR</b> Generally called Bruin. Tell the story of the disabled soldier who, seeing a watch which had fallen into a bear-pit, went down and was eaten alive.:<blockquote><b>BEARD</b> Sign of strength. Too much beard causes baldness. Helps to protect cravats.<BR><BR><b>BEDROOM</b> In an old chateau, Henry IV is sure to have slept there.<BR><BR><b>BEER</b> Don’t drink beer. It makes you liable to colds.<BR><BR><b>BEETHOVEN</b> Don’t pronounce <i>Beatoven</i>. Be sure to swoon when one of his works is being played.<BR><BR><b>BELLOWS</b> Never use them.:<blockquote><b>BELLY</b> Say ‘abdomen’ when there are ladies present.<BR><BR><b>BIBLE</b> The oldest book in the world.<BR><BR><b>BILL</b> Always too high.<BR><BR><b>BILLIARDS</b> A noble game. Indispensable in the country.<BR><BR><b>BIRD</b> Wish you were one, saying with a sigh - ‘Oh, for a pair of wings!’ This shows a poetic soul.:<blockquote><b>BLACK</b> Always followed by ‘as ebony’ or preceded by ‘jet’.<BR><BR><b>BLONDES</b> Hotter than brunettes. (See <b>BRUNETTES</b>.)<BR><BR><b>BLOOD-CLEANSER</b> Is taken in secret.<BR><BR><b>BLOOD-LETTING</b> Have yourself bled in the spring.<BR><BR><b>BLUESTOCKING</b> Term of contempt applied to women with intellectual interests. Quote Molière in support - ‘When her intelligence she over-reaches…’:<blockquote><b>BOARDING SCHOOL</b> Say this in English when it’s a girls’ school.<BR><BR><b>BODY</b> If we knew how the human body is made, we wouldn’t dare to move a muscle.<BR><BR><b>BOILED BEEF</b> Healthy food. Inseparable from carrots.<BR><BR><b>BOILS</b> See <b>PIMPLES</b>.<BR><BR><b>BOOK</b> Always too long, whatever the subject.:<blockquote><b>BOOTS</b> In very hot weather, always refer to policemen’s boots or postmen’s shoes (permissible only in the country, in the open). Boots are the best footwear.<BR><BR><b>BOY</b> ‘My boy, it’s all off.’ [The French is <i>gendre</i>, son-in-law.)<BR><BR><b>BREAD</b> Nobody knows what filth goes into it.<BR><BR><b>BREATH</b> To have a strong breath is a sign of distinction. Avoid references to flies and say that it comes from your stomach.<BR><BR><b>BRETONS</b> All good souls, but pig-headed.:<blockquote><b>BRONZE</b> Metal of antiquity.<BR><BR><b>BRUNETTES</b> Hotter than blondes. (See <b>BLONDES</b>.)<BR><BR><b>BUDDHISM</b> ‘False religion of India.’ (Definition in Bouillet’s Dictionary, first edition.)<BR><BR><b>BUDGET</b> Never balanced.<BR><BR><b>BUFFON</b> Used to put on lace cuffs before writing.:<blockquote><b>BULL</b> Father of the calf! The ox is only the uncle.<BR><BR><b>BURIAL</b> Too often premature. Tell stories of corpses which had eaten an arm off to appease their hunger.<BR><BR><b>BUSINESS</b> [Fr. <i>affaires</i>] Come first. A woman must avoid talking about hers. The most important thing in life. The be-all and end-all of existence.<BR><BR><b>BUTCHERS</b> Awe-inspiring in times of revolution.<BR><BR><b>BUYING</b> and <b>SELLING</b> The goal of life.}:'C'…{random:<blockquote><b>CABINET-MAKER</b> Craftsman who rarely makes a cabinet.<BR><BR><b>CAMEL</b> Has two humps and the dromedary only one; or else the camel has one and the dromedary two - nobody can ever remember which.<BR><BR><b>CANDOUR</b> Always ‘disarming’. One is either full of it or completely devoid of it.<BR><BR><b>CANNONADE</b> Affects the weather.<BR><BR><b>CANNONBALL</b> The rush of air it creates causes blindness.<BR><BR><b>CARBUNCLE</b> See <b>PIMPLES</b>.:<blockquote><b>CARRIAGE</b> It’s better to hire than to own one; like that, you don’t have to bother about grooms and horses, which are always falling sick.<BR><BR><b>CARTHUSIANS</b> Spend their time making Chartreuse, digging their own graves and saying to one another - ‘Brother, you too must die.’<BR><BR><b>CASTLE</b> Has always withstood a siege under Philip Augustus.<BR><BR><b>CATHOLICISM</b> Has had a very good influence on art.<BR><BR><b>CATS</b> Are treacherous. Call them ‘drawing-room tigers’. Cut off their tails to prevent vertigo.<BR><BR><b>CATS AND DOGS</b> When you see a dark cloud, don’t fail to say - ‘It’s going to rain cats and dogs.’:<blockquote><b>CAUCUS</b> Wax indignant on hearing this word.<BR><BR><b>CAVALRY</b> Nobler than the infantry.<BR><BR><b>CAVES</b> Usual residence of robbers. Always full of snakes.<BR><BR><b>CEDAR</b> The one at the Botanical Garden was brought over in a man’s hat.<BR><BR><b>CELEBRITIES</b> Find out the smallest details of their private lives, so that you can run them down.<BR><BR><b>CENSORSHIP</b> A good thing, whatever people may say.:<blockquote><b>CERUMEN</b> ‘Human wax.’ Shouldn’t be removed, as it keeps insects from entering the ears.<BR><BR><b>CHAMBERMAIDS</b> Prettier than their mistresses. Know all their secrets and betray them. Always undone by the son of the house.<BR><BR><b>CHAMPAGNE</b> The sign of a grand dinner. Pretend to despise it, saying - ‘It isn’t really a wine.’ Arouses the enthusiasm of the lower orders. Russia drinks more of it than France. The medium through which French ideas have been spread throughout Europe. During the Regency people did nothing but drink champagne. But one doesn’t drink champagne - one ‘sips’ it.<BR><BR><b>CHATEAUBRIAND</b> Best known through the type of steak which bears his name.<BR><BR><b>CHEATING</b> Cheating the Customs isn’t dishonest; rather a proof of cleverness and political independence.<BR><BR><b>CHEESE</b> Quote Brillat-Savarin’s maxim - ‘Dessert without cheese is like a beauty with only one eye.’:<blockquote><b>CHESS</b> Symbol of military tactics. All great generals were good at it. Too serious to be a game, too trivial to be a science.<BR><BR><b>CHESTNUT</b> Female of the horse-chestnut [<i>châtaigne/marron</i> in French].<BR><BR><b>CHIAROSCURO</b> Nobody knows what this means.<BR><BR><b>CHILBLAINS</b> Sign of good health. Come from warming oneself up after being cold.<BR><BR><b>CHILDREN</b> Display a lyrical fondness for them when there are people present.<BR><BR><b>CHIMNEY</b> Always smokes. Subject of discussion about heating systems.<BR><BR><b>CHIMNEY-SWEEP</b> Winter’s swallow.:<blockquote><b>CHOLERA</b> You catch it by eating melons. You cure it by drinking a lot of tea with rum in it.<BR><BR><b>CHRISTIANITY</b> Freed the slaves.<BR><BR><b>CHRISTMAS</b> Wouldn’t be Christmas without the pudding.<BR><BR><b>CIDER</b> Spoils the teeth.<BR><BR><b>CIGARS</b> Those sold under government monopoly are always abominable. The only good ones are smuggled in.<BR><BR><b>CIRCUS TRAINERS</b> Use obscene practices.:<blockquote><b>CITY FATHERS</b> Thunder against them apropos of the paving of streets - ‘What can our city fathers be thinking of!’<BR><BR><b>CLARINET</b> Playing it causes blindness - all blind men play the clarinet.<BR><BR><b>CLASSICS</b> You are supposed to know them all.<BR><BR><b>CLOAK</b> Always the colour of stone walls, for amorous adventures.<BR><BR><b>CLOGS</b> All self-made men were wearing clogs when they first arrived in Paris.<BR><BR><b>CLOTH</b> All comes from Elbeuf.:<blockquote><b>CLOWN</b> His body was put out of joint in infancy.<BR><BR><b>CLUB</b> One should always belong to a club. Political clubs arouse the anger of conservatives. Doubt and argument about the correct pronunciation of the word.<BR><BR><b>COBBLER</b> <i>Ne sutor ultra crepidem</i> (‘The cobbler should stick to his last’).<BR><BR><b>COCKS</b> A thin man must always say that fighting cocks are never fat.<BR><BR><b>COFFEE</b> Induces wit. No good unless it comes through Le Havre. After a big dinner party, should be drunk standing up. Drinking it without sugar is very smart - it gives the impression that you have lived in the East.<BR><BR><b>COGNAC</b> Very harmful. Excellent for several ailments. A glass of cognac never did anybody any harm. Taken before breakfast, kills intestinal worms.:<blockquote><b>COITUS, COPULATION</b> Words to avoid. Say – ‘Intimacy occurred…’<BR><BR><b>COLD</b> Healthier than heat.<BR><BR><b>COLLEGE</b> Sounds better than ‘boarding-school’.<BR><BR><b>COLONIES</b> (OUR) Show sadness when speaking of them.<BR><BR><b>COMB</b> (LARGE-TOOTHED) Makes the hair fall out.<BR><BR><b>COMEDY</b> In verse, no longer suited to our times. However, high comedy deserves respect. <i>Castigat ridendo mores.</i><BR><BR><b>COMETS</b> Make fun of our ancestors who feared them.:<blockquote><b>COMFORT</b> Important modern discovery.<BR><BR><b>COMMUNION</b> One’s first communion - the greatest day of one’s life.<BR><BR><b>COMPETITION</b> The soul of trade.<BR><BR><b>COMPOSITION</b> At school, skill at composition shows application, whereas skill at translation shows intelligence. But out in the world, scoff at those who were good at composition.<BR><BR><b>COMPROMISE</b> Always advocate it, even when the alternatives are irreconcilable.<BR><BR><b>CONCERT</b> Respectable way of killing time.:<blockquote><b>CONCESSIONS</b> Never make any. They were the ruin of Louis XVI.<BR><BR><b>CONCUPISCENCE</b> Ecclesiastic term for carnal desire.<BR><BR><b>CONFECTIONERS</b> All the inhabitants of Rouen are confectioners.<BR><BR><b>CONFINEMENT</b> Avoid the word - replace by ‘happy event’; ‘When is the happy event expected?’<BR><BR><b>CONGRATULATIONS</b> Always ‘hearty’, ‘sincere’, etc.<BR><BR><b>CONSERVATIVE</b> Politician with a pot-belly. ‘You are a narrow-minded conservative!!’ – ‘I admit it, my good sir. Better a narrow mind than a thick head.’:<blockquote><b>CONSERVATOIRE</b> It is absolutely essential to subscribe to its concerts.<BR><BR><b>CONSPIRATORS</b> Always have a mania for drawing up lists of their names.<BR><BR><b>CONSTIPATION</b> All literary men are constipated. Affects political convictions.<BR><BR><b>CONSTITUTIONAL RULES</b> Are killing us. Under them, no government is possible.<BR><BR><b>CONTRALTO</b> Nobody knows what this means.<BR><BR><b>CONVERSATION</b> Politics and religion must be kept out of it.:<blockquote><b>CONVICTS</b> Always look it. All clever with their hands. Our prisons contain many a man of genius.<BR><BR><b>COOKING</b> In restaurants, always bad for the blood; at home, always wholesome; in the South, too oily or spicy.<BR><BR><b>COPAIBA BALSAM</b> Pretend not to know what it is for [venereal disease].<BR><BR><b>CORNS</b> Indicate changes in the weather, better than a barometer. Very dangerous when badly cut - cite examples of fatal consequences.<BR><BR><b>CORSET</b> Prevents childbearing.<BR><BR><b>COSSACKS</b> Eat tallow candles.<BR><BR><b>COTTON-WOOL</b> Chiefly useful for putting in one’s ears.: <blockquote><b>COUNTENANCE</b> A pleasing countenance is the best of passports.<BR><BR><b>COUNTRY</b> People in the country better than those in towns. Envy their lot. In the country, anything goes - casual clothes, practical jokes, etc.<BR><BR><b>COUNTY</b> (FAMILIES) Show contempt for them.<BR><BR><b>COUSIN</b> Advise husbands to beware of young male cousins.<BR><BR><b>CRAYFISH</b> Female of the lobster [<i>langouste/homard</i> in French]. Walks backward. Always call reactionaries ‘crayfish’.<BR><BR><b>CREOLE</b> Lives in a hammock.<BR><BR><b>CRIMINAL</b> Always ‘vile’.:<blockquote><b>CRIMSON</b> Nobler word than red.<BR><BR><b>CRITIC</b> Always ‘eminent’. Supposed to know everything, to have read everything, to have seen everything. When you dislike him, call him a Zoilus, a eunuch.<BR><BR><b>CROCODILE</b> Imitates the cry of a child to lure people.<BR><BR><b>CROOK</b> Always in high society. (See <b>SPY</b>.)<BR><BR><b>CROSSBOW</b> A good excuse for bringing up the story of William Tell.<BR><BR><b>CRUCIFIX</b> Looks well above a bed - or on the scaffold.:<blockquote><b>CRUSADES</b> Benefited Venetian trade.<BR><BR><b>CUCKOLD</b> Every woman is expected to make her husband a cuckold.<BR><BR><b>CURAÇAO</b> The best comes from Holland, because it is made in Curaçao in the West Indies.<BR><BR><b>CUSTOMS DUTIES</b> Rebel against them, and try to cheat them. (See <b>TOLLS</b>.)<BR><BR><b>CUT-PRICE</b> Excellent for a shop-sign; inspires confidence.<BR><BR><b>CYPRESS</b> Grows only in cemeteries.<BR><BR><b>CZAR</b> Pronounce Tsar, and now and then Autocrat.}:'D'…{random:<blockquote><b>DAGUERREOTYPE</b> Will take the place of painting. (See <b>PHOTOGRAPHY</b>.)<BR><BR><b>DAMASCUS</b> The only place where people know how to make swords. Every good blade comes from Damascus.<BR><BR><b>DANCING</b> People don’t dance any more, they walk about.<BR><BR><b>DANTON</b> ‘Let us dare, and dare again, and go on daring.’<BR><BR><b>DARWIN</b> The fellow who says we’re descended from monkeys.:<blockquote><b>DAYS</b> The master has days - for trimming the beard, taking a purge, etc. And Madame has days too, which she calls ‘critical’, at certain times of the month.<BR><BR><b>DEBAUCHERY</b> Cause of all the diseases from which bachelors suffer.<BR><BR><b>DEFEAT</b> Is sustained, and is so complete that no one is left to carry news of it.<BR><BR><b>DEICIDE</b> Wax indignant over it, even though the crime is somewhat infrequent. <BR><BR><b>DEMOSTHENES</b> Never made a speech without a pebble in his mouth.:<blockquote><b>DENTISTS</b> All liars. Use ‘steel medicine’. Are generally believed to be chiropodists too. Call themselves surgeons, just as opticians call themselves engineers.<BR><BR><b>DENTURES</b> Third set of teeth. Take care not to swallow them while asleep.<BR><BR><b>DEPUTY</b> To be elected is the height of glory. Thunder against the Chamber of Deputies. Too many talkers there. They do nothing.<BR><BR><b>DERBY</b> Racing term - very smart.<BR><BR><b>DESCARTES</b> <i>Cogito,ergo sum</i>.:<blockquote><b>DESERT</b> Produces dates.<BR><BR><b>DESSERT</b> Deplore the fact that people no longer sing at dessert. Virtuous persons despise it – ‘Pastry! Heavens, no! I never touch it.’<BR><BR><b>DEVICE</b> Obscene term.<BR><BR><b>DEVOTION</b> Complain how little other people show. ‘We are inferior to the dog in this respect.’<BR><BR><b>DIAMONDS</b> The time will come when man will manufacture them! To think that they’re nothing but coal; if we came across one in its natural state, we wouldn’t bother to pick it up!:<blockquote><b>DIANA</b> Goddess of the chaste (chased).<BR><BR><b>DICTIONARY</b> Say of it - ‘It’s only for ignoramuses!’ A rhyming dictionary? – ‘I’d rather die than use one!’<BR><BR><b>DIDEROT</b> Always accompanied by d’Alembert.<BR><BR><b>DILETTANTE</b> Wealthy man who is a regular opera-goer.<BR><BR><b>DIMPLES</b> Always tell a pretty girl that little loves are hiding in her dimples.:<blockquote><b>DINNER</b> In the old days people dined at noon. Now they dine at impossible hours. The dinner of our fathers’ time is our lunch, and our lunch is their dinner. A meal as late as our dinner shouldn’t be called dinner, but supper.<BR><BR><b>DINNER JACKET</b> In the provinces, the acme of ceremony and inconvenience.<BR><BR><b>DIOGENES</b> ‘I am looking for a man.’ ‘Get out of my light.’<BR><BR><b>DIPLOMA</b> Emblem of knowledge. Proves nothing.<BR><BR><b>DIPLOMACY</b> A fine career, but beset with difficulties and full of mystery. Suitable only for aristocrats. A profession of vague importance, though superior to trade. Diplomats are always subtle and shrewd.:<blockquote><b>DIRECTORY</b> A scandalous period. In those days honour had taken refuge in the army. Women in Paris went about naked.<BR><BR><b>DISGUSTING</b> Must be said of any work of art or literature which the <i>Figaro</i> will not let you admire.<BR><BR><b>DISSECTION</b> An insult to the majesty of death.<BR><BR><b>DISTINCTION</b> Always preceded by ‘rare’.<BR><BR><b>DIVA</b> All women singers must be called divas.:<blockquote><b>DIVIDERS</b> Perfect eyesight has them built in.<BR><BR><b>DIVORCE</b> If Napoleon had not divorced Josephine, he would still he on the throne.<BR><BR><b>DJINN</b> The name of an oriental dance.<BR><BR><b>DOCTOR</b> Always preceded by ‘the good’. Is a marvel while he enjoys your confidence, a fool as soon as you’ve fallen out. Are all materialists, ‘You can’t find the soul with a scalpel.’<BR><BR><b>DOCTRINAIRES</b> Despise them. Why? Nobody can say.:<blockquote><b>DOCUMENT</b> Invariably ‘of the highest importance’.<BR><BR><b>DOG</b> Specially created to save its master’s life. Man’s best friend.<BR><BR><b>DOGE</b> Wedded the sea. Only one is known - Marino Faliero.<BR><BR><b>DOLMEN</b> Something to do with the ancient Gauls. Stone used for the Druids’ sacrifices. Found only in Brittany. (Nothing else is known about them.)<BR><BR><b>DOLPHIN</b> Carries children on its back.:<blockquote><b>DOME</b> Tower with an architectural shape. Express surprise that it stays up. Cite two examples - the Dome of the Invalides and that of St Peter’s in Rome.<BR><BR><b>DOMESTICITY</b> Never fail to speak of it with respect.<BR><BR><b>DOMINOES</b> One can play them all the better for being tight.<BR><BR><b>DORMITORIES</b> Always ‘spacious and airy’. Preferable to single rooms for the pupils’ morals.<BR><BR><b>DOUBT</b> Worse than negation.:<blockquote><b>DRAWING</b> (ART OF) ‘Consists of three things - line, stippling and fine stippling. There is also the masterstroke; but the masterstroke can only be given by the master’ (Christophe).<BR><BR><b>DREADFUL</b> ‘Absolutely dreadful’, when alluding to erotic expressions - one may commit the act, but not speak of it. ‘It was in the darkness of a dreadful night.’<BR><BR><b>DREAMS</b> Any lofty ideas one doesn’t understand.<BR><BR><b>DRESSES</b> (LADIES’) Disturb the imagination.<BR><BR><b>DUCKS</b> Always come from Rouen.:<blockquote><b>DUEL</b> Thunder against it. It is no proof of a man’s courage. Prestige of the man who has fought a duel.<BR><BR><b>DUNGEON</b> Always horrible. The straw in it is always damp. Nobody has ever come across a delightful one.<BR><BR><b>DUPE</b> It is better to be a knave than a dupe.<BR><BR><b>DUPUYTREN</b> Famous for his ointment and his museum.<BR><BR><b>DUTIES</b> Insist on others ‘fulfilling them’, but dispense yourself from them. Others have duties towards us, not we towards them.<BR><BR><b>DWARF</b> Tell the story of General Tom Thumb, and if by any chance you shook his hand, boast of the fact.}:'E'…{random:<blockquote><b>EARLY RISING</b> A sign of morality. If one goes to bed at four in the morning and rises at eight, one is lazy; but if one goes to bed at nine in the evening and gets up the next day at five, one is an active type.<BR><BR><b>EARTH</b> Refer to the four corners of the earth, since it is round.<BR><BR><b>ECHO</b> Mention the one in the Pantheon and the one under the bridge at Neuilly. <BR><BR><b>ECLECTICISM</b> Thunder against it as being an immoral philosophy. <BR><BR><b>EDUCATION</b> Create the impression that you have had a good education. The common people need no education to earn their living.<BR><BR><b>EGG</b> Starting point for a philosophic lecture on the origin of life.:<blockquote><b>ELEPHANTS</b> Noted for their memories, and worship the sun.<BR><BR><b>EMBONPOINT</b> Sign of wealth and idleness.<BR><BR><b>EMBRACE</b> ‘Kiss’ is more decent. If not ‘stolen’ a kiss is bestowed on a damsel’s brow, a mother’s cheek, a pretty woman’s hand, a child’s neck, and a mistress’s lips.<BR><BR><b>ÉMIGRÉS</b> Earned their livelihood by giving guitar lessons and mixing salads.<BR><BR><b>EMIR</b> Used only for Abd-el-Kadr. <BR><BR><b>EMPIRE</b> ‘The Empire means Peace’ (Napoleon III).:<blockquote><b>EMPRESSES</b> All beautiful.<BR><BR><b>ENAMEL</b> The secret of this art is lost.<BR><BR><b>ENCYCLOPÉDIE</b> Laugh at it pityingly for being quaint and old-fashioned, or else thunder against it.<BR><BR><b>ENGINEERING</b> The finest career for a young man. An engineer knows all the sciences.<BR><BR><b>ENGLISHMEN</b> Are all rich.<BR><BR><b>ENGLISHWOMEN</b> Express surprise that they can have pretty children.:<blockquote><b>ENTHUSIASM</b> Caused exclusively by the return of Napoleon’s ashes. Always ‘indescribable’, and the newspaper takes two columns to describe it.<BR><BR><b>EPICURUS</b> Despise him.<BR><BR><b>EPISTOLARY STYLE</b> Reserved exclusively for women.<BR><BR><b>ERECTION</b> Said only of monuments.<BR><BR><b>EROSTRATUS</b> Mention him in any conversation about the fires of the Commune.<BR><BR><b>ESPLANADE</b> Found only near the Invalides.:<blockquote><b>ETRUSCAN</b> All antique vases are Etruscan.<BR><BR><b>ETYMOLOGY</b> The easiest thing in the world with the help of Latin and a little ingenuity.<BR><BR><b>EUNUCH</b> Never has children … Fulminate against the castrati singers of the Sistine Chapel.<BR><BR><b>EVACUATION</b> Often copious and always alarming.<BR><BR><b>EVIDENCE</b> Is crystal-clear when it doesn’t leap to the eye.<BR><BR><b>EXASPERATION</b> Always at its height.:<blockquote><b>EXCEPTION</b> Say that it proves the rule. Don’t venture to explain how.<BR><BR><b>EXECUTIONER</b> Office handed down from father to son.<BR><BR><b>EXECUTIONS</b> Pity the women who go to see them.<BR><BR><b>EXERCISE</b> Prevents all illnesses. Recommend it at all times.<BR><BR><b>EXHIBITION</b> Cause of delirious excitement in the nineteenth century.<BR><BR><b>EXPIRE</b> Verb applied exclusively to newspaper subscriptions. <BR><BR><b>EXTIRPATE</b> Verb applied only to heresies and corns.}:'F'…{random:<blockquote><b>FAÇADE</b> Great men look well on it.<BR><BR><b>FACE</b> The mirror of the soul. So some people must have very ugly souls.<BR><BR><b>FACTORY</b> Dangerous neighbourhood.<BR><BR><b>FAITHFUL</b> Inseparable from ‘dog’ and ‘friend’. Never miss a chance to quote - ‘Faithful are the wounds of a friend’ and ‘So faithful in love, so dauntless in war.’<BR><BR><b>FAME</b> Vanity of vanities.<BR><BR><b>FANFARE</b> Always ‘loud’.<BR><BR><b>FAREWELL</b> Choke back a sob when referring to Napoleon’s farewell at Fontainebleau.:<blockquote><b>FARM</b> When visiting a farm, one must eat nothing but wholemeal bread and drink nothing but milk. If eggs are added, exclaim -‘Heavens, how fresh they are! Not a hope of finding any like these in town!’<BR><BR><b>FARMER</b> Always address him as ‘Squire’ So-and-so. All well-off.<BR><BR><b>FARM-WORKERS</b> What would we do without them?<BR><BR><b>FAT</b> Fat people don’t need to learn to swim. Are the despair of executioners owing to the difficulty of beheading them - e.g. Madame Dubarry.<BR><BR><b>FATAL</b> An exclusively Romantic word. Applied to a man means that he has the evil eye.<BR><BR><b>FAVOUR</b> It is doing children a favour to cuff them; animals, to beat them; servants, to sack them; criminals, to punish them.:<blockquote><b>FEAR</b> Iends wings.<BR><BR><b>FELICITY</b> Always ‘perfect’. If your cook is named Felicity, then she is perfect.<BR><BR><b>FEMALE</b> Use only in speaking of animals. Unlike the human race, the females of animals are less beautiful than the males, e.g. the pheasant, the cock, the lion, etc.<BR><BR><b>FENCING</b> Fencing masters know secret thrusts.<BR><BR><b>FEUDALISM</b> No need to have any clear idea what it was, but thunder against it.<BR><BR><b>FEVER</b> A sign of strong blood. Caused by plums, melons, the April sun, etc.:<blockquote><b>FIGARO</b> (MARRIAGE OF) Another of the causes of the Revolution!<BR><BR><b>FIGLEAF</b> Emblem of virility in the art of sculpture.<BR><BR><b>FINGER</b> God’s finger is in every pie.<BR><BR><b>FINGERBOWLS</b> Sign of wealth in a house.<BR><BR><b>FIRE</b> Purifies everything. On hearing the cry of ‘Fire!’ begin by losing your head. A sight worth seeing.<BR><BR><b>FIRING SQUAD</b> Nobler than the guillotine. Delight of the man who is granted the favour of facing one.:<blockquote><b>FIST</b> To govern France, an iron fist is needed.<BR><BR><b>FLAG</b> The sight of it makes the heart beat faster.<BR><BR><b>FLAGRANTE DELICTO</b> Applied only to cases of adultery.<BR><BR><b>FLAMINGO</b> Bird so called because it comes from Flanders [<i>flamant</i> (the bird) sounds exactly like <i>flamand</i> (Flemish)].<BR><BR><b>FLAT</b> (BACHELOR) Always in a mess, with feminine garments lying here and there. Smell of cigarettes. If you hunted around, you would find the most extraordinary things.<BR><BR><b>FLATTERERS</b> Never miss the chance to quote – ‘I can stand anything but flattery’ and ‘Flattery’s the food of fools.’:<blockquote><b>FLIES</b> <i>Puer abige muscas</i> (‘Boy, drive away those flies’).<BR><BR><b>FLOOD VICTIMS</b> Always along the Loire.<BR><BR><b>FOETUS</b> Any anatomical specimen preserved in spirits of wine.<BR><BR><b>FOOD</b> In boarding-schools, always ‘wholesome and plentiful’.<BR><BR><b>FOOT-ODOUR</b> A sign of good health.<BR><BR><b>FOREHEAD</b> High and bald, a sign of genius or of composure.:<blockquote><b>FOREIGN</b> Enthusiasm for everything foreign is a sign of a liberal mind. Contempt for everything that isn’t French is a sign of patriotism.<BR><BR><b>FORGERS</b> Always work in cellars.<BR><BR><b>FORK</b> Should always be of silver, which is less dangerous. Use it in the left hand - this is easier and more distinguished.<BR><BR><b>FORNARINA</b> She was a beautiful woman. No need to know anything more about her.<BR><BR><b>FORTUNE</b> <i>Audaces fortuna juvate</i>, (‘Fortune favours the bold’). The rich are happy, because they have a fortune. When told of any large fortune, never fail to say – ‘Yes, but is it safe?’<BR><BR><b>FOSSIL</b> A proof of the Flood. A joke in good taste when alluding to members of the Academy.:<blockquote><b>FOUNDATION</b> All news is without it.<BR><BR><b>FRANC-TIREUR</b> More to be feared than the enemy.<BR><BR><b>FREEMASONRY</b> Yet another cause of the Revolution. The initiation is a terrible ordeal. Cause of dissension among married couples. Distrusted by the clergy. What can its secret be?<BR><BR><b>FREE TRADE</b> Cause of all business troubles.<BR><BR><b>FRENCH</b> The greatest people in the world. ‘There is simply one more Frenchman,’ said the Comte d’Artois. ‘How proud one is to be French when one looks at the Colonne Vendôme.’<BR><BR><b>FRENCH DASH</b> Always call it <i>furia francese</i>.:<blockquote><b>FRESCOES</b> Nobody paints them anymore.<BR><BR><b>FRICASEE</b> Only good in the country.<BR><BR><b>FROG</b> Female of the toad [<i>grenouille/crapaud</i> in French].<BR><BR><b>FUCK</b> Use this word only as a swear-word, if at all.<BR><BR><b>FUGUE</b> Nobody knows what it is, but you must assert that it is extremely difficult and extremely dull.<BR><BR><b>FULMINATE</b> Nice verb.:<blockquote><b>FUNCTIONARY</b> Inspires respect, whatever his function may be.<BR><BR><b>FUNERAL</b> About the deceased - ‘To think that I had dinner with him only a week ago.’ Called obsequies in the case of a general, inhumation in the case of a philosopher.<BR><BR><b>FUNNY</b> Should be used on all occasions - ‘That’s funny!’<BR><BR><b>FUR</b> Sign of wealth.<BR><BR><b>FURNITURE</b> Always fear the worst for your furniture.<BR><BR><b>FUSION</b> Keep hoping for the fusion of the two branches of the royal family.}:'G'…{random:<blockquote><b>GAIETY</b> Always preceded by ‘frantic’.<BR><BR><b>GALANT HOMME</b> According to circumstances, pronounce ‘<i>galantuomo</i>’ or ‘gentleman’.<BR><BR><b>GALLOPHOBE</b> Use this term in speaking of German journalists.<BR><BR><b>GAMBLING</b> Wax indignant at this fatal passion.<BR><BR><b>GAME</b> Good only when high.<BR><BR><b>GAMIN</b> Always of Paris. Never let your wife say - ‘When I feel gay, I love to act like a gamin.’<BR><BR><b>GARDENS</b> (ENGLISH) More natural than French ones.:<blockquote><b>GARLIC</b> Kills intestinal worms and encourages amorous combat. Henry IV’s lips were rubbed with it at birth.<BR><BR><b>GARRET</b> At twenty, one can be very happy in a garret.<BR><BR><b>GARTER</b> Must always be worn above the knee by society women, below it by women of the people. A woman must never neglect this point of dress - there are so many ill-bred men in this world.<BR><BR><b>GENERAL</b> Always ‘brave’. Generally does something unconnected with his job, such as being an ambassador, a town councillor or the head of a government.<BR><BR><b>GENERATION</b> (SPONTANEOUS) A socialistic idea.<BR><BR><b>GENIUS</b> No use admiring it – it’s a neurosis.:<blockquote><b>GENOVEFAN</b> Nobody knows what it is.<BR><BR><b>GENTLEMEN</b> There aren’t any left.<BR><BR><b>GEOMETRICIAN</b> ‘Let no one who is not a geometrician enter.’<BR><BR><b>GERMANS</b> Always preceded by ‘blond’, ‘dreamy’. But what an efficient army they have! A people of dreamers (<i>old-fashioned</i>). ‘No wonder they beat us, we weren't ready!’<BR><BR><b>GIAOUR</b> Fierce expression of unknown meaning, though it is known to be connected with the Orient.<BR><BR><b>GIBBERISH</b> Foreigners’ way of talking. Always make fun of the foreigner who speaks your language badly.:<blockquote><b>GIFT</b> It isn’t the value that gives it a price, or the price that gives it value. The gift is nothing, it’s the thought behind it that matters.<BR><BR><b>GIRAFFE</b> Polite word to avoid calling a woman an old cow.<BR><BR><b>GIRONDISTS</b> More sinned against than sinning.<BR><BR><b>GLOBE</b> Genteel way of referring to a woman’s breasts - ‘Let me kiss your adorable globes.’<BR><BR><b>GLORIA</b> [Spirits with coffee.] Never without its <i>consolation</i>.<BR><BR><b>GLOVES</b> Confer an air of respectability.:<blockquote><b>GOBELINS</b> A gobelins tapestry is an amazing piece of work which takes fifty years to make. On seeing it, exclaim – ‘It’s more beautiful than a painting!’ The workman doesn’t know what he’s doing.<BR><BR><b>GOD</b> Voltaire himself said - ‘If God did not exist, it would be necessary to invent him.’<BR><BR><b>‘GODDAM’</b> The basis of the English language, as Beaumarchais said. Snigger in a superior way.<BR><BR><b>GODFATHER</b> Always the godchild’s real father.<BR><BR><b>‘GOD SAVE THE KING’</b> Pronounced in Béranger’s verses - 'God savé té King'; it rhymes with <i>sauvé, preserve</i>, etc…<BR><BR><b>GOG</b> Always goes with Magog.:<blockquote><b>GOLDEN NUMBER, DOMINICAL LETTER, ETC.</b> On all calendars but nobody knows what it means.<BR><BR><b>GORDIAN KNOT</b> Has something to do with antiquity. (The way the ancients tied their neckties.)<BR><BR><b>GOSPELS</b> Divine, sublime, and so forth, works.<BR><BR><b>GOTHIC</b> Architectural style which inspires religious feeling more than any other.<BR><BR><b>GRAMMAR</b> Teach it to children, however young, as something clear and easy.<BR><BR><b>GRAMMARIANS</b> All pedants.:<blockquote><b>GRAPESHOT</b> The only way to keep the Parisians quiet.<BR><BR><b>GRATITUDE</b> Don't mention it.<BR><BR><b>GREEK</b> Whatever one cannot understand is Greek.<BR><BR><b>GRISETTES</b> There aren’t any left. You must say this with the discomfited air of a hunter complaining that there is no more game.<BR><BR><b>GROG</b> Not respectable.<BR><BR><b>GROTTOES WITH STALACTITES</b> At some time or other a ball or banquet was given there. The stalactites ‘look like organ pipes’. During the Revolution, Mass was celebrated there in secret.:<blockquote><b>GROUP</b> Suitable on a mantelpiece or in politics.<BR><BR><b>GUARD</b> The guard will die but won’t surrender; seven words to stand for five letters [<i>merde</i> in French].<BR><BR><b>GUERRILLA</b> Does more harm to the enemy than the regular army.<BR><BR><b>GUESTS</b> Hold them up as examples to your son. <BR><BR><b>GULFSTREAM</b> Famous Norwegian town, recently discovered.<BR><BR><b>GUNMEN</b> Term used by fierce republicans to denote police officers.<BR><BR><b>GYMNASE(LE)</b> Branch of the Comédie Française.}:'H'…{random:<blockquote><b>HABIT</b> Second nature. School habits are bad habits. By dint of habit one could play the violin like Paganini.<BR><BR><b>HAIDUK</b> Confuse with eunuch.<BR><BR><b>HAIR</b> (WAVING THE) Not suitable for men.<BR><BR><b>HALBERDS</b> In Switzerland every man carries a halberd.<BR><BR><b>HAM</b> Always from Mainz. Beware of it, on account of the danger of trichinosis.<BR><BR><b>HAMLET</b> A touching noun, which is very effective in poetry.:<blockquote><b>HAMMOCK</b> Characteristic of creole women. Indispensable in a garden. Persuade yourself that it is more comfortable than a bed.<BR><BR><b>HAND</b> To have a beautiful hand means to have fine handwriting.<BR><BR><b>HANDWRITING</b> A neat hand leads to the top. Illegible - a sign of learning, e.g. doctors’ prescriptions.<BR><BR><b>HARD</b> Invariably add ‘as iron’. True, there is also ‘hard as a diamond’, but that is much less forceful.<BR><BR><b>HARE</b> Sleeps with its eyes open.<BR><BR><b>HAREM</b> Always compare a cock in the midst of his hens to a sultan in his harem. Every schoolboy’s dream.:<blockquote><b>HARP</b> Gives out heavenly harmonies. In engravings, is only played among ruins or beside a torrent. Shows off the arm and hand.<BR><BR><b>HASHEESH</b> Not to be confused with hash, which produces no voluptuous sensations whatever.<BR><BR><b>HATS</b> Complain about their shape.<BR><BR><b>HEALTH</b> Excess of health causes illness.<BR><BR><b>HEAT</b> Always ‘unbearable’. Don’t drink in hot weather.<BR><BR><b>HELOTS</b> Cite as a warning to your son, though you would be hard put to it to show him any.:<blockquote><b>HIMICYCLE</b> Admit to knowing of only one, that of the Beaux-Arts School.<BR><BR><b>HEMORRHOIDS</b> Come from sitting on stoves and stone benches. St Fiacre’s disease. A sign of health so don't try to get rid of them.<BR><BR><b>HENRY III, HENRY IV</b> When these kings are mentioned don’t fail to say - ‘All the Henrys were unlucky!’<BR><BR><b>HERCULES</b> All come from the North.<BR><BR><b>HERMAPHRODITES</b> Arouse unwholesome curiosity. Try to see one.<BR><BR><b>HERNIA</b> Everybody has one without knowing it.:<blockquote><b>HEROD</b> To be ‘as old as Herod’.<BR><BR><b>HERRING</b> The wealth of Holland.<BR><BR><b>HIATUS</b> Not to be tolerated.<BR><BR><b>HICCUPS</b> To cure them, put a key down the hiccupper’s back, or give him a shock.<BR><BR><b>HIEROGLYPHICS</b> Language of the ancient Egyptians, invented by the priests to conceal their shameful secrets. To think that there are people who understand them! But perhaps the whole thing is just a hoax?<BR><BR><b>HIPPOCRATES</b> Always to be quoted in Latin because he wrote in Greek, except in the maxim – ‘Hippocrates says Yes, but Galen says No.’<BR><BR><b>HIPPOLYTOS</b> His death the most beautiful narrative subject that can be set at school. Everyone should know this piece by heart.:<blockquote><b>HOME</b> Always a castle. However, the police can enter whenever they please. Home, sweet home. No place like it.<BR><BR><b>HOMER</b> Never existed. Famous for his laughter.<BR><BR><b>HOMO</b> Say – ‘<i>Ecce homo!</i>’ on the arrival of any person you are expecting.<BR><BR><b>HONOUR</b> When mentioned, misquote – ‘Honour is a mere scutcheon.’ One must always be concerned about one’s own, and not greatly concerned about others’.<BR><BR><b>HORN</b> (HUNTING) Sounds wonderful in the woods, and at night across the water.<BR><BR><b>HORSES</b> If they knew their strength, they wouldn’t let themselves be led. Horsemeat - excellent subject for a pamphlet by a man who wishes to make his name. Race-horses - despise them; of what use are they?<BR><BR><b>HOSPITALITY</b> Must always be Scottish. Quote - ‘Highland hospitality, when sought, is always given, never bought.’:<blockquote><b>HOSPODAR</b> Sounds well in a remark on the Eastern Question.<BR><BR><b>HOSTILITIES</b> Hostilities are like oysters, they have to be opened. ‘Hostilities have been opened’ sounds as if one ought to sit down at a table.<BR><BR><b>HOTELS</b> Are only good in Switzerland.<BR><BR><b>HUGO, VICTOR</b> Really made a sad mistake when he went into politics.<BR><BR><b>HUMIDITY</b> Cause of all illnesses.<BR><BR><b>HUNCHBACKS</b> Are very witty. Much sought-after by lascivious women.<BR><BR><b>HUNTING</b> Excellent exercise, which one must pretend to love. Part of the pomp of royalty. The judiciary rave about it.:<blockquote><b>HUSSAR</b> Pronounce hoozar. Always preceded by ‘handsome’ or ‘dashing’. The ladies love him. Never fail to quote - ‘The young hussar, the whiskered votary of waltz and war.’<BR><BR><b>HYDRA-HEADED MONSTER</b> Of anarchy, socialism and all other alarming systems. We must try to conquer it.<BR><BR><b>HYDROTHERAPY</b> Cure and cause of all illnesses.<BR><BR><b>HYGIENE</b> Must always be carefully maintained. Prevents illnesses, except when it causes them.<BR><BR><b>HYPOTHECATION</b> Use the word when calling for reform of the law on mortgages - very smart.<BR><BR><b>HYPOTHESIS</b> Often ‘dangerous’, always ‘daring’.<BR><BR><b>HYSTERIA</b> Confuse with nymphomania.}:'I'…{random:<blockquote><b>ICE CREAM</b> lt is dangerous to eat it.<BR><BR><b>ICE-CREAM MEN</b> All Neapolitans.<BR><BR><b>IDEALISM</b> The best of the philosophic systems.<BR><BR><b>IDEALS</b> Perfectly useless.<BR><BR><b>IDEOLOGISTS</b> Every newspaperman is an ideologist.<BR><BR><b>IDIOTS</b> Those who think differently from you.:<blockquote><b>IDLERS</b> All Parisians are idlers, although nine out of ten Parisians come from the provinces. In Paris nobody works.<BR><BR><b>IDOLATERS</b> Are cannibals.<BR><BR><b>ILIAD</b> Always followed by the <i>Odyssey</i>.<BR><BR><b>ILLEGIBLE</b> A doctor’s prescription should be. Likewise your signature - it shows that you are swamped with correspondence.<BR><BR><b>ILLUSIONS</b> Pretend to have had a great many, and complain that you have lost them all.<BR><BR><b>IMAGES</b> There are always too many in poetry.<BR><BR><b>IMAGINATION</b> Always ‘lively’. Be on your guard against it. When you lack it, attack it in others. To write a novel, all you need is imagination.:<blockquote><b>IMMORALITY</b> Properly enunciated, this word confers prestige on the user.<BR><BR><b>IMPERIALISTS</b> All respectable, polite, peaceable, distinguished people.<BR><BR><b>IMPIETY</b> Thunder against it.<BR><BR><b>IMPORTS</b> Canker at the heart of trade.<BR><BR><b>IMPRESARIO</b> Artist’s word meaning manager. Always preceded by ‘clever’.<BR><BR><b>INCOGNITO</b> The dress of princes on their travels.<BR><BR><b>INCOMPETENCE</b> Always ‘utter’. The more incompetent you are, the more ambitious you must be.:<blockquote><b>INCRUSTATION</b> Applies only to mother-of-pearl.<BR><BR><b>INDIARUBBER</b> Made of horse’s scrotum.<BR><BR><b>INDOLENCE</b> Effect of warm climates.<BR><BR><b>INDUSTRY</b> See <b>TRADE</b>.<BR><BR><b>INFANTICIDE</b> Committed only among the lower classes.<BR><BR><b>INFINITESIMAL</b> Nobody knows what it means, but it has something to do with homeopathy.<BR><BR><b>INKWELL</b> A suitable present for a doctor.:<blockquote><b>INNATE IDEAS</b> Make fun of them.<BR><BR><b>INNOCENCE</b> Proved by absolute calm.<BR><BR><b>INNOVATION</b> Always ‘dangerous’.<BR><BR><b>INQUISTION</b> Its crimes have been greatly exaggerated.<BR><BR><b>INSCRIPTION</b> Always ‘cuneiform’.<BR><BR><b>INSPIRATION</b> (POETIC) Aroused by the sight of the sea, love, women, etc.<BR><BR><b>INSTINCT</b> Substitute for intelligence.:<blockquote><b>INSTITUTE</b> The members are all old men who wear green silk eye-shades.<BR><BR><b>INSTRUMENT</b> If it has been used to commit a crime, it is always ‘blunt’, unless it happens to be sharp.<BR><BR><b>INSULT</b> Must always be washed out in blood.<BR><BR><b>INSURRECTION</b> ‘The holiest of duties’ (Blanqui).<BR><BR><b>INTEGRITY</b> Found particularly in the judiciary.<BR><BR><b>INTERVAL</b> Always too long.<BR><BR><b>INTOXICATION</b> Always preceded by ‘mad’.:<blockquote><b>INTRIGUE</b> The gateway to everything.<BR><BR><b>INTRODUCTION</b> Obscene word.<BR><BR><b>INVASION</b> Brings tears to your eyes.<BR><BR><b>INVENTORS</b> All die in the workhouse. Somebody else profits by their genius - it isn’t fair.<BR><BR><b>ITALIANS</b> All musical. All treacherous.<BR><BR><b>ITALY</b> Should be seen during the honeymoon. Is very disappointing, not as beautiful as people say.<BR><BR><b>IVORY</b> Refers only to teeth.}:'J'…{random:<blockquote><b>JANSENISM</b> Nobody knows what it is, but it is smart to refer to it.<BR><BR><b>JAPAN</b> Everything there is made of china.<BR><BR><b>JASPER</b> All vases in museums are made of jasper.<BR><BR><b>JAVELIN</b> As good as a gun if you know how to use it.<BR><BR><b>JEALOUSY</b> Always preceded by ‘frantic’. Terrible passion. Eyebrows which meet in the middle are a sign of jealousy.<BR><BR><b>JESUITS</b> Have a hand in every revolution. Nobody has any idea how numerous they are. Never talk about the ‘battle of the Jesuits’.:<blockquote><b>JEWELLER</b> Always call him Monsieur Josse.<BR><BR><b>JOCKEY</b> Deplore the breed.<BR><BR><b>JOCKEY CLUB</b> Its members are all gay young dogs and very rich. Say simply ‘The Jockey’ - this is very smart, and gives the impression you are a member.<BR><BR><b>JOHN BULL</b> When you don’t know an Englishman’s name, call him John Bull.<BR><BR><b>JOY</b> The mother of fun and games. Never mention her daughters.:<blockquote><b>JUDICIARY</b> An excellent career if you want to make a rich marriage.<BR><BR><b>JUJUBE</b> Nobody knows what it is made of.<BR><BR><b>JURY</b> Do everything you can to get off it.<BR><BR><b>JUS PRIMAE NOCTIS</b> Don’t believe in it.<BR><BR><b>JUSTICE</b> Never worry about it.}:'K'…<blockquote><b>KALEIDOSCOPE</b> Used only to describe picture exhibitions.<BR><BR><b>KEEPSAKE</b> Should be found on every drawing-room table.<BR><BR><b>KNAPSACK</b> Case designed to hold marshal’s baton.<BR><BR><b>KNIFE</b> Described as Catalonian when the blade is long; called a dagger when it has been used to commit a crime.<BR><BR><b>KNOUT</b> Word which offends the Russians.<BR><BR><b>KORAN</b> Book by Mohammed, which is all about women.:'L'…{random:<blockquote><b>LABORATORY</b> Have one in your country house.<BR><BR><b>LACONICISM</b> Language no longer spoken.<BR><BR><b>LACUSTRIAN TOWNS</b> Deny their existence, since it is impossible to live under water.<BR><BR><b>LADIES</b> Always come first. ‘God bless ’em!’ Be careful how you use the term.<BR><BR><b>LADS</b> Never give a speech-day address without referring to ‘you young lads’ (which is tautological).<BR><BR><b>LAFAYETTE</b> General famous for his white horse.:<blockquote><b>LA FONTAINE</b> Maintain that you have never read his Tales. Call him ‘the good La Fontaine’, ‘the immortal fabulist’.<BR><BR><b>LAGOON</b> City on the Adriatic.<BR><BR><b>LAKE</b> Have a woman beside you when you sail on it.<BR><BR><b>LAMPOONS</b> Despise them. No need to know any.<BR><BR><b>LANCET</b> Always carry one in your pocket, but think twice before using it.<BR><BR><b>LANDLORD</b> The human race is divided into two classes - landlords and tenants.<BR><BR><b>LANDSCAPES</b> (ON CANVAS) Always so much spinach.:<blockquote><b>LANGUAGES</b> (MODERN) Our country’s ills are due to our ignorance of them.<BR><BR><b>LATE</b> ‘My late father’ - and you raise your hat.<BR><BR><b>LATE NIGHTS</b> Are respectable in the country.<BR><BR><b>LATHE</b> Indispensable for rainy days in the country. Have one in the attic.<BR><BR><b>LATIN</b> The natural speech of man. Spoils one’s style. Useful only for reading inscriptions on public buildings. Beware of quoting Latin tags - they all have something risqué in them.<BR><BR><b>LAUGHTER</b> Always ‘Homeric’.:<blockquote><b>LAURELS</b> Keep a man from sleeping.<BR><BR><b>LAW</b> (THE) Nobody knows what it is.<BR><BR><b>LAWYERS</b> Too many of them in Parliament. Their judgement is warped. Of a lawyer who is a poor speaker, say – ‘Yes, but he knows his law.’<BR><BR><b>LEAGUE</b> You can walk a league faster than three miles.<BR><BR><b>LEARNED</b> (THE) Make fun of it. All it takes to be learned is a good memory and hard work.<BR><BR><b>LEARNING</b> Despise it as the sign of a narrow mind.:<blockquote><b>LEATHER</b> All comes from Russia.<BR><BR><b>LEFT-HANDED PEOPLE</b> Formidable fencers. Much more deft than those who use their right hand.<BR><BR><b>LEGION OF HONOUR</b> Make fun of it, but covet it. When you obtain it, always say it was unsolicited.<BR><BR><b>LENT</b> At bottom is only a health measure.<BR><BR><b>LETHARGY</b> Some cases are known which lasted for years.<BR><BR><b>LIBERTINISM</b> Found only in big cities.:<blockquote><b>LIBERTY</b> ‘Liberty, what crimes are committed in thy name!’ We have all the liberty we need. Liberty is not licence (conservative saying).<BR><BR><b>LIBRARY</b> Always have one at home, especially if you live in the country.<BR><BR><b>LIGHT</b> Always say – ‘<i>fiat lux</i>’ when a candle is lighted.<BR><BR><b>LIGUE</b> [of sixteenth century] Forerunners of liberalism in France.<BR><BR><b>LILAC</b> Delights the heart because it means summer is near.<BR><BR><b>LINEN</b> One cannot display too much, too often.:<blockquote><b>LION</b> Noble animal. Always plays with a large ball. Well-roared, lion! And to think that lions and tigers are just cats!<BR><BR><b>LITERATURE</b> Occupation of idlers.<BR><BR><b>LITTLETON</b> Inseparable from Coke. Nobody knows what they wrote, but no matter. Say to any law student – ‘I suppose you are deep in your <i>Coke and Littleton</i>’ [‘Cujas and Bartolo’ in French].<BR><BR><b>LITTRÉ</b> Snigger on hearing his name - ‘The gentleman who thinks we are descended from monkeys.’<BR><BR><b>LOCKET</b> Must always contain a lock of hair or a photograph.<BR><BR><b>LORD</b> Rich Englishman.:<blockquote><b>LORGNETTE</b> Insolent and distinguished.<BR><BR><b>LOUIS XVI</b> Always refer to him as ‘that unfortunate monarch’.<BR><BR><b>LUCKY</b> Say of a lucky man - ‘He was born with a caul.’ You don’t know what that means and neither will your listener.<BR><BR><b>LUGGER</b> ‘Once aboard the lugger and all is well.’<BR><BR><b>LUXURY</b> The ruination of great states.<BR><BR><b>LYNX</b> Animal renowned for its eye.}:'M'…{random:<blockquote><b>MACADAM</b> Has put an end to revolution; it is no longer possible to build barricades. Is very inconvenient all the same.<BR><BR><b>MACARONI</b> When prepared in the Italian style, must be served with the fingers.<BR><BR><b>MACHIAVELLI</b> Do not read him, but regard him as a scoundrel<BR><BR><b>MACHIAVELLIAN</b> Word only to be spoken with a shudder.<BR><BR><b>MACKINTOSH</b> Scottish philosopher; invented the raincoat.<BR><BR><b>MAESTRO</b> Italian word meaning pianist.:<blockquote><b>MAGIC</b> Make fun of it.<BR><BR><b>MAID</b> (THE) Used only to refer to Joan of Arc by adding ‘of Orleans’.<BR><BR><b>MAIDS</b> All unsatisfactory. Servants aren’t what they used to be.<BR><BR><b>MAJORS</b> Now only to be found in quiet hotels.<BR><BR><b>MAKE-UP</b> Ruins the skin.<BR><BR><b>MALACCA</b> A walking stick must be of malacca.<BR><BR><b>MALEDICTION</b> Always uttered by a father.:<blockquote><b>MALTHUS</b> The infamous Malthus.<BR><BR><b>MAMELUKES</b> Ancient people of the Orient (Egypt).<BR><BR><b>MANDOLIN</b> Indispensable for seducing Spanish women.<BR><BR> <b>MARBLE</b> Every statue is of Parian marble.<BR><BR><b>MARSEILLES</b> (PEOPLE OF) All great wits.<BR><BR><b>MARTYRS</b> All the early Christians were.<BR><BR><b>MARY QUEEN OF SCOTS</b> Pity her fate.:<blockquote> <b>MASK</b> Stimulates wit.<BR><BR><b>MATERIALISM</b> Utter this word with horror, stressing each syllable.<BR><BR><b>MATHEMATICS</b> Dry up the heart.<BR><BR><b>MATTRESS</b> The harder the healthier.<BR><BR><b>MAXIM</b> Never new but always consoling.<BR><BR><b>MAY-BUGS</b> Harbingers of summer. Fine subject for a monograph. Their total extinction is the dream of every prefect. When referring to the damage they cause in a speech at an agricultural fair, you must call them ‘noxious coleoptera’.:<blockquote><b>MAYOR</b> (OF VILLAGE) Always ridiculous. Thinks he has been insulted when called Alderman.<BR><BR><b>MECHANICS</b> Lower branch of mathematics.<BR><BR><b>MEDALS</b> Made only in classical antiquity.<BR><BR><b>MEDICAL STUDENTS</b> Sleep next to corpses. Some even eat them.<BR><BR><b>MEDICINE</b> When in good health, make fun of it.<BR><BR><b>MEERSCHAUM</b> Means ‘sea-foam’, but found in the earth. Used to make pipes.<BR><BR><b>MELANCHOLY</b> Sign of a noble heart and a lofty mind.:<blockquote><b>MELODRAMAS</b> Less immoral than dramas.<BR><BR><b>MELON</b> Nice topic for dinner-table conversation. Is it a vegetable or a fruit? The English eat it for dessert, which is astounding.<BR><BR><b>MEMORY</b> Complain of your own, and indeed boast of not having any. But roar indignantly if anyone says you lack judgement.<BR><BR><b>MENDICITY</b> Should be prohibited and never is.<BR><BR><b>MEPHISTOPHELIAN</b> Must be said of any bitter laugh.<BR><BR><b>MERCURY</b> Kills the patient with the disease.:<blockquote><b>MESMERISM</b> A line topic of conversation, and one which will help you to charm a woman.<BR><BR><b>METALLURGY</b> Very smart.<BR><BR><b>METAMORPHOSIS</b> Make fun of the times when it was believed In. Ovid invented it.<BR><BR><b>METAPHORS</b> There are always too many in any writer’s style.<BR><BR><b>METAPHYSICS</b> Laugh at it - this is proof of your superior intellect.<BR><BR><b>METHOD</b> Of no use whatever.<BR><BR><b>MEXICO</b> ‘The Mexican expedition is the greatest idea of the reign’ (Rouher).:<blockquote><b>MIDNIGHT</b> The limit of respectable pleasures; beyond it, whatever is done is immoral.<BR><BR><b>MIGHT</b> ‘Might makes Right’ (Bismarck).<BR><BR><b>MILK</b> Dissolves oysters, attracts snakes, whitens the skin. Some women in Paris take a milk bath every day.<BR><BR><b>MINISTER</b> The pinnacle of human glory.<BR><BR><b>MINUTE</b> Nobody has any idea how long a minute really is.<BR><BR><b>MISSIONARIES</b> Are all eaten or crucified.<BR><BR><b>MISSIVE</b> Nobler than ‘letter’.:<blockquote><b>MISTAKE</b> ‘It’s worse than a crime, it’s a mistake’ (Talleyrand). ‘There isn’t a single mistake left to commit’ (Thiers). These two remarks must be quoted with an air of profundity.<BR><BR><b>MOB</b> Its instincts are always good. <i>Turba ruit or runt</i>. ‘The vile multitude’ (Thiers). ‘The mob has many heads, but no brains.’<BR><BR><b>MODELLING</b> In front of any statue, say - ‘The modelling has a certain charm.’<BR><BR><b>MODESTY</b> Woman’s greatest jewel.<BR><BR><b>MOLE</b> Blind as a mole. Yet moles have eyes.<BR><BR><b>MONARCHY</b> ‘A constitutional monarchy is the best of republics.’:<blockquote><b>MONEY</b> Cause of all evil. <i>Auri sacra fames</i>. The god of the day - but not to be confused with Apollo. Politicians call it emoluments; lawyers, retainers; doctors, fees; employees, salary; workmen, pay; servants, wages. ‘Money is not happiness.’<BR><BR><b>MONK</b> Father of a monkey [<i>moine/moineau</i>, sparrow in French]. Disciple of St Onan.<BR><BR><b>MONOPOLY</b> (STATE) Thunder against it.<BR><BR><b>MONSTERS</b> No longer extant.<BR><BR><b>MOON</b> Inspires melancholy. May be inhabited.<BR><BR><b>MOSAICS</b> The secret of the art is lost.:<blockquote><b>MOSQUITO</b> More dangerous than any wild beast.<BR><BR><b>MOUNTEBANK</b> Always preceded by ‘cheap’.<BR><BR><b>MURDERER</b> Always ‘cowardly’ even when he has been bold and daring. Less reprehensible than an incendiary.<BR><BR><b>MUSCLES</b> The muscles of strong men are always of steel.<BR><BR><b>MUSEUMS</b> -<blockquote><b>VERSAILLES</b> Recalls the great days of the nation’s history. A splendid idea of Louis Philippe’s.<br><b>THE LOUVRE</b> To be avoided by young ladies.<br><b>DUPUYTREN</b> Very instructive for young men.:<blockquote><b>MUSHROOMS</b> Shouldn’t be bought anywhere except at the market.<BR><BR><b>MUSIC</b> Makes one think of a great many things. Softens a nation’s character, e.g. ‘La Marseillaise’.<BR><BR><b>MUSICIAN</b> The characteristic of the true musician is to compose no music, to play no instrument, and to despise virtuosos.<BR><BR><b>MUSSELS</b> Always hard to digest.<BR><BR><b>MUSTACHIOS</b> Give a martial air.<BR><BR><b>MUSTARD</b> Good only in Dijon. Ruins the stomach.}:'N'…{random:<blockquote><b>NAPLES</b> If you are talking to a scholar, always say - Parthenopeia. ‘See Naples and die.’ (See <b>YVETOT</b>.)<br><br><b>NATURE</b> How beautiful Nature is! Say this every time you are in the country.<br><br><b>NAVIGATOR</b> Always ‘intrepid’.<br><br><b>NECKERCHIEF</b> It is the done thing to blow one’s nose in it.<br><br><b>NECTAR</b> Confuse with ambrosia.<br><br><b>NEIGHBOURS</b> Try to get them to do you favours without its costing you anything.:<blockquote><b>NEOLOGISMS</b> The ruin of the French language.<br><br><b>NERVES</b> Blamed every time a disease baffles comprehension. This satisfies the listener.<br><br><b>NERVOUS AILMENT</b> Always an act.<br><br><b>NEWSHOUNDS</b> Journalists - when you add ‘yellow’, this is the depth of contempt.<br><br><b>NEWSPAPERS</b> One can’t do without them, but thunder against them. Play an important part in modem society, e.g. the <i>Figaro</i>, Serious Journals - the <i>Revue du Deux Mondes, L’Économist</i>, the<i> Journal des Débats</i>. You must leave them lying about on your drawing-room table, taking care to cut the pages beforehand. Marking a few passages in red pencil is also impressive. In the morning, read an article in one of these grave and serious journals; in the evening, in company, bring the conversation round to the subject you have studied in order to shine.:<blockquote><b>NIGHTMARES</b> Come from the stomach.<br><br><b>NORMANS</b> Believe that they talk with a broad a and tease them about their nightcaps.<br><br><b>NOSTRILS</b> When flared, a sign of lasciviousness.<br><br><b>NOVELS</b> Corrupt the masses. Are less immoral in serial than in volume form. Only historical novels are tolerable, because they teach history. Some novels are written with the point of a scalpel. Others rest on the point of a needle.<br><br><b>NUMISMATICS</b> Related to the abstruse sciences; inspires tremendous respect.}:'O'…{random:<blockquote><b>OASIS</b> An inn in the desert.<br><br><b>OBSCENITY</b> All scientific words derived from Greek and Latin conceal an obscenity.<br><br><b>OCTOGENARIAN</b> Applied to any elderly man.<br><br><b>ODÉON</b> Joke about its remoteness.<br><br><b>OFFENBACH</b> On hearing his name, put two fingers of the right hand close together, to guard against the evil eye. This looks very fashionable and Parisian.<br><br><b>OLD</b> Always ‘prematurely’.:<blockquote><b>OLDEST INHABITANTS</b> When discussing a flood, thunderstorm, etc., the oldest inhabitants cannot remember ever having seen a worse one.<br><br><b>OLIVE OIL</b> Is never good. You should have a friend in Marseilles who sends you a small barrel of it.<br><br><b>OMEGA</b> Second letter of the Greek alphabet, since everybody always says – ‘The alpha and omega of…’<br><br><b>OMNIBUS</b> Nobody can ever find a seat on one. Were invented by Louis XIV. ‘Let me tell you, sir, that I can remember tricycles when they had only three wheels.’<br><br><b>OPENING CEREMONY</b> Cause for rejoicing.<br><br><b>OPERA</b> (WINGS OF THE) Mohammed’s heaven on earth.:<blockquote><b>OPTIMIST</b> Synonym for idiot.<br><br><b>ORATION</b> (FUNERAL) Any sermon of Bossuet’s.<br><br><b>ORCHESTRA</b> Symbol of society. Everybody plays his part and there is a leader.<br><br><b>ORCHITIS</b> Gentleman’s disease.<br><br><b>ORDER</b> How many crimes are committed in thy name! (See <b>LIBERTY</b>.)<br><br><b>ORGAN MUSIC</b> Lifts the soul up to God.:<blockquote><b>ORGASM</b> Obscene term.<br><br><b>ORIENTALIST</b> Man who has travelled widely.<br><br><b>ORIGINAL</b> Make fun of everything that is original, hate it, jeer at it, and annihilate it if you can.<br><br><b>OSTRICH</b> Can digest stones.<br><br><b>OTTER</b> Very useful for making caps and waistcoats.<br><br><b>OYSTERS</b> Nobody eats them any more - they are really far too dear!}:’P’…{random:<blockquote><b>PAGANINI</b> Never tuned his violin. Famous for his long fingers.<BR><BR><b>PAGEANTRY</b> Lends prestige. Strikes the imagination of the masses. We need more and more of it.<BR><BR><b>PAINTING ON GLASS</b> The secret of the art is lost.<BR><BR><b>PALFREY</b> A white animal of the Middle Ages whose breed is extinct.<BR><BR><b>PALLADIUM</b> Ancient fortress.<BR><BR><b>PALM TREE</b> Supplies local colour.<BR><BR><b>PALMYRA</b> An Egyptian Queen? Ruins? Nobody knows.:<blockquote><b>PAMPHLETEERING</b> No longer done.<BR><BR><b>PANTHEISM</b> Ridiculous. Thunder against it.<BR><BR><b>PARADOX</b> Always originates on the Boulevard des ltaliens between two puffs on a cigarette.<BR><BR><b>PARALLELS</b> (HISTORICAL) The choice is limited to the following - Caesar and Pompey, Horace and Virgil, Voltaire and Rousseau, Napoleon and Charlemagne, Goethe and Schiller, Bayard and MacMahon...<BR><BR><b>PARIS</b> The great whore. Heaven for women, hell for horses.<BR><BR><b>PARLOUR SONGS</b> A man who can sing parlour songs appeals to the ladies.:<blockquote><b>PARTHIAN SHOT</b> Wax indignant at such a shot, though it is in fact perfectly legitimate.<BR><BR><b>PARTS</b> ‘Shameful’ to some, ‘natural’ to others.<BR><BR><b>PASS</b> Always mention Thermopylae. The passes in the Vosges are the Thermopylae of France. (This was often said in 1870.)<BR><BR><b>PATIENT</b> To raise his spirits, laugh at his ailment and deny his sufferings.<BR><BR><b>PEDANTRY</b> Should be ridiculed, unless it is applied to trifles.<BR><BR><b>PEDERASTY</b> Disease that afflicts men at a certain age.<BR><BR><b>PELICAN</b> Tears its breast to feed its young. Symbol of the paterfamilias.:<blockquote><b>PERU</b> Country in which everything is made of gold.<BR><BR><b>PERSPIRING FEET</b> A sign of good health.<BR><BR><b>PHAETON</b> Inventor of the carriage of that name.<BR><BR><b>PHEASANT</b> Smart to serve at a dinner.<BR><BR><b>PHILIPPE-ÉGALITÉ</b> Thunder against him. Another of the causes of the Revolution. He committed all the crimes of that dreadful period.<BR><BR><b>PHILOSOPHY</b> Always snigger at it.<BR><BR><b>PHOENIX</b> Fine name for a Fire Insurance Company.:<blockquote><b>PHOTOGRAPHY</b> Will make painting obsolete. (See <b>DAGUERREOTYPE</b>.)<BR><BR><b>PHYSICAL TRAINING</b> Cannot be overdone. Exhausting for children.<BR><BR><b>PIANO</b> Indispensable in a drawing-room.<BR><BR><b>PIDGIN</b> Always talk Pidgin to make yourself understood by a foreigner, whatever his nationality. Use it also for telegrams.<BR><BR><b>PIG</b> Its insides being ‘identical with those of man’, they should be used in hospitals to teach anatomy.<BR><BR><b>PIGEON</b> Eat it only with peas.<BR><BR><b>PILLOW</b> Never use a pillow, it will turn you into a hunchback.:<blockquote><b>PIMPLES</b> On the face or anywhere else, a sign of good health and strong blood. Don’t try to get rid of them.<BR><BR><b>PIPE</b> Not good form except at the seaside.<BR><BR><b>PITY</b> Always avoid feeling it.<BR><BR><b>PLANETS</b> All discovered by Monsieur Leverrier.<BR><BR><b>PLANT</b> Always cures those parts of the human body that it resembles.<BR><BR><b>PLOT</b> The heart of any play.<BR><BR><b>POACHERS</b> All ex-convicts. Responsible for all the crimes committed in country districts. Must rouse you to a pitch of fury, ‘No mercy, my dear fellow, no mercy!’:<blockquote><b>POCK-MARKED</b> Pock-marked women are all lascivious.<BR><BR><b>POET</b> Flattering synonym for fool, dreamer.<BR><BR><b>POETRY</b> Completely useless and out of date.<BR><BR><b>POLICE</b> Always in the wrong.<BR><BR><b>POLICEMAN</b> Bulwark of society. Don’t say ‘the police’ but ‘the forces of law and order’ or ‘the constabulary’.<BR><BR><b>POLISH PLAIT</b> If you cut the hair it bleeds.<BR><BR><b>POLITICAL ECONOMY</b> Cold, heartless science.:<blockquote><b>PONSARD</b> The only poet with any common sense.<BR><BR><b>POOR</b> Caring for them is equivalent to practising all the virtues.<BR><BR><b>POPILIUS</b> Inventor of a kind of circle.<BR><BR><b>PORK-BUTCHER</b> Stories of pies made of human flesh. All pork-butchers have pretty wives.<BR><BR><b>PORTFOLIO</b> Carry one under your arm - this makes you look like a Cabinet minister.<BR><BR><b>PORT-ROYAL</b> Very smart topic of conversation.<BR><BR><b>POST</b> Always apply for one.:<blockquote><b>POTTERY</b> Smarter than china.<BR><BR><b>POULTICE</b> Always apply one while waiting for the doctor.<BR><BR><b>PRACTICAL JOKES</b> Always play practical jokes when you are picnicking with ladies.<BR><BR><b>PRACTICE</b> Superior to theory.<BR><BR><b>PRADON</b> Never forgive him for having been Racine’s rival.<BR><BR><b>PRAGMATIC SANCTION</b> Nobody knows what it is.<BR><BR><b>PRECINCTS</b> Sounds well in official speeches – ‘Within these precincts, gentlemen...’:<blockquote><b>PREOCCUPATION</b> Is all the more profound in that being deep in thought, one is motionless.<BR><BR><b>PRETTY</b> Used for whatever is beautiful ‘It’s very pretty’ is the acme of admiration.<BR><BR><b>PRIAPISM</b> A cult of ancient rimes.<BR><BR><b>PRIESTLY CALLING</b> Art, medicine, etc., are so many priestly callings.<BR><BR><b>PRIESTS</b> Should be castrated. Sleep with their housekeepers and give them children whom they pass off as their nephews. Still, there are a few good ones all the same.<BR><BR><b>PRINCIPLES</b> Always ‘fundamental’. Nobody can tell their nature or number; no matter, they are sacred all the same.:<blockquote><b>PRINT</b> One must believe whatever is in print. There are people who commit crimes just to see their name in print.<BR><BR><b>PRINTING</b> Wonderful invention. Has done more harm than good.<BR><BR><b>PROBLEM</b> Needs only to be stated to be solved.<BR><BR><b>PROFESSOR</b> Always ‘the learned’.<BR><BR><b>PROGRESS</b> Always ‘headlong’ and ‘ill-advised’.<BR><BR><b>PROPELLER</b> The future of machinery lies in the propeller.:<blockquote><b>PROPERTY</b> One of the foundations of society. More sacred than religion.<BR><BR><b>PROSE</b> Easier to write than verse.<BR><BR><b>PROSPECTS</b> Find them beautiful in nature and gloomy in politics.<BR><BR><b>PROSTITUTE</b> A necessary evil. A protection for our daughters and sisters, as long as we have bachelors. Should be harried without mercy. It’s impossible to take one’s wife out any more with all these women on the boulevards. Are always working-class girls seduced by wealthy bourgeois.<BR><BR><b>PROVIDENCE</b> ‘Where should we be without it?'<BR><BR><b>PRUNES</b> Keep the bowels loose.:<blockquote><b>PUDDING</b> A sign of gaiety in the house. Indispensable on Christmas Eve.<BR><BR><b>PUNCH</b> Suitable for a stag party. Source of riotous gaiety. Put out the light when setting it on fire. It makes fantastic flames.<BR><BR><b>PUPPET</b> Grave and impressive insult to fling at a political opponent – ‘Sir, you are a puppet of the Palace!’ Used only on the tribune of the Chamber.<BR><BR><b>PURGE</b> Used only with regard to the emotions.<BR><BR><b>PUS</b> Rejoice when it comes out, and express astonishment that the human body can contain such large quantities.<BR><BR><b>PYRAMID</b> Useless edifice.}:’R’…{random:<blockquote><b>RABBIT PIE</b> Always made of cat.<BR><BR><b>RACINE</b> Naughty boy!<BR><BR><b>RADICALISM</b> All the more dangerous that it is latent. The republic is leading us towards radicalism.<BR><BR><b>RAFT</b> Always ‘of the Medusa’.<BR><BR><b>RAILWAYS</b> If Napoleon had had them, he would have been invincible. Enthuse about them, saying - ‘I, my dear sir, who am speaking to you now, was at X this morning. I had taken the train to X, I transacted my business there, and by X o’clock I was back here.’:<blockquote><b>RAILWAY STATIONS</b> Go into ecstasies over them, and cite them as architectural wonders.<BR><BR><b>REDHEADS</b> See <b>BLONDES</b>, <b>BRUNETTES</b>.<BR><BR><b>REGARDS</b> Always ‘kind’.<BR><BR><b>REGENCY SUPPERS</b> Wit flowed at them even more freely than champagne.<BR><BR><b>RELATIVES</b> Always a nuisance. Keep the poor ones out of sight.<BR><BR><b>RELIGION</b> Part of the foundation of society. Is necessary for the common people, but there mustn’t be too much of it. ‘The religion of our fathers...’; this phrase must be uttered with unction.:<blockquote><b>REPUBLICANS</b> The republicans are not all scoundrels, but all scoundrels are republicans.<BR><BR><b>RESTAURANT</b> You should always order the dishes not usually served at home. When uncertain just order what the others around you are eating.<BR><BR><b>REVOLUTIONARY ERA</b> Still going strong, since every new government promises to put an end to it.<BR><BR><b>RHYME</b> Never in accord with reason.<BR><BR><b>RIDING</b> Excellent exercise for slimming (all cavalry officers are thin). Excellent exercise for putting on weight (all cavalry officers are pot-bellied). ‘He rides a horse like a regular centaur.’:<blockquote><b>RING</b> Wearing one on the index finger is distinguished. Wearing one on the thumb is too Oriental. Rings deform the fingers.<BR><BR><b>ROBE</b> Inspires respect.<BR><BR><b>RONSARD</b> Absurd, with his Greek and Latin words.<BR><BR><b>ROPE</b> People don’t know how strong it is - stronger than iron.<BR><BR><b>ROUSSEAU</b> Believe that Jean-Jacques Rousseau and Jean-Baptiste Rousseau were brothers, like the two Corneilles.<BR><BR><b>RUINS</b> Induce reverie; make a landscape poetic.}:’S’…{random:<blockquote><b>SACRILEGE</b> It is sacrilege to cut down a tree.<BR><BR><b>SAFES</b> Their devices are very easy to outwit.<BR><BR><b>ST BARTHOLOMEW’S EVE</b> Old wives’ tale.<BR><BR><b>SAINTE-BEUVE</b> Ate nothing but meat on Good Friday.<BR><BR><b>ST HELENA</b> lsland famous for its rock.<BR><BR><b>SALON</b> To write a criticism of the Salon is a good beginning in literature; it enables a man to establish his reputation.<BR><BR><b>SALT CELLAR</b> Up setting it brings bad luck.:<Blockquote><b>SANGFROID</b> Good form, and also makes you look English. Always preceded by ‘imperturbable’.<BR><BR><b>SAPPHICS</b> and <b>ALCAICS</b> Sounds good in a critical article.<BR><BR><b>SASH</b> Poetic.<BR><BR><b>SATRAP</b> Rich man of loose morals.<BR><BR><b>SATURNALIA</b> Festivals of the Directory period.<BR><BR><b>SAVINGS BANKS</b> Only encourage servants to steal.<BR><BR><b>SCAFFOLD</b> When you mount it, contrive to say a few eloquent words before dying.:<blockquote><b>SCENERY</b> (STAGE) Isn’t real painting. All you have to do is to splash paint on the canvas and spread it with a broom; distance and lighting do the rest.<BR><BR><b>SCHOOLS</b> The Polytechnic - every mother’s dream for her boy (<i>old-fashioned</i>). Terror of the bourgeois during riots when he learns that the Polytechnic sympathizes with the workers (<i>old-fashioned</i>). Just say ‘the School' and people will think you’ve been there. At Saint-Cyr - young aristocrats. At the School of Medicine - all hot heads. At the School of Law -young men of good family.<BR><BR><b>SCHOOLTEACHERS</b> (WOMEN) Are always from good families in reduced circumstances. Dangerous as governesses in the home - corrupt the husband.<BR><BR><b>SCIENCE</b> A little science takes you away from religion; a lot brings you back to it.<BR><BR><b>SCUDÉRY</b> Snigger, without knowing whether the name is that of a man or a woman.<BR><BR><b>SCURF</b> Sign of good health. (See <b>PIMPLES</b>.):<blockquote><b>SEA</b> Bottomless. Symbol of infinity. Inspires deep thoughts. At the seaside one should always have a telescope. While contemplating the sea, always exclaim ‘Water, water everywhere!’<BR><BR><b>SEALED</b> Always preceded by ‘hermetically’.<BR><BR><b>SEASHELLS</b> Always bring some back from the seaside.<BR><BR><b>SEASICKNESS</b> To avoid it, all you have to do is think about some-thing else.<BR><BR><b>SECRET FUNDS</b> Incalculable sums with which ministers buy men’s consciences. Wax indignant about them.<BR><BR><b>SELFISHNESS</b> Complain of other people’s, and overlook your own.<BR><BR><b>SENECA</b> Wrote on a golden desk.:<blockquote><b>SERIALS</b> The cause of our present demoralization. Argue about the way the story will end. Write to the author suggesting ideas. Fly into a rage when you find that one of the characters bears your name.<BR><BR><b>SEVILLE</b> Famous for its barber. ‘See Seville and die.’ (See <b>NAPLES</b>.)<BR><BR><b>SHEEP’s GUT</b> Used only to make toy balloons.<BR><BR><b>SHELLS</b> (ARTILLERY) Can be used to make clocks and inkwells.<BR><BR><b>SHEPHERDS</b> All sorcerers. Specialize in conversations with the Virgin Mary.<BR><BR><b>SHIPS</b> The only good ones are built at Bayonne.<BR><BR><b>SHOE-POLISHING</b> Only done well when you do it yourself.:<blockquote><b>SHOTGUN</b> Always keep one at your country house.<BR><BR><b>SIGH</b> Must be heaved near a woman.<BR><BR><b>SIGNATURE</b> The more ornate, the more beautiful.<BR><BR><b>SINGERS</b> Swallow a raw egg every morning to clear the voice. Tenors always have a ‘tender voice’; baritones a ‘full, pleasing voice’; basses ‘a powerful organ’.<BR><BR><b>SITE</b> Place for writing poetry.<BR><BR><b>SKIFF</b> Any small boat with a woman in it. ‘Come into my little skiff!’<BR><BR><b>SKULL-CAP</b> Indispensable to the man of letters. Lends dignity to the face.:<blockquote><b>SLEEP</b> Thickens the blood.<BR><BR><b>SNAKES</b> All poisonous.<BR><BR><b>SNEEZE</b> After saying ‘God bless you!’ start a discussion on the origin of this custom. It is amusing to say that Russian and Polish aren’t spoken but sneezed.<BR><BR><b>SOCIETY</b> Its enemies. What destroys it.<BR><BR><b>SOIL</b> (THE) Grow tearful about it.<BR><BR><b>SOLICITOR</b> More complimentary than lawyer. No longer to be trusted.<BR><BR><b>SOMBREUIL</b> (MADEMOISELLE DE) Recall the glass of blood.:<blockquote><b>SOMNAMBULIST</b> Walks at night along the roof-tops.<BR><BR><b>SOUTHERN COOKING</b> Always full of garlic. Thunder against it.<BR><BR><b>SOUTHERNERS</b> All poets.<BR><BR><b>SPELLING</b> Like mathematics. Not necessary if you have style.<BR><BR><b>SPICE</b> [<i>chacal/shakos</i> in French] Plural of ‘spouse’; an old joke, but still good for a laugh.<BR><BR><b>SPINACH</b> Acts on your stomach like a broom. Never forget to quote Monsieur Prudhomme’s famous remark – ‘I don’t like it and I’m glad I don’t, because if I liked it I would eat it - and I can’t stand it.’ (Some people will find this perfectly reasonable and won’t laugh.):<blockquote><b>SPLEEN</b> You can run faster if it has been removed. No need to know that this operation has never been practised on man.<BR><BR><b>SPURS</b> Look well on boots.<BR><BR><b>SPY</b> Always in high society. (See <b>CROOK</b>.)<BR><BR><b>SQUARING THE CIRCLE</b> Nobody knows what it is, but shrug your shoulders at any mention of it.<BR><BR><b>STACKING ARMS</b> The hardest duty of the National Guard.<BR><BR><b>STAG PARTY</b> Calls for oysters, white wine and racy stories.<BR><BR><b>STAGE COACH</b> Look back nostalgically to the days of the stage-coach.:<blockquote><b>STALLION</b> Always ‘fiery’. A woman must not know the difference between a stallion and a horse.<BR><BR><b>STA</b>R Everyone follows his own, like Napoleon.<BR><BR><b>STEADY</b> Always followed by ‘as a rock’.<BR><BR><b>STEEPLE</b> (VILLAGE) The sight of it makes the heartbeat faster.<BR><BR><b>STICK</b> More to be feared than any sword.<BR><BR><b>STIFF</b> Always followed by ‘and unbending’.<BR><BR><b>STOCKBROKERS</b> All thieves.<BR><BR><b>STOCK EXCHANGE</b> Barometer of public opinion.:<blockquote><b>STOICISM</b> Is impossible.<BR><BR><b>STOMACH</b> All illnesses come from the stomach.<BR><BR><b>STOOL-PIGEONS</b> All in the pay of the police.<BR><BR><b>STRENGTH</b> Always ‘Herculean’.<BR><BR><b>STRONG</b> As a horse, an ox, a Turk, Hercules. ‘That fellow should be strong, he’s all sinew.’<BR><BR><b>STUDENTS</b> All wear red berets and tight-fitting trousers, smoke pipes in the street and never study.<BR><BR><b>STUD-FARMS</b> A fine subject for a parliamentary debate.:<blockquote><b>SUBURBS</b> Terrifying in times of revolution.<BR><BR><b>SUFFERING</b> Always has a beneficial effect. Real suffering is always silent.<BR><BR><b>SUFFRAGE</b> (UNIVERSAL) The summit of political science.<BR><BR><b>SUICIDE</b> Proof of cowardice.<BR><BR><b>SUMMER</b> Always ‘unusual’. (See <b>WINTER</b>.)<BR><BR><b>SUMMER-HOUSE</b> Place of bliss in a garden.<BR><BR><b>SUPPRESSION</b> Applied exclusively to vice.:<blockquote><b>SURGEONS</b> Hard-hearted. Call them butchers.<BR><BR><b>SWALLOWS</b> Never call them anything but ‘harbingers of Spring’. Since nobody knows where they come from, say it is ‘a distant shore’ (this is poetic).<BR><BR><b>SWAN</b> Sings just before it dies. Can break a man’s leg with its wing. The Swan of Cambrai was not a bird but a man called Fénelon. The Swan of Mantua is Virgil. The Swan of Pesaro is Rossini.<BR><BR><b>SWORD</b> The only famous one is that of Damocles. Look back nostalgically to when swords were worn. ‘My trusty blade.’ Sometimes the sword had never been used. The French want to be governed by a sword.<BR><BR><b>SYBARITES</b> Thunder against them.<BR><BR><b>SYPHILIS</b> Everybody is more or less infected with it.}:’T’…{random:<blockquote><b>TALLEYRAND</b> Wax indignant against him.<BR><BR><b>TASTE</b> ‘What is simple is always in good taste.’ Always say this to a woman who apologizes for the simplicity of her dress.<BR><BR><b>TEETH</b> Are spoiled by cider, tobacco, sweets, ices, drinking immediately after soup and sleeping with the mouth open. Eye-teeth - it is harmful to pull these out because they are connected with the eyes. Having a tooth out ‘is no joke’.<BR><BR><b>TEN</b> (COUNCIL OF) Nobody knows what it was but it was. Carried out its deliberations wearing masks. Still causes a shudder at the thought.<BR><BR><b>TESTIMONIAL</b> A safeguard for parents and relatives. Always favourable.:<blockquote><b>THICKET</b> Always ‘dark and impenetrable’.<BR><BR><b>THINKING</b> Painful. Things which compel us to think are generally neglected.<BR><BR><b>THIRTEEN</b> Avoid being thirteen at table; it brings bad luck. The sceptics should not fail to joke – ‘What's the difference? I’ll eat enough for two!’ Or again, if there are ladies present, ask if any is pregnant.<BR><BR><b>THRIFT</b> Always preceded by ‘honest’. Leads to wealth. Tell the story of Laffitte picking up a pin in the courtyard of the banker Perrégaux.<BR><BR><b>TIGHTS</b> Sexually exciting.:<blockquote><b>TIME</b> (OUR) Thunder against it. Deplore the fact that there is nothing poetic about it. Call it a time of transition, of decadence.<BR><BR><b>TIPPING</b> (ON NEW YEAR'S DAY) Express indignation at the practice.<BR><BR><b>TOAD</b> Male of the frog. Its venom is very dangerous. Lives inside a stone.<BR><BR><b>TOBACCO</b> Government tobacco is not so good as that which is smuggled in. Snuff suits studious men. Cause of all the diseases of the brain and spinal cord.<BR><BR><b>TOLERATED HOUSE</b> Not one in which tolerant opinions are held.<BR><BR><b>TOLLS</b> One must try to avoid paying them. (See <b>CUSTOMS</b>.):<blockquote><b>TOYS</b> Should always be educational.<BR><BR><b>TRADE</b> Argue which is nobler, trade or industry.<BR><BR><b>TRANSFER</b> The only verb known to army men.<BR><BR><b>TRAVELLER</b> Always ‘dauntless’.<BR><BR><b>TRAVELLING</b> Should be as fast as possible.<BR><BR><b>TROUBADOUR</b> Fine subject for an ornamental clock.}:’U’…<blockquote><b>UKASE</b> Call any authoritarian decree a ukase - this annoys the government.<BR><BR><b>UNIVERSITY</b> <i>Alma mater</i>.<BR><BR><b>UNLEASH</b> Applied to dogs and evil passions.<BR><BR><b>UNPOLISHED</b> Whatever is antique is unpolished, and whatever is unpolished is antique. Remember this when buying antiques.<BR><BR><b>USUM</b> (AD) Latin expression which sounds well in the phrase <i>Ad usum Delphini</i>. Should always be used when speaking of a woman called Delphine.:’V’…<blockquote><b>VACCINE</b> Mix only with people who have been vaccinated.<BR><BR><b>VELVET</b> On clothes, means distinction and wealth.<BR><BR><b>VERRES</b> Hasn't been forgiven yet.<BR><BR><b>VIZIR</b> Trembles at the sight of a piece of cord.<BR><BR><b>VOLTAIRE</b> Famous for his frightful <i>rictus</i>. His learning was superficial.:’W’…{random:<blockquote><b>WAG</b> All Parisians are wags, although nine out of ten Parisians come from the provinces. In Paris nobody works.<BR><BR><b>WAGNER</b> Snigger when you hear his name and joke about the music of the future.<BR><BR><b>WALK</b> Always go for a walk after dinner; it helps the digestion.<BR><BR><b>WALTZ</b> Wax indignant against it. A lascivious, impure dance, which should only be danced by old ladies.<BR><BR><b>WAR</b> Thunder against it.<BR><BR><b>WATCH</b> Good only if made in Switzerland. In pantomimes, when a character pulls out his watch, it must be a turnip - this never fails to raise a laugh. ‘Does your watch keep time?’ ‘The sun goes by it’:<blockquote><b>WATER</b> Paris water gives you colic. Salt water buoys you up. Cologne water smells good.<BR><BR><b>WATERPROOF</b> A very practical garment. A very harmful one because it checks perspiration.<BR><BR><b>WAVING</b> (HAIR) Not suitable for men.<BR><BR><b>WEALTH</b> Substitute for everything, even reputation.<BR><BR><b>WEATHER</b> Eternal topic of conversation. Universal cause of illness. Always complain about it.<BR><BR><b>WHATNOT</b> Indispensable in a pretty woman’s home.:<blockquote><b>WHITEWASH</b> (ON CHURCH WALLS) Thunder against it. This aesthetic anger is extremely becoming.<BR><BR><b>WINDMILL</b> Looks well in a landscape.<BR><BR><b>WINE</b> Topic for discussion among men. The best is claret, since doctors prescribe it. The worse it tastes, the purer it is.<BR><BR><b>WINTER</b> Always ‘unusual’. (See <b>SUMMER</b>.) Is healthier than the other seasons.<BR><BR><b>WIT</b> Always preceded by ‘sparkling’. ‘Better a witty fool than a foolish wit.’<BR><BR><b>WITNESS</b> Always refuse to be a witness. You never know where it may lead you.:<blockquote><b>WOMAN</b> Member of the fair sex. One of Adam’s ribs. Don’t say ‘the little woman’ but ‘my good lady’, or, better still, ‘my better half’.<BR><BR><b>WOODS</b> Induce reverie. Well suited for the composition of verse. In the autumn, when walking through them, say – ‘There is a pleasure in the pathless woods.’<BR><BR><b>WORKMAN</b> Always honest, unless he is rioting.<BR><BR><b>WRATH</b> (OF THE VATICAN) Laugh at it.<BR><BR><b>WRITING</b> ‘In haste.’<BR><BR><b>WRITTEN</b> ‘Well written’ - a hall-porter’s phrase to describe the newspaper serials he finds entertaining.}:’Y’…<blockquote><b>YAWNING</b> Say – ‘Excuse me, it isn’t that I’m bored – it’s my stomach.’<BR><BR><b>YOUNG GENTLEMAN</b> Always sowing wild oats. This is as it should be. Express astonishment when he doesn’t.<BR><BR><b>YOUNG LADY</b> Utter these words diffidently. All young ladies are pale, frail, and always pure. Prohibit, in their interests, every kind of reading, and all visits to museums, theatres, and especially the monkey-house at the zoo.<BR><BR><b>YOUTH</b> What a wonderful thing it is! Always quote these Italian verses, even if you don’t know what they mean – ‘O Primavera! Gioventù! Primavera della vita!'<BR><BR><b>YVETOT</b> ‘See Yvetot and die.’ (See <b>NAPLES</b> and <b>SEVILLE</b>.)}</blockquote"
    ],
    null,
    1572
   ]
  ],
  "1573": [
   [
    "msg",
    [
     "<br/><b>Bouvard and Pécuchet: Facsimile of Objects, Signs and Desires</b>, v.1.0.<br/>A copying, editing and coding of Gustave Flaubert's <i>Bouvard and Pécuchet</I> (1881). <br><br/><I>Concept, arrangement and compiling © Sunil Manghani, 2020.</i><br/><br/>Flaubert's novel is rendered here using Quest text adventure software and based on the free-to-use manuscript available via <a href=\"https://www.gutenberg.org/files/25014/25014-h/25014-h.htm\" style=\"color:darkred\">Project Gutenberg</a>. NB. Entries for the <i>Dictionary of Received Ideas</I> are sourced from Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by A.J. Krailsheimer. Penguin Books, 1976. Extensive consultation has also been made of the later translation: Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by Nark Polizzotti. Dalkey Archive Press, 2005.<br><br/>Type <b>{command:help:HELP}</b> at any time for an overview of commands and general guidance. At various points, if you are unsure what to do, you can use the command <b>{command:hint:HINT}</b> for contextual advice and prompts. To get started: <b>{command:read novel:READ}</b> the novel...<br><br>This is a rendering of the first chapter of Flaubert's novel, with the aim to develop the full novel in due course. All queries and feedback are very welcome. Please contact <a href=\"mailto:sh.manghani@outlook.com\" style=\"color:darkred\">sh.manghani@outlook.com</a>."
    ],
    null,
    1574
   ]
  ],
  "1575": [
   [
    "if",
    [
     "(GetBoolean(novel, \"refrain\"))"
    ],
    "1576",
    1577
   ],
   [
    "else",
    [
     "if (game.pov.parent = Start)"
    ],
    "1602",
    1603
   ],
   [
    "else",
    [
     ""
    ],
    "1611",
    1612
   ]
  ],
  "1576": [
   [
    "if",
    [
     "(game.pov.parent = coffee house)"
    ],
    "1578",
    1579
   ],
   [
    "else",
    [
     "if (game.pov.parent = Introduction)"
    ],
    "1581",
    1582
   ],
   [
    "else",
    [
     "if (game.pov.parent = restaurant)"
    ],
    "1584",
    1585
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue St Martin)"
    ],
    "1587",
    1588
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue de Béthune)"
    ],
    "1590",
    1591
   ],
   [
    "else",
    [
     ""
    ],
    "1593",
    1594
   ]
  ],
  "1578": [
   [
    "msg",
    [
     "It seems rude to read your novel here in the company of your new friend. Later might be more appropriate."
    ],
    null,
    1580
   ]
  ],
  "1581": [
   [
    "msg",
    [
     "It seems rude to read your novel here in the company of your new friend. Later might be more appropriate."
    ],
    null,
    1583
   ]
  ],
  "1584": [
   [
    "msg",
    [
     "It seems rude to read your novel here in the company of your new friend. Later might be more appropriate."
    ],
    null,
    1586
   ]
  ],
  "1587": [
   [
    "msg",
    [
     "It seems rude to read your novel here in the company of your new friend. Later might be more appropriate."
    ],
    null,
    1589
   ]
  ],
  "1590": [
   [
    "msg",
    [
     "It seems rude to read your novel here in the company of your new friend. Later might be more appropriate."
    ],
    null,
    1592
   ]
  ],
  "1593": [
   [
    "firsttime",
    [],
    "1595",
    1596
   ],
   [
    "otherwise",
    [],
    "1598",
    1599
   ],
   [
    "msg",
    [
     "<blockquote>{random:One came from the direction of the Bastille; the other from that of the Jardin des Plantes. The taller of the pair, arrayed in linen cloth, walked with hat back, waistcoat unbuttoned, and cravat in hand. The smaller, whose form was covered with a maroon frock-coat, wore a cap with a pointed peak: When she was a short distance from them, Bouvard indulged in a coarse remark. Pécuchet became very red in the face, and, no doubt to avoid answering, gave a look to indicate the fact that a priest was coming in their direction:After that, they faulted themselves for having been too ambitious and they resolved from then on to spend their efforts and their money more wisely. An occasional pruning would suffice for the orchard. The espaliers were removed and they would not replace the dead trees. But there would be some unsightly gaps, unless they destroyed all the others that remained standing. How to go about it?<br><br>Pécuchet drew several plot plans using a compass set. Bouvard gave advice. Nothing they came up with was satisfactory. Fortunately, their library contained a volume by Boitard entitled <i>The Garden Architect</i>.:This upset Bouvard's way of thinking, and after a moment's reflection, remarked 'Science is based on data supplied by a small corpus of knowledge. Perhaps it doesn't apply to all the rest that we don't know about, which is much more vast, and which we can never understand'.:Bouvard couldn’t finish Bossuet’s famous <i>Discourse on Universal History</i>.<br><br>‘The Eagle of Meaux is a clown! He forgot all about China, India, and America, but goes on and on about how Theodosius was the “joy of the universe,” and how Abraham “conversed with kings as an equal,” and how Greek philosophy derived from the Hebrews. His preoccupation with the Hebrews is getting on my nerves!’<br><br>Pécuchet shared this opinion and suggested reading Vico.<br><br>‘But how can you agree,’ objected Bouvard, ‘that fables are truer than the truths of historians?’<br><br>Pécuchet endeavoured to explain myths, got tangled up in the <i>Scienza Nuova</i>:And the two of them admitted that they were getting awfully tired of philosophy. So many systems only confuse matters. Metaphysics serves no purpose. One could live without it.}</blockquote>"
    ],
    null,
    1601
   ]
  ],
  "1595": [
   [
    "msg",
    [
     "It is an old, battered copy of Gustave Flaubert's <i>Bouvard and Pécuchet</i>, his unfinished satirical novel, published posthumously in 1881. Intended as his masterpiece, Flaubert is said to have been obsessed with the novel, to point that he claimed to have read over 1500 books in preparation for the writing. It represents an untiring pursuit to expose the hidden flaws of all of the sciences and arts, indeed, of all the signs of knowledge. Leafing through the book from time to time you like to read odd passages.<br/><br/>The back cover reads: <blockquote>In this, his last novel, unfinished at the time of his death in 1880, Flaubert tells the tale of two Chaplinesque copy-clerks, Bouvard and Pécuchet, who meet one day at a park bench in Paris and strike up an immediate friendship. After Bouvard receives a generous inheritance, they give up work, move to the countryside and together explore the 'world of ideas'. The tale of their exploits, in seeking restlessly yet apparently methodically to learn one area of knowledge after another, provides a penetrating exploration of the relation of signs to the objects, and the systematic confusion of signs and symbols with reality. Bouvard and Pécuchet’s persistent failure to learn from their adventures raises a question about what is knowable (on the rare occasions they do achieve a modicum success, it is largely down to unknown external forces beyond their comprehension). By the end of the novel, having tired of the world in general, Bouvard and Pécuchet dispense with their intellectual endeavours, favouring instead a <i>return</i> to the work of copying. While the story remains incomplete, we hear of their keen preparations to construct a two-seated desk at which to write. Here, we are led to believe, they ‘copied out’ <I>The Dictionary of Received Ideas</I> (an encyclopedia of commonplace notions)… </blockquote> Flicking through the book on this occasion you happen upon the following passage: "
    ],
    null,
    1597
   ]
  ],
  "1598": [
   [
    "msg",
    [
     "Leafing through the book you happen upon the following passage: "
    ],
    null,
    1600
   ]
  ],
  "1602": [
   [
    "firsttime",
    [],
    "1604",
    1605
   ],
   [
    "otherwise",
    [],
    "1607",
    1608
   ],
   [
    "msg",
    [
     "<blockquote>{random:One came from the direction of the Bastille; the other from that of the Jardin des Plantes. The taller of the pair, arrayed in linen cloth, walked with hat back, waistcoat unbuttoned, and cravat in hand. The smaller, whose form was covered with a maroon frock-coat, wore a cap with a pointed peak: When she was a short distance from them, Bouvard indulged in a coarse remark. Pécuchet became very red in the face, and, no doubt to avoid answering, gave a look to indicate the fact that a priest was coming in their direction:After that, they faulted themselves for having been too ambitious and they resolved from then on to spend their efforts and their money more wisely. An occasional pruning would suffice for the orchard. The espaliers were removed and they would not replace the dead trees. But there would be some unsightly gaps, unless they destroyed all the others that remained standing. How to go about it?<br><br>Pécuchet drew several plot plans using a compass set. Bouvard gave advice. Nothing they came up with was satisfactory. Fortunately, their library contained a volume by Boitard entitled <i>The Garden Architect</i>.:This upset Bouvard's way of thinking, and after a moment's reflection, remarked 'Science is based on data supplied by a small corpus of knowledge. Perhaps it doesn't apply to all the rest that we don't know about, which is much more vast, and which we can never understand'.:Bouvard couldn’t finish Bossuet’s famous <i>Discourse on Universal History</i>.<br><br>‘The Eagle of Meaux is a clown! He forgot all about China, India, and America, but goes on and on about how Theodosius was the “joy of the universe,” and how Abraham “conversed with kings as an equal,” and how Greek philosophy derived from the Hebrews. His preoccupation with the Hebrews is getting on my nerves!’<br><br>Pécuchet shared this opinion and suggested reading Vico.<br><br>‘But how can you agree,’ objected Bouvard, ‘that fables are truer than the truths of historians?’<br><br>Pécuchet endeavoured to explain myths, got tangled up in the <i>Scienza Nuova</i>:And the two of them admitted that they were getting awfully tired of philosophy. So many systems only confuse matters. Metaphysics serves no purpose. One could live without it.}</blockquote><br/>{once:Of course, you could just {command:read novel:read the novel}, see where it takes you...}"
    ],
    null,
    1610
   ]
  ],
  "1604": [
   [
    "msg",
    [
     "It is an old, battered copy of Gustave Flaubert's <i>Bouvard and Pécuchet</i>, his unfinished satirical novel, published posthumously in 1881. Intended as his masterpiece, Flaubert is said to have been obsessed with the novel, to point that he claimed to have read over 1500 books in preparation for the writing. It represents an untiring pursuit to expose the hidden flaws of all of the sciences and arts, indeed, of all the signs of knowledge. Leafing through the book from time to time you like to read odd passages.<br/><br/>The back cover reads: <blockquote>In this, his last novel, unfinished at the time of his death in 1880, Flaubert tells the tale of two Chaplinesque copy-clerks, Bouvard and Pécuchet, who meet one day at a park bench in Paris and strike up an immediate friendship. After Bouvard receives a generous inheritance, they give up work, move to the countryside and together explore the 'world of ideas'. The tale of their exploits, in seeking restlessly yet apparently methodically to learn one area of knowledge after another, provides a penetrating exploration of the relation of signs to the objects, and the systematic confusion of signs and symbols with reality. Bouvard and Pécuchet’s persistent failure to learn from their adventures raises a question about what is knowable (on the rare occasions they do achieve a modicum success, it is largely down to unknown external forces beyond their comprehension). By the end of the novel, having tired of the world in general, Bouvard and Pécuchet dispense with their intellectual endeavours, favouring instead a <i>return</i> to the work of copying. While the story remains incomplete, we hear of their keen preparations to construct a two-seated desk at which to write. Here, we are led to believe, they ‘copied out’ <I>The Dictionary of Received Ideas</I> (an encyclopedia of commonplace notions)… </blockquote> Flicking through the book on this occasion you happen upon the following passage: "
    ],
    null,
    1606
   ]
  ],
  "1607": [
   [
    "msg",
    [
     "Leafing through the book you happen upon the following passage: "
    ],
    null,
    1609
   ]
  ],
  "1611": [
   [
    "firsttime",
    [],
    "1613",
    1614
   ],
   [
    "otherwise",
    [],
    "1616",
    1617
   ],
   [
    "msg",
    [
     "<blockquote>{random:One came from the direction of the Bastille; the other from that of the Jardin des Plantes. The taller of the pair, arrayed in linen cloth, walked with hat back, waistcoat unbuttoned, and cravat in hand. The smaller, whose form was covered with a maroon frock-coat, wore a cap with a pointed peak: When she was a short distance from them, Bouvard indulged in a coarse remark. Pécuchet became very red in the face, and, no doubt to avoid answering, gave a look to indicate the fact that a priest was coming in their direction:After that, they faulted themselves for having been too ambitious and they resolved from then on to spend their efforts and their money more wisely. An occasional pruning would suffice for the orchard. The espaliers were removed and they would not replace the dead trees. But there would be some unsightly gaps, unless they destroyed all the others that remained standing. How to go about it?<br><br>Pécuchet drew several plot plans using a compass set. Bouvard gave advice. Nothing they came up with was satisfactory. Fortunately, their library contained a volume by Boitard entitled <i>The Garden Architect</i>.:This upset Bouvard's way of thinking, and after a moment's reflection, remarked 'Science is based on data supplied by a small corpus of knowledge. Perhaps it doesn't apply to all the rest that we don't know about, which is much more vast, and which we can never understand'.:Bouvard couldn’t finish Bossuet’s famous <i>Discourse on Universal History</i>.<br><br>‘The Eagle of Meaux is a clown! He forgot all about China, India, and America, but goes on and on about how Theodosius was the “joy of the universe,” and how Abraham “conversed with kings as an equal,” and how Greek philosophy derived from the Hebrews. His preoccupation with the Hebrews is getting on my nerves!’<br><br>Pécuchet shared this opinion and suggested reading Vico.<br><br>‘But how can you agree,’ objected Bouvard, ‘that fables are truer than the truths of historians?’<br><br>Pécuchet endeavoured to explain myths, got tangled up in the <i>Scienza Nuova</i>:And the two of them admitted that they were getting awfully tired of philosophy. So many systems only confuse matters. Metaphysics serves no purpose. One could live without it.}</blockquote>"
    ],
    null,
    1619
   ]
  ],
  "1613": [
   [
    "msg",
    [
     "It is an old, battered copy of Gustave Flaubert's <i>Bouvard and Pécuchet</i>, his unfinished satirical novel, published posthumously in 1881. Intended as his masterpiece, Flaubert is said to have been obsessed with the novel, to point that he claimed to have read over 1500 books in preparation for the writing. It represents an untiring pursuit to expose the hidden flaws of all of the sciences and arts, indeed, of all the signs of knowledge. Leafing through the book from time to time you like to read odd passages.<br/><br/>The back cover reads: <blockquote>In this, his last novel, unfinished at the time of his death in 1880, Flaubert tells the tale of two Chaplinesque copy-clerks, Bouvard and Pécuchet, who meet one day at a park bench in Paris and strike up an immediate friendship. After Bouvard receives a generous inheritance, they give up work, move to the countryside and together explore the 'world of ideas'. The tale of their exploits, in seeking restlessly yet apparently methodically to learn one area of knowledge after another, provides a penetrating exploration of the relation of signs to the objects, and the systematic confusion of signs and symbols with reality. Bouvard and Pécuchet’s persistent failure to learn from their adventures raises a question about what is knowable (on the rare occasions they do achieve a modicum success, it is largely down to unknown external forces beyond their comprehension). By the end of the novel, having tired of the world in general, Bouvard and Pécuchet dispense with their intellectual endeavours, favouring instead a <i>return</i> to the work of copying. While the story remains incomplete, we hear of their keen preparations to construct a two-seated desk at which to write. Here, we are led to believe, they ‘copied out’ <I>The Dictionary of Received Ideas</I> (an encyclopedia of commonplace notions)… </blockquote> Flicking through the book on this occasion you happen upon the following passage: "
    ],
    null,
    1615
   ]
  ],
  "1616": [
   [
    "msg",
    [
     "Leafing through the book you happen upon the following passage: "
    ],
    null,
    1618
   ]
  ],
  "1620": [
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "Bm"
    ],
    null,
    1621
   ],
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "Bf"
    ],
    null,
    1622
   ],
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "Bnb"
    ],
    null,
    1623
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "Pm"
    ],
    null,
    1624
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "Pf"
    ],
    null,
    1625
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "Pnb"
    ],
    null,
    1626
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "1627",
    1628
   ],
   [
    "else",
    [
     ""
    ],
    "1649",
    1650
   ]
  ],
  "1627": [
   [
    "if",
    [
     "(GetBoolean(washroom, \"female\"))"
    ],
    "1629",
    1630
   ],
   [
    "else",
    [
     "if (GetBoolean(washroom, \"male\"))"
    ],
    "1632",
    1633
   ],
   [
    "else",
    [
     "if (GetBoolean(washroom, \"unmarked\"))"
    ],
    "1635",
    1636
   ],
   [
    "switch",
    [
     "(GetRandomInt(1,3))"
    ],
    "1638",
    1639
   ]
  ],
  "1629": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pf"
    ],
    null,
    1631
   ]
  ],
  "1632": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pm"
    ],
    null,
    1634
   ]
  ],
  "1635": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pnb"
    ],
    null,
    1637
   ]
  ],
  "1638": [
   [
    "case",
    [
     "(1)"
    ],
    "1640",
    1641
   ],
   [
    "case",
    [
     "(2)"
    ],
    "1643",
    1644
   ],
   [
    "case",
    [
     "(3)"
    ],
    "1646",
    1647
   ]
  ],
  "1640": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bm"
    ],
    null,
    1642
   ]
  ],
  "1643": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bf"
    ],
    null,
    1645
   ]
  ],
  "1646": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bnb"
    ],
    null,
    1648
   ]
  ],
  "1649": [
   [
    "if",
    [
     "(GetBoolean(washroom, \"female\"))"
    ],
    "1651",
    1652
   ],
   [
    "else",
    [
     "if (GetBoolean(washroom, \"male\"))"
    ],
    "1654",
    1655
   ],
   [
    "else",
    [
     "if (GetBoolean(washroom, \"unmarked\"))"
    ],
    "1657",
    1658
   ],
   [
    "switch",
    [
     "(GetRandomInt(1,3))"
    ],
    "1660",
    1661
   ]
  ],
  "1651": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bf"
    ],
    null,
    1653
   ]
  ],
  "1654": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bm"
    ],
    null,
    1656
   ]
  ],
  "1657": [
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "Bnb"
    ],
    null,
    1659
   ]
  ],
  "1660": [
   [
    "case",
    [
     "(1)"
    ],
    "1662",
    1663
   ],
   [
    "case",
    [
     "(2)"
    ],
    "1665",
    1666
   ],
   [
    "case",
    [
     "(3)"
    ],
    "1668",
    1669
   ]
  ],
  "1662": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pm"
    ],
    null,
    1664
   ]
  ],
  "1665": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pf"
    ],
    null,
    1667
   ]
  ],
  "1668": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "Pnb"
    ],
    null,
    1670
   ]
  ],
  "1671": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter2\"))"
    ],
    "1672",
    1673
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"seen\"))"
    ],
    "1695",
    1696
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"arrived\"))"
    ],
    "1704",
    1705
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"posted\"))"
    ],
    "1708",
    1709
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"spotted\"))"
    ],
    "1711",
    1712
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"arrived\"))"
    ],
    "1724",
    1725
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"read\"))"
    ],
    "1735",
    1736
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"journey\"))"
    ],
    "1741",
    1742
   ],
   [
    "else",
    [
     "if (game.pov.parent = House)"
    ],
    "1751",
    1752
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "1764",
    1765
   ],
   [
    "else",
    [
     "if (game.pov.parent = garden)"
    ],
    "1774",
    1775
   ],
   [
    "else",
    [
     ""
    ],
    "1782",
    1783
   ]
  ],
  "1672": [
   [
    "if",
    [
     "(GetBoolean(letter, \"three\"))"
    ],
    "1674",
    1675
   ],
   [
    "else",
    [
     "if (GetBoolean(letter, \"two\"))"
    ],
    "1677",
    1678
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "1685",
    1686
   ]
  ],
  "1674": [
   [
    "EnableTimer",
    [
     "Ch1_will"
    ],
    null,
    1676
   ]
  ],
  "1677": [
   [
    "firsttime",
    [],
    "1679",
    1680
   ],
   [
    "otherwise",
    [],
    "1682",
    1683
   ]
  ],
  "1679": [
   [
    "msg",
    [
     "Bouvard urges you to read the letter."
    ],
    null,
    1681
   ]
  ],
  "1682": [
   [
    "msg",
    [
     "Bouvard awaits your reading of the letter. "
    ],
    null,
    1684
   ]
  ],
  "1685": [
   [
    "firsttime",
    [],
    "1687",
    1688
   ],
   [
    "otherwise",
    [],
    "1692",
    1693
   ]
  ],
  "1687": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1689
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "hint"
    ],
    null,
    1690
   ],
   [
    "msg",
    [
     "Previously, you had both been almost happy, but your occupation humiliates you now since you both had begun to set a higher value on yourselves, and this disgust increases while you mutually glorify and spoil each other. You contract Bouvard's bluntness, and Bouvard assumes a little of your moroseness.<br/><br/>‘I have a mind to become a street acrobat!’ you say.<br/><br/>‘Might as well to be a rag-picker!’ exclaims your friend.<br/><br/>What an abominable situation! No way out of it. Not even the hope of it!"
    ],
    null,
    1691
   ]
  ],
  "1692": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1694
   ]
  ],
  "1695": [
   [
    "msg",
    [
     "Following the news of the inheritance, Bouvard is prone to fall into a kind of stupor, repeating in a low tone, while smiling with the peaceful smile of drunkards: ‘An income of fifteen thousand a year!’—and you, despite having a cooler head, are not able to get over it either."
    ],
    null,
    1697
   ],
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "seen"
    ],
    null,
    1698
   ],
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "arrived"
    ],
    null,
    1699
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "posted"
    ],
    null,
    1700
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint4"
    ],
    null,
    1701
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint5"
    ],
    null,
    1702
   ],
   [
    "EnableTimer",
    [
     "CH1_Tardivel_letter"
    ],
    null,
    1703
   ]
  ],
  "1704": [
   [
    "msg",
    [
     "Bouvard is too nervous to read the letter and suggests you do so instead... "
    ],
    null,
    1706
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "spotted"
    ],
    null,
    1707
   ]
  ],
  "1708": [
   [
    "msg",
    [
     "Bouvard remains in something of daze, still oft repeating about the income of fifteen thousand a year, while you too still find it difficult to fathom."
    ],
    null,
    1710
   ]
  ],
  "1711": [
   [
    "if",
    [
     "(not GetBoolean(Tardivel letter, \"spotted_2\"))"
    ],
    "1713",
    1714
   ],
   [
    "else",
    [
     ""
    ],
    "1721",
    1722
   ]
  ],
  "1713": [
   [
    "firsttime",
    [],
    "1715",
    1716
   ],
   [
    "otherwise",
    [],
    "1718",
    1719
   ]
  ],
  "1715": [
   [
    "msg",
    [
     "It is a rude shock to have received a letter from Tardivel, but you encourage Bouvard to read it. "
    ],
    null,
    1717
   ]
  ],
  "1718": [
   [
    "msg",
    [
     "You continue to suggest Bouvard read the letter from Tardivel. "
    ],
    null,
    1720
   ]
  ],
  "1721": [
   [
    "msg",
    [
     "You continue to suggest Bouvard read the letter from Tardivel. "
    ],
    null,
    1723
   ]
  ],
  "1724": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Tardivel letter))"
    ],
    "1726",
    1727
   ],
   [
    "else",
    [
     ""
    ],
    "1732",
    1733
   ]
  ],
  "1726": [
   [
    "msg",
    [
     "It is a rude shock to see a letter from Tardivel, but Pécuchet encourages you to read it. "
    ],
    null,
    1728
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "arrived"
    ],
    null,
    1729
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "spotted"
    ],
    null,
    1730
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "spotted_2"
    ],
    null,
    1731
   ]
  ],
  "1732": [
   [
    "msg",
    [
     "You remain in something of daze, still oft repeating about the income of fifteen thousand a year, while Pécuchet still appears to find it difficult to fathom."
    ],
    null,
    1734
   ]
  ],
  "1735": [
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "read"
    ],
    null,
    1737
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "forgotten"
    ],
    null,
    1738
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1739
   ],
   [
    "msg",
    [
     "In order to know where to settle down, you discuss and review all the provinces. The North was fertile, but too cold; the South delightful, so far as the climate was concerned, but inconvenient because of the mosquitoes; and the middle portion of the country, in truth, had nothing about it to excite curiosity. Brittany would suit you both, were it not for the piety of its inhabitants. As for the regions of the East, on account of the Germanic dialects, you could not dream of it. But there were other places. For instance, what about Forez, Bugey, and Rumois? The maps say nothing about them. Regardless, whether your house happens to be in one place or in another, the important thing was to have one. "
    ],
    null,
    1740
   ]
  ],
  "1741": [
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1743
   ],
   [
    "SetObjectFlagOn",
    [
     "House",
     "arrived"
    ],
    null,
    1744
   ],
   [
    "msg",
    [
     "Bouvard recounts the journey:<br/><br/>‘I left Paris a full two days later in order to dine once more with Barberou. I arrived at the coach-yard at the last moment, then awakened staring up at the cathedral of Rouen: I had taken the wrong coach! All the places for Caen were booked that evening. Not knowing what else to do, I went to the Théâtre des Arts, where I smiled at my neighbours, telling them we had retired from business and had lately purchased the estate in the region. When I started for Caen on Friday, the packages hadn’t arrived. I received them on Sunday, and despatched them in a cart, given notice to the farmer who was working the land that I’d follow in the course of a few hours. And then, that is when we reunited’.<br/><br/>‘But where can the furniture waggon be?’ – you ask. <br/><br/>For an hour you both call out through the darkness. At length it is found, and you arrive at Chavignolles.<br/>"
    ],
    null,
    1745
   ],
   [
    "wait",
    [],
    "1746",
    1747
   ]
  ],
  "1746": [
   [
    "ClearScreen",
    [],
    null,
    1748
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "House"
    ],
    null,
    1749
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "House"
    ],
    null,
    1750
   ]
  ],
  "1751": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"garden\"))"
    ],
    "1753",
    1754
   ]
  ],
  "1753": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"garden\"))"
    ],
    "1755",
    1756
   ],
   [
    "else",
    [
     ""
    ],
    "1758",
    1759
   ]
  ],
  "1755": [
   [
    "msg",
    [
     "You suggest again the idea of taking a turn around the {command:go to garden:garden}, which you are keen to see.<br/>"
    ],
    null,
    1757
   ]
  ],
  "1758": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "garden"
    ],
    null,
    1760
   ],
   [
    "DisableTimer",
    [
     "Ch1_cook"
    ],
    null,
    1761
   ],
   [
    "MakeExitVisible",
    [
     "GOTOgarden"
    ],
    null,
    1762
   ],
   [
    "msg",
    [
     "Although it is midnight, you suggest the idea of taking a turn around the {command:go to garden:garden}. Bouvard makes no objection.<br/>"
    ],
    null,
    1763
   ]
  ],
  "1764": [
   [
    "firsttime",
    [],
    "1766",
    1767
   ],
   [
    "otherwise",
    [],
    "1771",
    1772
   ]
  ],
  "1766": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1768
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "hint"
    ],
    null,
    1769
   ],
   [
    "msg",
    [
     "Previously, you had both been almost happy, but your occupation humiliates you now since you both had begun to set a higher value on yourselves, and this disgust increases while you mutually glorify and spoil each other. You contract Bouvard's bluntness, and Bouvard assumes a little of your moroseness.<br/><br/>‘I have a mind to become a street acrobat!’ you say.<br/><br/>‘Might as well to be a rag-picker!’ exclaims your friend.<br/><br/>What an abominable situation! No way out of it. Not even the hope of it!"
    ],
    null,
    1770
   ]
  ],
  "1771": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1773
   ]
  ],
  "1774": [
   [
    "firsttime",
    [],
    "1776",
    1777
   ],
   [
    "otherwise",
    [],
    "1779",
    1780
   ]
  ],
  "1776": [
   [
    "msg",
    [
     "'It is late', says Bouvard, 'perhaps we ought to be getting back inside...'"
    ],
    null,
    1778
   ]
  ],
  "1779": [
   [
    "msg",
    [
     "'It is late', Bouvard says again. 'We should head back inside.Time for bed.'"
    ],
    null,
    1781
   ]
  ],
  "1782": [
   [
    "if",
    [
     "(game.pov.parent = Introduction)"
    ],
    "1784",
    1785
   ],
   [
    "else",
    [
     "if (game.pov.parent = restaurant)"
    ],
    "1806",
    1807
   ],
   [
    "else",
    [
     "if (game.pov.parent = coffee house)"
    ],
    "1814",
    1815
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue St Martin)"
    ],
    "1822",
    1823
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue de Béthune)"
    ],
    "1835",
    1836
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue Hautefeuille)"
    ],
    "1849",
    1850
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "1871",
    1872
   ],
   [
    "else",
    [
     "if (game.pov.parent = Natural History Museum)"
    ],
    "1881",
    1882
   ],
   [
    "else",
    [
     "if (game.pov.parent = garden)"
    ],
    "1890",
    1891
   ],
   [
    "else",
    [
     ""
    ],
    "1898",
    1899
   ]
  ],
  "1784": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Ch1_intro\"))"
    ],
    "1786",
    1787
   ],
   [
    "else",
    [
     ""
    ],
    "1803",
    1804
   ]
  ],
  "1786": [
   [
    "firsttime",
    [],
    "1788",
    1789
   ],
   [
    "otherwise",
    [],
    "1795",
    1796
   ]
  ],
  "1788": [
   [
    "SetObjectFlagOff",
    [
     "Introduction",
     "hint_intro1"
    ],
    null,
    1790
   ],
   [
    "SetObjectFlagOn",
    [
     "Introduction",
     "hint_intro2"
    ],
    null,
    1791
   ],
   [
    "msg",
    [
     "As you turn to speak, a drunken man staggers along the footpath; you both begin a political discussion on the subject of working-men. Your opinions are similar, though perhaps Bouvard is rather more liberal."
    ],
    null,
    1792
   ],
   [
    "EnableTimer",
    [
     "Ch1_wheels"
    ],
    null,
    1793
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1794
   ]
  ],
  "1795": [
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "Ch1_intro"
    ],
    null,
    1797
   ],
   [
    "SetObjectFlagOff",
    [
     "Introduction",
     "hint_intro2"
    ],
    null,
    1798
   ],
   [
    "SetObjectFlagOn",
    [
     "Introduction",
     "hint_intro3"
    ],
    null,
    1799
   ],
   [
    "msg",
    [
     "Meanwhile, dusk has been falling, and the shutters upon the houses are being raised. The passers-by become more numerous. It strikes seven o'clock.<br/><br/>Between you both, your words rush on in an inexhaustible stream; remarks succeed to anecdotes, philosophic views to individual considerations. You disparage the management of the bridges and causeways, the tobacco administration, the theatres, the Navy, and the entire human race, like two people who have had suffer greatly. In listening to each other, you rediscover ideas which had long since slipped out of mind. And though you have both passed the age of simple emotions, you experience a new pleasure, a kind of expansion, the tender charm associated with the first appearance on life's stage.<br/><br/>Twenty times you each rise and sit down again, and you proceed along the boulevard from the upper to the lower lock, each time intending to take your departures, but not having the strength to do so, held back by a kind of fascination.<br/><br/>However, you come to parting at last and clasp each other's hands, when Bouvard says all of a sudden:<br/><br/>'What do you think to our {command:go to restaurant:dining together}?'<br/><br/>'I had the very same idea,' you return, 'but I hadn't the courage to suggest it.'<br/>"
    ],
    null,
    1800
   ],
   [
    "MakeExitVisible",
    [
     "GOTOrestaurant"
    ],
    null,
    1801
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    1802
   ]
  ],
  "1803": [
   [
    "msg",
    [
     "You continue to speak with Bouvard, but it is evident you are both hungry."
    ],
    null,
    1805
   ]
  ],
  "1806": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Ch1_restaurant_1\"))"
    ],
    "1808",
    1809
   ],
   [
    "else",
    [
     ""
    ],
    "1811",
    1812
   ]
  ],
  "1808": [
   [
    "msg",
    [
     "Aware of your needs, Bouvard is politely waiting before ordering."
    ],
    null,
    1810
   ]
  ],
  "1811": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1813
   ]
  ],
  "1814": [
   [
    "if",
    [
     "(GetBoolean(billiard table, \"played\"))"
    ],
    "1816",
    1817
   ],
   [
    "else",
    [
     ""
    ],
    "1819",
    1820
   ]
  ],
  "1816": [
   [
    "msg",
    [
     "Bouvard welcomes your proposal to head to Rue St. Martin. "
    ],
    null,
    1818
   ]
  ],
  "1819": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1821
   ]
  ],
  "1822": [
   [
    "if",
    [
     "(GetBoolean(Rue St Martin, \"fresh_air\"))"
    ],
    "1824",
    1825
   ],
   [
    "else",
    [
     ""
    ],
    "1832",
    1833
   ]
  ],
  "1824": [
   [
    "firsttime",
    [],
    "1826",
    1827
   ],
   [
    "otherwise",
    [],
    "1829",
    1830
   ]
  ],
  "1826": [
   [
    "EnableTimer",
    [
     "Ch1_Rue_St_Martin"
    ],
    null,
    1828
   ]
  ],
  "1829": [
   [
    "msg",
    [
     "‘So, you will walk me home?’ Bouvard asks again. It is true the night air will be refreshing. "
    ],
    null,
    1831
   ]
  ],
  "1832": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1834
   ]
  ],
  "1835": [
   [
    "if",
    [
     "(not GetBoolean(countryside, \"visited\"))"
    ],
    "1837",
    1838
   ],
   [
    "else",
    [
     ""
    ],
    "1846",
    1847
   ]
  ],
  "1837": [
   [
    "firsttime",
    [],
    "1839",
    1840
   ],
   [
    "otherwise",
    [],
    "1843",
    1844
   ]
  ],
  "1839": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1841
   ],
   [
    "msg",
    [
     "You both make observations on the fashionable plays at the moment, on the government, the dearness of living, and the frauds of commerce. The history of the Diamond Necklace affair and the trial of Fualdès surface in your conversations; and then you debate the causes of the Revolution.<br/><br/>Neither of you conceal your opinion of the other. You both recognize each other's merits. Over time, your habits change and, forgoing your usual boarding-house meals, you end up eating together every day.<br/>"
    ],
    null,
    1842
   ]
  ],
  "1843": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1845
   ]
  ],
  "1846": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1848
   ]
  ],
  "1849": [
   [
    "if",
    [
     "(not GetBoolean(Rue Hautefeuille, \"no_biog\"))"
    ],
    "1851",
    1852
   ],
   [
    "else",
    [
     ""
    ],
    "1868",
    1869
   ]
  ],
  "1851": [
   [
    "firsttime",
    [],
    "1853",
    1854
   ],
   [
    "otherwise",
    [],
    "1865",
    1866
   ]
  ],
  "1853": [
   [
    "IncreaseScore",
    [
     "4"
    ],
    null,
    1855
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "1856",
    1857
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "1859",
    1860
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "1862",
    1863
   ]
  ],
  "1856": [
   [
    "msg",
    [
     "You tell Bouvard you were the child of a small shopkeeper, and have no recollection of your mother, who died while you were very young. At fifteen you were taken away from a boarding-school and sent to work with a legal official. The police raid the residence of your employer, who was sent off to the galleys – a terrible episode that still fills you with horror. Then you attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by your handwriting, employed you as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so you lived completely alone, without parents, without a partner. Your only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, Bouvard’s earliest recollections carry him back across the banks of the Loire to a farmyard. A man who was his uncle had brought him to Paris to teach him commerce. In coming of age, he received a few thousand francs. Then he took a partner, and opened a confectioner’s shop. Six months later his partner disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, has hastened his ruin. But he was inspired by the notion of utilising his beautiful calligraphy, and for the past twelve years he has clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for his uncle, who formerly had sent him the celebrated portrait as a memento, he does not even know his residence, and expects nothing more from him. Fifteen hundred francs a year in annuities and his salary as copy-clerk enables him every evening to doze off in a cheap tavern. "
    ],
    null,
    1858
   ]
  ],
  "1859": [
   [
    "msg",
    [
     "You tell Bouvard you were the child of a small shopkeeper, and have no recollection of your mother, who died while you were very young. At fifteen you were taken away from a boarding-school and sent to work with a legal official. The police raid the residence of your employer, who was sent off to the galleys – a terrible episode that still fills you with horror. Then you attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by your handwriting, employed you as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so you lived completely alone, without parents, without a partner. Your only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, Bouvard’s earliest recollections carry her back across the banks of the Loire to a farmyard. A man who was her uncle had brought her to Paris to teach her commerce. In coming of age, she received a few thousand francs. Then she took a partner, and opened a confectioner’s shop. Six months later her partner disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, has hastened her ruin. But she was inspired by the notion of utilising her beautiful calligraphy, and for the past twelve years she has clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for her uncle, who formerly had sent her the celebrated portrait as a memento, she does not even know his residence, and expects nothing more from him. Fifteen hundred francs a year in annuities and her salary as copy-clerk enables her every evening to doze off in a cheap tavern."
    ],
    null,
    1861
   ]
  ],
  "1862": [
   [
    "msg",
    [
     "You tell Bouvard you were the child of a small shopkeeper, and have no recollection of your mother, who died while you were very young. At fifteen you were taken away from a boarding-school and sent to work with a legal official. The police raid the residence of your employer, who was sent off to the galleys – a terrible episode that still fills you with horror. Then you attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by your handwriting, employed you as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so you lived completely alone, without parents, without a partner. Your only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, Bouvard’s earliest recollections carry them back across the banks of the Loire to a farmyard. A man who was their uncle had brought them to Paris to teach them commerce. In coming of age, they received a few thousand francs. Then they took a partner, and opened a confectioner’s shop. Six months later their partner disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, has hastened their ruin. But they were inspired by the notion of utilising their beautiful calligraphy, and for the past twelve years they have clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for their uncle, who formerly had sent them the celebrated portrait as a memento, they do not even know his residence, and expects nothing more from him. Fifteen hundred francs a year in annuities and their salary as copy-clerk enables them every evening to doze off in a cheap tavern."
    ],
    null,
    1864
   ]
  ],
  "1865": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1867
   ]
  ],
  "1868": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1870
   ]
  ],
  "1871": [
   [
    "firsttime",
    [],
    "1873",
    1874
   ],
   [
    "otherwise",
    [],
    "1878",
    1879
   ]
  ],
  "1873": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1875
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "hint"
    ],
    null,
    1876
   ],
   [
    "msg",
    [
     "Previously, you had both been almost happy, but your occupation humiliates you now since you both had begun to set a higher value on yourselves, and this disgust increases while you mutually glorify and spoil each other. You contract Bouvard's bluntness, and Bouvard assumes a little of your moroseness.<br/><br/>‘I have a mind to become a street acrobat!’ you say.<br/><br/>‘Might as well to be a rag-picker!’ exclaims your friend.<br/><br/>What an abominable situation! No way out of it. Not even the hope of it!"
    ],
    null,
    1877
   ]
  ],
  "1878": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1880
   ]
  ],
  "1881": [
   [
    "firsttime",
    [],
    "1883",
    1884
   ],
   [
    "otherwise",
    [],
    "1887",
    1888
   ]
  ],
  "1883": [
   [
    "msg",
    [
     "You recall the occasion you both attended a lecture on Arabic at the Collège de France, and the professor was astonished to see two unknown persons attempting to take notes. <br/><br/>You both remark upon the pleasures of learning about new discoveries and reading prospectuses, and how through this newfound curiosity your intelligence blossoms. Indeed, on a horizon, receding further each day, you perceive things at once confused and and marvellous."
    ],
    null,
    1885
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1886
   ]
  ],
  "1887": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1889
   ]
  ],
  "1890": [
   [
    "firsttime",
    [],
    "1892",
    1893
   ],
   [
    "otherwise",
    [],
    "1895",
    1896
   ]
  ],
  "1892": [
   [
    "msg",
    [
     "'It is late', says Bouvard, 'perhaps we ought to be getting back inside...'"
    ],
    null,
    1894
   ]
  ],
  "1895": [
   [
    "msg",
    [
     "'It is late', Bouvard says again. 'We should head back inside.Time for bed.'"
    ],
    null,
    1897
   ]
  ],
  "1898": [
   [
    "msg",
    [
     "You speak with Bouvard, ranging over all number of topics. "
    ],
    null,
    1900
   ]
  ],
  "1901": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"letter\"))"
    ],
    "1902",
    1903
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"seen\"))"
    ],
    "1921",
    1922
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"arrived\"))"
    ],
    "1930",
    1931
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"posted\"))"
    ],
    "1933",
    1934
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"spotted\"))"
    ],
    "1936",
    1937
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"arrived\"))"
    ],
    "1949",
    1950
   ],
   [
    "else",
    [
     "if (GetBoolean(Tardivel letter, \"read\"))"
    ],
    "1960",
    1961
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"journey\"))"
    ],
    "1966",
    1967
   ],
   [
    "else",
    [
     "if (game.pov.parent = House)"
    ],
    "1976",
    1977
   ],
   [
    "else",
    [
     ""
    ],
    "1989",
    1990
   ]
  ],
  "1902": [
   [
    "if",
    [
     "(GetBoolean(letter, \"two\"))"
    ],
    "1904",
    1905
   ],
   [
    "else",
    [
     "if (GetBoolean(letter, \"three\"))"
    ],
    "1907",
    1908
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "1911",
    1912
   ]
  ],
  "1904": [
   [
    "msg",
    [
     "Pécuchet waits intently to hear you read from your letter..."
    ],
    null,
    1906
   ]
  ],
  "1907": [
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "arrived"
    ],
    null,
    1909
   ],
   [
    "EnableTimer",
    [
     "Ch1_will"
    ],
    null,
    1910
   ]
  ],
  "1911": [
   [
    "firsttime",
    [],
    "1913",
    1914
   ],
   [
    "otherwise",
    [],
    "1918",
    1919
   ]
  ],
  "1913": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    1915
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "hint"
    ],
    null,
    1916
   ],
   [
    "msg",
    [
     "Previously, you had both been almost happy, but your occupation humiliates you now since you both had begun to set a higher value on yourselves, and this disgust increases while you mutually glorify and spoil each other. Pécuchet contracts your bluntness, and you assume a little of Pécuchet's moroseness.<br/><br/>‘I have a mind to become a street acrobat!’ you say.<br/><br/>‘Might as well to be a rag-picker!’ exclaims your friend.<br/><br/>What an abominable situation! No way out of it. Not even the hope of it!"
    ],
    null,
    1917
   ]
  ],
  "1918": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    1920
   ]
  ],
  "1921": [
   [
    "msg",
    [
     "Following the news of the inheritance, you are prone to fall into a kind of stupor, repeating in a low tone, while smiling with the peaceful smile of drunkards: ‘An income of fifteen thousand a year!’—and Pécuchet, despite having a cooler head, is not able to get over it either.<br/>"
    ],
    null,
    1923
   ],
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "seen"
    ],
    null,
    1924
   ],
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "arrived"
    ],
    null,
    1925
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "posted"
    ],
    null,
    1926
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint4"
    ],
    null,
    1927
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint5"
    ],
    null,
    1928
   ],
   [
    "EnableTimer",
    [
     "CH1_Tardivel_letter"
    ],
    null,
    1929
   ]
  ],
  "1930": [
   [
    "msg",
    [
     "Pécuchet is keen to find out about the Notary's response. "
    ],
    null,
    1932
   ]
  ],
  "1933": [
   [
    "msg",
    [
     "You remain in something of daze, still oft repeating about the income of fifteen thousand a year, while Pécuchet still appears to find it difficult to fathom."
    ],
    null,
    1935
   ]
  ],
  "1936": [
   [
    "if",
    [
     "(not GetBoolean(Tardivel letter, \"spotted_2\"))"
    ],
    "1938",
    1939
   ],
   [
    "else",
    [
     ""
    ],
    "1946",
    1947
   ]
  ],
  "1938": [
   [
    "firsttime",
    [],
    "1940",
    1941
   ],
   [
    "otherwise",
    [],
    "1943",
    1944
   ]
  ],
  "1940": [
   [
    "msg",
    [
     "It is a rude shock to have received a letter from Tardivel, but Pécuchet encourages you to read it. "
    ],
    null,
    1942
   ]
  ],
  "1943": [
   [
    "msg",
    [
     "Pécuchet continues to suggest you read the letter from Tardivel. "
    ],
    null,
    1945
   ]
  ],
  "1946": [
   [
    "msg",
    [
     "Pécuchet continues to suggest you read the letter from Tardivel. "
    ],
    null,
    1948
   ]
  ],
  "1949": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Tardivel letter))"
    ],
    "1951",
    1952
   ],
   [
    "else",
    [
     ""
    ],
    "1957",
    1958
   ]
  ],
  "1951": [
   [
    "msg",
    [
     "It is a rude shock to see a letter from Tardivel, but Pécuchet encourages you to read it. "
    ],
    null,
    1953
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "arrived"
    ],
    null,
    1954
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "spotted"
    ],
    null,
    1955
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "spotted_2"
    ],
    null,
    1956
   ]
  ],
  "1957": [
   [
    "msg",
    [
     "You remain in something of daze, still oft repeating about the income of fifteen thousand a year, while Pécuchet still appears to find it difficult to fathom."
    ],
    null,
    1959
   ]
  ],
  "1960": [
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "read"
    ],
    null,
    1962
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "forgotten"
    ],
    null,
    1963
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    1964
   ],
   [
    "msg",
    [
     "In order to know where to settle down, you discuss and review all the provinces. The North was fertile, but too cold; the South delightful, so far as the climate was concerned, but inconvenient because of the mosquitoes; and the middle portion of the country, in truth, had nothing about it to excite curiosity. Brittany would suit you both, were it not for the piety of its inhabitants. As for the regions of the East, on account of the Germanic dialects, you could not dream of it. But there were other places. For instance, what about Forez, Bugey, and Rumois? The maps say nothing about them. Regardless, whether your house happens to be in one place or in another, the important thing was to have one. "
    ],
    null,
    1965
   ]
  ],
  "1966": [
   [
    "IncreaseScore",
    [
     "6"
    ],
    null,
    1968
   ],
   [
    "SetObjectFlagOn",
    [
     "House",
     "arrived"
    ],
    null,
    1969
   ],
   [
    "msg",
    [
     "Pécuchet recounts the journey:<br/><br/>‘The movement and the novelty of the journey occupies my attention during the first few hours. Then the horses slacken their pace, which leads to disputes between the carter and the driver. They select revolting inns, and, even though they guarantee everything, out of excessive caution I sleep in the same lodgings.<br/><br/>Next day I start again at dawn; and the road, always the same, stretches out, unendingly towards the horizon. Yards of stones come one after each other, the ditches are full of water, the country reveals itself in wide tracts of green, monotonous and cold; clouds chase through the sky. From time to time there is a fall of rain. On the third day the wind rises. The awning of the waggon, badly fastened on, claps with the wind like the sails of a ship. I lower my face under my cap, and every time I open my snuff-box it is necessary, in order to protect my eyes, to turn away completely.<br/><br/>With every jolt I hear all the baggage swinging behind me, and shout out my concerns. Seeing this gets me nowhere, I change tactics. I assume the air of good-fellowship, and make a display of civilities. During troublesome ascents I assist the men in shouldering the wheels. I even go so far as to pay for the coffee and brandy after meals. From then on, the pace is brisk; so much so that near Gauburge the axle breaks and the waggon remains on a tilt. I immediately inspect the inside of the waggon: the sets of porcelain lay in bits. I throw up my arms, gnashing my teeth, and curse these two idiots; and the next day is lost owing to the driver getting drunk. I do not have the energy to complain, my cup of bitterness being too full.<br/><br/>At Falaise, on the ninth day of the journey, I take a fresh horse, and even till sunset I kept rolling steadily on. Beyond Bretteville, having left the high-road, I veer onto a cross-road, fancying that every moment I will see the gable-ends of Chavignolles. However, the ruts become scarcer, then vanish, and I find myself in the middle of ploughed fields. The night is falling. What is to become of us all? At last I abandon the waggon, and, squelching in the mire, move on ahead to see what I can find. As I draw near to the farm the dogs bark. I call out as loudly as I can, asking directions. There is no answer. Growing afraid, I turn back to the open ground. Suddenly two lanterns flash. I perceive a cabriolet and rush forward to meet it. There you are!’<br/><br/>‘But where can the furniture waggon be?’ – you ask. <br/><br/>For an hour you both call out through the darkness. At length it is found, and you arrive at Chavignolles.<br/>"
    ],
    null,
    1970
   ],
   [
    "wait",
    [],
    "1971",
    1972
   ]
  ],
  "1971": [
   [
    "ClearScreen",
    [],
    null,
    1973
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "House"
    ],
    null,
    1974
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "House"
    ],
    null,
    1975
   ]
  ],
  "1976": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"garden\"))"
    ],
    "1978",
    1979
   ]
  ],
  "1978": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"garden\"))"
    ],
    "1980",
    1981
   ],
   [
    "else",
    [
     ""
    ],
    "1983",
    1984
   ]
  ],
  "1980": [
   [
    "msg",
    [
     "Pécuchet suggests again the idea of taking a turn around the {command:go to garden:garden}; seemingly most keen to see it.<br/>"
    ],
    null,
    1982
   ]
  ],
  "1983": [
   [
    "SetObjectFlagOn",
    [
     "Pecuchet",
     "garden"
    ],
    null,
    1985
   ],
   [
    "DisableTimer",
    [
     "Ch1_cook"
    ],
    null,
    1986
   ],
   [
    "MakeExitVisible",
    [
     "GOTOgarden"
    ],
    null,
    1987
   ],
   [
    "msg",
    [
     "Although it is midnight, Pécuchet suggests the idea of taking a turn around the {command:go to garden:garden}. You make no objection.<br/>"
    ],
    null,
    1988
   ]
  ],
  "1989": [
   [
    "if",
    [
     "(game.pov.parent = Introduction)"
    ],
    "1991",
    1992
   ],
   [
    "else",
    [
     "if (game.pov.parent = restaurant)"
    ],
    "2013",
    2014
   ],
   [
    "else",
    [
     "if (game.pov.parent = coffee house)"
    ],
    "2021",
    2022
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue St Martin)"
    ],
    "2029",
    2030
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue de Béthune)"
    ],
    "2042",
    2043
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue Hautefeuille)"
    ],
    "2056",
    2057
   ],
   [
    "else",
    [
     "if (game.pov.parent = Admiralty)"
    ],
    "2078",
    2079
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "2086",
    2087
   ],
   [
    "else",
    [
     "if (game.pov.parent = Natural History Museum)"
    ],
    "2096",
    2097
   ],
   [
    "else",
    [
     "if (game.pov.parent = garden)"
    ],
    "2105",
    2106
   ],
   [
    "else",
    [
     ""
    ],
    "2113",
    2114
   ]
  ],
  "1991": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Ch1_intro\"))"
    ],
    "1993",
    1994
   ],
   [
    "else",
    [
     ""
    ],
    "2010",
    2011
   ]
  ],
  "1993": [
   [
    "firsttime",
    [],
    "1995",
    1996
   ],
   [
    "otherwise",
    [],
    "2002",
    2003
   ]
  ],
  "1995": [
   [
    "SetObjectFlagOff",
    [
     "Introduction",
     "hint_intro1"
    ],
    null,
    1997
   ],
   [
    "SetObjectFlagOn",
    [
     "Introduction",
     "hint_intro2"
    ],
    null,
    1998
   ],
   [
    "msg",
    [
     "As you turn to speak, a drunken man staggers along the footpath; you both begin a political discussion on the subject of working-men. Your opinions are similar, though perhaps you are rather more liberal."
    ],
    null,
    1999
   ],
   [
    "EnableTimer",
    [
     "Ch1_wheels"
    ],
    null,
    2000
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    2001
   ]
  ],
  "2002": [
   [
    "SetObjectFlagOff",
    [
     "CHAPTER 1",
     "Ch1_intro"
    ],
    null,
    2004
   ],
   [
    "SetObjectFlagOff",
    [
     "Introduction",
     "hint_intro2"
    ],
    null,
    2005
   ],
   [
    "SetObjectFlagOn",
    [
     "Introduction",
     "hint_intro3"
    ],
    null,
    2006
   ],
   [
    "msg",
    [
     "Meanwhile, dusk has been falling, and the shutters upon the houses are being raised. The passers-by become more numerous. It strikes seven o'clock.<br/><br/>Between you both, your words rush on in an inexhaustible stream; remarks succeed to anecdotes, philosophic views to individual considerations. You disparage the management of the bridges and causeways, the tobacco administration, the theatres, the Navy, and the entire human race, like two people who have had suffer greatly. In listening to each other, you rediscover ideas which had long since slipped out of mind. And though you have both passed the age of simple emotions, you experience a new pleasure, a kind of expansion, the tender charm associated with the first appearance on life's stage.<br/><br/>Twenty times you each rise and sit down again, and you proceed along the boulevard from the upper to the lower lock, each time intending to take your departures, but not having the strength to do so, held back by a kind of fascination.<br/><br/>However, you come to parting at last and clasp each other's hands, when you say all of a sudden:<br/><br/>'What do you think to our {command:go to restaurant:dining together}?'<br/><br/>'I had the very same idea,' returns Pécuchet, 'but I hadn't the courage to suggest it.'<br/>"
    ],
    null,
    2007
   ],
   [
    "MakeExitVisible",
    [
     "GOTOrestaurant"
    ],
    null,
    2008
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    2009
   ]
  ],
  "2010": [
   [
    "msg",
    [
     "You continue to speak with Pécuchet, but it is evident you are both hungry."
    ],
    null,
    2012
   ]
  ],
  "2013": [
   [
    "if",
    [
     "(GetBoolean(CHAPTER 1, \"Ch1_restaurant_1\"))"
    ],
    "2015",
    2016
   ],
   [
    "else",
    [
     ""
    ],
    "2018",
    2019
   ]
  ],
  "2015": [
   [
    "msg",
    [
     "Aware of your needs, Pécuchet is politely waiting before ordering. "
    ],
    null,
    2017
   ]
  ],
  "2018": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2020
   ]
  ],
  "2021": [
   [
    "if",
    [
     "(GetBoolean(billiard table, \"played\"))"
    ],
    "2023",
    2024
   ],
   [
    "else",
    [
     ""
    ],
    "2026",
    2027
   ]
  ],
  "2023": [
   [
    "msg",
    [
     "Pécuchet suggests again to retire to Rue St. Martin. "
    ],
    null,
    2025
   ]
  ],
  "2026": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2028
   ]
  ],
  "2029": [
   [
    "if",
    [
     "(GetBoolean(Rue St Martin, \"fresh_air\"))"
    ],
    "2031",
    2032
   ],
   [
    "else",
    [
     ""
    ],
    "2039",
    2040
   ]
  ],
  "2031": [
   [
    "firsttime",
    [],
    "2033",
    2034
   ],
   [
    "otherwise",
    [],
    "2036",
    2037
   ]
  ],
  "2033": [
   [
    "EnableTimer",
    [
     "Ch1_Rue_St_Martin"
    ],
    null,
    2035
   ]
  ],
  "2036": [
   [
    "msg",
    [
     "‘So, you will walk me home?’ you ask again. It is true the night air will be refreshing. "
    ],
    null,
    2038
   ]
  ],
  "2039": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2041
   ]
  ],
  "2042": [
   [
    "if",
    [
     "(not GetBoolean(countryside, \"visited\"))"
    ],
    "2044",
    2045
   ],
   [
    "else",
    [
     ""
    ],
    "2053",
    2054
   ]
  ],
  "2044": [
   [
    "firsttime",
    [],
    "2046",
    2047
   ],
   [
    "otherwise",
    [],
    "2050",
    2051
   ]
  ],
  "2046": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    2048
   ],
   [
    "msg",
    [
     "You both make observations on the fashionable plays at the moment, on the government, the dearness of living, and the frauds of commerce. The history of the Diamond Necklace affair and the trial of Fualdès surface in your conversations; and then you debate the causes of the Revolution.<br/><br/>Neither of you conceal your opinion of the other. You both recognize each other's merits. Over time, your habits change and, forgoing your usual boarding-house meals, you end up eating together every day.<br/>"
    ],
    null,
    2049
   ]
  ],
  "2050": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2052
   ]
  ],
  "2053": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2055
   ]
  ],
  "2056": [
   [
    "if",
    [
     "(not GetBoolean(Rue Hautefeuille, \"no_biog\"))"
    ],
    "2058",
    2059
   ],
   [
    "else",
    [
     ""
    ],
    "2075",
    2076
   ]
  ],
  "2058": [
   [
    "firsttime",
    [],
    "2060",
    2061
   ],
   [
    "otherwise",
    [],
    "2072",
    2073
   ]
  ],
  "2060": [
   [
    "IncreaseScore",
    [
     "4"
    ],
    null,
    2062
   ],
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2063",
    2064
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2066",
    2067
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2069",
    2070
   ]
  ],
  "2063": [
   [
    "msg",
    [
     "Pécuchet tells you he was a small shopkeeper's son, and has no recollection of his mother, who died while he was very young. At fifteen he had been taken away from a boarding-school and sent to work with a legal official. The police raid the residence of his employer, who was sent off to the galleys – a terrible episode that still fills him with horror. Then he had attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by his handwriting, employed him as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so he lived completely alone, without parents, without a partner. His only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, your earliest recollections carry you back across the banks of the Loire to a farmyard. A man who was your uncle had brought you to Paris to teach you commerce. In coming of age, you received a few thousand francs. Then you took a wife, and opened a confectioner’s shop. Six months later your wife disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, had hastened your ruin. But you were inspired by the notion of utilising your beautiful calligraphy, and for the past twelve years you have clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for your uncle, who formerly had sent you the celebrated portrait as a memento, you did not even know his residence, and expect nothing more from him. Fifteen hundred francs a year in annuities and your salary as copy-clerk enabled you every evening to doze off in a cheap tavern. "
    ],
    null,
    2065
   ]
  ],
  "2066": [
   [
    "msg",
    [
     "Pécuchet tells you she was a small shopkeeper's daughter, and has no recollection of her mother, who died while she was very young. At fifteen she had been taken away from a boarding-school and sent to work with a legal official. The police raid the residence of her employer, who was sent off to the galleys – a terrible episode that still fills her with horror. Then she had attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by her handwriting, employed her as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so she lived completely alone, without parents, without a partner. Her only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, your earliest recollections carry you back across the banks of the Loire to a farmyard. A man who was your uncle had brought you to Paris to teach you commerce. In coming of age, you received a few thousand francs. Then you took a wife, and opened a confectioner’s shop. Six months later your wife disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, had hastened your ruin. But you were inspired by the notion of utilising your beautiful calligraphy, and for the past twelve years you have clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for your uncle, who formerly had sent you the celebrated portrait as a memento, you did not even know his residence, and expect nothing more from him. Fifteen hundred francs a year in annuities and your salary as copy-clerk enabled you every evening to doze off in a cheap tavern. "
    ],
    null,
    2068
   ]
  ],
  "2069": [
   [
    "msg",
    [
     "Pécuchet tells you they were the child of a small shopkeeper, and has no recollection of their mother, who died while they were very young. At fifteen they had been taken away from a boarding-school and sent to work with a legal official. The police raid the residence of their employer, who was sent off to the galleys – a terrible episode that still fills them with horror. Then they had attempted several occupations: pharmacist’s apprentice, school teacher, and book-keeper for a steam-boat on the upper Seine. Finally, a departmental at the Admiralty, smitten by their handwriting, employed them as a copy-clerk. Yet, the consciousness of a defective education, with the intellectual shortcomings engendered by it, caused frustration, and so they lived completely alone, without parents, without a partner. Their only distraction has been to go out on Sundays to inspect public works.<br/><br/>By contrast, your earliest recollections carry you back across the banks of the Loire to a farmyard. A man who was your uncle had brought you to Paris to teach you commerce. In coming of age, you received a few thousand francs. Then you took a wife, and opened a confectioner’s shop. Six months later your wife disappeared, carrying off the cash-box. Friends, high living, and above all, idleness, had hastened your ruin. But you were inspired by the notion of utilising your beautiful calligraphy, and for the past twelve years you have clung to the same post in the establishment of MM. Descambos Brothers, manufacturers of tissues, 92, Rue Hautefeuille. As for your uncle, who formerly had sent you the celebrated portrait as a memento, you did not even know his residence, and expect nothing more from him. Fifteen hundred francs a year in annuities and your salary as copy-clerk enabled you every evening to doze off in a cheap tavern. <br/>"
    ],
    null,
    2071
   ]
  ],
  "2072": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2074
   ]
  ],
  "2075": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2077
   ]
  ],
  "2078": [
   [
    "if",
    [
     "(GetBoolean(letter, \"three\"))"
    ],
    "2080",
    2081
   ],
   [
    "else",
    [
     ""
    ],
    "2083",
    2084
   ]
  ],
  "2080": [
   [
    "EnableTimer",
    [
     "Ch1_will"
    ],
    null,
    2082
   ]
  ],
  "2083": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2085
   ]
  ],
  "2086": [
   [
    "firsttime",
    [],
    "2088",
    2089
   ],
   [
    "otherwise",
    [],
    "2093",
    2094
   ]
  ],
  "2088": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    2090
   ],
   [
    "SetObjectFlagOff",
    [
     "countryside",
     "hint"
    ],
    null,
    2091
   ],
   [
    "msg",
    [
     "Previously, you had both been almost happy, but your occupation humiliates you now since you both had begun to set a higher value on yourselves, and this disgust increases while you mutually glorify and spoil each other. Pécuchet contracts your bluntness, and you assume a little of Pécuchet's moroseness.<br/><br/>‘I have a mind to become a street acrobat!’ you say.<br/><br/>‘Might as well to be a rag-picker!’ exclaims your friend.<br/><br/>What an abominable situation! No way out of it. Not even the hope of it!"
    ],
    null,
    2092
   ]
  ],
  "2093": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2095
   ]
  ],
  "2096": [
   [
    "firsttime",
    [],
    "2098",
    2099
   ],
   [
    "otherwise",
    [],
    "2102",
    2103
   ]
  ],
  "2098": [
   [
    "msg",
    [
     "You recall the occasion you both attended a lecture on Arabic at the Collège de France, and the professor was astonished to see two unknown persons attempting to take notes. <br/><br/>You both remark upon the pleasures of learning about new discoveries and reading prospectuses, and how through this newfound curiosity your intelligence blossoms. Indeed, on a horizon, receding further each day, you perceive things at once confused and and marvellous."
    ],
    null,
    2100
   ],
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    2101
   ]
  ],
  "2102": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2104
   ]
  ],
  "2105": [
   [
    "firsttime",
    [],
    "2107",
    2108
   ],
   [
    "otherwise",
    [],
    "2110",
    2111
   ]
  ],
  "2107": [
   [
    "msg",
    [
     "'It is late', you say, 'perhaps we ought to be getting back inside...'"
    ],
    null,
    2109
   ]
  ],
  "2110": [
   [
    "msg",
    [
     "'It is late', you say again. 'We should head back inside.Time for bed.'"
    ],
    null,
    2112
   ]
  ],
  "2113": [
   [
    "msg",
    [
     "You speak with Pécuchet, ranging over all number of topics. "
    ],
    null,
    2115
   ]
  ],
  "2116": [
   [
    "AddToInventory",
    [
     "letter"
    ],
    null,
    2117
   ],
   [
    "if",
    [
     "(GetBoolean(letter, \"one\"))"
    ],
    "2118",
    2119
   ],
   [
    "else",
    [
     "if (GetBoolean(letter, \"two\"))"
    ],
    "2132",
    2133
   ],
   [
    "else",
    [
     "if (GetBoolean(letter, \"three\"))"
    ],
    "2207",
    2208
   ],
   [
    "else",
    [
     "if (GetBoolean(letter, \"four\"))"
    ],
    "2210",
    2211
   ]
  ],
  "2118": [
   [
    "if",
    [
     "(game.pov.parent = Rue Hautefeuille)"
    ],
    "2120",
    2121
   ],
   [
    "else",
    [
     ""
    ],
    "2129",
    2130
   ]
  ],
  "2120": [
   [
    "SetObjectFlagOff",
    [
     "letter",
     "one"
    ],
    null,
    2122
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "two"
    ],
    null,
    2123
   ],
   [
    "SetObjectFlagOn",
    [
     "Bouvard",
     "dizzy"
    ],
    null,
    2124
   ],
   [
    "msg",
    [
     "As you begin to read the letter you lift up both hands; then your head slowly falls back, and you sink on the floor in a swoon. The clerks rush forward; they take off your cravat and call for a physician.<br/><br>"
    ],
    null,
    2125
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint1"
    ],
    null,
    2126
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint2"
    ],
    null,
    2127
   ],
   [
    "EnableTimer",
    [
     "Ch1_letter"
    ],
    null,
    2128
   ]
  ],
  "2129": [
   [
    "msg",
    [
     "You generally find it best to read your mail at work, at the comfort of your desk. "
    ],
    null,
    2131
   ]
  ],
  "2132": [
   [
    "IncreaseScore",
    [
     "1"
    ],
    null,
    2134
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2135",
    2136
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2181",
    2182
   ]
  ],
  "2135": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Pecuchet))"
    ],
    "2137",
    2138
   ],
   [
    "else",
    [
     ""
    ],
    "2178",
    2179
   ]
  ],
  "2137": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2139",
    2140
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2152",
    2153
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2165",
    2166
   ]
  ],
  "2139": [
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "letter"
    ],
    null,
    2141
   ],
   [
    "if",
    [
     "(game.pov.parent = Admiralty)"
    ],
    "2142",
    2143
   ],
   [
    "else",
    [
     ""
    ],
    "2147",
    2148
   ]
  ],
  "2142": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down on a boundary-stone in the courtyard outside the office. Then, slowly, he looks up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2144
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2145
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2146
   ]
  ],
  "2147": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down. Then, slowly, he looks up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2149
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2150
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2151
   ]
  ],
  "2152": [
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "letter"
    ],
    null,
    2154
   ],
   [
    "if",
    [
     "(game.pov.parent = Admiralty)"
    ],
    "2155",
    2156
   ],
   [
    "else",
    [
     ""
    ],
    "2160",
    2161
   ]
  ],
  "2155": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down on a boundary-stone in the courtyard outside the office. Then, slowly, she looks up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2157
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2158
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2159
   ]
  ],
  "2160": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down. Then, slowly, she looks up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2162
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2163
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2164
   ]
  ],
  "2165": [
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "letter"
    ],
    null,
    2167
   ],
   [
    "if",
    [
     "(game.pov.parent = Admiralty)"
    ],
    "2168",
    2169
   ],
   [
    "else",
    [
     ""
    ],
    "2173",
    2174
   ]
  ],
  "2168": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down on a boundary-stone in the courtyard outside the office. Then, slowly, they look up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2170
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2171
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2172
   ]
  ],
  "2173": [
   [
    "msg",
    [
     "You read the letter to Pécuchet:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, Pécuchet is obliged to sit down. Then, slowly, they look up as if to {command:speak to pecuchet:say something...} "
    ],
    null,
    2175
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2176
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2177
   ]
  ],
  "2178": [
   [
    "msg",
    [
     "You must show the letter to Pécuchet."
    ],
    null,
    2180
   ]
  ],
  "2181": [
   [
    "if",
    [
     "(game.pov.parent = Admiralty)"
    ],
    "2183",
    2184
   ],
   [
    "else",
    [
     ""
    ],
    "2195",
    2196
   ]
  ],
  "2183": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "2185",
    2186
   ],
   [
    "else",
    [
     ""
    ],
    "2192",
    2193
   ]
  ],
  "2185": [
   [
    "msg",
    [
     "You read the letter:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, you are obliged to sit down on a boundary-stone in the courtyard outside the office. You re-fold the letter, and are about to {command:speak to bouvard:say something...} "
    ],
    null,
    2187
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2188
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2189
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint1"
    ],
    null,
    2190
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint2"
    ],
    null,
    2191
   ]
  ],
  "2192": [
   [
    "msg",
    [
     "You ought to find Bouvard first. "
    ],
    null,
    2194
   ]
  ],
  "2195": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "2197",
    2198
   ],
   [
    "else",
    [
     ""
    ],
    "2204",
    2205
   ]
  ],
  "2197": [
   [
    "msg",
    [
     "You read the letter:<br/><blockquote>OFFICE OF MAÎTRE TARDIVEL, <br/>NOTARY.  <br/><br/>Savigny-en-Septaine, 14th January, 1839.<br/><br/>Sir,— Would you kindly call at my office in order to take notice there of the will of your natural father, Monsieur François Denys Bartholomée Bouvard, merchant in the town of Nantes, who died in this parish on the 10th of the present month. This will contains a very significant disposition in your favour.<br/><br/>Yours sincerely,<br/><i>Tardivel</i>, Notary.</blockquote><br/><br/>Upon hearing this news, you are obliged to sit down. You re-fold the letter, and are about to {command:speak to bouvard:say something...} "
    ],
    null,
    2199
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "two"
    ],
    null,
    2200
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "three"
    ],
    null,
    2201
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint1"
    ],
    null,
    2202
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint2"
    ],
    null,
    2203
   ]
  ],
  "2204": [
   [
    "msg",
    [
     "You ought to find Bouvard first. "
    ],
    null,
    2206
   ]
  ],
  "2207": [
   [
    "msg",
    [
     "It is still quite hard to believe the contents of the letter. {once:But the postmark, the name of the notary's office in printed characters, the notary's own signature, all prove the genuineness of the news. You look at one another with a trembling at the corners of mouths and tears rolling from your staring eyes.}<br/>"
    ],
    null,
    2209
   ]
  ],
  "2210": [
   [
    "msg",
    [
     "It is still quite hard to believe the contents of this fateful letter. "
    ],
    null,
    2212
   ]
  ],
  "2213": [
   [
    "AddToInventory",
    [
     "notary reply"
    ],
    null,
    2214
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2215",
    2216
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2239",
    2240
   ]
  ],
  "2215": [
   [
    "if",
    [
     "(GetBoolean(notary reply, \"arrived\"))"
    ],
    "2217",
    2218
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"read\"))"
    ],
    "2231",
    2232
   ],
   [
    "else",
    [
     ""
    ],
    "2234",
    2235
   ]
  ],
  "2217": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Pecuchet))"
    ],
    "2219",
    2220
   ],
   [
    "else",
    [
     ""
    ],
    "2228",
    2229
   ]
  ],
  "2219": [
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "arrived"
    ],
    null,
    2221
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "seen"
    ],
    null,
    2222
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "read"
    ],
    null,
    2223
   ],
   [
    "msg",
    [
     "The notary encloses a copy of the will, which ends thus:<br/><br/><i>Consequently, I give to François Denys Bartholemée Bouvard, my recognised natural child, the portion of my property disposable by law.</i><br/><br/>As the notary’s letter explains: The old man had had a child in his youthful days, but he had carefully kept at a distance, passing the child off a nibling, who had always called him ‘uncle,’ though he knew what was what. When he was about forty, Monsieur Bouvard married, then he was left a widower. His two legitimate sons having turned out to be disappointments, remorse took possession of him over the desertion of his other child during a long period of years. He would have even sent for you but for the influence of his housekeeper. She left him, thanks to the manœuvres of the family, and in his isolation, when death drew near, he wished to repair the wrongs he had done by bequeathing to the fruit of his early love all that he could of his fortune. It ran up to half a million francs, which in turn would mean an inheritance of two hundred and fifty thousand francs. The eldest of the brothers, Monsieur Étienne, had announced that he would respect the will.<br/>"
    ],
    null,
    2224
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    2225
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint3"
    ],
    null,
    2226
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint4"
    ],
    null,
    2227
   ]
  ],
  "2228": [
   [
    "msg",
    [
     "You would rather not read this while alone. You should find Pécuchet first."
    ],
    null,
    2230
   ]
  ],
  "2231": [
   [
    "msg",
    [
     "The letter encloses the will of François Denys Bartholemée, confirming you as an heir, to receive an inheritance of two hundred and fifty thousand francs."
    ],
    null,
    2233
   ]
  ],
  "2234": [
   [
    "if",
    [
     "(GetBoolean(notary reply, \"read\"))"
    ],
    "2236",
    2237
   ]
  ],
  "2236": [
   [
    "msg",
    [
     "The letter encloses the will of François Denys Bartholemée, confirming you as an heir, to receive an inheritance of two hundred and fifty thousand francs."
    ],
    null,
    2238
   ]
  ],
  "2239": [
   [
    "if",
    [
     "(GetBoolean(notary reply, \"arrived\"))"
    ],
    "2241",
    2242
   ],
   [
    "else",
    [
     "if (GetBoolean(notary reply, \"read\"))"
    ],
    "2255",
    2256
   ],
   [
    "else",
    [
     ""
    ],
    "2258",
    2259
   ]
  ],
  "2241": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), Bouvard))"
    ],
    "2243",
    2244
   ],
   [
    "else",
    [
     ""
    ],
    "2252",
    2253
   ]
  ],
  "2243": [
   [
    "SetObjectFlagOff",
    [
     "notary reply",
     "arrived"
    ],
    null,
    2245
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "seen"
    ],
    null,
    2246
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "read"
    ],
    null,
    2247
   ],
   [
    "msg",
    [
     "The notary encloses a copy of the will, which ends thus:<br/><br/><i>Consequently, I give to François Denys Bartholemée Bouvard, my recognised natural child, the portion of my property disposable by law.</i><br/><br/>As the notary’s letter explains: The old man had had a child in his youthful days, but he had carefully kept at a distance, passing the child off a nibling, who had always called him ‘uncle,’ though he knew what was what. When he was about forty, Monsieur Bouvard married, then he was left a widower. His two legitimate sons having turned out to be disappointments, remorse took possession of him over the desertion of his other child during a long period of years. He would have even sent for Bouvard but for the influence of his housekeeper. She left him, thanks to the manœuvres of the family, and in his isolation, when death drew near, he wished to repair the wrongs he had done by bequeathing to the fruit of his early love all that he could of his fortune. It ran up to half a million francs, which in turn would mean an inheritance of two hundred and fifty thousand francs. The eldest of the brothers, Monsieur Étienne, had announced that he would respect the will."
    ],
    null,
    2248
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    2249
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint3"
    ],
    null,
    2250
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint4"
    ],
    null,
    2251
   ]
  ],
  "2252": [
   [
    "msg",
    [
     "The letter is addressed to Bouvard. You ought to find him. "
    ],
    null,
    2254
   ]
  ],
  "2255": [
   [
    "msg",
    [
     "The letter encloses the will of François Denys Bartholemée, confirming Bouvad as an heir, to receive an inheritance of two hundred and fifty thousand francs."
    ],
    null,
    2257
   ]
  ],
  "2258": [
   [
    "if",
    [
     "(GetBoolean(notary reply, \"read\"))"
    ],
    "2260",
    2261
   ]
  ],
  "2260": [
   [
    "msg",
    [
     "The letter encloses the will of François Denys Bartholemée, confirming Bouvad as an heir, to receive an inheritance of two hundred and fifty thousand francs."
    ],
    null,
    2262
   ]
  ],
  "2263": [
   [
    "AddToInventory",
    [
     "Tardivel letter"
    ],
    null,
    2264
   ],
   [
    "firsttime",
    [],
    "2265",
    2266
   ],
   [
    "otherwise",
    [],
    "2297",
    2298
   ]
  ],
  "2265": [
   [
    "ClearScreen",
    [],
    null,
    2267
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "posted"
    ],
    null,
    2268
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "spotted"
    ],
    null,
    2269
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "arrived"
    ],
    null,
    2270
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "read"
    ],
    null,
    2271
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    2272
   ],
   [
    "UnlockExit",
    [
     "Book_unlock"
    ],
    null,
    2273
   ],
   [
    "UnlockExit",
    [
     "Hort_unlock"
    ],
    null,
    2274
   ],
   [
    "SetObjectFlagOff",
    [
     "curiosity shops",
     "hint2"
    ],
    null,
    2275
   ],
   [
    "SetObjectFlagOn",
    [
     "curiosity shops",
     "hint3"
    ],
    null,
    2276
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint5"
    ],
    null,
    2277
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hints"
    ],
    null,
    2278
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2279",
    2280
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2283",
    2284
   ]
  ],
  "2279": [
   [
    "msg",
    [
     "You are rudely awakened by this letter from your notary in Tardivel. Your father’s other son, Monsieur Alexandre, has declared his intention to have the entire matter of the will decided by law, and even to question the legacy, if he can, requiring, first of all, to have everything sealed, and to have an inventory taken and an interim custodian appointed, and so forth! "
    ],
    null,
    2281
   ],
   [
    "EnableTimer",
    [
     "CH1_Savigny"
    ],
    null,
    2282
   ]
  ],
  "2283": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "2285",
    2286
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "2289",
    2290
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "2293",
    2294
   ]
  ],
  "2285": [
   [
    "msg",
    [
     "Bouvard is rudely awakened by this letter from the notary in Tardivel. His father’s other son, Monsieur Alexandre, has declared his intention to have the entire matter of the will decided by law, and even to question the legacy, if he can, requiring, first of all, to have everything sealed, and to have an inventory taken and an interim custodian appointed, and so forth! <br/>"
    ],
    null,
    2287
   ],
   [
    "EnableTimer",
    [
     "CH1_Savigny"
    ],
    null,
    2288
   ]
  ],
  "2289": [
   [
    "msg",
    [
     "Bouvard is rudely awakened by this letter from the notary in Tardivel. Her father’s other son, Monsieur Alexandre, has declared his intention to have the entire matter of the will decided by law, and even to question the legacy, if he can, requiring, first of all, to have everything sealed, and to have an inventory taken and an interim custodian appointed, and so forth! <br/>"
    ],
    null,
    2291
   ],
   [
    "EnableTimer",
    [
     "CH1_Savigny"
    ],
    null,
    2292
   ]
  ],
  "2293": [
   [
    "msg",
    [
     "Bouvard is rudely awakened by this letter from your the notary in Tardivel. Their father’s other son, Monsieur Alexandre, has declared his intention to have the entire matter of the will decided by law, and even to question the legacy, if he can, requiring, first of all, to have everything sealed, and to have an inventory taken and an interim custodian appointed, and so forth! <br/>"
    ],
    null,
    2295
   ],
   [
    "EnableTimer",
    [
     "CH1_Savigny"
    ],
    null,
    2296
   ]
  ],
  "2297": [
   [
    "msg",
    [
     "It is the letter regarding Monsieur Alexandre, which had stated his intension to contest the will. But that is all in the past now, thankfully. "
    ],
    null,
    2299
   ]
  ],
  "2300": [
   [
    "if",
    [
     "(GetBoolean(player, \"hint1\"))"
    ],
    "2301",
    2302
   ],
   [
    "else",
    [
     "if (GetBoolean(player, \"hint2\"))"
    ],
    "2304",
    2305
   ],
   [
    "else",
    [
     "if (GetBoolean(player, \"hint3\"))"
    ],
    "2312",
    2313
   ],
   [
    "else",
    [
     "if (GetBoolean(player, \"hint4\"))"
    ],
    "2315",
    2316
   ],
   [
    "else",
    [
     "if (GetBoolean(player, \"hint5\"))"
    ],
    "2323",
    2324
   ]
  ],
  "2301": [
   [
    "msg",
    [
     "You ought to read the letter as a priority."
    ],
    null,
    2303
   ]
  ],
  "2304": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2306",
    2307
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2309",
    2310
   ]
  ],
  "2306": [
   [
    "msg",
    [
     "It is inevitable you want to share and talk about the contents of the letter with your friend. "
    ],
    null,
    2308
   ]
  ],
  "2309": [
   [
    "msg",
    [
     "You'll want to offer counsel to your friend. "
    ],
    null,
    2311
   ]
  ],
  "2312": [
   [
    "msg",
    [
     "If further post comes from the notary read it!"
    ],
    null,
    2314
   ]
  ],
  "2315": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2317",
    2318
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2320",
    2321
   ]
  ],
  "2317": [
   [
    "msg",
    [
     "Take the counsel of your friend. "
    ],
    null,
    2319
   ]
  ],
  "2320": [
   [
    "msg",
    [
     "Offer counsel to your friend. "
    ],
    null,
    2322
   ]
  ],
  "2323": [
   [
    "msg",
    [
     "Keep a look out for any further mail. And if you see it, read it!"
    ],
    null,
    2325
   ]
  ],
  "2326": [
   [
    "if",
    [
     "(game.pov.parent = Start)"
    ],
    "2327",
    2328
   ],
   [
    "else",
    [
     "if (game.pov.parent = Meeting)"
    ],
    "2330",
    2331
   ],
   [
    "else",
    [
     "if (game.pov.parent = Introduction)"
    ],
    "2333",
    2334
   ],
   [
    "else",
    [
     "if (game.pov.parent = restaurant)"
    ],
    "2344",
    2345
   ],
   [
    "else",
    [
     "if (game.pov.parent = washroom)"
    ],
    "2349",
    2350
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue St Martin)"
    ],
    "2352",
    2353
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue de Béthune)"
    ],
    "2378",
    2379
   ],
   [
    "else",
    [
     "if (game.pov.parent = countryside)"
    ],
    "2386",
    2387
   ],
   [
    "else",
    [
     "if (game.pov.parent = curiosity shops)"
    ],
    "2397",
    2398
   ],
   [
    "else",
    [
     "if (game.pov.parent = Natural History Museum)"
    ],
    "2414",
    2415
   ],
   [
    "else",
    [
     "if (game.pov.parent = Rue Hautefeuille)"
    ],
    "2422",
    2423
   ],
   [
    "else",
    [
     "if (game.pov.parent = coffee house)"
    ],
    "2430",
    2431
   ],
   [
    "else",
    [
     "if (game.pov.parent = balcony)"
    ],
    "2438",
    2439
   ],
   [
    "else",
    [
     "if (game.pov.parent = House)"
    ],
    "2446",
    2447
   ],
   [
    "else",
    [
     "if (game.pov.parent = garden)"
    ],
    "2459",
    2460
   ],
   [
    "else",
    [
     ""
    ],
    "2462",
    2463
   ]
  ],
  "2327": [
   [
    "msg",
    [
     "If you are going to READ the novel you might as well start now. "
    ],
    null,
    2329
   ]
  ],
  "2330": [
   [
    "msg",
    [
     "Take a good look around, and, at risk of an identity crisis, take what is yours..."
    ],
    null,
    2332
   ]
  ],
  "2333": [
   [
    "if",
    [
     "(GetBoolean(Introduction, \"hint_intro1\"))"
    ],
    "2335",
    2336
   ],
   [
    "else",
    [
     "if (GetBoolean(Introduction, \"hint_intro2\"))"
    ],
    "2338",
    2339
   ],
   [
    "else",
    [
     "if (GetBoolean(Introduction, \"hint_intro3\"))"
    ],
    "2341",
    2342
   ]
  ],
  "2335": [
   [
    "msg",
    [
     "Take a look around you. Be convivial. "
    ],
    null,
    2337
   ]
  ],
  "2338": [
   [
    "msg",
    [
     "Keep talking..."
    ],
    null,
    2340
   ]
  ],
  "2341": [
   [
    "msg",
    [
     "If you get the opportunity, go to the restaurant."
    ],
    null,
    2343
   ]
  ],
  "2344": [
   [
    "if",
    [
     "(GetBoolean(Waiter, \"menu\"))"
    ],
    "2346",
    2347
   ]
  ],
  "2346": [
   [
    "msg",
    [
     "It would be best to freshen up before ordering."
    ],
    null,
    2348
   ]
  ],
  "2349": [
   [
    "msg",
    [
     "You know who you are now, get back to ordering some food!"
    ],
    null,
    2351
   ]
  ],
  "2352": [
   [
    "if",
    [
     "(GetBoolean(dictionary, \"found\"))"
    ],
    "2354",
    2355
   ],
   [
    "else",
    [
     "if (GetBoolean(Rue St Martin, \"hint\"))"
    ],
    "2367",
    2368
   ],
   [
    "else",
    [
     ""
    ],
    "2370",
    2371
   ]
  ],
  "2354": [
   [
    "if",
    [
     "(GetBoolean(Rue St Martin, \"hint\"))"
    ],
    "2356",
    2357
   ],
   [
    "else",
    [
     ""
    ],
    "2364",
    2365
   ]
  ],
  "2356": [
   [
    "firsttime",
    [],
    "2358",
    2359
   ],
   [
    "otherwise",
    [],
    "2361",
    2362
   ]
  ],
  "2358": [
   [
    "msg",
    [
     "Speak with your friend. Also, the precarious piles of papers aside, there are many things to look over. "
    ],
    null,
    2360
   ]
  ],
  "2361": [
   [
    "msg",
    [
     "Speak with your friend."
    ],
    null,
    2363
   ]
  ],
  "2364": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2366
   ]
  ],
  "2367": [
   [
    "msg",
    [
     "Speak with your friend. Also, you never know what you might find among the piles of papers and general clutter."
    ],
    null,
    2369
   ]
  ],
  "2370": [
   [
    "firsttime",
    [],
    "2372",
    2373
   ],
   [
    "otherwise",
    [],
    "2375",
    2376
   ]
  ],
  "2372": [
   [
    "msg",
    [
     "You never know what you might find among the piles of papers and general clutter."
    ],
    null,
    2374
   ]
  ],
  "2375": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2377
   ]
  ],
  "2378": [
   [
    "if",
    [
     "(GetBoolean(oil painting, \"unseen\"))"
    ],
    "2380",
    2381
   ],
   [
    "else",
    [
     ""
    ],
    "2383",
    2384
   ]
  ],
  "2380": [
   [
    "msg",
    [
     "You've got to be curious about that painting..."
    ],
    null,
    2382
   ]
  ],
  "2383": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2385
   ]
  ],
  "2386": [
   [
    "if",
    [
     "(GetBoolean(countryside, \"hint\"))"
    ],
    "2388",
    2389
   ],
   [
    "else",
    [
     "if (not GetBoolean(countryside, \"hint\"))"
    ],
    "2391",
    2392
   ],
   [
    "else",
    [
     ""
    ],
    "2394",
    2395
   ]
  ],
  "2388": [
   [
    "msg",
    [
     "Enjoy this time away from the city to converse with your friend."
    ],
    null,
    2390
   ]
  ],
  "2391": [
   [
    "msg",
    [
     "It is time to get back to the city, to your place of work..."
    ],
    null,
    2393
   ]
  ],
  "2394": [
   [
    "msg",
    [
     "It is time to get back to the city, to your place of work..."
    ],
    null,
    2396
   ]
  ],
  "2397": [
   [
    "if",
    [
     "(ListContains(ScopeVisible(), old furniture))"
    ],
    "2399",
    2400
   ],
   [
    "else",
    [
     "if (GetBoolean(curiosity shops, \"hint1\"))"
    ],
    "2402",
    2403
   ],
   [
    "else",
    [
     "if (GetBoolean(curiosity shops, \"hint2\"))"
    ],
    "2405",
    2406
   ],
   [
    "else",
    [
     "if (GetBoolean(curiosity shops, \"hint3\"))"
    ],
    "2408",
    2409
   ],
   [
    "else",
    [
     ""
    ],
    "2411",
    2412
   ]
  ],
  "2399": [
   [
    "msg",
    [
     "Don't be shy, take a look around... {once:(and you can always return later if some of the shops are not open yet)}"
    ],
    null,
    2401
   ]
  ],
  "2402": [
   [
    "msg",
    [
     "A trip to the country beckons..."
    ],
    null,
    2404
   ]
  ],
  "2405": [
   [
    "msg",
    [
     "It would be worth coming back another time when the shops are open. "
    ],
    null,
    2407
   ]
  ],
  "2408": [
   [
    "msg",
    [
     "Don't forget to go to the other shops while they are open."
    ],
    null,
    2410
   ]
  ],
  "2411": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2413
   ]
  ],
  "2414": [
   [
    "firsttime",
    [],
    "2416",
    2417
   ],
   [
    "otherwise",
    [],
    "2419",
    2420
   ]
  ],
  "2416": [
   [
    "msg",
    [
     "Always worth speaking with your friends and their friends. "
    ],
    null,
    2418
   ]
  ],
  "2419": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2421
   ]
  ],
  "2422": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2424",
    2425
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2427",
    2428
   ]
  ],
  "2424": [
   [
    "msg",
    [
     "Always worth speaking with your friends and their friends. And don't forget to visit Pécuchet's place of work from time to time. "
    ],
    null,
    2426
   ]
  ],
  "2427": [
   [
    "msg",
    [
     "Always worth speaking with your friends and their friends. And don't forget to visit your own place of work from time to time. "
    ],
    null,
    2429
   ]
  ],
  "2430": [
   [
    "if",
    [
     "(GetBoolean(billiard table, \"played\"))"
    ],
    "2432",
    2433
   ],
   [
    "else",
    [
     ""
    ],
    "2435",
    2436
   ]
  ],
  "2432": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2434
   ]
  ],
  "2435": [
   [
    "msg",
    [
     "The billiard table is obviously worth a look. "
    ],
    null,
    2437
   ]
  ],
  "2438": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"finally\"))"
    ],
    "2440",
    2441
   ],
   [
    "else",
    [
     ""
    ],
    "2443",
    2444
   ]
  ],
  "2440": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2442
   ]
  ],
  "2443": [
   [
    "msg",
    [
     "The balcony offers a thoughtful spot. {once:In fact, from this vantage point you might one day choose to a say a fond farewell to the city.} "
    ],
    null,
    2445
   ]
  ],
  "2446": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"garden\"))"
    ],
    "2448",
    2449
   ],
   [
    "else",
    [
     ""
    ],
    "2456",
    2457
   ]
  ],
  "2448": [
   [
    "if",
    [
     "(not GetBoolean(Pecuchet, \"garden\"))"
    ],
    "2450",
    2451
   ],
   [
    "else",
    [
     ""
    ],
    "2453",
    2454
   ]
  ],
  "2450": [
   [
    "msg",
    [
     "Enjoy conversing with your friend."
    ],
    null,
    2452
   ]
  ],
  "2453": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2455
   ]
  ],
  "2456": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2458
   ]
  ],
  "2459": [
   [
    "msg",
    [
     "It is late. Time to turn in for the night. "
    ],
    null,
    2461
   ]
  ],
  "2462": [
   [
    "msg",
    [
     "There are no hints at present."
    ],
    null,
    2464
   ]
  ],
  "2465": [
   [
    "if",
    [
     "(RandomChance(50))"
    ],
    "2466",
    2467
   ],
   [
    "else",
    [
     ""
    ],
    "2479",
    2480
   ],
   [
    "DisableTimer",
    [
     "Ch1_hats"
    ],
    null,
    2492
   ]
  ],
  "2466": [
   [
    "SetObjectFlagOn",
    [
     "cap",
     "cap_taken"
    ],
    null,
    2468
   ],
   [
    "ChangePOV",
    [
     "Pecuchet"
    ],
    null,
    2469
   ],
   [
    "AddToInventory",
    [
     "cap"
    ],
    null,
    2470
   ],
   [
    "AddToInventory",
    [
     "novel"
    ],
    null,
    2471
   ],
   [
    "ClearScreen",
    [],
    null,
    2472
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Introduction"
    ],
    null,
    2473
   ],
   [
    "MakeObjectVisible",
    [
     "Bouvard"
    ],
    null,
    2474
   ],
   [
    "MoveObjectHere",
    [
     "Bouvard"
    ],
    null,
    2475
   ],
   [
    "MoveObject",
    [
     "hat",
     "Bouvard"
    ],
    null,
    2476
   ],
   [
    "MakeObjectVisible",
    [
     "Pecuchet"
    ],
    null,
    2477
   ],
   [
    "msg",
    [
     "Sensing your hesitation, your counterpart takes up their hat first and by way of introduction announces what a pleasure it is to meet you: 'My name is {command:speak to Bouvard: Bouvard}', they say.<br/><br/>'My name is Pécuchet,' you reply, 'and indeed the pleasure is all mine'."
    ],
    null,
    2478
   ]
  ],
  "2479": [
   [
    "SetObjectFlagOn",
    [
     "hat",
     "hat_taken"
    ],
    null,
    2481
   ],
   [
    "ChangePOV",
    [
     "Bouvard"
    ],
    null,
    2482
   ],
   [
    "AddToInventory",
    [
     "hat"
    ],
    null,
    2483
   ],
   [
    "AddToInventory",
    [
     "novel"
    ],
    null,
    2484
   ],
   [
    "ClearScreen",
    [],
    null,
    2485
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Introduction"
    ],
    null,
    2486
   ],
   [
    "MakeObjectVisible",
    [
     "Pecuchet"
    ],
    null,
    2487
   ],
   [
    "MoveObjectHere",
    [
     "Pecuchet"
    ],
    null,
    2488
   ],
   [
    "MoveObject",
    [
     "cap",
     "Pecuchet"
    ],
    null,
    2489
   ],
   [
    "MakeObjectVisible",
    [
     "Bouvard"
    ],
    null,
    2490
   ],
   [
    "msg",
    [
     "Sensing your hesitation, your counterpart takes up their hat first and by way of introduction announces what a pleasure it is to meet you: 'My name is {command:speak to Pecuchet: Pécuchet}', they say.<br/><br/>'My name is Bouvard,' you reply, 'and indeed the pleasure is all mine'."
    ],
    null,
    2491
   ]
  ],
  "2493": [
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "2494",
    2495
   ],
   [
    "else",
    [
     ""
    ],
    "2499",
    2500
   ]
  ],
  "2494": [
   [
    "msg",
    [
     "<br/><br/>'How pleasant it would be in the country!', you remark with a sigh.<br/>"
    ],
    null,
    2496
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    2497
   ],
   [
    "EnableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2498
   ]
  ],
  "2499": [
   [
    "msg",
    [
     "<br/><br/>'How pleasant it would be in the country!' - Pécuchet remarks with a sigh."
    ],
    null,
    2501
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    2502
   ],
   [
    "EnableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2503
   ]
  ],
  "2504": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2505",
    2506
   ],
   [
    "else",
    [
     ""
    ],
    "2509",
    2510
   ]
  ],
  "2505": [
   [
    "msg",
    [
     "<br/>Yet, you note how the suburbs are unendurable on account of the noise of the public-houses outside the city. Pécuchet is of the same opinion, but nevertheless is beginning to tire of the capital, as are you. <br/><br/>You remark (and Pécuchet is surprised at the fact), that it is  hotter in the street than in one's house. You urge Pécuchet to take off the overcoat, not caring for what people might say!<br/>"
    ],
    null,
    2507
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2508
   ]
  ],
  "2509": [
   [
    "msg",
    [
     "<br/>Yet, Bouvard notes how the suburbs are unendurable on account of the noise of the public-houses outside the city. You are of the same opinion, but nevertheless you are beginning to tire of the capital, as is Bouvard. <br/><br/>Bouvard remarks (and you are surprised at the fact), that it is  hotter in the street than in one's house. Bouvard urges you to take off your overcoat, not caring for what people might say!"
    ],
    null,
    2511
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2512
   ]
  ],
  "2513": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2514",
    2515
   ],
   [
    "else",
    [
     ""
    ],
    "2520",
    2521
   ]
  ],
  "2514": [
   [
    "DisableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    2516
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2517
   ],
   [
    "DisableTimer",
    [
     "Ch1_wheels"
    ],
    null,
    2518
   ],
   [
    "msg",
    [
     "You hear the sound of wheels on the pavement amid a whirlpool of dust. It turns out to be three hired carriages which are heading towards Bercy, carrying a bride with her bouquet, citizens in white cravats, ladies with their petticoats huddled up so as almost to touch their armpits, two or three little girls, and a student.<br/><br/>The sight of this wedding-party leads you to talk about marriage. Women, you both note are oft declared to be frivolous, waspish, obstinate. In spite of this, they are often better than men; but at other times they are worse. In short, it was better to live alone. Pécuchet has indeed remained single.<br/><br/>'As for me, I'm widowed,' you say, 'with no children.\"<br/><br/>'Perhaps you are lucky there. But, in the long run, solitude is very sad', {command:speak to Pecuchet:Pécuchet} replies."
    ],
    null,
    2519
   ]
  ],
  "2520": [
   [
    "DisableTimer",
    [
     "Ch1_exclamation"
    ],
    null,
    2522
   ],
   [
    "DisableTimer",
    [
     "Ch1_exclamation_2"
    ],
    null,
    2523
   ],
   [
    "DisableTimer",
    [
     "Ch1_wheels"
    ],
    null,
    2524
   ],
   [
    "msg",
    [
     "You hear the sound of wheels on the pavement amid a whirlpool of dust. It turns out to be three hired carriages which are heading towards Bercy, carrying a bride with her bouquet, citizens in white cravats, ladies with their petticoats huddled up so as almost to touch their armpits, two or three little girls, and a student.<br/><br/>The sight of this wedding-party leads you to talk about marriage. Women, you both note are oft declared to be frivolous, waspish, obstinate. In spite of this, they are often better than men; but at other times they are worse. In short, it was better to live alone. You have indeed remained single.<br/><br/>'As for me, I'm widowed,' says {command:speak to Bouvard:Bouvard}, 'with no children.\"<br/><br/>'Perhaps you are lucky there. But, in the long run, solitude is very sad', you reply."
    ],
    null,
    2525
   ]
  ],
  "2526": [
   [
    "DisableTimer",
    [
     "Ch1_restaurant"
    ],
    null,
    2527
   ],
   [
    "IncreaseScore",
    [
     "3"
    ],
    null,
    2528
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2529",
    2530
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2541",
    2542
   ],
   [
    "else",
    [
     ""
    ],
    "2553",
    2554
   ]
  ],
  "2529": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2531",
    2532
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2534",
    2535
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2537",
    2538
   ],
   [
    "MakeExitVisible",
    [
     "GOTOBar"
    ],
    null,
    2540
   ]
  ],
  "2531": [
   [
    "msg",
    [
     "<br>It transpires that Pécuchet is afraid of spices as they might inflame his blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, yourself in a commercial establishment, and Pécuchet in the Admiralty, which does not, however, prevent him from devoting a few spare moments each evening to study. He notes the faults in Monsieur Thiers’ work, but speaks with the utmost respect of a certain Professor Dumouchel.<br/><br/>You have the advantage in other ways. Your horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and you eat with the corners of the napkin under the armpits, giving utterance to things which make Pécuchet laugh. It is a peculiar laugh, one very low note, always the same, emitted at long intervals. Your laugh is explosive, sonorous, uncovering your teeth, shaking your shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}.<br/><br/>"
    ],
    null,
    2533
   ]
  ],
  "2534": [
   [
    "msg",
    [
     "<br>It transpires that Pécuchet is afraid of spices as they might inflame her blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, yourself in a commercial establishment, and Pécuchet in the Admiralty, which does not, however, prevent her from devoting a few spare moments each evening to study. She notes the faults in Monsieur Thiers’ work, but speaks with the utmost respect of a certain Professor Dumouchel.<br/><br/>You have the advantage in other ways. Your horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and you eat with the corners of the napkin under the armpits, giving utterance to things which make Pécuchet laugh. It is a peculiar laugh, one very low note, always the same, emitted at long intervals. Your laugh is explosive, sonorous, uncovering your teeth, shaking your shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}.<br/>"
    ],
    null,
    2536
   ]
  ],
  "2537": [
   [
    "msg",
    [
     "<br>It transpires that Pécuchet is afraid of spices as they might inflame their blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, yourself in a commercial establishment, and Pécuchet in the Admiralty, which does not, however, prevent them from devoting a few spare moments each evening to study. They note the faults in Monsieur Thiers’ work, but speaks with the utmost respect of a certain Professor Dumouchel.<br/><br/>You have the advantage in other ways. Your horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and you eat with the corners of the napkin under the armpits, giving utterance to things which make Pécuchet laugh. It is a peculiar laugh, one very low note, always the same, emitted at long intervals. Your laugh is explosive, sonorous, uncovering your teeth, shaking your shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}.<br/>"
    ],
    null,
    2539
   ]
  ],
  "2541": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "2543",
    2544
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "2546",
    2547
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "2549",
    2550
   ],
   [
    "MakeExitVisible",
    [
     "GOTOBar"
    ],
    null,
    2552
   ]
  ],
  "2543": [
   [
    "msg",
    [
     "<br>You let it be known you are afraid of spices as they might inflame your blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, Bouvard in a commercial establishment, and yourself in the Admiralty, which does not, however, prevent you from devoting a few spare moments each evening to study. You note the faults in Monsieur Thiers’ work, but speak with the utmost respect of a certain Professor Dumouchel.<br/><br/>Bouvard has the advantage in other ways. His horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and he eats with the corners of the napkin under the armpits, giving utterance to things which make you laugh. Yours is a peculiar laugh, one very low note, always the same, emitted at long intervals. Bouvard’s is explosive, sonorous, uncovering his teeth, shaking his shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}."
    ],
    null,
    2545
   ]
  ],
  "2546": [
   [
    "msg",
    [
     "<br>You let it be known you are afraid of spices as they might inflame your blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, Bouvard in a commercial establishment, and yourself in the Admiralty, which does not, however, prevent you from devoting a few spare moments each evening to study. You note the faults in Monsieur Thiers’ work, but speak with the utmost respect of a certain Professor Dumouchel.<br/><br/>Bouvard has the advantage in other ways. Her horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and she eats with the corners of the napkin under the armpits, giving utterance to things which make you laugh. Yours is a peculiar laugh, one very low note, always the same, emitted at long intervals. Bouvard’s is explosive, sonorous, uncovering her teeth, shaking her shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}.<br/>"
    ],
    null,
    2548
   ]
  ],
  "2549": [
   [
    "msg",
    [
     "<br>You let it be known you are afraid of spices as they might inflame your blood. This leads to a medical discussion. You both proceed to glorify the utility of science: how many things could be learned, how many researches one could make, if one only had time! Alas, earning a living takes up all of one's time. You both raise your arms in astonishment, and near embrace one another over the table on discovering that you are both copy-clerks, Bouvard in a commercial establishment, and yourself in the Admiralty, which does not, however, prevent you from devoting a few spare moments each evening to study. You note the faults in Monsieur Thiers’ work, but speak with the utmost respect of a certain Professor Dumouchel.<br/><br/>Bouvard has the advantage in other ways. Their horsehair watch-chain and manner of whipping-up the remoulade sauce, reveals a person of the world, full of experience; and they eat with the corners of the napkin under the armpits, giving utterance to things which make you laugh. Yours is a peculiar laugh, one very low note, always the same, emitted at long intervals. Bouvard’s is explosive, sonorous, uncovering their teeth, shaking their shoulders, and makes the customers at the door turn round to stare.<br/><br/>Having dined, you decide to take {command:go to coffee house:coffee elsewhere}.<br/>"
    ],
    null,
    2551
   ]
  ],
  "2553": [],
  "2555": [
   [
    "DisableTimer",
    [
     "Ch1_bar"
    ],
    null,
    2556
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2557",
    2558
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2568",
    2569
   ],
   [
    "else",
    [
     ""
    ],
    "2579",
    2580
   ]
  ],
  "2557": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2559",
    2560
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2562",
    2563
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2565",
    2566
   ]
  ],
  "2559": [
   [
    "msg",
    [
     "<br> Pécuchet, on contemplating the gas-burners, groans over the spreading torrent of luxury, then offhandedly flings aside the newspapers. You are more indulgent on this point. You like all authors indiscriminately, having been disposed in your youth to go on the stage."
    ],
    null,
    2561
   ]
  ],
  "2562": [
   [
    "msg",
    [
     "<br> Pécuchet, on contemplating the gas-burners, groans over the spreading torrent of luxury, then offhandedly flings aside the newspapers. You are more indulgent on this point. You like all authors indiscriminately, having been disposed in your youth to go on the stage."
    ],
    null,
    2564
   ]
  ],
  "2565": [
   [
    "msg",
    [
     "<br> Pécuchet, on contemplating the gas-burners, groans over the spreading torrent of luxury, then offhandedly flings aside the newspapers. You are more indulgent on this point. You like all authors indiscriminately, having been disposed in your youth to go on the stage."
    ],
    null,
    2567
   ]
  ],
  "2568": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "2570",
    2571
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "2573",
    2574
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "2576",
    2577
   ]
  ],
  "2570": [
   [
    "msg",
    [
     "<br> On contemplating the gas-burners, you groan over the spreading torrent of luxury, then offhandedly fling aside the newspapers. Bouvard is more indulgent on this point. He likes all authors indiscriminately, having been disposed in his youth to go on the stage."
    ],
    null,
    2572
   ]
  ],
  "2573": [
   [
    "msg",
    [
     "<br> On contemplating the gas-burners, you groan over the spreading torrent of luxury, then offhandedly fling aside the newspapers. Bouvard is more indulgent on this point. She likes all authors indiscriminately, having been disposed in her youth to go on the stage."
    ],
    null,
    2575
   ]
  ],
  "2576": [
   [
    "msg",
    [
     "<br> On contemplating the gas-burners, you groan over the spreading torrent of luxury, then offhandedly fling aside the newspapers. Bouvard is more indulgent on this point. She likes all authors indiscriminately, having been disposed in her youth to go on the stage."
    ],
    null,
    2578
   ]
  ],
  "2579": [],
  "2581": [
   [
    "DisableTimer",
    [
     "Ch1_Rue_St_Martin"
    ],
    null,
    2582
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    2583
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2584",
    2585
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2607",
    2608
   ],
   [
    "else",
    [
     ""
    ],
    "2613",
    2614
   ],
   [
    "SetObjectFlagOff",
    [
     "Rue St Martin",
     "hint"
    ],
    null,
    2615
   ]
  ],
  "2584": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2586",
    2587
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2593",
    2594
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2600",
    2601
   ]
  ],
  "2586": [
   [
    "msg",
    [
     "<br>On account of the smell, you ask permission to open the window.<br/><br/>‘The papers will fly away!’ Pécuchet cries, who is more afraid of the currents of air. However, he pants for breath in this little room, heated since morning by the slates of the roof.<br/><br/>‘If I were in your place,’ you suggest, ‘I would remove that flannel gown.’<br/><br/>‘What!’ Pécuchet casts his head down, frightened at the idea of being without the protective wrap.<br/><br/>‘Walk me home,’ you propose. ‘The air from outside will refresh you.’<br/><br/>At last Pécuchet removes the nightshirt and puts on his boots again, muttering, ‘Upon my honour, you are bewitching me.’ And, notwithstanding the distance, he agrees to accompany you home to the corner of {command:go to Rue de Béthune:Rue de Béthune}, opposite the Pont de la Tournelle.<br/>"
    ],
    null,
    2588
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    2589
   ],
   [
    "MoveObject",
    [
     "nightshirt",
     "Rue St Martin"
    ],
    null,
    2590
   ],
   [
    "MakeObjectVisible",
    [
     "nightshirt"
    ],
    null,
    2591
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueDeBéthune"
    ],
    null,
    2592
   ]
  ],
  "2593": [
   [
    "msg",
    [
     "<br>On account of the smell, you ask permission to open the window.<br/><br/>‘The papers will fly away!’ Pécuchet cries, who is more afraid of the currents of air. However, she pants for breath in this little room, heated since morning by the slates of the roof.<br/><br/>‘If I were in your place,’ you suggest, ‘I would remove that flannel gown.’<br/><br/>‘What!’ Pécuchet casts her head down, frightened at the idea of being without the protective wrap.<br/><br/>‘Walk me home,’ you propose. ‘The air from outside will refresh you.’<br/><br/>At last Pécuchet removes the nightshirt and puts on her boots again, muttering, ‘Upon my honour, you are bewitching me.’ And, notwithstanding the distance, she agrees to accompany you home to the corner of {command:go to Rue de Béthune:Rue de Béthune}, opposite the Pont de la Tournelle.<br/>"
    ],
    null,
    2595
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueDeBéthune"
    ],
    null,
    2596
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    2597
   ],
   [
    "MoveObject",
    [
     "nightshirt",
     "Rue St Martin"
    ],
    null,
    2598
   ],
   [
    "MakeObjectVisible",
    [
     "nightshirt"
    ],
    null,
    2599
   ]
  ],
  "2600": [
   [
    "msg",
    [
     "<br>On account of the smell, you ask permission to open the window.<br/><br/>‘The papers will fly away!’ Pécuchet cries, who is more afraid of the currents of air. However, they pant for breath in this little room, heated since morning by the slates of the roof.<br/><br/>‘If I were in your place,’ you suggest, ‘I would remove that flannel gown.’<br/><br/>‘What!’ Pécuchet casts the head down, frightened at the idea of being without the protective wrap.<br/><br/>‘Walk me home,’ you propose. ‘The air from outside will refresh you.’<br/><br/>At last Pécuchet removes the nightshirt and puts on their boots again, muttering, ‘Upon my honour, you are bewitching me.’ And, notwithstanding the distance, they agrees to accompany you home to the corner of {command:go to Rue de Béthune:Rue de Béthune}, opposite the Pont de la Tournelle."
    ],
    null,
    2602
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueDeBéthune"
    ],
    null,
    2603
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "nightshirt"
    ],
    null,
    2604
   ],
   [
    "MoveObject",
    [
     "nightshirt",
     "Rue St Martin"
    ],
    null,
    2605
   ],
   [
    "MakeObjectVisible",
    [
     "nightshirt"
    ],
    null,
    2606
   ]
  ],
  "2607": [
   [
    "msg",
    [
     "On account of the smell, Bouvard asks permission to open the window.<br/><br/>‘The papers will fly away!’ you cry, being more afraid of the currents of air. However, you pant for breath in this little room, heated since morning by the slates of the roof.<br/><br/>‘If I were in your place,’ Bouvard suggests, ‘I would remove that flannel gown.’<br/><br/>‘What!’ You cast your head down, frightened at the idea of being without the protective wrap.<br/><br/>‘Walk me home,’ Bouvard proposes. ‘The air from outside will refresh you.’<br/><br/>At last you remove the nightshirt and put on your boots again, muttering, ‘Upon my honour, you are bewitching me.’ And, notwithstanding the distance, you agree to accompany Bouvard home to the corner of {command:go to Rue de Béthune:Rue de Béthune}, opposite the Pont de la Tournelle.<br/>"
    ],
    null,
    2609
   ],
   [
    "MakeExitVisible",
    [
     "GOTORueDeBéthune"
    ],
    null,
    2610
   ],
   [
    "RemoveGarment",
    [
     "nightshirt"
    ],
    null,
    2611
   ],
   [
    "MoveObject",
    [
     "nightshirt",
     "Rue St Martin"
    ],
    null,
    2612
   ]
  ],
  "2613": [],
  "2616": [
   [
    "DisableTimer",
    [
     "Ch1_will"
    ],
    null,
    2617
   ],
   [
    "EnableTimer",
    [
     "Ch1_notary_reply"
    ],
    null,
    2618
   ],
   [
    "SetObjectFlagOff",
    [
     "player",
     "hint2"
    ],
    null,
    2619
   ],
   [
    "SetObjectFlagOn",
    [
     "player",
     "hint3"
    ],
    null,
    2620
   ],
   [
    "SetObjectFlagOff",
    [
     "letter",
     "three"
    ],
    null,
    2621
   ],
   [
    "SetObjectFlagOn",
    [
     "letter",
     "four"
    ],
    null,
    2622
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "letter2"
    ],
    null,
    2623
   ],
   [
    "SetObjectFlagOff",
    [
     "Pecuchet",
     "letter"
    ],
    null,
    2624
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    2625
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2626",
    2627
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2637",
    2638
   ],
   [
    "else",
    [
     ""
    ],
    "2648",
    2649
   ]
  ],
  "2626": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2628",
    2629
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2631",
    2632
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2634",
    2635
   ]
  ],
  "2628": [
   [
    "msg",
    [
     "Having pondered the letter, Pécuchet attempts to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ he says slowly.<br/><br/>‘You think it is a farce!’ you reply in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Your face is flushed. You give Pécuchet punches with your fist in the back, and for five minutes talk utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. You write to the notary with that view, giving your work address.<br/>"
    ],
    null,
    2630
   ]
  ],
  "2631": [
   [
    "msg",
    [
     "Having pondered the letter, Pécuchet attempts to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ she says slowly.<br/><br/>‘You think it is a farce!’ you reply in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Your face is flushed. You give Pécuchet punches with your fist in the back, and for five minutes talk utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. You write to the notary with that view, giving your work address.<br/>"
    ],
    null,
    2633
   ]
  ],
  "2634": [
   [
    "msg",
    [
     "Having pondered the letter, Pécuchet attempts to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ they say slowly.<br/><br/>‘You think it is a farce!’ you reply in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Your face is flushed. You give Pécuchet punches with your fist in the back, and for five minutes talk utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. You write to the notary with that view, giving your work address.<br/>"
    ],
    null,
    2636
   ]
  ],
  "2637": [
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "2639",
    2640
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "2642",
    2643
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "2645",
    2646
   ]
  ],
  "2639": [
   [
    "msg",
    [
     "Having pondered the letter, you attempt to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ you say slowly.<br/><br/>‘You think it is a farce!’ Bouvard replies in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Bouvard’s face is flushed. He gives you punches with his fist in the back, and for five minutes talks utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. Bouvard writes to the notary with that view, giving his work address.<br/>"
    ],
    null,
    2641
   ]
  ],
  "2642": [
   [
    "msg",
    [
     "Having pondered the letter, you attempt to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ you say slowly.<br/><br/>‘You think it is a farce!’ Bouvard replies in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Bouvard’s face is flushed. She gives you punches with her fist in the back, and for five minutes talks utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. Bouvard writes to the notary with that view, giving her work address."
    ],
    null,
    2644
   ]
  ],
  "2645": [
   [
    "msg",
    [
     "Having pondered the letter, you attempt to speak:<br/><br/>‘Provided that this is not … some kind of practical joke,’ you say slowly.<br/><br/>‘You think it is a farce!’ Bouvard replies in a stifled voice, like the rattling in the throat of a dying man.<br/><br/>You both need space to breathe freely. You go to the Arc de Triomphe, back by the water’s edge, passing by Nôtre Dame. Bouvard’s face is flushed. They give you punches with their fist in the back, and for five minutes talks utter nonsense.<br/><br/>You both chuckle in spite of yourselves. This inheritance must surely be fairly large. ‘Ah! that would be too much of a good thing. Let’s talk no more about it,’ you say.<br/><br/>You talk about it. There is nothing to prevent from immediately demanding details. Bouvard writes to the notary with that view, giving their work address."
    ],
    null,
    2647
   ]
  ],
  "2648": [],
  "2650": [
   [
    "DisableTimer",
    [
     "Ch1_letter"
    ],
    null,
    2651
   ],
   [
    "TextFX_Typewriter",
    [
     "You re-open your eyes..."
    ],
    null,
    2652
   ],
   [
    "EnableTimer",
    [
     "Ch1_letter_recover"
    ],
    null,
    2653
   ]
  ],
  "2654": [
   [
    "DisableTimer",
    [
     "Ch1_letter_recover"
    ],
    null,
    2655
   ],
   [
    "msg",
    [
     "...then, in answer to the questions they put to you: ‘Ah! the fact is … the fact is … A little air will relieve me. No, let me alone. Kindly give me {command:go to Admiralty:leave to go out...}’<br/>"
    ],
    null,
    2656
   ],
   [
    "SetObjectFlagOff",
    [
     "Bouvard",
     "dizzy"
    ],
    null,
    2657
   ]
  ],
  "2658": [
   [
    "DisableTimer",
    [
     "Ch1_notary_reply"
    ],
    null,
    2659
   ],
   [
    "if",
    [
     "(game.pov.parent = Rue Hautefeuille)"
    ],
    "2660",
    2661
   ],
   [
    "else",
    [
     ""
    ],
    "2665",
    2666
   ]
  ],
  "2660": [
   [
    "msg",
    [
     "A {command:look at reply:letter of reply} has arrived from the Notary."
    ],
    null,
    2662
   ],
   [
    "MakeObjectVisible",
    [
     "notary reply"
    ],
    null,
    2663
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "arrived"
    ],
    null,
    2664
   ]
  ],
  "2665": [
   [
    "MakeObjectVisible",
    [
     "notary reply"
    ],
    null,
    2667
   ],
   [
    "SetObjectFlagOn",
    [
     "notary reply",
     "arrived"
    ],
    null,
    2668
   ]
  ],
  "2669": [
   [
    "DisableTimer",
    [
     "CH1_Tardivel_letter"
    ],
    null,
    2670
   ],
   [
    "if",
    [
     "(game.pov.parent = Rue Hautefeuille)"
    ],
    "2671",
    2672
   ],
   [
    "else",
    [
     ""
    ],
    "2677",
    2678
   ]
  ],
  "2671": [
   [
    "msg",
    [
     "A {command:look at Tardivel:letter} has arrived, postmarked Tardivel."
    ],
    null,
    2673
   ],
   [
    "MakeObjectVisible",
    [
     "Tardivel letter"
    ],
    null,
    2674
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "posted"
    ],
    null,
    2675
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "spotted"
    ],
    null,
    2676
   ]
  ],
  "2677": [
   [
    "MakeObjectVisible",
    [
     "Tardivel letter"
    ],
    null,
    2679
   ],
   [
    "SetObjectFlagOff",
    [
     "Tardivel letter",
     "posted"
    ],
    null,
    2680
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "arrived"
    ],
    null,
    2681
   ]
  ],
  "2682": [
   [
    "DisableTimer",
    [
     "CH1_Savigny"
    ],
    null,
    2683
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "post_Savigny"
    ],
    null,
    2684
   ],
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "forgotten"
    ],
    null,
    2685
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "second"
    ],
    null,
    2686
   ],
   [
    "SetObjectFlagOff",
    [
     "Dumouchel",
     "first"
    ],
    null,
    2687
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "first"
    ],
    null,
    2688
   ],
   [
    "SetObjectFlagOff",
    [
     "Barberou",
     "second"
    ],
    null,
    2689
   ],
   [
    "SetObjectFlagOn",
    [
     "CHAPTER 1",
     "npc_patrol"
    ],
    null,
    2690
   ],
   [
    "MakeObjectVisible",
    [
     "Barberou"
    ],
    null,
    2691
   ],
   [
    "MakeObjectVisible",
    [
     "Dumouchel"
    ],
    null,
    2692
   ],
   [
    "SetObjectFlagOn",
    [
     "Rue Hautefeuille",
     "no_biog"
    ],
    null,
    2693
   ],
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2694",
    2695
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2703",
    2704
   ]
  ],
  "2694": [
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "forgotten_B"
    ],
    null,
    2696
   ],
   [
    "msg",
    [
     "<br>As a consequence of it all, you suffer a bilious attack. Scarcely recovered, you start for Savigny, from where you then return without bringing the matter nearer to a settlement, and only grumble about having gone to the expense of the journey for nothing. What follows are sleepless nights, alternations of rage and hope, of exaltation and despondency. Finally, after the lapse of six months, Monsieur Alexandre is appeased and you enter into possession of your inheritance.<br/>"
    ],
    null,
    2697
   ],
   [
    "wait",
    [],
    "2698",
    2699
   ]
  ],
  "2698": [
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    2700
   ],
   [
    "ClearScreen",
    [],
    null,
    2701
   ],
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    2702
   ]
  ],
  "2703": [
   [
    "SetObjectFlagOn",
    [
     "Tardivel letter",
     "forgotten_P"
    ],
    null,
    2705
   ],
   [
    "if",
    [
     "(GetBoolean(Bouvard, \"Bm\"))"
    ],
    "2706",
    2707
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bf\"))"
    ],
    "2714",
    2715
   ],
   [
    "else",
    [
     "if (GetBoolean(Bouvard, \"Bnb\"))"
    ],
    "2722",
    2723
   ]
  ],
  "2706": [
   [
    "msg",
    [
     "<br>As a consequence of it all, Bouvard suffers a bilious attack. Scarcely recovered, he starts for Savigny, from where he then returns without bringing the matter nearer to a settlement, and only grumbles about having gone to the expense of the journey for nothing. What follows are sleepless nights, alternations of rage and hope, of exaltation and despondency. Finally, after the lapse of six months, Monsieur Alexandre is appeased and Bouvard enters into possession of his inheritance.<br/>"
    ],
    null,
    2708
   ],
   [
    "wait",
    [],
    "2709",
    2710
   ]
  ],
  "2709": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    2711
   ],
   [
    "ClearScreen",
    [],
    null,
    2712
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    2713
   ]
  ],
  "2714": [
   [
    "msg",
    [
     "<br>As a consequence of it all, Bouvard suffers a bilious attack. Scarcely recovered, she starts for Savigny, from where she then returns without bringing the matter nearer to a settlement, and only grumbles about having gone to the expense of the journey for nothing. What follows are sleepless nights, alternations of rage and hope, of exaltation and despondency. Finally, after the lapse of six months, Monsieur Alexandre is appeased and Bouvard enters into possession of her inheritance.<br/>"
    ],
    null,
    2716
   ],
   [
    "wait",
    [],
    "2717",
    2718
   ]
  ],
  "2717": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    2719
   ],
   [
    "ClearScreen",
    [],
    null,
    2720
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    2721
   ]
  ],
  "2722": [
   [
    "msg",
    [
     "<br>As a consequence of it all, Bouvard suffers a bilious attack. Scarcely recovered, they start for Savigny, from where they then return without bringing the matter nearer to a settlement, and only grumble about having gone to the expense of the journey for nothing. What follows are sleepless nights, alternations of rage and hope, of exaltation and despondency. Finally, after the lapse of six months, Monsieur Alexandre is appeased and Bouvard enters into possession of their inheritance.<br/>"
    ],
    null,
    2724
   ],
   [
    "wait",
    [],
    "2725",
    2726
   ]
  ],
  "2725": [
   [
    "MoveObject",
    [
     "Bouvard",
     "Rue de Béthune"
    ],
    null,
    2727
   ],
   [
    "ClearScreen",
    [],
    null,
    2728
   ],
   [
    "MoveObject",
    [
     "Pecuchet",
     "Rue de Béthune"
    ],
    null,
    2729
   ]
  ],
  "2730": [
   [
    "DisableTimer",
    [
     "Ch1_Inheritance"
    ],
    null,
    2731
   ],
   [
    "IncreaseScore",
    [
     "2"
    ],
    null,
    2732
   ],
   [
    "if",
    [
     "(game.pov = Pecuchet)"
    ],
    "2733",
    2734
   ],
   [
    "else",
    [
     "if (game.pov = Bouvard)"
    ],
    "2736",
    2737
   ]
  ],
  "2733": [
   [
    "msg",
    [
     "‘We will retire to the country! – Bouvard exclaims. <br/><br/>You find it quite natural to be included in the good fortune since the union between you both is absolute and profound. However, as you do not wish to live at Bouvard’s expense, so you will not move until you retire and receive your pension. Only two more years. Not so long! You remain inflexible, and so the thing is decided.<br/>"
    ],
    null,
    2735
   ]
  ],
  "2736": [
   [
    "if",
    [
     "(GetBoolean(Pecuchet, \"Pm\"))"
    ],
    "2738",
    2739
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pf\"))"
    ],
    "2741",
    2742
   ],
   [
    "else",
    [
     "if (GetBoolean(Pecuchet, \"Pnb\"))"
    ],
    "2744",
    2745
   ]
  ],
  "2738": [
   [
    "msg",
    [
     "‘We will retire to the country! – you exclaim. <br/><br/>Pécuchet finds it quite natural to be included in your good fortune since the union between you both is absolute and profound. However, as he does not wish to live at your expense, he will not move until he retires and receives his pension. Only two more years. Not so long! He remains inflexible, and so the thing is decided.<br/>"
    ],
    null,
    2740
   ]
  ],
  "2741": [
   [
    "msg",
    [
     "‘We will retire to the country! – you exclaim. <br/><br/>Pécuchet finds it quite natural to be included in your good fortune since the union between you both is absolute and profound. However, as she does not wish to live at your expense, she will not move until he retires and receives her pension. Only two more years. Not so long! She remains inflexible, and so the thing is decided.<br/>"
    ],
    null,
    2743
   ]
  ],
  "2744": [
   [
    "msg",
    [
     "‘We will retire to the country! – you exclaim. <br/><br/>Pécuchet finds it quite natural to be included in your good fortune since the union between you both is absolute and profound. However, as they do not wish to live at your expense, they will not move until they retire and receive their pension. Only two more years. Not so long! They remain inflexible, and so the thing is decided.<br/>"
    ],
    null,
    2746
   ]
  ],
  "2747": [
   [
    "if",
    [
     "(game.pov = Bouvard)"
    ],
    "2748",
    2749
   ],
   [
    "else",
    [
     "if (game.pov = Pecuchet)"
    ],
    "2751",
    2752
   ]
  ],
  "2748": [
   [
    "msg",
    [
     "{once:The cook comes in from time to time to inquire if all is to your liking. ‘Oh! very good, very good!’ – you both reply.}<br><br/>{once:{command:speak to Pecuchet: Pécuchet} keeps repeating: }‘Here we are in the place, then! What happiness! It seems to me that it is a dream!’<br/>"
    ],
    null,
    2750
   ]
  ],
  "2751": [
   [
    "msg",
    [
     "{once:The cook comes in from time to time to inquire if all is to your liking. ‘Oh! very good, very good!’ – you both reply.}<br>{once:{command:speak to Bouvard:Bouvard} keeps repeating: }‘Here we are in the place, then! What happiness! It seems to me that it is a dream!’"
    ],
    null,
    2753
   ]
  ],
  "2754": [
   [
    "DisableTimer",
    [
     "Ch1_End"
    ],
    null,
    2755
   ],
   [
    "CalProgress",
    [],
    null,
    2756
   ],
   [
    "wait",
    [],
    "2757",
    2758
   ]
  ],
  "2757": [
   [
    "if",
    [
     "(game.progress2 >=100.0)"
    ],
    "2759",
    2760
   ],
   [
    "else",
    [
     ""
    ],
    "2762",
    2763
   ],
   [
    "finish",
    [],
    null,
    2765
   ]
  ],
  "2759": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 of Flaubert’s original text. Congratulations!<br/><br/><br><br><br/><b>Bouvard and Pécuchet: Facsimile of Objects, Signs and Desires</b>, v.1.0.<br/>A copying, editing and coding of Gustave Flaubert's <i>Bouvard and Pécuchet</I> (1881). <br><br/><I>Concept, arrangement and compiling © Sunil Manghani, 2020.</i><br/><br><br/>Flaubert's novel has been rendered using Quest text adventure software and based on the free-to-use manuscript available via <a href=\"https://www.gutenberg.org/files/25014/25014-h/25014-h.htm\">Project Gutenberg </a>. NB. Entries for the <i>Dictionary of Received Ideas</I> are sourced from Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by A.J. Krailsheimer. Penguin Books, 1976. Extensive consultation has also been made of the later translation: Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by Nark Polizzotti. Dalkey Archive Press, 2005.<br/><br><br/>This has been a rendering of just the first chapter of Flaubert's novel, with the aim to develop the full novel in due course. All queries and feedback are welcome. Please contact {colour:DarkRed:sh.manghani@outlook.com}"
    ],
    null,
    2761
   ]
  ],
  "2762": [
   [
    "msg",
    [
     "<br> You have read {game.progress2}% of Chapter 1 <br/>This is an indication of how much of Flaubert’s original text you have read. Remember to <b>look at</b> your surroundings (including elements in scenery descriptions) and to <b>speak to</b> those around you to ensure you get to read the full text.  <br/><br><br><br/><br><br><br/><b>Bouvard and Pécuchet: Facsimile of Objects, Signs and Desires</b>, v.1.0.<br/>A copying, editing and coding of Gustave Flaubert's <i>Bouvard and Pécuchet</I> (1881). <br><br/><I>Concept, arrangement and compiling © Sunil Manghani, 2020.</i><br/><br><br/>Flaubert's novel has been rendered using Quest text adventure software and based on the free-to-use manuscript available via <a href=\"https://www.gutenberg.org/files/25014/25014-h/25014-h.htm\">Project Gutenberg </a>. NB. Entries for the <i>Dictionary of Received Ideas</I> are sourced from Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by A.J. Krailsheimer. Penguin Books, 1976. Extensive consultation has also been made of the later translation: Gustave Flaubert, <i>Bouvard and Pécuchet</i>, trans. by Nark Polizzotti. Dalkey Archive Press, 2005.<br/><br><br/>This has been a rendering of just the first chapter of Flaubert's novel, with the aim to develop the full novel in due course. All queries and feedback are welcome. Please contact {colour:DarkRed:sh.manghani@outlook.com}"
    ],
    null,
    2764
   ]
  ],
  "2766": [
   [
    "msg",
    [
     "<br>If you are unsure of what to do you can type <b>{command:help:HELP}</b>. Or, you can just type <b>{command:read novel:READ NOVEL}</b> to get started..."
    ],
    null,
    2767
   ],
   [
    "DisableTimer",
    [
     "Start_help"
    ],
    null,
    2768
   ]
  ]
 },
 "routes": {
  "Barberou": [
   "Rue de Béthune",
   "Rue de Béthune",
   "Rue de Béthune",
   "Rue Hautefeuille",
   "Rue Hautefeuille",
   "Rue Hautefeuille",
   "Natural History Museum",
   "Natural History Museum",
   "curiosity shops",
   "curiosity shops",
   "bookshop",
   "bookshop",
   "bookshop",
   "curiosity shops",
   "curiosity shops",
   "Natural History Museum",
   "Natural History Museum",
   "Rue Hautefeuille",
   "Rue Hautefeuille",
   "Rue Hautefeuille",
   "Rue de Béthune",
   "Rue de Béthune",
   "Rue de Béthune"
  ],
  "Dumouchel": [
   "Rue St Martin",
   "Rue St Martin",
   "Rue St Martin",
   "Admiralty",
   "Admiralty",
   "Admiralty",
   "Natural History Museum",
   "Natural History Museum",
   "coffee house",
   "coffee house",
   "bookshop",
   "bookshop",
   "bookshop",
   "coffee house",
   "coffee house",
   "Natural History Museum",
   "Natural History Museum",
   "Rue Hautefeuille",
   "Admiralty",
   "Admiralty",
   "Rue St Martin",
   "Rue St Martin",
   "Rue St Martin"
  ]
 },
 "times": {
  "Ch1_hats": 30,
  "Ch1_exclamation": 5,
  "Ch1_exclamation_2": 3,
  "Ch1_wheels": 2,
  "Ch1_restaurant": 1,
  "Ch1_bar": 1,
  "Ch1_Rue_St_Martin": 1,
  "Ch1_will": 1,
  "Ch1_letter": 2,
  "Ch1_letter_recover": 2,
  "Ch1_notary_reply": 10,
  "CH1_Tardivel_letter": 8,
  "CH1_Savigny": 1,
  "Ch1_Inheritance": 1,
  "Ch1_cook": 7,
  "Ch1_End": 3,
  "Start_help": 40
 },
 "commands": {
  "help": "instructions",
  "hint": "hint",
  "score": "score",
  "call friend": "Call friend",
  "clear": "Clear",
  "serif off": "serif off",
  "serif on": "serif on",
  "font small": "font small",
  "font medium": "font medium",
  "font large": "font large",
  "settings": "settings",
  "progress": "Progress",
  "author note": "authorCmd"
 }
};
