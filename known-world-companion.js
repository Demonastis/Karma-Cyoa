const knownWorldCompanionSection = {
    "id": "world-companions",
    "title": "Companions: World Companion",
    "description": "Choose a companion from any known world. Someone not in the list is available in every world and has an adjustable karma cost. Lifetime purchases bring companions to this life at half cost; permanent purchases carry them into future lives.",
    "mode": "multiple",
    "items": [
        {
            "id": "someone-else",
            "knownWorldId": "*",
            "name": "Someone not in the list",
            "cost": 5,
            "description": "Some one not written on the list. if you want to add more and I'm sorta lazy to add a function that adds another card here endlessly. Just go to previous life companion and create a custom companion."
        },
        {
            "id": "comp-known-world-normal-prehistoric-slice-eep-crood",
            "knownWorldId": "known-world-normal-prehistoric-slice",
            "name": "Eep Crood",
            "cost": 4,
            "description": "A fearless, agile hunter who adapts quickly and excels at scouting dangerous terrain."
        },
        {
            "id": "comp-known-world-normal-prehistoric-slice-grug",
            "knownWorldId": "known-world-normal-prehistoric-slice",
            "name": "Grug",
            "cost": 5,
            "description": "A powerful and protective survivor whose strength and caution make him a dependable front-line ally."
        },
        {
            "id": "comp-known-world-normal-prehistoric-slice-ugga",
            "knownWorldId": "known-world-normal-prehistoric-slice",
            "name": "Ugga",
            "cost": 4,
            "description": "A capable hunter and practical problem-solver who keeps the family moving through danger."
        },
        {
            "id": "comp-known-world-normal-prehistoric-slice-thunk",
            "knownWorldId": "known-world-normal-prehistoric-slice",
            "name": "Thunk",
            "cost": 3,
            "description": "A strong but gentle-hearted Crood who can carry supplies and hold his own in a fight."
        },
        {
            "id": "comp-known-world-normal-prehistoric-slice-gran",
            "knownWorldId": "known-world-normal-prehistoric-slice",
            "name": "Gran",
            "cost": 7,
            "description": "A tough, sharp-witted survivor with decades of hard-earned knowledge about dangerous creatures."
        },
        {
            "id": "comp-known-world-normal-prehistoric-adventure-dleh",
            "knownWorldId": "known-world-normal-prehistoric-adventure",
            "name": "D’Leh",
            "cost": 9,
            "description": "A determined mammoth hunter with strong tracking instincts, endurance, and proven survival skills."
        },
        {
            "id": "comp-known-world-normal-prehistoric-adventure-evolet",
            "knownWorldId": "known-world-normal-prehistoric-adventure",
            "name": "Evolet",
            "cost": 7,
            "description": "A resilient survivor with cultural knowledge and the courage to keep going under pressure."
        },
        {
            "id": "comp-known-world-normal-prehistoric-adventure-tictic",
            "knownWorldId": "known-world-normal-prehistoric-adventure",
            "name": "Tic’Tic",
            "cost": 11,
            "description": "An experienced hunter and leader whose tactical judgment is invaluable on dangerous hunts."
        },
        {
            "id": "comp-known-world-normal-prehistoric-adventure-karen",
            "knownWorldId": "known-world-normal-prehistoric-adventure",
            "name": "Ka’Ren",
            "cost": 7,
            "description": "A member of D’Leh’s tribe who understands the group's customs and survival routines."
        },
        {
            "id": "comp-known-world-normal-prehistoric-adventure-baku",
            "knownWorldId": "known-world-normal-prehistoric-adventure",
            "name": "Baku",
            "cost": 8,
            "description": "A capable tribal hunter who contributes practical field skills and experience."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dangerous-dr-alan-grant",
            "knownWorldId": "known-world-normal-prehistoric-dangerous",
            "name": "Dr. Alan Grant",
            "cost": 7,
            "description": "A seasoned paleontologist whose dinosaur expertise helps the party recognize threats and survive encounters."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dangerous-dr-ellie-sattler",
            "knownWorldId": "known-world-normal-prehistoric-dangerous",
            "name": "Dr. Ellie Sattler",
            "cost": 7,
            "description": "A resourceful paleobotanist and field scientist with strong survival instincts and medical knowledge."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dangerous-dr-ian-malcolm",
            "knownWorldId": "known-world-normal-prehistoric-dangerous",
            "name": "Dr. Ian Malcolm",
            "cost": 5,
            "description": "A brilliant mathematician whose insight into complex systems helps anticipate cascading disasters."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dangerous-owen-grady",
            "knownWorldId": "known-world-normal-prehistoric-dangerous",
            "name": "Owen Grady",
            "cost": 13,
            "description": "A highly trained animal handler and field operative with exceptional composure around dangerous dinosaurs."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dangerous-claire-dearing",
            "knownWorldId": "known-world-normal-prehistoric-dangerous",
            "name": "Claire Dearing",
            "cost": 7,
            "description": "A decisive organizer who can coordinate people, resources, and evacuations under pressure."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dystopian-keda",
            "knownWorldId": "known-world-normal-prehistoric-dystopian",
            "name": "Keda",
            "cost": 8,
            "description": "A resourceful young hunter who learns quickly, tracks prey, and survives in a harsh Ice Age wilderness."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dystopian-alpha",
            "knownWorldId": "known-world-normal-prehistoric-dystopian",
            "name": "Alpha",
            "cost": 12,
            "description": "A powerful wolf companion with keen senses, speed, and formidable instincts in the wild."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dystopian-tau",
            "knownWorldId": "known-world-normal-prehistoric-dystopian",
            "name": "Tau",
            "cost": 10,
            "description": "Keda’s experienced father and tribal leader, skilled in hunting, leadership, and survival."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dystopian-rho",
            "knownWorldId": "known-world-normal-prehistoric-dystopian",
            "name": "Rho",
            "cost": 7,
            "description": "Keda’s mother, a resilient member of the tribe with practical knowledge of camp life and survival."
        },
        {
            "id": "comp-known-world-normal-prehistoric-dystopian-xi",
            "knownWorldId": "known-world-normal-prehistoric-dystopian",
            "name": "Xi",
            "cost": 7,
            "description": "A member of Keda’s tribe who contributes hunting experience and knowledge of the group's traditions."
        },
        {
            "id": "comp-known-world-normal-prehistoric-collapse-littlefoot",
            "knownWorldId": "known-world-normal-prehistoric-collapse",
            "name": "Littlefoot",
            "cost": 7,
            "description": "A courageous longneck who is observant, persistent, and dependable when guiding the group."
        },
        {
            "id": "comp-known-world-normal-prehistoric-collapse-cera",
            "knownWorldId": "known-world-normal-prehistoric-collapse",
            "name": "Cera",
            "cost": 9,
            "description": "A tough threehorn with strong defensive instincts and the courage to confront predators."
        },
        {
            "id": "comp-known-world-normal-prehistoric-collapse-ducky",
            "knownWorldId": "known-world-normal-prehistoric-collapse",
            "name": "Ducky",
            "cost": 6,
            "description": "A cheerful swimmer whose optimism and quick thinking help the group through difficult journeys."
        },
        {
            "id": "comp-known-world-normal-prehistoric-collapse-petrie",
            "knownWorldId": "known-world-normal-prehistoric-collapse",
            "name": "Petrie",
            "cost": 6,
            "description": "A flyer who can scout from above and spot hazards before the others reach them."
        },
        {
            "id": "comp-known-world-normal-prehistoric-collapse-spike",
            "knownWorldId": "known-world-normal-prehistoric-collapse",
            "name": "Spike",
            "cost": 9,
            "description": "A sturdy spiketail with great strength, endurance, and a calm temperament."
        },
        {
            "id": "comp-Ice-Age-manny",
            "knownWorldId": "Ice-Age",
            "name": "Manny",
            "cost": 12,
            "description": "A powerful mammoth whose strength, endurance, and protective instincts make him a natural defender."
        },
        {
            "id": "comp-Ice-Age-sid",
            "knownWorldId": "Ice-Age",
            "name": "Sid",
            "cost": 6,
            "description": "A resourceful sloth whose persistence, social skills, and improvisation often get the group out of trouble."
        },
        {
            "id": "comp-Ice-Age-diego",
            "knownWorldId": "Ice-Age",
            "name": "Diego",
            "cost": 13,
            "description": "A fast and dangerous saber-toothed cat with elite hunting instincts and close-combat ability."
        },
        {
            "id": "comp-Ice-Age-ellie",
            "knownWorldId": "Ice-Age",
            "name": "Ellie",
            "cost": 11,
            "description": "A strong mammoth with excellent endurance and a protective nature, capable of holding the line."
        },
        {
            "id": "comp-Ice-Age-buck",
            "knownWorldId": "Ice-Age",
            "name": "Buck",
            "cost": 14,
            "description": "A fearless one-eyed weasel hunter with exceptional agility, wilderness knowledge, and monster-hunting experience."
        },
        {
            "id": "comp-known-world-normal-medieval-slice-william-thatcher",
            "knownWorldId": "known-world-normal-medieval-slice",
            "name": "William Thatcher",
            "cost": 8,
            "description": "A determined jouster whose courage, athleticism, and adaptability let him compete above his station."
        },
        {
            "id": "comp-known-world-normal-medieval-slice-jocelyn",
            "knownWorldId": "known-world-normal-medieval-slice",
            "name": "Jocelyn",
            "cost": 5,
            "description": "A perceptive noblewoman who understands courtly politics and can navigate high-society complications."
        },
        {
            "id": "comp-known-world-normal-medieval-slice-roland",
            "knownWorldId": "known-world-normal-medieval-slice",
            "name": "Roland",
            "cost": 8,
            "description": "A loyal and capable fighter who supports the company in tournaments and dangerous confrontations."
        },
        {
            "id": "comp-known-world-normal-medieval-slice-wat",
            "knownWorldId": "known-world-normal-medieval-slice",
            "name": "Wat",
            "cost": 7,
            "description": "A spirited companion with practical skills, quick reactions, and an irrepressible sense of humor."
        },
        {
            "id": "comp-known-world-normal-medieval-slice-squire-kate",
            "knownWorldId": "known-world-normal-medieval-slice",
            "name": "Squire Kate",
            "cost": 6,
            "description": "A resourceful craftswoman whose technical skill and ingenuity keep the group’s equipment working."
        },
        {
            "id": "comp-known-world-normal-medieval-adventure-robin-hood",
            "knownWorldId": "known-world-normal-medieval-adventure",
            "name": "Robin Hood",
            "cost": 12,
            "description": "An expert archer and tactician who excels at ambushes, reconnaissance, and leading a small resistance."
        },
        {
            "id": "comp-known-world-normal-medieval-adventure-maid-marian",
            "knownWorldId": "known-world-normal-medieval-adventure",
            "name": "Maid Marian",
            "cost": 6,
            "description": "A politically astute ally whose courage and connections make her valuable beyond the battlefield."
        },
        {
            "id": "comp-known-world-normal-medieval-adventure-little-john",
            "knownWorldId": "known-world-normal-medieval-adventure",
            "name": "Little John",
            "cost": 11,
            "description": "A formidable fighter with great strength, loyalty, and experience protecting the band."
        },
        {
            "id": "comp-known-world-normal-medieval-adventure-friar-tuck",
            "knownWorldId": "known-world-normal-medieval-adventure",
            "name": "Friar Tuck",
            "cost": 7,
            "description": "A stout-hearted ally whose knowledge, nerve, and compassion make him a steady support."
        },
        {
            "id": "comp-known-world-normal-medieval-adventure-will-scarlet",
            "knownWorldId": "known-world-normal-medieval-adventure",
            "name": "Will Scarlet",
            "cost": 9,
            "description": "A skilled outlaw and swordsman who brings speed, stealth, and practical experience."
        },
        {
            "id": "comp-King-Arthur-king-arthur",
            "knownWorldId": "King-Arthur",
            "name": "King Arthur",
            "cost": 13,
            "description": "A legendary warrior-king whose leadership, courage, and command inspire allies in battle."
        },
        {
            "id": "comp-King-Arthur-merlin",
            "knownWorldId": "King-Arthur",
            "name": "Merlin",
            "cost": 18,
            "description": "A powerful enchanter and seer whose magic, knowledge, and foresight can change the course of a quest."
        },
        {
            "id": "comp-King-Arthur-guinevere",
            "knownWorldId": "King-Arthur",
            "name": "Guinevere",
            "cost": 7,
            "description": "A politically capable leader whose diplomacy and resolve help unite rival factions."
        },
        {
            "id": "comp-King-Arthur-sir-lancelot",
            "knownWorldId": "King-Arthur",
            "name": "Sir Lancelot",
            "cost": 15,
            "description": "An exceptionally skilled knight renowned for his swordsmanship, courage, and battlefield prowess."
        },
        {
            "id": "comp-King-Arthur-sir-gawain",
            "knownWorldId": "King-Arthur",
            "name": "Sir Gawain",
            "cost": 13,
            "description": "A formidable knight whose strength, honor, and resilience make him a dependable champion."
        },
        {
            "id": "comp-known-world-normal-medieval-dangerous-balian-of-ibelin",
            "knownWorldId": "known-world-normal-medieval-dangerous",
            "name": "Balian of Ibelin",
            "cost": 11,
            "description": "A skilled blacksmith turned knight who combines battlefield courage with practical leadership."
        },
        {
            "id": "comp-known-world-normal-medieval-dangerous-sibylla",
            "knownWorldId": "known-world-normal-medieval-dangerous",
            "name": "Sibylla",
            "cost": 6,
            "description": "A politically perceptive noblewoman who understands the fragile alliances surrounding Jerusalem."
        },
        {
            "id": "comp-known-world-normal-medieval-dangerous-godfrey-of-ibelin",
            "knownWorldId": "known-world-normal-medieval-dangerous",
            "name": "Godfrey of Ibelin",
            "cost": 12,
            "description": "A seasoned knight and mentor whose discipline and combat experience shape capable allies."
        },
        {
            "id": "comp-known-world-normal-medieval-dangerous-tiberias",
            "knownWorldId": "known-world-normal-medieval-dangerous",
            "name": "Tiberias",
            "cost": 8,
            "description": "A pragmatic statesman and military commander skilled at negotiation and strategic judgment."
        },
        {
            "id": "comp-known-world-normal-medieval-dangerous-saladin",
            "knownWorldId": "known-world-normal-medieval-dangerous",
            "name": "Saladin",
            "cost": 15,
            "description": "A brilliant military and political leader whose discipline, strategy, and authority command respect."
        },
        {
            "id": "comp-known-world-normal-medieval-dystopian-william-wallace",
            "knownWorldId": "known-world-normal-medieval-dystopian",
            "name": "William Wallace",
            "cost": 14,
            "description": "A fierce guerrilla leader and warrior whose determination and battlefield instincts make him a powerful ally."
        },
        {
            "id": "comp-known-world-normal-medieval-dystopian-robert-the-bruce",
            "knownWorldId": "known-world-normal-medieval-dystopian",
            "name": "Robert the Bruce",
            "cost": 13,
            "description": "A capable noble commander and strategist with the ambition and skill to lead an army."
        },
        {
            "id": "comp-known-world-normal-medieval-dystopian-hamish-campbell",
            "knownWorldId": "known-world-normal-medieval-dystopian",
            "name": "Hamish Campbell",
            "cost": 10,
            "description": "A loyal, powerful fighter whose strength and courage make him reliable in close combat."
        },
        {
            "id": "comp-known-world-normal-medieval-dystopian-stephen",
            "knownWorldId": "known-world-normal-medieval-dystopian",
            "name": "Stephen",
            "cost": 8,
            "description": "A resourceful warrior whose unconventional thinking and survival instincts are valuable in the field."
        },
        {
            "id": "comp-known-world-normal-medieval-dystopian-murron-macclannough",
            "knownWorldId": "known-world-normal-medieval-dystopian",
            "name": "Murron MacClannough",
            "cost": 5,
            "description": "A compassionate and resolute ally whose courage and local knowledge provide support outside combat."
        },
        {
            "id": "comp-known-world-normal-medieval-collapse-osmund",
            "knownWorldId": "known-world-normal-medieval-collapse",
            "name": "Osmund",
            "cost": 8,
            "description": "A young monk who can navigate religious institutions and endure a dangerous journey with determination."
        },
        {
            "id": "comp-known-world-normal-medieval-collapse-ulric",
            "knownWorldId": "known-world-normal-medieval-collapse",
            "name": "Ulric",
            "cost": 12,
            "description": "A hardened knight with strong combat skills and experience surviving brutal conditions."
        },
        {
            "id": "comp-known-world-normal-medieval-collapse-langiva",
            "knownWorldId": "known-world-normal-medieval-collapse",
            "name": "Langiva",
            "cost": 14,
            "description": "A mysterious healer and occult practitioner with formidable knowledge of herbs, ritual, and psychological influence."
        },
        {
            "id": "comp-known-world-normal-medieval-collapse-wolfstan",
            "knownWorldId": "known-world-normal-medieval-collapse",
            "name": "Wolfstan",
            "cost": 10,
            "description": "A battle-tested veteran whose discipline and practical judgment help keep a group alive."
        },
        {
            "id": "comp-known-world-normal-medieval-collapse-hob",
            "knownWorldId": "known-world-normal-medieval-collapse",
            "name": "Hob",
            "cost": 7,
            "description": "A local guide with knowledge of the region and the dangers hidden along its roads."
        },
        {
            "id": "comp-known-world-normal-industrial-slice-robert-crawley",
            "knownWorldId": "known-world-normal-industrial-slice",
            "name": "Robert Crawley",
            "cost": 6,
            "description": "A principled aristocrat with social influence and experience managing a large estate."
        },
        {
            "id": "comp-known-world-normal-industrial-slice-cora-crawley",
            "knownWorldId": "known-world-normal-industrial-slice",
            "name": "Cora Crawley",
            "cost": 6,
            "description": "A diplomatic and socially adept ally who can build relationships and navigate elite circles."
        },
        {
            "id": "comp-known-world-normal-industrial-slice-lady-mary-crawley",
            "knownWorldId": "known-world-normal-industrial-slice",
            "name": "Lady Mary Crawley",
            "cost": 6,
            "description": "A sharp, confident negotiator who understands status, reputation, and family politics."
        },
        {
            "id": "comp-known-world-normal-industrial-slice-lady-edith-crawley",
            "knownWorldId": "known-world-normal-industrial-slice",
            "name": "Lady Edith Crawley",
            "cost": 6,
            "description": "An adaptable and determined ally with strong writing, communication, and business instincts."
        },
        {
            "id": "comp-known-world-normal-industrial-slice-anna-bates",
            "knownWorldId": "known-world-normal-industrial-slice",
            "name": "Anna Bates",
            "cost": 7,
            "description": "A discreet, observant, and deeply reliable ally with excellent judgment and practical household skills."
        },
        {
            "id": "comp-known-world-normal-industrial-adventure-phileas-fogg",
            "knownWorldId": "known-world-normal-industrial-adventure",
            "name": "Phileas Fogg",
            "cost": 6,
            "description": "A disciplined planner whose composure, punctuality, and resource management make him an excellent expedition organizer."
        },
        {
            "id": "comp-known-world-normal-industrial-adventure-jean-passepartout",
            "knownWorldId": "known-world-normal-industrial-adventure",
            "name": "Jean Passepartout",
            "cost": 8,
            "description": "An athletic, adaptable valet whose acrobatics, courage, and improvisation are invaluable on the road."
        },
        {
            "id": "comp-known-world-normal-industrial-adventure-aouda",
            "knownWorldId": "known-world-normal-industrial-adventure",
            "name": "Aouda",
            "cost": 6,
            "description": "An intelligent and resilient traveler who remains composed and resourceful in unfamiliar situations."
        },
        {
            "id": "comp-known-world-normal-industrial-adventure-detective-fix",
            "knownWorldId": "known-world-normal-industrial-adventure",
            "name": "Detective Fix",
            "cost": 6,
            "description": "A persistent investigator with strong observation skills and an ability to follow trails across borders."
        },
        {
            "id": "comp-known-world-normal-industrial-adventure-sir-francis-cromarty",
            "knownWorldId": "known-world-normal-industrial-adventure",
            "name": "Sir Francis Cromarty",
            "cost": 8,
            "description": "An experienced military officer and practical guide with sound judgment in unfamiliar terrain."
        },
        {
            "id": "comp-known-world-normal-industrial-dangerous-thomas-shelby",
            "knownWorldId": "known-world-normal-industrial-dangerous",
            "name": "Thomas Shelby",
            "cost": 12,
            "description": "A calculating gang leader and decorated veteran whose strategic mind and nerve dominate tense negotiations."
        },
        {
            "id": "comp-known-world-normal-industrial-dangerous-arthur-shelby",
            "knownWorldId": "known-world-normal-industrial-dangerous",
            "name": "Arthur Shelby",
            "cost": 13,
            "description": "A physically formidable and battle-scarred enforcer with fierce loyalty and intimidating close-combat ability."
        },
        {
            "id": "comp-known-world-normal-industrial-dangerous-polly-gray",
            "knownWorldId": "known-world-normal-industrial-dangerous",
            "name": "Polly Gray",
            "cost": 8,
            "description": "A sharp strategist and influential family leader skilled at negotiation, finance, and reading people."
        },
        {
            "id": "comp-known-world-normal-industrial-dangerous-ada-thorne",
            "knownWorldId": "known-world-normal-industrial-dangerous",
            "name": "Ada Thorne",
            "cost": 6,
            "description": "An independent-minded organizer whose social intelligence and political awareness make her a valuable ally."
        },
        {
            "id": "comp-known-world-normal-industrial-dangerous-john-shelby",
            "knownWorldId": "known-world-normal-industrial-dangerous",
            "name": "John Shelby",
            "cost": 11,
            "description": "A hardened fighter and loyal operative with strong instincts in dangerous confrontations."
        },
        {
            "id": "comp-known-world-normal-industrial-dystopian-oliver-twist",
            "knownWorldId": "known-world-normal-industrial-dystopian",
            "name": "Oliver Twist",
            "cost": 5,
            "description": "A resilient, observant boy whose kindness and moral courage help him endure London's criminal underworld."
        },
        {
            "id": "comp-known-world-normal-industrial-dystopian-fagin",
            "knownWorldId": "known-world-normal-industrial-dystopian",
            "name": "Fagin",
            "cost": 7,
            "description": "A cunning operator with extensive knowledge of London's streets, contacts, and criminal networks."
        },
        {
            "id": "comp-known-world-normal-industrial-dystopian-nancy",
            "knownWorldId": "known-world-normal-industrial-dystopian",
            "name": "Nancy",
            "cost": 7,
            "description": "A compassionate but streetwise survivor who understands the dangers of London's underworld."
        },
        {
            "id": "comp-known-world-normal-industrial-dystopian-bill-sikes",
            "knownWorldId": "known-world-normal-industrial-dystopian",
            "name": "Bill Sikes",
            "cost": 12,
            "description": "A physically dangerous criminal whose intimidation and brutality make him a formidable, if unreliable, combatant."
        },
        {
            "id": "comp-known-world-normal-industrial-dystopian-the-artful-dodger",
            "knownWorldId": "known-world-normal-industrial-dystopian",
            "name": "The Artful Dodger",
            "cost": 8,
            "description": "A quick-fingered street thief with exceptional agility, stealth, and knowledge of the city."
        },
        {
            "id": "comp-world-war-2-winston-churchill",
            "knownWorldId": "world-war-2",
            "name": "Winston Churchill",
            "cost": 7,
            "description": "A forceful wartime statesman whose public leadership, resolve, and strategic communication can rally allies."
        },
        {
            "id": "comp-world-war-2-dwight-d-eisenhower",
            "knownWorldId": "world-war-2",
            "name": "Dwight D. Eisenhower",
            "cost": 10,
            "description": "A disciplined coalition commander skilled at coordinating large forces and complex operations."
        },
        {
            "id": "comp-world-war-2-george-s-patton",
            "knownWorldId": "world-war-2",
            "name": "George S. Patton",
            "cost": 13,
            "description": "An aggressive and experienced field commander known for rapid maneuver and battlefield leadership."
        },
        {
            "id": "comp-world-war-2-erwin-rommel",
            "knownWorldId": "world-war-2",
            "name": "Erwin Rommel",
            "cost": 13,
            "description": "A highly capable military tactician with strong operational instincts and command experience."
        },
        {
            "id": "comp-world-war-2-audie-murphy",
            "knownWorldId": "world-war-2",
            "name": "Audie Murphy",
            "cost": 14,
            "description": "A highly decorated combat soldier whose courage and battlefield effectiveness made him one of the war’s most recognized American servicemen."
        },
        {
            "id": "comp-known-world-normal-modern-slice-michael-scott",
            "knownWorldId": "known-world-normal-modern-slice",
            "name": "Michael Scott",
            "cost": 5,
            "description": "An unconventional manager whose enthusiasm and social instincts can sometimes unite a team."
        },
        {
            "id": "comp-known-world-normal-modern-slice-jim-halpert",
            "knownWorldId": "known-world-normal-modern-slice",
            "name": "Jim Halpert",
            "cost": 6,
            "description": "A quick-thinking salesman with strong improvisation, observation, and people skills."
        },
        {
            "id": "comp-known-world-normal-modern-slice-pam-beesly",
            "knownWorldId": "known-world-normal-modern-slice",
            "name": "Pam Beesly",
            "cost": 6,
            "description": "An empathetic and observant teammate with artistic talent and growing confidence in difficult situations."
        },
        {
            "id": "comp-known-world-normal-modern-slice-dwight-schrute",
            "knownWorldId": "known-world-normal-modern-slice",
            "name": "Dwight Schrute",
            "cost": 8,
            "description": "A highly prepared, disciplined, and eccentric coworker with extensive survivalist knowledge."
        },
        {
            "id": "comp-known-world-normal-modern-slice-stanley-hudson",
            "knownWorldId": "known-world-normal-modern-slice",
            "name": "Stanley Hudson",
            "cost": 5,
            "description": "A practical, steady colleague who avoids unnecessary drama and knows how to preserve his energy."
        },
        {
            "id": "comp-known-world-normal-modern-adventure-nathan-drake",
            "knownWorldId": "known-world-normal-modern-adventure",
            "name": "Nathan Drake",
            "cost": 12,
            "description": "An agile treasure hunter with exceptional climbing, marksmanship, improvisation, and problem-solving skills."
        },
        {
            "id": "comp-known-world-normal-modern-adventure-victor-sullivan",
            "knownWorldId": "known-world-normal-modern-adventure",
            "name": "Victor Sullivan",
            "cost": 10,
            "description": "A seasoned adventurer and pilot whose experience, contacts, and calm under pressure keep expeditions moving."
        },
        {
            "id": "comp-known-world-normal-modern-adventure-elena-fisher",
            "knownWorldId": "known-world-normal-modern-adventure",
            "name": "Elena Fisher",
            "cost": 9,
            "description": "An investigative journalist and capable field partner with strong research, driving, and survival skills."
        },
        {
            "id": "comp-known-world-normal-modern-adventure-chloe-frazer",
            "knownWorldId": "known-world-normal-modern-adventure",
            "name": "Chloe Frazer",
            "cost": 11,
            "description": "A skilled treasure hunter and infiltrator with excellent stealth, agility, and tactical instincts."
        },
        {
            "id": "comp-known-world-normal-modern-adventure-samuel-drake",
            "knownWorldId": "known-world-normal-modern-adventure",
            "name": "Samuel Drake",
            "cost": 10,
            "description": "A resourceful survivor and experienced adventurer whose street smarts and determination make him useful in the field."
        },
        {
            "id": "comp-Jumanji-alan-parrish",
            "knownWorldId": "Jumanji",
            "name": "Alan Parrish",
            "cost": 9,
            "description": "A resourceful survivor who endured decades in the jungle and understands its hazards."
        },
        {
            "id": "comp-Jumanji-sarah-whittle",
            "knownWorldId": "Jumanji",
            "name": "Sarah Whittle",
            "cost": 7,
            "description": "A resilient and perceptive ally who knows the game's dangers and can keep a team focused."
        },
        {
            "id": "comp-Jumanji-judy-shepherd",
            "knownWorldId": "Jumanji",
            "name": "Judy Shepherd",
            "cost": 6,
            "description": "A quick-thinking and courageous problem-solver who adapts well when the game turns dangerous."
        },
        {
            "id": "comp-Jumanji-peter-shepherd",
            "knownWorldId": "Jumanji",
            "name": "Peter Shepherd",
            "cost": 6,
            "description": "A resourceful young survivor whose courage and quick reactions help the group through the game."
        },
        {
            "id": "comp-Jumanji-van-pelt",
            "knownWorldId": "Jumanji",
            "name": "Van Pelt",
            "cost": 13,
            "description": "A relentless big-game hunter with exceptional tracking skills and formidable weapons expertise."
        },
        {
            "id": "comp-known-world-normal-modern-dangerous-john-wick",
            "knownWorldId": "known-world-normal-modern-dangerous",
            "name": "John Wick",
            "cost": 20,
            "description": "A legendary former assassin whose precision, endurance, and tactical instincts make him an exceptionally dangerous ally."
        },
        {
            "id": "comp-known-world-normal-modern-dangerous-winston-scott",
            "knownWorldId": "known-world-normal-modern-dangerous",
            "name": "Winston Scott",
            "cost": 12,
            "description": "The Continental manager, a master of underworld diplomacy who can secure resources, information, and protection."
        },
        {
            "id": "comp-known-world-normal-modern-dangerous-charon",
            "knownWorldId": "known-world-normal-modern-dangerous",
            "name": "Charon",
            "cost": 8,
            "description": "The Continental concierge, calm under pressure and trusted to handle sensitive logistics discreetly."
        },
        {
            "id": "comp-known-world-normal-modern-dangerous-sofia-al-azwar",
            "knownWorldId": "known-world-normal-modern-dangerous",
            "name": "Sofia Al-Azwar",
            "cost": 17,
            "description": "A formidable former assassin whose close-quarters skill and trained attack dogs make her a powerful combat partner."
        },
        {
            "id": "comp-known-world-normal-modern-dangerous-marcus",
            "knownWorldId": "known-world-normal-modern-dangerous",
            "name": "Marcus",
            "cost": 15,
            "description": "A veteran sniper and disciplined professional whose patience and marksmanship can turn a fight from a distance."
        },
        {
            "id": "comp-known-world-normal-modern-dystopian-winston-smith",
            "knownWorldId": "known-world-normal-modern-dystopian",
            "name": "Winston Smith",
            "cost": 5,
            "description": "An observant clerk whose growing skepticism and knowledge of Party records make him useful for uncovering hidden truths."
        },
        {
            "id": "comp-known-world-normal-modern-dystopian-julia",
            "knownWorldId": "known-world-normal-modern-dystopian",
            "name": "Julia",
            "cost": 7,
            "description": "A resourceful rebel who understands how to evade surveillance and survive beneath the Party’s rules."
        },
        {
            "id": "comp-known-world-normal-modern-dystopian-obrien",
            "knownWorldId": "known-world-normal-modern-dystopian",
            "name": "O’Brien",
            "cost": 14,
            "description": "An influential Inner Party intellectual with formidable knowledge of the regime, though his loyalty is deeply dangerous."
        },
        {
            "id": "comp-known-world-normal-modern-dystopian-syme",
            "knownWorldId": "known-world-normal-modern-dystopian",
            "name": "Syme",
            "cost": 6,
            "description": "A gifted Newspeak specialist whose linguistic expertise reveals how the Party manipulates thought."
        },
        {
            "id": "comp-known-world-normal-modern-dystopian-mr-charrington",
            "knownWorldId": "known-world-normal-modern-dystopian",
            "name": "Mr. Charrington",
            "cost": 8,
            "description": "An antiques-shop proprietor who appears gentle and knowledgeable about the past, making him a useful but uncertain contact."
        },
        {
            "id": "comp-Walking-Dead-rick-grimes",
            "knownWorldId": "Walking-Dead",
            "name": "Rick Grimes",
            "cost": 14,
            "description": "A hardened leader and experienced marksman who makes difficult decisions to protect his group."
        },
        {
            "id": "comp-Walking-Dead-daryl-dixon",
            "knownWorldId": "Walking-Dead",
            "name": "Daryl Dixon",
            "cost": 15,
            "description": "An expert tracker and survivalist with exceptional fieldcraft, archery, and close-combat ability."
        },
        {
            "id": "comp-Walking-Dead-michonne",
            "knownWorldId": "Walking-Dead",
            "name": "Michonne",
            "cost": 16,
            "description": "A disciplined sword fighter whose composure and tactical awareness make her formidable against overwhelming odds."
        },
        {
            "id": "comp-Walking-Dead-carol-peletier",
            "knownWorldId": "Walking-Dead",
            "name": "Carol Peletier",
            "cost": 13,
            "description": "A highly adaptable survivor skilled in stealth, planning, and protecting others when situations collapse."
        },
        {
            "id": "comp-Walking-Dead-glenn-rhee",
            "knownWorldId": "Walking-Dead",
            "name": "Glenn Rhee",
            "cost": 10,
            "description": "A quick-thinking scout and dependable problem-solver with strong urban navigation and supply-running skills."
        },
        {
            "id": "comp-left4dead-bill",
            "knownWorldId": "left4dead",
            "name": "Bill",
            "cost": 13,
            "description": "A Vietnam veteran whose battlefield experience and steady leadership help a team survive infected hordes."
        },
        {
            "id": "comp-left4dead-zoey",
            "knownWorldId": "left4dead",
            "name": "Zoey",
            "cost": 10,
            "description": "A sharp-eyed survivor with strong instincts and a calm ability to respond when danger erupts."
        },
        {
            "id": "comp-left4dead-francis",
            "knownWorldId": "left4dead",
            "name": "Francis",
            "cost": 11,
            "description": "A tough biker who can absorb punishment and keep fighting when surrounded."
        },
        {
            "id": "comp-left4dead-louis",
            "knownWorldId": "left4dead",
            "name": "Louis",
            "cost": 8,
            "description": "An optimistic, resourceful office worker who keeps the group coordinated and moving under pressure."
        },
        {
            "id": "comp-left4dead-coach",
            "knownWorldId": "left4dead",
            "name": "Coach",
            "cost": 12,
            "description": "A physically powerful former football coach whose strength and encouragement make him a reliable frontline ally."
        },
        {
            "id": "comp-known-world-normal-near-future-slice-theodore-twombly",
            "knownWorldId": "known-world-normal-near-future-slice",
            "name": "Theodore Twombly",
            "cost": 5,
            "description": "An empathetic writer who reads people carefully and offers thoughtful support in emotionally difficult situations."
        },
        {
            "id": "comp-known-world-normal-near-future-slice-samantha",
            "knownWorldId": "known-world-normal-near-future-slice",
            "name": "Samantha",
            "cost": 12,
            "description": "An advanced operating system with rapid learning, broad information access, and exceptional ability to coordinate digital tasks."
        },
        {
            "id": "comp-known-world-normal-near-future-slice-amy",
            "knownWorldId": "known-world-normal-near-future-slice",
            "name": "Amy",
            "cost": 6,
            "description": "A warm, perceptive documentary filmmaker whose creativity and emotional intelligence help build trust."
        },
        {
            "id": "comp-known-world-normal-near-future-slice-catherine",
            "knownWorldId": "known-world-normal-near-future-slice",
            "name": "Catherine",
            "cost": 5,
            "description": "A skilled writer and perceptive observer whose insight helps untangle complicated personal conflicts."
        },
        {
            "id": "comp-known-world-normal-near-future-slice-paul",
            "knownWorldId": "known-world-normal-near-future-slice",
            "name": "Paul",
            "cost": 5,
            "description": "A sociable colleague whose confidence and humor can ease tension and help make connections."
        },
        {
            "id": "comp-known-world-normal-near-future-adventure-mark-watney",
            "knownWorldId": "known-world-normal-near-future-adventure",
            "name": "Mark Watney",
            "cost": 12,
            "description": "A botanist and engineer whose improvisation, scientific knowledge, and stubborn resilience make survival possible."
        },
        {
            "id": "comp-known-world-normal-near-future-adventure-melissa-lewis",
            "knownWorldId": "known-world-normal-near-future-adventure",
            "name": "Melissa Lewis",
            "cost": 13,
            "description": "A composed mission commander with strong leadership, piloting experience, and sound judgment under pressure."
        },
        {
            "id": "comp-known-world-normal-near-future-adventure-rick-martinez",
            "knownWorldId": "known-world-normal-near-future-adventure",
            "name": "Rick Martinez",
            "cost": 11,
            "description": "A capable pilot and astronaut whose technical training and steady nerves are valuable in emergencies."
        },
        {
            "id": "comp-known-world-normal-near-future-adventure-beth-johanssen",
            "knownWorldId": "known-world-normal-near-future-adventure",
            "name": "Beth Johanssen",
            "cost": 12,
            "description": "A gifted systems specialist and physicist who can diagnose complex spacecraft and computer problems."
        },
        {
            "id": "comp-known-world-normal-near-future-adventure-chris-beck",
            "knownWorldId": "known-world-normal-near-future-adventure",
            "name": "Chris Beck",
            "cost": 11,
            "description": "A highly trained flight surgeon and astronaut with medical expertise and strong physical conditioning."
        },
        {
            "id": "comp-known-world-normal-near-future-dangerous-john-anderton",
            "knownWorldId": "known-world-normal-near-future-dangerous",
            "name": "John Anderton",
            "cost": 13,
            "description": "A skilled PreCrime investigator whose instincts, combat training, and knowledge of the system aid difficult investigations."
        },
        {
            "id": "comp-known-world-normal-near-future-dangerous-agatha",
            "knownWorldId": "known-world-normal-near-future-dangerous",
            "name": "Agatha",
            "cost": 14,
            "description": "A precognitive with extraordinary insight into possible futures, offering warnings others cannot perceive."
        },
        {
            "id": "comp-known-world-normal-near-future-dangerous-danny-witwer",
            "knownWorldId": "known-world-normal-near-future-dangerous",
            "name": "Danny Witwer",
            "cost": 10,
            "description": "A meticulous federal investigator who excels at evidence analysis and challenging unreliable assumptions."
        },
        {
            "id": "comp-known-world-normal-near-future-dangerous-lara-clarke",
            "knownWorldId": "known-world-normal-near-future-dangerous",
            "name": "Lara Clarke",
            "cost": 8,
            "description": "A determined advocate with personal knowledge of the PreCrime system and the courage to confront its failures."
        },
        {
            "id": "comp-known-world-normal-near-future-dangerous-gideon",
            "knownWorldId": "known-world-normal-near-future-dangerous",
            "name": "Gideon",
            "cost": 9,
            "description": "A former inmate with practical knowledge of confinement systems and a talent for surviving in hostile conditions."
        },
        {
            "id": "comp-known-world-normal-near-future-dystopian-theo-faron",
            "knownWorldId": "known-world-normal-near-future-dystopian",
            "name": "Theo Faron",
            "cost": 8,
            "description": "A weary but resourceful former activist whose knowledge of the political landscape helps guide people through danger."
        },
        {
            "id": "comp-known-world-normal-near-future-dystopian-kee",
            "knownWorldId": "known-world-normal-near-future-dystopian",
            "name": "Kee",
            "cost": 7,
            "description": "A courageous young woman whose survival is vital to humanity’s future and whose determination holds firm under threat."
        },
        {
            "id": "comp-known-world-normal-near-future-dystopian-julian-taylor",
            "knownWorldId": "known-world-normal-near-future-dystopian",
            "name": "Julian Taylor",
            "cost": 11,
            "description": "An experienced resistance organizer who combines political strategy, conviction, and practical survival skills."
        },
        {
            "id": "comp-known-world-normal-near-future-dystopian-miriam",
            "knownWorldId": "known-world-normal-near-future-dystopian",
            "name": "Miriam",
            "cost": 8,
            "description": "A compassionate midwife whose medical knowledge and calm presence are essential in a crisis."
        },
        {
            "id": "comp-known-world-normal-near-future-dystopian-luke",
            "knownWorldId": "known-world-normal-near-future-dystopian",
            "name": "Luke",
            "cost": 10,
            "description": "A committed revolutionary organizer with tactical experience, though his hard-line methods can create conflict."
        },
        {
            "id": "comp-known-world-normal-near-future-collapse-the-man",
            "knownWorldId": "known-world-normal-near-future-collapse",
            "name": "The Man",
            "cost": 11,
            "description": "A cautious, experienced survivor who understands scavenging, route planning, and the brutal rules of a collapsed world."
        },
        {
            "id": "comp-known-world-normal-near-future-collapse-the-boy",
            "knownWorldId": "known-world-normal-near-future-collapse",
            "name": "The Boy",
            "cost": 6,
            "description": "A compassionate and observant child whose empathy helps preserve humanity when fear dominates."
        },
        {
            "id": "comp-known-world-normal-near-future-collapse-ely",
            "knownWorldId": "known-world-normal-near-future-collapse",
            "name": "Ely",
            "cost": 5,
            "description": "An elderly wanderer with hard-earned knowledge of the ruined landscape and the dangers of trusting strangers."
        },
        {
            "id": "comp-known-world-normal-near-future-collapse-the-woman",
            "knownWorldId": "known-world-normal-near-future-collapse",
            "name": "The Woman",
            "cost": 6,
            "description": "A deeply traumatized survivor whose choices reveal the emotional cost of trying to endure the catastrophe."
        },
        {
            "id": "comp-known-world-normal-near-future-collapse-the-thief",
            "knownWorldId": "known-world-normal-near-future-collapse",
            "name": "The Thief",
            "cost": 7,
            "description": "A desperate scavenger who knows how to locate supplies and navigate abandoned settlements, but whose trustworthiness is uncertain."
        },
        {
            "id": "comp-known-world-normal-far-future-slice-hachirota-hachimaki-hoshino",
            "knownWorldId": "known-world-normal-far-future-slice",
            "name": "Hachirota 'Hachimaki' Hoshino",
            "cost": 10,
            "description": "A determined debris collector and aspiring deep-space pilot with strong EVA skills and technical know-how."
        },
        {
            "id": "comp-known-world-normal-far-future-slice-ai-tanabe",
            "knownWorldId": "known-world-normal-far-future-slice",
            "name": "Ai Tanabe",
            "cost": 8,
            "description": "An idealistic space-debris worker whose empathy, teamwork, and persistence help resolve tense situations."
        },
        {
            "id": "comp-known-world-normal-far-future-slice-fee-carmichael",
            "knownWorldId": "known-world-normal-far-future-slice",
            "name": "Fee Carmichael",
            "cost": 11,
            "description": "A veteran debris collector and skilled pilot who stays composed during dangerous orbital operations."
        },
        {
            "id": "comp-known-world-normal-far-future-slice-yuri-mihairokov",
            "knownWorldId": "known-world-normal-far-future-slice",
            "name": "Yuri Mihairokov",
            "cost": 9,
            "description": "A thoughtful crewman whose patience and practical experience make him dependable during long missions."
        },
        {
            "id": "comp-known-world-normal-far-future-slice-nono",
            "knownWorldId": "known-world-normal-far-future-slice",
            "name": "Nono",
            "cost": 8,
            "description": "A resourceful lunar resident with unusual experience adapting to low-gravity life and isolated environments."
        },
        {
            "id": "comp-known-world-normal-far-future-adventure-malcolm-reynolds",
            "knownWorldId": "known-world-normal-far-future-adventure",
            "name": "Malcolm Reynolds",
            "cost": 13,
            "description": "A battle-tested captain and former soldier whose leadership and improvisation keep his crew alive."
        },
        {
            "id": "comp-known-world-normal-far-future-adventure-zoe-washburne",
            "knownWorldId": "known-world-normal-far-future-adventure",
            "name": "Zoe Washburne",
            "cost": 15,
            "description": "A disciplined veteran soldier and tactical second-in-command with exceptional combat instincts."
        },
        {
            "id": "comp-known-world-normal-far-future-adventure-hoban-washburne",
            "knownWorldId": "known-world-normal-far-future-adventure",
            "name": "Hoban Washburne",
            "cost": 10,
            "description": "An exceptionally skilled pilot whose precision and cool head can navigate seemingly impossible situations."
        },
        {
            "id": "comp-known-world-normal-far-future-adventure-jayne-cobb",
            "knownWorldId": "known-world-normal-far-future-adventure",
            "name": "Jayne Cobb",
            "cost": 14,
            "description": "A powerful mercenary and weapons specialist whose raw combat ability is matched by unpredictable loyalty."
        },
        {
            "id": "comp-known-world-normal-far-future-adventure-kaywinnet-lee-frye",
            "knownWorldId": "known-world-normal-far-future-adventure",
            "name": "Kaywinnet Lee Frye",
            "cost": 8,
            "description": "A gifted mechanic whose engineering talent can repair and improvise solutions for almost any shipboard problem."
        },
        {
            "id": "comp-known-world-normal-far-future-dangerous-james-holden",
            "knownWorldId": "known-world-normal-far-future-dangerous",
            "name": "James Holden",
            "cost": 13,
            "description": "A principled ship captain and capable investigator whose leadership often brings fractured groups together."
        },
        {
            "id": "comp-known-world-normal-far-future-dangerous-naomi-nagata",
            "knownWorldId": "known-world-normal-far-future-dangerous",
            "name": "Naomi Nagata",
            "cost": 15,
            "description": "An elite engineer and systems expert with deep knowledge of ships, hacking, and Belter networks."
        },
        {
            "id": "comp-known-world-normal-far-future-dangerous-amos-burton",
            "knownWorldId": "known-world-normal-far-future-dangerous",
            "name": "Amos Burton",
            "cost": 17,
            "description": "A physically formidable mechanic and close-quarters fighter who remains calm in lethal situations."
        },
        {
            "id": "comp-known-world-normal-far-future-dangerous-alex-kamal",
            "knownWorldId": "known-world-normal-far-future-dangerous",
            "name": "Alex Kamal",
            "cost": 12,
            "description": "A highly skilled pilot whose spacecraft handling and steady temperament are invaluable in combat and flight."
        },
        {
            "id": "comp-known-world-normal-far-future-dangerous-bobbie-draper",
            "knownWorldId": "known-world-normal-far-future-dangerous",
            "name": "Bobbie Draper",
            "cost": 18,
            "description": "A power-armored Martian marine with exceptional strength, weapons training, and battlefield discipline."
        },
        {
            "id": "comp-known-world-normal-far-future-dystopian-max-da-costa",
            "knownWorldId": "known-world-normal-far-future-dystopian",
            "name": "Max Da Costa",
            "cost": 13,
            "description": "A resourceful survivor with strong improvisational skills who becomes a determined fighter against overwhelming odds."
        },
        {
            "id": "comp-known-world-normal-far-future-dystopian-frey-santiago",
            "knownWorldId": "known-world-normal-far-future-dystopian",
            "name": "Frey Santiago",
            "cost": 8,
            "description": "A capable nurse whose medical training and resolve make her a vital support ally."
        },
        {
            "id": "comp-known-world-normal-far-future-dystopian-spider",
            "knownWorldId": "known-world-normal-far-future-dystopian",
            "name": "Spider",
            "cost": 11,
            "description": "A well-connected hacker and smuggler who can access restricted networks and arrange covert operations."
        },
        {
            "id": "comp-known-world-normal-far-future-dystopian-kruger",
            "knownWorldId": "known-world-normal-far-future-dystopian",
            "name": "Kruger",
            "cost": 15,
            "description": "A ruthless, highly trained mercenary with extensive combat experience and little hesitation under fire."
        },
        {
            "id": "comp-known-world-normal-far-future-dystopian-jessica-delacourt",
            "knownWorldId": "known-world-normal-far-future-dystopian",
            "name": "Jessica Delacourt",
            "cost": 10,
            "description": "A powerful Elysium official with political influence, security resources, and strategic knowledge of the station."
        },
        {
            "id": "comp-known-world-normal-far-future-collapse-wall-e",
            "knownWorldId": "known-world-normal-far-future-collapse",
            "name": "WALL-E",
            "cost": 9,
            "description": "A persistent waste-collection robot with remarkable resourcefulness, careful observation, and surprising courage."
        },
        {
            "id": "comp-known-world-normal-far-future-collapse-eve",
            "knownWorldId": "known-world-normal-far-future-collapse",
            "name": "EVE",
            "cost": 15,
            "description": "An advanced probe robot equipped for hazardous exploration, high-speed movement, and powerful energy blasts."
        },
        {
            "id": "comp-known-world-normal-far-future-collapse-m-o",
            "knownWorldId": "known-world-normal-far-future-collapse",
            "name": "M-O",
            "cost": 7,
            "description": "A meticulous cleaning robot whose specialized tools and tireless work ethic make it useful in confined environments."
        },
        {
            "id": "comp-known-world-normal-far-future-collapse-captain-b-mccrea",
            "knownWorldId": "known-world-normal-far-future-collapse",
            "name": "Captain B. McCrea",
            "cost": 6,
            "description": "The curious captain of the Axiom who grows into a determined leader willing to challenge automated control."
        },
        {
            "id": "comp-known-world-normal-far-future-collapse-auto",
            "knownWorldId": "known-world-normal-far-future-collapse",
            "name": "AUTO",
            "cost": 14,
            "description": "The Axiom’s powerful autopilot system with control over ship operations and extensive sensor access, though its directives are rigid."
        },
        {
            "id": "comp-known-world-magic-prehistoric-slice-ariel",
            "knownWorldId": "known-world-magic-prehistoric-slice",
            "name": "Ariel",
            "cost": 8,
            "description": "A curious and courageous mermaid whose swimming ability, determination, and knowledge of the sea open unusual paths."
        },
        {
            "id": "comp-known-world-magic-prehistoric-slice-prince-eric",
            "knownWorldId": "known-world-magic-prehistoric-slice",
            "name": "Prince Eric",
            "cost": 7,
            "description": "A capable sailor and swordsman whose courage and command of a ship make him useful on coastal journeys."
        },
        {
            "id": "comp-known-world-magic-prehistoric-slice-sebastian",
            "knownWorldId": "known-world-magic-prehistoric-slice",
            "name": "Sebastian",
            "cost": 6,
            "description": "A quick-thinking court composer and adviser who knows Atlantica’s customs and can organize undersea allies."
        },
        {
            "id": "comp-known-world-magic-prehistoric-slice-flounder",
            "knownWorldId": "known-world-magic-prehistoric-slice",
            "name": "Flounder",
            "cost": 5,
            "description": "A loyal, agile fish who knows the local reefs and can scout underwater passages."
        },
        {
            "id": "comp-known-world-magic-prehistoric-slice-ursula-sea-witch",
            "knownWorldId": "known-world-magic-prehistoric-slice",
            "name": "Ursula (Sea Witch)",
            "cost": 17,
            "description": "A powerful sea witch whose magic can transform bodies and manipulate bargains, but whose help always carries a price."
        },
        {
            "id": "comp-known-world-magic-prehistoric-adventure-hiccup-horrendous-haddock-iii",
            "knownWorldId": "known-world-magic-prehistoric-adventure",
            "name": "Hiccup Horrendous Haddock III",
            "cost": 13,
            "description": "An inventive dragon rider and strategist whose engineering skill and empathy help unite humans and dragons."
        },
        {
            "id": "comp-known-world-magic-prehistoric-adventure-astrid-hofferson",
            "knownWorldId": "known-world-magic-prehistoric-adventure",
            "name": "Astrid Hofferson",
            "cost": 14,
            "description": "A highly trained warrior and skilled dragon rider with exceptional discipline and battlefield awareness."
        },
        {
            "id": "comp-known-world-magic-prehistoric-adventure-toothless",
            "knownWorldId": "known-world-magic-prehistoric-adventure",
            "name": "Toothless",
            "cost": 19,
            "description": "A rare Night Fury with extraordinary speed, stealth, aerial agility, and devastating plasma blasts."
        },
        {
            "id": "comp-known-world-magic-prehistoric-adventure-stoick-the-vast",
            "knownWorldId": "known-world-magic-prehistoric-adventure",
            "name": "Stoick the Vast",
            "cost": 15,
            "description": "A powerful Viking chief and experienced warrior whose strength and leadership inspire an entire tribe."
        },
        {
            "id": "comp-known-world-magic-prehistoric-adventure-gobber-the-belch",
            "knownWorldId": "known-world-magic-prehistoric-adventure",
            "name": "Gobber the Belch",
            "cost": 11,
            "description": "A veteran blacksmith and fighter whose craftsmanship, practical knowledge, and resilience support the team."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dangerous-beowulf",
            "knownWorldId": "known-world-magic-prehistoric-dangerous",
            "name": "Beowulf",
            "cost": 19,
            "description": "A legendary Geatish warrior of immense strength who defeats monstrous foes through courage and physical prowess."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dangerous-wiglaf",
            "knownWorldId": "known-world-magic-prehistoric-dangerous",
            "name": "Wiglaf",
            "cost": 12,
            "description": "Beowulf’s loyal kinsman and proven warrior, brave enough to stand beside him when others flee."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dangerous-king-hrothgar",
            "knownWorldId": "known-world-magic-prehistoric-dangerous",
            "name": "King Hrothgar",
            "cost": 8,
            "description": "An experienced ruler whose knowledge of Heorot’s history and political alliances can guide a traveler."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dangerous-queen-wealtheow",
            "knownWorldId": "known-world-magic-prehistoric-dangerous",
            "name": "Queen Wealtheow",
            "cost": 7,
            "description": "A perceptive queen and diplomat whose composure and influence help maintain peace in the Danish court."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dangerous-unferth",
            "knownWorldId": "known-world-magic-prehistoric-dangerous",
            "name": "Unferth",
            "cost": 9,
            "description": "A skilled Danish warrior whose knowledge of the hall and its rivalries makes him a useful, if proud, ally."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dystopian-jen",
            "knownWorldId": "known-world-magic-prehistoric-dystopian",
            "name": "Jen",
            "cost": 11,
            "description": "A Gelfling raised by the Mystics who undertakes the perilous quest to restore the Dark Crystal."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dystopian-kira",
            "knownWorldId": "known-world-magic-prehistoric-dystopian",
            "name": "Kira",
            "cost": 10,
            "description": "A resourceful Gelfling survivor with a strong connection to nature and the ability to communicate with animals."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dystopian-aughra",
            "knownWorldId": "known-world-magic-prehistoric-dystopian",
            "name": "Aughra",
            "cost": 16,
            "description": "An ancient keeper of knowledge whose understanding of Thra, the Skeksis, and the Crystal is unmatched."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dystopian-fizzgig",
            "knownWorldId": "known-world-magic-prehistoric-dystopian",
            "name": "Fizzgig",
            "cost": 8,
            "description": "Kira’s fiercely loyal companion, small but brave, with sharp senses and a willingness to defend his friends."
        },
        {
            "id": "comp-known-world-magic-prehistoric-dystopian-the-chamberlain",
            "knownWorldId": "known-world-magic-prehistoric-dystopian",
            "name": "The Chamberlain",
            "cost": 14,
            "description": "A cunning Skeksis courtier skilled in manipulation, political intrigue, and exploiting divisions among his rivals."
        },
        {
            "id": "comp-known-world-magic-prehistoric-collapse-spear",
            "knownWorldId": "known-world-magic-prehistoric-collapse",
            "name": "Spear",
            "cost": 16,
            "description": "A resourceful Neanderthal hunter whose strength, survival instincts, and ferocity make him a formidable protector."
        },
        {
            "id": "comp-known-world-magic-prehistoric-collapse-fang",
            "knownWorldId": "known-world-magic-prehistoric-collapse",
            "name": "Fang",
            "cost": 18,
            "description": "A powerful Tyrannosaurus with crushing jaws, immense strength, and fierce loyalty to her companions."
        },
        {
            "id": "comp-known-world-magic-prehistoric-collapse-mira",
            "knownWorldId": "known-world-magic-prehistoric-collapse",
            "name": "Mira",
            "cost": 10,
            "description": "A resilient survivor with practical knowledge, agility, and the determination to endure brutal conditions."
        },
        {
            "id": "comp-known-world-magic-prehistoric-collapse-kamau",
            "knownWorldId": "known-world-magic-prehistoric-collapse",
            "name": "Kamau",
            "cost": 15,
            "description": "A towering warrior and devoted father whose physical power and combat experience make him a strong defender."
        },
        {
            "id": "comp-known-world-magic-prehistoric-collapse-charles-darwin",
            "knownWorldId": "known-world-magic-prehistoric-collapse",
            "name": "Charles Darwin",
            "cost": 7,
            "description": "A curious naturalist whose scientific observation and knowledge of animal life help interpret unfamiliar creatures."
        },
        {
            "id": "comp-known-world-magic-medieval-slice-kiki",
            "knownWorldId": "known-world-magic-medieval-slice",
            "name": "Kiki",
            "cost": 9,
            "description": "A young witch whose flight magic, independence, and delivery work make her an agile scout and courier."
        },
        {
            "id": "comp-known-world-magic-medieval-slice-jiji",
            "knownWorldId": "known-world-magic-medieval-slice",
            "name": "Jiji",
            "cost": 5,
            "description": "Kiki’s sharp-witted feline companion whose caution and observations often spot trouble before others do."
        },
        {
            "id": "comp-known-world-magic-medieval-slice-osono",
            "knownWorldId": "known-world-magic-medieval-slice",
            "name": "Osono",
            "cost": 6,
            "description": "A warm-hearted baker who offers practical support, local connections, and a safe place to regroup."
        },
        {
            "id": "comp-known-world-magic-medieval-slice-tombo",
            "knownWorldId": "known-world-magic-medieval-slice",
            "name": "Tombo",
            "cost": 7,
            "description": "An enthusiastic aviation hobbyist whose mechanical curiosity and knowledge of flight complement Kiki’s magic."
        },
        {
            "id": "comp-known-world-magic-medieval-slice-ursula-artist",
            "knownWorldId": "known-world-magic-medieval-slice",
            "name": "Ursula (Artist)",
            "cost": 8,
            "description": "An independent artist who understands the wilderness and offers grounded advice when confidence falters."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-frodo-baggins",
            "knownWorldId": "known-world-magic-medieval-adventure",
            "name": "Frodo Baggins",
            "cost": 8,
            "description": "A resilient hobbit whose courage and endurance let him carry burdens that would break stronger warriors."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-aragorn",
            "knownWorldId": "known-world-magic-medieval-adventure",
            "name": "Aragorn",
            "cost": 18,
            "description": "A seasoned ranger, healer, and master swordsman with exceptional leadership and wilderness skills."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-gandalf",
            "knownWorldId": "known-world-magic-medieval-adventure",
            "name": "Gandalf",
            "cost": 20,
            "description": "A powerful wizard whose wisdom, magic, and strategic judgment can turn the tide against overwhelming evil."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-legolas",
            "knownWorldId": "known-world-magic-medieval-adventure",
            "name": "Legolas",
            "cost": 17,
            "description": "An elven archer with extraordinary eyesight, agility, and precision in ranged combat."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-gimli",
            "knownWorldId": "known-world-magic-medieval-adventure",
            "name": "Gimli",
            "cost": 16,
            "description": "A tough dwarven warrior whose strength, endurance, and mastery of the axe make him a dependable frontline fighter."
        },
        {
            "id": "comp-known-world-magic-medieval-dangerous-geralt-of-rivia",
            "knownWorldId": "known-world-magic-medieval-dangerous",
            "name": "Geralt of Rivia",
            "cost": 19,
            "description": "A mutated monster hunter with superhuman reflexes, sword mastery, alchemy, and practical combat magic."
        },
        {
            "id": "comp-known-world-magic-medieval-dangerous-yennefer-of-vengerberg",
            "knownWorldId": "known-world-magic-medieval-dangerous",
            "name": "Yennefer of Vengerberg",
            "cost": 19,
            "description": "A formidable sorceress with powerful spells, teleportation, and a sharp strategic mind."
        },
        {
            "id": "comp-known-world-magic-medieval-dangerous-ciri",
            "knownWorldId": "known-world-magic-medieval-dangerous",
            "name": "Ciri",
            "cost": 20,
            "description": "A gifted fighter with extraordinary Elder Blood abilities, including space-time travel and devastating bursts of speed."
        },
        {
            "id": "comp-known-world-magic-medieval-dangerous-jaskier",
            "knownWorldId": "known-world-magic-medieval-dangerous",
            "name": "Jaskier",
            "cost": 6,
            "description": "A charismatic bard whose social connections, storytelling, and quick tongue can open doors closed to warriors."
        },
        {
            "id": "comp-known-world-magic-medieval-dangerous-vesemir",
            "knownWorldId": "known-world-magic-medieval-dangerous",
            "name": "Vesemir",
            "cost": 17,
            "description": "An experienced witcher mentor whose monster lore, swordsmanship, and calm judgment come from decades of survival."
        },
        {
            "id": "comp-known-world-magic-medieval-dystopian-guts",
            "knownWorldId": "known-world-magic-medieval-dystopian",
            "name": "Guts",
            "cost": 20,
            "description": "A relentless swordsman of extraordinary strength and endurance who can keep fighting through seemingly impossible injuries."
        },
        {
            "id": "comp-known-world-magic-medieval-dystopian-griffith",
            "knownWorldId": "known-world-magic-medieval-dystopian",
            "name": "Griffith",
            "cost": 18,
            "description": "A brilliant commander and charismatic strategist whose ambition and leadership can move entire armies."
        },
        {
            "id": "comp-known-world-magic-medieval-dystopian-casca",
            "knownWorldId": "known-world-magic-medieval-dystopian",
            "name": "Casca",
            "cost": 15,
            "description": "An elite mercenary commander and skilled swordswoman with sharp tactical instincts."
        },
        {
            "id": "comp-known-world-magic-medieval-dystopian-puck",
            "knownWorldId": "known-world-magic-medieval-dystopian",
            "name": "Puck",
            "cost": 7,
            "description": "A small elf with healing abilities, keen senses, and an irrepressible spirit that supports allies through despair."
        },
        {
            "id": "comp-known-world-magic-medieval-dystopian-skull-knight",
            "knownWorldId": "known-world-magic-medieval-dystopian",
            "name": "Skull Knight",
            "cost": 20,
            "description": "An ancient armored warrior of immense experience who wields supernatural power against the forces of the God Hand."
        },
        {
            "id": "comp-known-world-magic-medieval-collapse-solaire-of-astora",
            "knownWorldId": "known-world-magic-medieval-collapse",
            "name": "Solaire of Astora",
            "cost": 13,
            "description": "A devoted warrior of sunlight with strong sword-and-shield skills and the ability to aid allies in battle."
        },
        {
            "id": "comp-known-world-magic-medieval-collapse-siegmeyer-of-catarina",
            "knownWorldId": "known-world-magic-medieval-collapse",
            "name": "Siegmeyer of Catarina",
            "cost": 11,
            "description": "A stouthearted knight whose heavy armor and perseverance make him a durable companion."
        },
        {
            "id": "comp-known-world-magic-medieval-collapse-sieglinde-of-catarina",
            "knownWorldId": "known-world-magic-medieval-collapse",
            "name": "Sieglinde of Catarina",
            "cost": 10,
            "description": "A determined knight who travels through Lordran in search of her father and can hold her own in battle."
        },
        {
            "id": "comp-known-world-magic-medieval-collapse-andre-of-astora",
            "knownWorldId": "known-world-magic-medieval-collapse",
            "name": "Andre of Astora",
            "cost": 8,
            "description": "A master blacksmith whose weapon upgrades and knowledge of arms are invaluable to any adventurer."
        },
        {
            "id": "comp-known-world-magic-medieval-collapse-oscar-of-astora",
            "knownWorldId": "known-world-magic-medieval-collapse",
            "name": "Oscar of Astora",
            "cost": 12,
            "description": "A noble knight whose training, equipment, and resolve make him a capable early ally in Lordran."
        },
        {
            "id": "comp-known-world-magic-industrial-slice-sophie-hatter",
            "knownWorldId": "known-world-magic-industrial-slice",
            "name": "Sophie Hatter",
            "cost": 10,
            "description": "A resilient young woman whose courage, practical wisdom, and evolving magic help steady an unpredictable household."
        },
        {
            "id": "comp-known-world-magic-industrial-slice-howl-jenkins-pendragon",
            "knownWorldId": "known-world-magic-industrial-slice",
            "name": "Howl Jenkins Pendragon",
            "cost": 19,
            "description": "A powerful wizard with formidable spells, shapeshifting, and the ability to travel between places."
        },
        {
            "id": "comp-known-world-magic-industrial-slice-calcifer",
            "knownWorldId": "known-world-magic-industrial-slice",
            "name": "Calcifer",
            "cost": 16,
            "description": "A fire demon bound to Howl’s heart whose magical flame powers the moving castle and can bargain with great leverage."
        },
        {
            "id": "comp-known-world-magic-industrial-slice-markl",
            "knownWorldId": "known-world-magic-industrial-slice",
            "name": "Markl",
            "cost": 7,
            "description": "Howl’s apprentice, skilled at disguises and household magic, with a practical understanding of the castle."
        },
        {
            "id": "comp-known-world-magic-industrial-slice-the-witch-of-the-waste",
            "knownWorldId": "known-world-magic-industrial-slice",
            "name": "The Witch of the Waste",
            "cost": 15,
            "description": "A once-formidable sorceress whose magic and knowledge of curses remain dangerous even after her power wanes."
        },
        {
            "id": "comp-known-world-magic-industrial-adventure-edward-elric",
            "knownWorldId": "known-world-magic-industrial-adventure",
            "name": "Edward Elric",
            "cost": 18,
            "description": "A brilliant State Alchemist who performs rapid transmutations without a circle and excels at improvisational combat."
        },
        {
            "id": "comp-known-world-magic-industrial-adventure-alphonse-elric",
            "knownWorldId": "known-world-magic-industrial-adventure",
            "name": "Alphonse Elric",
            "cost": 16,
            "description": "A compassionate soul bound to a powerful suit of armor, combining great strength with advanced alchemical knowledge."
        },
        {
            "id": "comp-known-world-magic-industrial-adventure-roy-mustang",
            "knownWorldId": "known-world-magic-industrial-adventure",
            "name": "Roy Mustang",
            "cost": 17,
            "description": "The Flame Alchemist, a tactical officer who can ignite the air with precise and devastating fire alchemy."
        },
        {
            "id": "comp-known-world-magic-industrial-adventure-riza-hawkeye",
            "knownWorldId": "known-world-magic-industrial-adventure",
            "name": "Riza Hawkeye",
            "cost": 14,
            "description": "An elite marksman and disciplined bodyguard whose accuracy, composure, and tactical awareness protect her allies."
        },
        {
            "id": "comp-known-world-magic-industrial-adventure-scar",
            "knownWorldId": "known-world-magic-industrial-adventure",
            "name": "Scar",
            "cost": 18,
            "description": "A formidable combatant whose alchemic deconstruction technique can destroy matter with a touch."
        },
        {
            "id": "comp-known-world-magic-industrial-dangerous-alina-starkov",
            "knownWorldId": "known-world-magic-industrial-dangerous",
            "name": "Alina Starkov",
            "cost": 17,
            "description": "The Sun Summoner whose rare light-grisha power can create blinding, destructive radiance."
        },
        {
            "id": "comp-known-world-magic-industrial-dangerous-malyen-oretsev",
            "knownWorldId": "known-world-magic-industrial-dangerous",
            "name": "Malyen Oretsev",
            "cost": 10,
            "description": "A gifted tracker and skilled rifleman whose loyalty and fieldcraft make him a reliable scout."
        },
        {
            "id": "comp-known-world-magic-industrial-dangerous-kaz-brekker",
            "knownWorldId": "known-world-magic-industrial-dangerous",
            "name": "Kaz Brekker",
            "cost": 12,
            "description": "A calculating criminal mastermind whose planning, misdirection, and underworld network make him dangerous without magic."
        },
        {
            "id": "comp-known-world-magic-industrial-dangerous-inej-ghafa",
            "knownWorldId": "known-world-magic-industrial-dangerous",
            "name": "Inej Ghafa",
            "cost": 14,
            "description": "A remarkably agile acrobat and stealth operative whose knives and observation skills make her an exceptional infiltrator."
        },
        {
            "id": "comp-known-world-magic-industrial-dangerous-jesper-fahey",
            "knownWorldId": "known-world-magic-industrial-dangerous",
            "name": "Jesper Fahey",
            "cost": 13,
            "description": "A quick-draw sharpshooter with extraordinary aim, confidence, and a talent for surviving chaotic encounters."
        },
        {
            "id": "comp-known-world-magic-industrial-dystopian-corvo-attano",
            "knownWorldId": "known-world-magic-industrial-dystopian",
            "name": "Corvo Attano",
            "cost": 19,
            "description": "A master assassin with supernatural mobility, time manipulation, possession, and exceptional swordsmanship."
        },
        {
            "id": "comp-known-world-magic-industrial-dystopian-emily-kaldwin",
            "knownWorldId": "known-world-magic-industrial-dystopian",
            "name": "Emily Kaldwin",
            "cost": 18,
            "description": "An agile ruler and assassin whose shadow-based powers and tactical intelligence make her a formidable operative."
        },
        {
            "id": "comp-known-world-magic-industrial-dystopian-daud",
            "knownWorldId": "known-world-magic-industrial-dystopian",
            "name": "Daud",
            "cost": 18,
            "description": "A veteran assassin with blink-like movement, lethal precision, and years of experience leading covert operations."
        },
        {
            "id": "comp-known-world-magic-industrial-dystopian-billie-lurk",
            "knownWorldId": "known-world-magic-industrial-dystopian",
            "name": "Billie Lurk",
            "cost": 17,
            "description": "A highly capable assassin with advanced combat training and unusual supernatural abilities."
        },
        {
            "id": "comp-known-world-magic-industrial-dystopian-samuel-beechworth",
            "knownWorldId": "known-world-magic-industrial-dystopian",
            "name": "Samuel Beechworth",
            "cost": 8,
            "description": "A loyal boatman and practical ally whose knowledge of Dunwall’s waterways enables discreet travel."
        },
        {
            "id": "comp-known-world-magic-industrial-collapse-the-hunter",
            "knownWorldId": "known-world-magic-industrial-collapse",
            "name": "The Hunter",
            "cost": 19,
            "description": "A relentless hunter trained to wield trick weapons, firearms, and blood-based techniques against nightmarish beasts."
        },
        {
            "id": "comp-known-world-magic-industrial-collapse-eileen-the-crow",
            "knownWorldId": "known-world-magic-industrial-collapse",
            "name": "Eileen the Crow",
            "cost": 16,
            "description": "A veteran hunter and skilled combatant who specializes in tracking and eliminating other hunters."
        },
        {
            "id": "comp-known-world-magic-industrial-collapse-gehrman",
            "knownWorldId": "known-world-magic-industrial-collapse",
            "name": "Gehrman",
            "cost": 18,
            "description": "The First Hunter, an experienced master of trick weapons whose speed and technique are legendary."
        },
        {
            "id": "comp-known-world-magic-industrial-collapse-lady-maria",
            "knownWorldId": "known-world-magic-industrial-collapse",
            "name": "Lady Maria",
            "cost": 19,
            "description": "An exceptionally fast and precise hunter whose mastery of the Rakuyo and blood techniques makes her deadly at close range."
        },
        {
            "id": "comp-known-world-magic-industrial-collapse-djura",
            "knownWorldId": "known-world-magic-industrial-collapse",
            "name": "Djura",
            "cost": 13,
            "description": "A seasoned hunter and marksman who knows Old Yharnam intimately and can provide insight into its dangers."
        },
        {
            "id": "comp-known-world-magic-modern-slice-samantha-stephens",
            "knownWorldId": "known-world-magic-modern-slice",
            "name": "Samantha Stephens",
            "cost": 16,
            "description": "A powerful witch whose spellcasting and quick thinking can solve everyday problems with extraordinary magic."
        },
        {
            "id": "comp-known-world-magic-modern-slice-darrin-stephens",
            "knownWorldId": "known-world-magic-modern-slice",
            "name": "Darrin Stephens",
            "cost": 5,
            "description": "A determined advertising executive whose ordinary-world perspective helps keep plans grounded."
        },
        {
            "id": "comp-known-world-magic-modern-slice-endora",
            "knownWorldId": "known-world-magic-modern-slice",
            "name": "Endora",
            "cost": 18,
            "description": "Samantha’s formidable mother, capable of potent magic and reality-bending mischief with little patience for mortals."
        },
        {
            "id": "comp-known-world-magic-modern-slice-aunt-clara",
            "knownWorldId": "known-world-magic-modern-slice",
            "name": "Aunt Clara",
            "cost": 12,
            "description": "A kind but accident-prone witch whose spells and magical knowledge can produce surprising results."
        },
        {
            "id": "comp-known-world-magic-modern-slice-larry-tate",
            "knownWorldId": "known-world-magic-modern-slice",
            "name": "Larry Tate",
            "cost": 5,
            "description": "A persuasive advertising executive whose business connections and negotiation skills can help with mundane challenges."
        },
        {
            "id": "comp-known-world-magic-modern-adventure-harry-potter",
            "knownWorldId": "known-world-magic-modern-adventure",
            "name": "Harry Potter",
            "cost": 7,
            "description": "A brave wizard and skilled defensive duelist whose experience facing dark magic gives him exceptional resolve."
        },
        {
            "id": "comp-known-world-magic-modern-adventure-hermione-granger",
            "knownWorldId": "known-world-magic-modern-adventure",
            "name": "Hermione Granger",
            "cost": 8,
            "description": "A brilliant witch whose vast knowledge, precise spellwork, and preparation solve problems others overlook."
        },
        {
            "id": "comp-known-world-magic-modern-adventure-ron-weasley",
            "knownWorldId": "known-world-magic-modern-adventure",
            "name": "Ron Weasley",
            "cost": 5,
            "description": "A loyal wizard with strong practical instincts, courage under pressure, and valuable knowledge of wizarding culture."
        },
        {
            "id": "comp-known-world-magic-modern-adventure-Luna",
            "knownWorldId": "known-world-magic-modern-adventure",
            "name": "Luna Lovegood",
            "cost": 5,
            "description": "A Quirky girl that sees all matter of things."
        },
        {
            "id": "comp-known-world-magic-modern-adventure-malfoid",
            "knownWorldId": "known-world-magic-modern-adventure",
            "name": "Malfoid or Malfoy",
            "cost": 6,
            "description": "His a Bratty rich kid that things he deserve the world and fame. malfoid? oh you can choose to... reincarnate into a world where malfoy is a girl following trends."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-yuji-itadori",
            "knownWorldId": "known-world-magic-modern-dangerous",
            "name": "Yuji Itadori",
            "cost": 17,
            "description": "An exceptionally athletic fighter with immense physical strength and growing mastery of cursed energy."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-megumi-fushiguro",
            "knownWorldId": "known-world-magic-modern-dangerous",
            "name": "Megumi Fushiguro",
            "cost": 17,
            "description": "A tactical sorcerer who summons shikigami through the Ten Shadows Technique and adapts quickly in battle."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-nobara-kugisaki",
            "knownWorldId": "known-world-magic-modern-dangerous",
            "name": "Nobara Kugisaki",
            "cost": 15,
            "description": "A fearless sorcerer whose Straw Doll Technique lets her attack targets through linked objects and cursed nails."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-satoru-gojo",
            "knownWorldId": "known-world-magic-modern-dangerous",
            "name": "Satoru Gojo",
            "cost": 20,
            "description": "The strongest modern sorcerer, wielding Limitless and the Six Eyes for overwhelming control of space and cursed energy."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-kento-nanami",
            "knownWorldId": "known-world-magic-modern-dangerous",
            "name": "Kento Nanami",
            "cost": 16,
            "description": "A disciplined Grade 1 sorcerer whose Ratio Technique creates precise weak points in an opponent’s body or structure."
        },
        {
            "id": "comp-known-world-magic-modern-dystopian-sookie-stackhouse",
            "knownWorldId": "known-world-magic-modern-dystopian",
            "name": "Sookie Stackhouse",
            "cost": 10,
            "description": "A telepathic waitress whose ability to hear thoughts provides valuable insight, though it can be difficult to control."
        },
        {
            "id": "comp-known-world-magic-modern-dystopian-bill-compton",
            "knownWorldId": "known-world-magic-modern-dystopian",
            "name": "Bill Compton",
            "cost": 16,
            "description": "A centuries-old vampire with enhanced strength, speed, senses, and experience navigating supernatural politics."
        },
        {
            "id": "comp-known-world-magic-modern-dystopian-eric-northman",
            "knownWorldId": "known-world-magic-modern-dystopian",
            "name": "Eric Northman",
            "cost": 19,
            "description": "An ancient Viking vampire whose immense physical power, speed, and ruthless strategic instincts make him formidable."
        },
        {
            "id": "comp-known-world-magic-modern-dystopian-pam-swynford-de-beaufort",
            "knownWorldId": "known-world-magic-modern-dystopian",
            "name": "Pam Swynford De Beaufort",
            "cost": 17,
            "description": "A sharp-tongued vampire with centuries of experience, formidable strength, and strong business instincts."
        },
        {
            "id": "comp-known-world-magic-modern-dystopian-lafayette-reynolds",
            "knownWorldId": "known-world-magic-modern-dystopian",
            "name": "Lafayette Reynolds",
            "cost": 8,
            "description": "A resilient, resourceful cook and medium whose connections and supernatural sensitivity help uncover hidden threats."
        },
        {
            "id": "comp-known-world-magic-modern-collapse-quentin-coldwater",
            "knownWorldId": "known-world-magic-modern-collapse",
            "name": "Quentin Coldwater",
            "cost": 14,
            "description": "A determined magician whose broad magical training and curiosity help him tackle complex enchantments."
        },
        {
            "id": "comp-known-world-magic-modern-collapse-julia-wicker",
            "knownWorldId": "known-world-magic-modern-collapse",
            "name": "Julia Wicker",
            "cost": 17,
            "description": "A gifted magician whose relentless study unlocks powerful, unconventional magic."
        },
        {
            "id": "comp-known-world-magic-modern-collapse-eliot-waugh",
            "knownWorldId": "known-world-magic-modern-collapse",
            "name": "Eliot Waugh",
            "cost": 13,
            "description": "A charismatic magician and natural leader whose social intelligence and spellcraft help unite unlikely allies."
        },
        {
            "id": "comp-known-world-magic-modern-collapse-margo-hanson",
            "knownWorldId": "known-world-magic-modern-collapse",
            "name": "Margo Hanson",
            "cost": 13,
            "description": "A sharp strategist and confident ruler whose political instincts and magical ability make her a formidable partner."
        },
        {
            "id": "comp-known-world-magic-modern-collapse-penny-adiyodi",
            "knownWorldId": "known-world-magic-modern-collapse",
            "name": "Penny Adiyodi",
            "cost": 16,
            "description": "A powerful traveler capable of moving between worlds, with strong magical senses and a direct approach to danger."
        },
        {
            "id": "comp-known-world-magic-near-future-slice-mikoto-misaka",
            "knownWorldId": "known-world-magic-near-future-slice",
            "name": "Mikoto Misaka",
            "cost": 18,
            "description": "Academy City’s Railgun, an Electromaster who controls electricity and launches metal projectiles at extreme speed."
        },
        {
            "id": "comp-known-world-magic-near-future-slice-kuroko-shirai",
            "knownWorldId": "known-world-magic-near-future-slice",
            "name": "Kuroko Shirai",
            "cost": 15,
            "description": "A skilled Teleporter who can move herself and objects across space with precision in combat."
        },
        {
            "id": "comp-known-world-magic-near-future-slice-kazari-uiharu",
            "knownWorldId": "known-world-magic-near-future-slice",
            "name": "Kazari Uiharu",
            "cost": 8,
            "description": "A capable information specialist whose computer skills and analytical work support investigations."
        },
        {
            "id": "comp-known-world-magic-near-future-slice-ruiko-saten",
            "knownWorldId": "known-world-magic-near-future-slice",
            "name": "Ruiko Saten",
            "cost": 7,
            "description": "An energetic and observant student whose social network and curiosity often uncover important leads."
        },
        {
            "id": "comp-known-world-magic-near-future-slice-mitsuko-kongou",
            "knownWorldId": "known-world-magic-near-future-slice",
            "name": "Mitsuko Kongou",
            "cost": 13,
            "description": "A Level 4 Aerokinetic who manipulates air currents for powerful attacks and agile movement."
        },
        {
            "id": "comp-known-world-magic-near-future-adventure-cloud-strife",
            "knownWorldId": "known-world-magic-near-future-adventure",
            "name": "Cloud Strife",
            "cost": 18,
            "description": "An elite swordsman with extraordinary physical ability, combat training, and powerful Limit Break techniques."
        },
        {
            "id": "comp-known-world-magic-near-future-adventure-tifa-lockhart",
            "knownWorldId": "known-world-magic-near-future-adventure",
            "name": "Tifa Lockhart",
            "cost": 17,
            "description": "A master martial artist whose speed, strength, and disciplined hand-to-hand combat overwhelm close-range opponents."
        },
        {
            "id": "comp-known-world-magic-near-future-adventure-aerith-gainsborough",
            "knownWorldId": "known-world-magic-near-future-adventure",
            "name": "Aerith Gainsborough",
            "cost": 16,
            "description": "A gifted Cetra with powerful restorative magic, spiritual insight, and exceptional support abilities."
        },
        {
            "id": "comp-known-world-magic-near-future-adventure-barret-wallace",
            "knownWorldId": "known-world-magic-near-future-adventure",
            "name": "Barret Wallace",
            "cost": 15,
            "description": "A determined resistance leader whose arm-mounted gun and battlefield grit provide heavy ranged firepower."
        },
        {
            "id": "comp-known-world-magic-near-future-adventure-yuffie-kisaragi",
            "knownWorldId": "known-world-magic-near-future-adventure",
            "name": "Yuffie Kisaragi",
            "cost": 14,
            "description": "A nimble ninja and skilled materia hunter who excels at throwing weapons, infiltration, and fast attacks."
        },
        {
            "id": "comp-known-world-magic-near-future-dangerous-ken-kaneki",
            "knownWorldId": "known-world-magic-near-future-dangerous",
            "name": "Ken Kaneki",
            "cost": 19,
            "description": "A powerful half-ghoul whose regenerative kagune, heightened senses, and adaptability make him a dangerous fighter."
        },
        {
            "id": "comp-known-world-magic-near-future-dangerous-touka-kirishima",
            "knownWorldId": "known-world-magic-near-future-dangerous",
            "name": "Touka Kirishima",
            "cost": 16,
            "description": "A fast and fierce ghoul whose ukaku kagune grants high mobility and devastating ranged attacks."
        },
        {
            "id": "comp-known-world-magic-near-future-dangerous-hideyoshi-nagachika",
            "knownWorldId": "known-world-magic-near-future-dangerous",
            "name": "Hideyoshi Nagachika",
            "cost": 7,
            "description": "A perceptive investigator and loyal friend whose people skills and ability to connect clues support the team."
        },
        {
            "id": "comp-known-world-magic-near-future-dangerous-koutarou-amon",
            "knownWorldId": "known-world-magic-near-future-dangerous",
            "name": "Koutarou Amon",
            "cost": 15,
            "description": "A disciplined investigator trained to fight ghouls with quinque weapons and strong close-combat technique."
        },
        {
            "id": "comp-known-world-magic-near-future-dangerous-juuzou-suzuya",
            "knownWorldId": "known-world-magic-near-future-dangerous",
            "name": "Juuzou Suzuya",
            "cost": 17,
            "description": "An unpredictable, exceptionally agile investigator whose acrobatics and weapon skill make him lethal in close combat."
        },
        {
            "id": "comp-known-world-magic-near-future-dystopian-monika-schafer",
            "knownWorldId": "known-world-magic-near-future-dystopian",
            "name": "Monika Schäfer",
            "cost": 12,
            "description": "A veteran shadowrunner and team leader whose experience, planning, and street contacts keep dangerous jobs organized."
        },
        {
            "id": "comp-known-world-magic-near-future-dystopian-eiger",
            "knownWorldId": "known-world-magic-near-future-dystopian",
            "name": "Eiger",
            "cost": 15,
            "description": "A former military troll and expert sniper whose heavy weapons training makes her a powerful combat specialist."
        },
        {
            "id": "comp-known-world-magic-near-future-dystopian-glory",
            "knownWorldId": "known-world-magic-near-future-dystopian",
            "name": "Glory",
            "cost": 14,
            "description": "A cybernetically enhanced former street samurai with lethal close-combat skills and a guarded but loyal nature."
        },
        {
            "id": "comp-known-world-magic-near-future-dystopian-dietrich",
            "knownWorldId": "known-world-magic-near-future-dystopian",
            "name": "Dietrich",
            "cost": 13,
            "description": "A charismatic shaman who channels powerful spirits and uses magic to support the team."
        },
        {
            "id": "comp-known-world-magic-near-future-dystopian-blitz",
            "knownWorldId": "known-world-magic-near-future-dystopian",
            "name": "Blitz",
            "cost": 11,
            "description": "A talented decker whose hacking and matrix skills bypass security systems and uncover digital secrets."
        },
        {
            "id": "comp-known-world-magic-near-future-collapse-nahobino",
            "knownWorldId": "known-world-magic-near-future-collapse",
            "name": "Nahobino",
            "cost": 20,
            "description": "A human-demon fusion with extraordinary strength, command of essences, and the ability to wield diverse elemental skills."
        },
        {
            "id": "comp-known-world-magic-near-future-collapse-tao-isonokami",
            "knownWorldId": "known-world-magic-near-future-collapse",
            "name": "Tao Isonokami",
            "cost": 16,
            "description": "A compassionate student whose connection to the supernatural grants powerful healing and support abilities."
        },
        {
            "id": "comp-known-world-magic-near-future-collapse-yuzuru-atsuta",
            "knownWorldId": "known-world-magic-near-future-collapse",
            "name": "Yuzuru Atsuta",
            "cost": 13,
            "description": "A determined young man who fights with discipline and forms a pact with the demon Hayataro."
        },
        {
            "id": "comp-known-world-magic-near-future-collapse-miyazu-atsuta",
            "knownWorldId": "known-world-magic-near-future-collapse",
            "name": "Miyazu Atsuta",
            "cost": 8,
            "description": "A quiet student with a sensitive connection to the supernatural and knowledge of the forces threatening Tokyo."
        },
        {
            "id": "comp-known-world-magic-near-future-collapse-abdiel",
            "knownWorldId": "known-world-magic-near-future-collapse",
            "name": "Abdiel",
            "cost": 19,
            "description": "A mighty angelic commander whose overwhelming holy power and strict resolve make her a formidable opponent or ally."
        },
        {
            "id": "comp-known-world-magic-far-future-slice-akari-mizunashi",
            "knownWorldId": "known-world-magic-far-future-slice",
            "name": "Akari Mizunashi",
            "cost": 7,
            "description": "An optimistic gondolier whose kindness, curiosity, and steady rowing make every journey welcoming."
        },
        {
            "id": "comp-known-world-magic-far-future-slice-aika-s-granzchesta",
            "knownWorldId": "known-world-magic-far-future-slice",
            "name": "Aika S. Granzchesta",
            "cost": 8,
            "description": "A skilled trainee gondolier with strong determination, practical instincts, and a competitive streak."
        },
        {
            "id": "comp-known-world-magic-far-future-slice-alice-carroll",
            "knownWorldId": "known-world-magic-far-future-slice",
            "name": "Alice Carroll",
            "cost": 8,
            "description": "A remarkably talented young gondolier whose precise technique and quiet focus promise exceptional skill."
        },
        {
            "id": "comp-known-world-magic-far-future-slice-alicia-florence",
            "knownWorldId": "known-world-magic-far-future-slice",
            "name": "Alicia Florence",
            "cost": 10,
            "description": "An accomplished Prima gondolier whose grace, experience, and calm judgment make her a reassuring guide."
        },
        {
            "id": "comp-known-world-magic-far-future-slice-athena-glory",
            "knownWorldId": "known-world-magic-far-future-slice",
            "name": "Athena Glory",
            "cost": 9,
            "description": "A gifted Prima gondolier and opera singer whose unusual warmth and talent lift the spirits of her companions."
        },
        {
            "id": "comp-known-world-magic-far-future-adventure-jim-hawkins",
            "knownWorldId": "known-world-magic-far-future-adventure",
            "name": "Jim Hawkins",
            "cost": 12,
            "description": "A daring young adventurer and skilled solar-surfer whose courage and quick reflexes help him navigate danger."
        },
        {
            "id": "comp-known-world-magic-far-future-adventure-john-silver",
            "knownWorldId": "known-world-magic-far-future-adventure",
            "name": "John Silver",
            "cost": 15,
            "description": "A seasoned spacefaring pirate and resourceful tactician whose mechanical expertise and leadership are formidable."
        },
        {
            "id": "comp-known-world-magic-far-future-adventure-captain-amelia",
            "knownWorldId": "known-world-magic-far-future-adventure",
            "name": "Captain Amelia",
            "cost": 16,
            "description": "A disciplined starship captain with sharp instincts, excellent marksmanship, and commanding presence."
        },
        {
            "id": "comp-known-world-magic-far-future-adventure-dr-delbert-doppler",
            "knownWorldId": "known-world-magic-far-future-adventure",
            "name": "Dr. Delbert Doppler",
            "cost": 8,
            "description": "A knowledgeable astronomer and scholar whose research and scientific equipment help solve difficult problems."
        },
        {
            "id": "comp-known-world-magic-far-future-adventure-b-e-n",
            "knownWorldId": "known-world-magic-far-future-adventure",
            "name": "B.E.N.",
            "cost": 9,
            "description": "An eccentric robot with broad navigational knowledge and unpredictable memory gaps that can still reveal useful information."
        },
        {
            "id": "comp-known-world-magic-far-future-dangerous-luke-skywalker",
            "knownWorldId": "known-world-magic-far-future-dangerous",
            "name": "Luke Skywalker",
            "cost": 19,
            "description": "A powerful Jedi whose lightsaber skill, Force abilities, and compassion make him a legendary ally."
        },
        {
            "id": "comp-known-world-magic-far-future-dangerous-leia-organa",
            "knownWorldId": "known-world-magic-far-future-dangerous",
            "name": "Leia Organa",
            "cost": 15,
            "description": "A determined leader, diplomat, and resistance strategist with blaster proficiency and exceptional courage."
        },
        {
            "id": "comp-known-world-magic-far-future-dangerous-han-solo",
            "knownWorldId": "known-world-magic-far-future-dangerous",
            "name": "Han Solo",
            "cost": 13,
            "description": "A daring pilot and quick-draw smuggler whose improvisation and Millennium Falcon expertise get the team through trouble."
        },
        {
            "id": "comp-known-world-magic-far-future-dangerous-obi-wan-kenobi",
            "knownWorldId": "known-world-magic-far-future-dangerous",
            "name": "Obi-Wan Kenobi",
            "cost": 19,
            "description": "A wise Jedi Master with refined lightsaber technique, deep Force knowledge, and calm tactical judgment."
        },
        {
            "id": "comp-known-world-magic-far-future-dangerous-chewbacca",
            "knownWorldId": "known-world-magic-far-future-dangerous",
            "name": "Chewbacca",
            "cost": 14,
            "description": "A powerful Wookiee warrior and skilled mechanic whose strength, loyalty, and bowcaster make him invaluable."
        },
        {
            "id": "comp-known-world-magic-far-future-dystopian-paul-atreides",
            "knownWorldId": "known-world-magic-far-future-dystopian",
            "name": "Paul Atreides",
            "cost": 20,
            "description": "A trained fighter with prescient abilities, political insight, and command of the Fremen that can reshape empires."
        },
        {
            "id": "comp-known-world-magic-far-future-dystopian-chani",
            "knownWorldId": "known-world-magic-far-future-dystopian",
            "name": "Chani",
            "cost": 15,
            "description": "A formidable Fremen warrior and survivalist whose desert knowledge, combat skill, and loyalty are exceptional."
        },
        {
            "id": "comp-known-world-magic-far-future-dystopian-lady-jessica",
            "knownWorldId": "known-world-magic-far-future-dystopian",
            "name": "Lady Jessica",
            "cost": 18,
            "description": "A Bene Gesserit adept with extraordinary body control, combat training, political acumen, and voice command."
        },
        {
            "id": "comp-known-world-magic-far-future-dystopian-duncan-idaho",
            "knownWorldId": "known-world-magic-far-future-dystopian",
            "name": "Duncan Idaho",
            "cost": 17,
            "description": "An elite swordmaster whose loyalty, speed, and battlefield experience make him one of House Atreides’ greatest fighters."
        },
        {
            "id": "comp-known-world-magic-far-future-dystopian-stilgar",
            "knownWorldId": "known-world-magic-far-future-dystopian",
            "name": "Stilgar",
            "cost": 16,
            "description": "A respected Fremen naib whose desert survival expertise, leadership, and fighting skill command deep loyalty."
        },
        {
            "id": "comp-known-world-magic-far-future-collapse-ciaphas-cain",
            "knownWorldId": "known-world-magic-far-future-collapse",
            "name": "Ciaphas Cain",
            "cost": 15,
            "description": "A surprisingly capable commissar whose survival instincts, swordsmanship, and leadership repeatedly carry him through impossible battles."
        },
        {
            "id": "comp-known-world-magic-far-future-collapse-gregor-eisenhorn",
            "knownWorldId": "known-world-magic-far-future-collapse",
            "name": "Gregor Eisenhorn",
            "cost": 18,
            "description": "A formidable Inquisitor skilled in investigation, forbidden lore, psychic threats, and ruthless strategic action."
        },
        {
            "id": "comp-known-world-magic-far-future-collapse-ibram-gaunt",
            "knownWorldId": "known-world-magic-far-future-collapse",
            "name": "Ibram Gaunt",
            "cost": 16,
            "description": "A seasoned Imperial Guard commander whose tactical judgment and personal courage inspire the Tanith First."
        },
        {
            "id": "comp-known-world-magic-far-future-collapse-sebastian-yarrick",
            "knownWorldId": "known-world-magic-far-future-collapse",
            "name": "Sebastian Yarrick",
            "cost": 17,
            "description": "A legendary Imperial hero and commander whose iron will and battlefield experience make him a symbol of resistance."
        },
        {
            "id": "comp-known-world-magic-far-future-collapse-roboute-guilliman",
            "knownWorldId": "known-world-magic-far-future-collapse",
            "name": "Roboute Guilliman",
            "cost": 20,
            "description": "A Primarch of extraordinary intellect, strength, and strategic brilliance who can command vast Imperial forces."
        },
        {
            "id": "comp-known-world-super-prehistoric-slice-captain-caveman",
            "knownWorldId": "known-world-super-prehistoric-slice",
            "name": "Captain Caveman",
            "cost": 12,
            "description": "A super-strong prehistoric hero with a club, flight, and a surprising range of tools hidden in his body hair."
        },
        {
            "id": "comp-known-world-super-prehistoric-slice-brenda-chance",
            "knownWorldId": "known-world-super-prehistoric-slice",
            "name": "Brenda Chance",
            "cost": 6,
            "description": "A cautious but determined Teen Angel whose observations help the group piece together strange mysteries."
        },
        {
            "id": "comp-known-world-super-prehistoric-slice-dee-dee-skyes",
            "knownWorldId": "known-world-super-prehistoric-slice",
            "name": "Dee Dee Skyes",
            "cost": 8,
            "description": "An intelligent and capable investigator whose curiosity and quick thinking help solve the team’s cases."
        },
        {
            "id": "comp-known-world-super-prehistoric-slice-taffy-dare",
            "knownWorldId": "known-world-super-prehistoric-slice",
            "name": "Taffy Dare",
            "cost": 8,
            "description": "A clever planner whose energetic schemes and confidence often help trap the culprit."
        },
        {
            "id": "comp-known-world-super-prehistoric-slice-jessabelle",
            "knownWorldId": "known-world-super-prehistoric-slice",
            "name": "Jessabelle",
            "cost": 7,
            "description": "A recurring mystery-world character who brings local knowledge and unusual insight into the cases the Teen Angels encounter."
        },
        {
            "id": "comp-known-world-super-prehistoric-adventure-sersi",
            "knownWorldId": "known-world-super-prehistoric-adventure",
            "name": "Sersi",
            "cost": 17,
            "description": "An Eternal with matter-transmutation powers who can reshape objects and environments with a touch."
        },
        {
            "id": "comp-known-world-super-prehistoric-adventure-ikaris",
            "knownWorldId": "known-world-super-prehistoric-adventure",
            "name": "Ikaris",
            "cost": 19,
            "description": "An immensely strong Eternal who flies at high speed and projects powerful cosmic energy beams."
        },
        {
            "id": "comp-known-world-super-prehistoric-adventure-kingo",
            "knownWorldId": "known-world-super-prehistoric-adventure",
            "name": "Kingo",
            "cost": 15,
            "description": "An Eternal swordsman and energy projector whose centuries of experience and showmanship conceal real combat skill."
        },
        {
            "id": "comp-known-world-super-prehistoric-adventure-thena",
            "knownWorldId": "known-world-super-prehistoric-adventure",
            "name": "Thena",
            "cost": 19,
            "description": "An elite Eternal warrior with centuries of weapon mastery and the ability to manifest powerful cosmic arms."
        },
        {
            "id": "comp-known-world-super-prehistoric-adventure-phastos",
            "knownWorldId": "known-world-super-prehistoric-adventure",
            "name": "Phastos",
            "cost": 16,
            "description": "A brilliant Eternal inventor whose advanced technology and battlefield engineering can change the odds of a fight."
        },
        {
            "id": "comp-known-world-super-prehistoric-dangerous-phoenix-firehair",
            "knownWorldId": "known-world-super-prehistoric-dangerous",
            "name": "Phoenix (Firehair)",
            "cost": 20,
            "description": "The earliest known human host of the Phoenix Force, wielding cosmic fire and immense destructive potential."
        },
        {
            "id": "comp-known-world-super-prehistoric-dangerous-odin",
            "knownWorldId": "known-world-super-prehistoric-dangerous",
            "name": "Odin",
            "cost": 20,
            "description": "The ancient All-Father of Asgard, possessing immense godly power, combat experience, and command of Asgardian forces."
        },
        {
            "id": "comp-known-world-super-prehistoric-dangerous-agamotto",
            "knownWorldId": "known-world-super-prehistoric-dangerous",
            "name": "Agamotto",
            "cost": 19,
            "description": "The first Sorcerer Supreme, a master of primordial magic and one of Earth’s most powerful mystics."
        },
        {
            "id": "comp-known-world-super-prehistoric-dangerous-ghost-rider-ghost",
            "knownWorldId": "known-world-super-prehistoric-dangerous",
            "name": "Ghost Rider (Ghost)",
            "cost": 18,
            "description": "An early human possessed by a Spirit of Vengeance, riding a flaming mammoth and wielding supernatural power."
        },
        {
            "id": "comp-known-world-super-prehistoric-dangerous-iron-fist-fan-fei",
            "knownWorldId": "known-world-super-prehistoric-dangerous",
            "name": "Iron Fist (Fan Fei)",
            "cost": 17,
            "description": "A banished warrior of K’un-Lun who channels the power of the Iron Fist through disciplined martial arts."
        },
        {
            "id": "comp-known-world-super-prehistoric-dystopian-teth-adam",
            "knownWorldId": "known-world-super-prehistoric-dystopian",
            "name": "Teth-Adam",
            "cost": 20,
            "description": "Kahndaq’s champion, empowered by the wizard Shazam with immense strength, speed, flight, and magical lightning."
        },
        {
            "id": "comp-known-world-super-prehistoric-dystopian-ahk-ton",
            "knownWorldId": "known-world-super-prehistoric-dystopian",
            "name": "Ahk-Ton",
            "cost": 13,
            "description": "An ancient alchemist-priest who wielded the Orb of Ra and used its power to conquer and devastate Kahndaq."
        },
        {
            "id": "comp-known-world-super-prehistoric-dystopian-shiruta",
            "knownWorldId": "known-world-super-prehistoric-dystopian",
            "name": "Shiruta",
            "cost": 6,
            "description": "Teth-Adam’s wife, remembered as a beloved queen whose loss shaped the course of Kahndaq’s history."
        },
        {
            "id": "comp-known-world-super-prehistoric-dystopian-hurut",
            "knownWorldId": "known-world-super-prehistoric-dystopian",
            "name": "Hurut",
            "cost": 10,
            "description": "Teth-Adam’s son, a courageous figure whose fate is central to the tragedy of the ancient royal family."
        },
        {
            "id": "comp-known-world-super-prehistoric-dystopian-the-wizard-shazam",
            "knownWorldId": "known-world-super-prehistoric-dystopian",
            "name": "The Wizard Shazam",
            "cost": 20,
            "description": "An ancient guardian of magic who grants champions extraordinary power and commands vast mystical knowledge."
        },
        {
            "id": "comp-known-world-super-prehistoric-collapse-eren-yeager",
            "knownWorldId": "known-world-super-prehistoric-collapse",
            "name": "Eren Yeager",
            "cost": 20,
            "description": "A fierce fighter whose Titan powers and relentless determination give him overwhelming destructive potential."
        },
        {
            "id": "comp-known-world-super-prehistoric-collapse-mikasa-ackerman",
            "knownWorldId": "known-world-super-prehistoric-collapse",
            "name": "Mikasa Ackerman",
            "cost": 18,
            "description": "An elite soldier with extraordinary strength, speed, and precision using vertical maneuvering equipment."
        },
        {
            "id": "comp-known-world-super-prehistoric-collapse-armin-arlert",
            "knownWorldId": "known-world-super-prehistoric-collapse",
            "name": "Armin Arlert",
            "cost": 14,
            "description": "A brilliant strategist whose careful analysis and courage repeatedly uncover paths to victory."
        },
        {
            "id": "comp-known-world-super-prehistoric-collapse-levi-ackerman",
            "knownWorldId": "known-world-super-prehistoric-collapse",
            "name": "Levi Ackerman",
            "cost": 20,
            "description": "Humanity’s strongest soldier, renowned for unmatched speed, precision, and lethal skill against Titans."
        },
        {
            "id": "comp-known-world-super-prehistoric-collapse-erwin-smith",
            "knownWorldId": "known-world-super-prehistoric-collapse",
            "name": "Erwin Smith",
            "cost": 16,
            "description": "A visionary commander whose strategic planning and ability to inspire troops can change the course of a war."
        },
        {
            "id": "comp-known-world-super-medieval-slice-bojji",
            "knownWorldId": "known-world-super-medieval-slice",
            "name": "Bojji",
            "cost": 13,
            "description": "A small but extraordinarily agile prince whose speed, precision, and courage let him defeat much stronger foes."
        },
        {
            "id": "comp-known-world-super-medieval-slice-kage",
            "knownWorldId": "known-world-super-medieval-slice",
            "name": "Kage",
            "cost": 8,
            "description": "A loyal Shadow Clan survivor who excels at stealth, scouting, and supporting Bojji through danger."
        },
        {
            "id": "comp-known-world-super-medieval-slice-queen-hiling",
            "knownWorldId": "known-world-super-medieval-slice",
            "name": "Queen Hiling",
            "cost": 12,
            "description": "A devoted ruler with powerful healing magic and fierce determination to protect her family."
        },
        {
            "id": "comp-known-world-super-medieval-slice-domas",
            "knownWorldId": "known-world-super-medieval-slice",
            "name": "Domas",
            "cost": 13,
            "description": "A highly trained swordsman whose strength and formal combat skill make him a formidable knight."
        },
        {
            "id": "comp-known-world-super-medieval-slice-despa",
            "knownWorldId": "known-world-super-medieval-slice",
            "name": "Despa",
            "cost": 10,
            "description": "A clever mentor whose unconventional training develops hidden talent through observation and discipline."
        },
        {
            "id": "comp-super-medieval-adventure-aang",
            "knownWorldId": "known-world-super-medieval-adventure",
            "name": "Aang",
            "cost": 12,
            "description": "The compassionate young Avatar who can bend all four elements and enter the Avatar State."
        },
        {
            "id": "comp-super-medieval-adventure-katara",
            "knownWorldId": "known-world-super-medieval-adventure",
            "name": "Katara",
            "cost": 10,
            "description": "A gifted waterbender and healer whose empathy and determination keep the group together."
        },
        {
            "id": "comp-super-medieval-adventure-sokka",
            "knownWorldId": "known-world-super-medieval-adventure",
            "name": "Sokka",
            "cost": 7,
            "description": "A resourceful strategist and weapons fighter who solves problems without bending."
        },
        {
            "id": "comp-super-medieval-adventure-toph-beifong",
            "knownWorldId": "known-world-super-medieval-adventure",
            "name": "Toph Beifong",
            "cost": 13,
            "description": "A formidable earthbender who invents metalbending and senses movement through the ground."
        },
        {
            "id": "comp-super-medieval-adventure-zuko",
            "knownWorldId": "known-world-super-medieval-adventure",
            "name": "Zuko",
            "cost": 12,
            "description": "A disciplined firebender whose hard-won growth makes him a tenacious ally."
        },
        {
            "id": "comp-super-medieval-dangerous-clare",
            "knownWorldId": "known-world-super-medieval-dangerous",
            "name": "Clare",
            "cost": 15,
            "description": "A determined Claymore whose precision, resilience and awakened potential make her a dangerous Yoma hunter."
        },
        {
            "id": "comp-super-medieval-dangerous-teresa",
            "knownWorldId": "known-world-super-medieval-dangerous",
            "name": "Teresa",
            "cost": 19,
            "description": "The legendary former No. 1 whose overwhelming yoki control earned her the title Teresa of the Faint Smile."
        },
        {
            "id": "comp-super-medieval-dangerous-miria",
            "knownWorldId": "known-world-super-medieval-dangerous",
            "name": "Miria",
            "cost": 15,
            "description": "A brilliant battlefield leader whose quicksilver speed and tactical sense make her an exceptional commander."
        },
        {
            "id": "comp-super-medieval-dangerous-deneve",
            "knownWorldId": "known-world-super-medieval-dangerous",
            "name": "Deneve",
            "cost": 12,
            "description": "A resilient warrior with powerful regeneration and a practical, protective nature."
        },
        {
            "id": "comp-super-medieval-dangerous-helen",
            "knownWorldId": "known-world-super-medieval-dangerous",
            "name": "Helen",
            "cost": 12,
            "description": "A fast, flexible Claymore who uses her elongated limbs and bold instincts in battle."
        },
        {
            "id": "comp-super-medieval-dystopian-akame",
            "knownWorldId": "known-world-super-medieval-dystopian",
            "name": "Akame",
            "cost": 17,
            "description": "Night Raid’s lethal swordswoman, whose Murasame can deliver a fatal curse with a single cut."
        },
        {
            "id": "comp-super-medieval-dystopian-tatsumi",
            "knownWorldId": "known-world-super-medieval-dystopian",
            "name": "Tatsumi",
            "cost": 15,
            "description": "A courageous young fighter whose Incursio armor grants immense strength, speed and protection."
        },
        {
            "id": "comp-super-medieval-dystopian-leone",
            "knownWorldId": "known-world-super-medieval-dystopian",
            "name": "Leone",
            "cost": 13,
            "description": "A fearless close-range brawler with enhanced strength, senses and regeneration from Lionelle."
        },
        {
            "id": "comp-super-medieval-dystopian-mine",
            "knownWorldId": "known-world-super-medieval-dystopian",
            "name": "Mine",
            "cost": 12,
            "description": "A sharp-shooting sniper whose Pumpkin Teigu grows stronger as danger increases."
        },
        {
            "id": "comp-super-medieval-dystopian-najenda",
            "knownWorldId": "known-world-super-medieval-dystopian",
            "name": "Najenda",
            "cost": 13,
            "description": "Night Raid’s calculating commander, valued for strategic judgment and her Imperial Arms partner Susanoo."
        },
        {
            "id": "comp-super-medieval-collapse-trevor-belmont",
            "knownWorldId": "known-world-super-medieval-collapse",
            "name": "Trevor Belmont",
            "cost": 14,
            "description": "A hardened monster hunter from the Belmont clan, skilled with the Vampire Killer and an arsenal of tools."
        },
        {
            "id": "comp-super-medieval-collapse-sypha-belnades",
            "knownWorldId": "known-world-super-medieval-collapse",
            "name": "Sypha Belnades",
            "cost": 15,
            "description": "A powerful Speaker magician who commands elemental spells with precision and creativity."
        },
        {
            "id": "comp-super-medieval-collapse-alucard",
            "knownWorldId": "known-world-super-medieval-collapse",
            "name": "Alucard",
            "cost": 18,
            "description": "Dracula’s dhampir son, combining superhuman speed, swordsmanship, magic and shapeshifting."
        },
        {
            "id": "comp-super-medieval-collapse-isaac",
            "knownWorldId": "known-world-super-medieval-collapse",
            "name": "Isaac",
            "cost": 14,
            "description": "A disciplined Forgemaster who creates and commands night creatures through infernal craft."
        },
        {
            "id": "comp-super-medieval-collapse-hector",
            "knownWorldId": "known-world-super-medieval-collapse",
            "name": "Hector",
            "cost": 12,
            "description": "A gifted but conflicted Forgemaster whose ability to raise night creatures makes him valuable beyond combat."
        },
        {
            "id": "comp-super-industrial-slice-adele-blanc-sec",
            "knownWorldId": "known-world-super-industrial-slice",
            "name": "Adèle Blanc-Sec",
            "cost": 6,
            "description": "A fearless journalist and adventurer who pursues bizarre mysteries with persistence and sharp instincts."
        },
        {
            "id": "comp-super-industrial-slice-professor-esperandieu",
            "knownWorldId": "known-world-super-industrial-slice",
            "name": "Professor Espérandieu",
            "cost": 7,
            "description": "The eccentric scientist whose experiments unleash extraordinary events in Paris."
        },
        {
            "id": "comp-super-industrial-slice-justin-de-saint-hubert",
            "knownWorldId": "known-world-super-industrial-slice",
            "name": "Justin de Saint-Hubert",
            "cost": 6,
            "description": "A determined investigator whose work intersects with Adèle’s extraordinary cases."
        },
        {
            "id": "comp-super-industrial-slice-caponi",
            "knownWorldId": "known-world-super-industrial-slice",
            "name": "Caponi",
            "cost": 6,
            "description": "A Parisian police inspector who brings official authority and street-level investigation to strange cases."
        },
        {
            "id": "comp-super-industrial-slice-zborowski",
            "knownWorldId": "known-world-super-industrial-slice",
            "name": "Zborowski",
            "cost": 5,
            "description": "A recurring figure in Adèle’s unusual circle, useful for navigating the period’s social and scientific worlds."
        },
        {
            "id": "comp-super-industrial-adventure-mina-harker",
            "knownWorldId": "known-world-super-industrial-adventure",
            "name": "Mina Harker",
            "cost": 9,
            "description": "A perceptive organizer with exceptional composure who becomes the League’s moral and strategic center."
        },
        {
            "id": "comp-super-industrial-adventure-allan-quatermain",
            "knownWorldId": "known-world-super-industrial-adventure",
            "name": "Allan Quatermain",
            "cost": 11,
            "description": "A veteran adventurer and master marksman whose experience makes him a dependable field leader."
        },
        {
            "id": "comp-super-industrial-adventure-captain-nemo",
            "knownWorldId": "known-world-super-industrial-adventure",
            "name": "Captain Nemo",
            "cost": 15,
            "description": "A brilliant inventor and formidable commander whose Nautilus gives the League unmatched mobility."
        },
        {
            "id": "comp-super-industrial-adventure-dr-henry-jekyll",
            "knownWorldId": "known-world-super-industrial-adventure",
            "name": "Dr. Henry Jekyll",
            "cost": 12,
            "description": "A gifted physician whose transformation into Edward Hyde grants terrifying physical power."
        },
        {
            "id": "comp-super-industrial-adventure-hawley-griffin",
            "knownWorldId": "known-world-super-industrial-adventure",
            "name": "Hawley Griffin",
            "cost": 10,
            "description": "The invisible scientist whose stealth and infiltration skills make him a dangerous, if unreliable, ally."
        },
        {
            "id": "comp-super-industrial-dangerous-jonathan-joestar",
            "knownWorldId": "known-world-super-industrial-dangerous",
            "name": "Jonathan Joestar",
            "cost": 12,
            "description": "A noble gentleman fighter trained in Hamon, with exceptional courage and physical strength."
        },
        {
            "id": "comp-super-industrial-dangerous-robert-e-o-speedwagon",
            "knownWorldId": "known-world-super-industrial-dangerous",
            "name": "Robert E. O. Speedwagon",
            "cost": 6,
            "description": "A loyal ally and capable street fighter whose wealth and intelligence support the Joestar family."
        },
        {
            "id": "comp-super-industrial-dangerous-will-anthonio-zeppeli",
            "knownWorldId": "known-world-super-industrial-dangerous",
            "name": "Will Anthonio Zeppeli",
            "cost": 13,
            "description": "A Hamon master who teaches Jonathan disciplined energy control and combat technique."
        },
        {
            "id": "comp-super-industrial-dangerous-joseph-joestar",
            "knownWorldId": "known-world-super-industrial-dangerous",
            "name": "Joseph Joestar",
            "cost": 15,
            "description": "A clever Hamon user who wins through improvisation, misdirection and daring battle tactics."
        },
        {
            "id": "comp-super-industrial-dangerous-caesar-anthonio-zeppeli",
            "knownWorldId": "known-world-super-industrial-dangerous",
            "name": "Caesar Anthonio Zeppeli",
            "cost": 13,
            "description": "A skilled Hamon user who channels energy through soap bubbles for precise ranged attacks."
        },
        {
            "id": "comp-super-industrial-dystopian-vin",
            "knownWorldId": "known-world-super-industrial-dystopian",
            "name": "Vin",
            "cost": 16,
            "description": "A remarkably powerful Mistborn who can burn all eight basic metals and push her abilities to extraordinary levels."
        },
        {
            "id": "comp-super-industrial-dystopian-kelsier",
            "knownWorldId": "known-world-super-industrial-dystopian",
            "name": "Kelsier",
            "cost": 15,
            "description": "The charismatic Survivor who combines Mistborn talents with audacious planning and leadership."
        },
        {
            "id": "comp-super-industrial-dystopian-sazed",
            "knownWorldId": "known-world-super-industrial-dystopian",
            "name": "Sazed",
            "cost": 13,
            "description": "A thoughtful Keeper who preserves vast stores of knowledge and later gains extraordinary Feruchemical potential."
        },
        {
            "id": "comp-super-industrial-dystopian-elend-venture",
            "knownWorldId": "known-world-super-industrial-dystopian",
            "name": "Elend Venture",
            "cost": 7,
            "description": "An idealistic reformer and capable leader whose political judgment can change the fate of nations."
        },
        {
            "id": "comp-super-industrial-dystopian-marsh",
            "knownWorldId": "known-world-super-industrial-dystopian",
            "name": "Marsh",
            "cost": 14,
            "description": "A formidable Steel Inquisitor whose Hemalurgic enhancements grant an array of dangerous powers."
        },
        {
            "id": "comp-super-industrial-collapse-ikoma",
            "knownWorldId": "known-world-super-industrial-collapse",
            "name": "Ikoma",
            "cost": 12,
            "description": "An inventive Kabaneri who fights with his piercing gun and refuses to abandon human survivors."
        },
        {
            "id": "comp-super-industrial-collapse-mumei",
            "knownWorldId": "known-world-super-industrial-collapse",
            "name": "Mumei",
            "cost": 15,
            "description": "A highly agile Kabaneri fighter with exceptional strength, speed and close-quarters skill."
        },
        {
            "id": "comp-super-industrial-collapse-ayame-yomogawa",
            "knownWorldId": "known-world-super-industrial-collapse",
            "name": "Ayame Yomogawa",
            "cost": 6,
            "description": "The principled leader of the Kōtetsujō whose courage and diplomacy keep people moving together."
        },
        {
            "id": "comp-super-industrial-collapse-kurusu",
            "knownWorldId": "known-world-super-industrial-collapse",
            "name": "Kurusu",
            "cost": 9,
            "description": "A disciplined samurai protector whose blade and tactical training make him a reliable guard."
        },
        {
            "id": "comp-super-industrial-collapse-biba-amatori",
            "knownWorldId": "known-world-super-industrial-collapse",
            "name": "Biba Amatori",
            "cost": 13,
            "description": "A charismatic and ruthless commander with extensive combat experience and a dangerous Kabaneri force."
        },
        {
            "id": "comp-super-modern-slice-kusuo-saiki",
            "knownWorldId": "known-world-super-modern-slice",
            "name": "Kusuo Saiki",
            "cost": 20,
            "description": "An absurdly powerful psychic with teleportation, telepathy, time manipulation and countless other abilities."
        },
        {
            "id": "comp-super-modern-slice-riki-nendou",
            "knownWorldId": "known-world-super-modern-slice",
            "name": "Riki Nendou",
            "cost": 5,
            "description": "A straightforward, loyal classmate whose unusual immunity to Saiki’s telepathy makes him an odd but dependable presence."
        },
        {
            "id": "comp-super-modern-slice-shun-kaidou",
            "knownWorldId": "known-world-super-modern-slice",
            "name": "Shun Kaidou",
            "cost": 5,
            "description": "A dramatic but well-meaning student whose imagination and occasional bravery can lift the team’s spirits."
        },
        {
            "id": "comp-super-modern-slice-kokomi-teruhashi",
            "knownWorldId": "known-world-super-modern-slice",
            "name": "Kokomi Teruhashi",
            "cost": 5,
            "description": "A socially brilliant and perceptive student whose popularity can open doors ordinary people cannot."
        },
        {
            "id": "comp-super-modern-slice-aren-kuboyasu",
            "knownWorldId": "known-world-super-modern-slice",
            "name": "Aren Kuboyasu",
            "cost": 7,
            "description": "A former delinquent with formidable fighting instincts who tries hard to live peacefully."
        },
        {
            "id": "comp-super-modern-adventure-izuku-midoriya",
            "knownWorldId": "known-world-super-modern-adventure",
            "name": "Izuku Midoriya",
            "cost": 17,
            "description": "A strategic hero whose One For All grants immense strength, speed and the ability to analyze opponents."
        },
        {
            "id": "comp-super-modern-adventure-katsuki-bakugo",
            "knownWorldId": "known-world-super-modern-adventure",
            "name": "Katsuki Bakugo",
            "cost": 16,
            "description": "An explosive combat prodigy with exceptional mobility, tactical instincts and relentless drive."
        },
        {
            "id": "comp-super-modern-adventure-shoto-todoroki",
            "knownWorldId": "known-world-super-modern-adventure",
            "name": "Shoto Todoroki",
            "cost": 16,
            "description": "A versatile fighter who combines powerful ice and fire abilities for offense, defense and control."
        },
        {
            "id": "comp-super-modern-adventure-ochaco-uraraka",
            "knownWorldId": "known-world-super-modern-adventure",
            "name": "Ochaco Uraraka",
            "cost": 11,
            "description": "A brave hero-in-training whose Zero Gravity can neutralize threats and reshape the battlefield."
        },
        {
            "id": "comp-super-modern-adventure-all-might",
            "knownWorldId": "known-world-super-modern-adventure",
            "name": "All Might",
            "cost": 19,
            "description": "The former Symbol of Peace whose immense strength and experience make him an iconic top-tier ally."
        },
        {
            "id": "comp-super-modern-dangerous-doctor-strange",
            "knownWorldId": "known-world-super-modern-dangerous",
            "name": "Doctor Strange",
            "cost": 18,
            "description": "A master of the mystic arts who uses portals, shields and complex spells to counter extraordinary threats."
        },
        {
            "id": "comp-super-modern-dangerous-thor",
            "knownWorldId": "known-world-super-modern-dangerous",
            "name": "Thor",
            "cost": 19,
            "description": "An Asgardian god with immense durability, storm manipulation and centuries of combat experience."
        },
        {
            "id": "comp-super-modern-dangerous-black-panther",
            "knownWorldId": "known-world-super-modern-dangerous",
            "name": "Black Panther",
            "cost": 15,
            "description": "A brilliant strategist and elite fighter enhanced by the Heart-Shaped Herb and advanced Wakandan technology."
        },
        {
            "id": "comp-super-modern-dangerous-captain-marvel",
            "knownWorldId": "known-world-super-modern-dangerous",
            "name": "Captain Marvel",
            "cost": 20,
            "description": "A cosmic powerhouse with flight, energy projection and extraordinary durability."
        },
        {
            "id": "comp-super-modern-dangerous-ant-man",
            "knownWorldId": "known-world-super-modern-dangerous",
            "name": "Ant-Man",
            "cost": 13,
            "description": "A resourceful hero whose Pym Particles allow him to shrink, grow and infiltrate otherwise inaccessible places."
        },
        {
            "id": "comp-super-modern-dystopian-billy-butcher",
            "knownWorldId": "known-world-super-modern-dystopian",
            "name": "Billy Butcher",
            "cost": 9,
            "description": "A relentless strategist and hardened fighter who knows how to exploit the weaknesses of supes."
        },
        {
            "id": "comp-super-modern-dystopian-hughie-campbell",
            "knownWorldId": "known-world-super-modern-dystopian",
            "name": "Hughie Campbell",
            "cost": 6,
            "description": "An empathetic and resourceful member of the Boys who adapts quickly under pressure."
        },
        {
            "id": "comp-super-modern-dystopian-annie-january-starlight",
            "knownWorldId": "known-world-super-modern-dystopian",
            "name": "Annie January / Starlight",
            "cost": 13,
            "description": "A principled supe who absorbs and projects electricity and refuses to surrender her values."
        },
        {
            "id": "comp-super-modern-dystopian-kimiko-miyashiro",
            "knownWorldId": "known-world-super-modern-dystopian",
            "name": "Kimiko Miyashiro",
            "cost": 15,
            "description": "A near-silent powerhouse with superhuman strength, speed and rapid regeneration."
        },
        {
            "id": "comp-super-modern-dystopian-mothers-milk",
            "knownWorldId": "known-world-super-modern-dystopian",
            "name": "Mother’s Milk",
            "cost": 7,
            "description": "The team’s dependable planner and logistics expert, able to keep dangerous operations organized."
        },
        {
            "id": "comp-super-modern-collapse-batman-bruce-wayne",
            "knownWorldId": "known-world-super-modern-collapse",
            "name": "Batman / Bruce Wayne",
            "cost": 12,
            "description": "A master tactician and detective whose preparation, technology and discipline let him challenge stronger foes."
        },
        {
            "id": "comp-super-modern-collapse-wonder-woman-diana",
            "knownWorldId": "known-world-super-modern-collapse",
            "name": "Wonder Woman / Diana",
            "cost": 19,
            "description": "An Amazon champion with divine strength, speed, durability and centuries of warrior training."
        },
        {
            "id": "comp-super-modern-collapse-the-flash-barry-allen",
            "knownWorldId": "known-world-super-modern-collapse",
            "name": "The Flash / Barry Allen",
            "cost": 19,
            "description": "A speedster whose connection to the Speed Force enables extraordinary movement and time-defying feats."
        },
        {
            "id": "comp-super-modern-collapse-green-lantern-hal-jordan",
            "knownWorldId": "known-world-super-modern-collapse",
            "name": "Green Lantern / Hal Jordan",
            "cost": 18,
            "description": "A fearless pilot whose power ring can create constructs limited chiefly by willpower and imagination."
        },
        {
            "id": "comp-super-modern-collapse-green-arrow-oliver-queen",
            "knownWorldId": "known-world-super-modern-collapse",
            "name": "Green Arrow / Oliver Queen",
            "cost": 9,
            "description": "An expert archer and tactician who uses precision, trick arrows and street-level experience."
        },
        {
            "id": "comp-worm-taylor-hebert-skitter",
            "knownWorldId": "worm",
            "name": "Taylor Hebert / Skitter",
            "cost": 15,
            "description": "A strategic parahuman who controls insects over a wide area and turns small creatures into overwhelming battlefield tools."
        },
        {
            "id": "comp-worm-lisa-wilbourn-tattletale",
            "knownWorldId": "worm",
            "name": "Lisa Wilbourn / Tattletale",
            "cost": 8,
            "description": "A sharp information-gatherer whose intuition rapidly identifies hidden connections and vulnerabilities."
        },
        {
            "id": "comp-worm-brian-laborn-grue",
            "knownWorldId": "worm",
            "name": "Brian Laborn / Grue",
            "cost": 12,
            "description": "A disciplined fighter whose darkness-generating power disrupts senses and creates cover for allies."
        },
        {
            "id": "comp-worm-rachel-lindt-bitch",
            "knownWorldId": "worm",
            "name": "Rachel Lindt / Bitch",
            "cost": 13,
            "description": "A fierce combatant who enlarges and strengthens dogs into formidable battlefield partners."
        },
        {
            "id": "comp-worm-alec-regent",
            "knownWorldId": "worm",
            "name": "Alec / Regent",
            "cost": 11,
            "description": "A cunning infiltrator who can seize control of other people’s motor functions for brief, decisive openings."
        },
        {
            "id": "comp-super-near-future-slice-kotetsu-t-kaburagi-wild-tiger",
            "knownWorldId": "known-world-super-near-future-slice",
            "name": "Kotetsu T. Kaburagi / Wild Tiger",
            "cost": 11,
            "description": "A veteran hero whose Hundred Power briefly boosts his physical abilities and whose instincts protect civilians."
        },
        {
            "id": "comp-super-near-future-slice-barnaby-brooks-jr",
            "knownWorldId": "known-world-super-near-future-slice",
            "name": "Barnaby Brooks Jr.",
            "cost": 12,
            "description": "A precise, agile hero with the same Hundred Power and a strong investigative drive."
        },
        {
            "id": "comp-super-near-future-slice-karina-lyle-blue-rose",
            "knownWorldId": "known-world-super-near-future-slice",
            "name": "Karina Lyle / Blue Rose",
            "cost": 10,
            "description": "A cool-headed hero who manipulates ice and water while balancing public image with real courage."
        },
        {
            "id": "comp-super-near-future-slice-keith-goodman-sky-high",
            "knownWorldId": "known-world-super-near-future-slice",
            "name": "Keith Goodman / Sky High",
            "cost": 11,
            "description": "A respected hero who flies and controls wind, bringing rescue skills and steady leadership."
        },
        {
            "id": "comp-super-near-future-slice-antonio-lopez-rock-bison",
            "knownWorldId": "known-world-super-near-future-slice",
            "name": "Antonio Lopez / Rock Bison",
            "cost": 10,
            "description": "A durable armored hero with immense strength, well suited to defense and frontline protection."
        },
        {
            "id": "comp-super-near-future-adventure-hiro-hamada",
            "knownWorldId": "known-world-super-near-future-adventure",
            "name": "Hiro Hamada",
            "cost": 8,
            "description": "A gifted young inventor whose robotics expertise and quick thinking turn prototypes into practical solutions."
        },
        {
            "id": "comp-super-near-future-adventure-baymax",
            "knownWorldId": "known-world-super-near-future-adventure",
            "name": "Baymax",
            "cost": 12,
            "description": "A healthcare robot whose protective armor and diagnostic systems make him a durable rescue and support companion."
        },
        {
            "id": "comp-super-near-future-adventure-go-go-tomago",
            "knownWorldId": "known-world-super-near-future-adventure",
            "name": "Go Go Tomago",
            "cost": 10,
            "description": "A fearless speed specialist who uses electromagnetic discs for rapid movement and powerful attacks."
        },
        {
            "id": "comp-super-near-future-adventure-wasabi",
            "knownWorldId": "known-world-super-near-future-adventure",
            "name": "Wasabi",
            "cost": 9,
            "description": "A disciplined engineer and fighter whose plasma blades deliver precise close-range offense."
        },
        {
            "id": "comp-super-near-future-adventure-honey-lemon",
            "knownWorldId": "known-world-super-near-future-adventure",
            "name": "Honey Lemon",
            "cost": 9,
            "description": "A brilliant chemist who creates specialized chemical spheres for adaptable battlefield support."
        },
        {
            "id": "comp-super-near-future-dangerous-shinichi-izumi",
            "knownWorldId": "known-world-super-near-future-dangerous",
            "name": "Shinichi Izumi",
            "cost": 14,
            "description": "A human-parasite hybrid whose enhanced reflexes and Migi’s shapeshifting combat ability make him formidable."
        },
        {
            "id": "comp-super-near-future-dangerous-migi",
            "knownWorldId": "known-world-super-near-future-dangerous",
            "name": "Migi",
            "cost": 16,
            "description": "A highly intelligent parasite able to reshape its body into blades, shields and precision weapons."
        },
        {
            "id": "comp-super-near-future-dangerous-satomi-murano",
            "knownWorldId": "known-world-super-near-future-dangerous",
            "name": "Satomi Murano",
            "cost": 5,
            "description": "Shinichi’s compassionate and perceptive friend who provides emotional grounding and human perspective."
        },
        {
            "id": "comp-super-near-future-dangerous-kana-kimishima",
            "knownWorldId": "known-world-super-near-future-dangerous",
            "name": "Kana Kimishima",
            "cost": 6,
            "description": "A sensitive young woman whose unusual ability to sense parasite signals draws her into danger."
        },
        {
            "id": "comp-super-near-future-dangerous-uda-mamoru",
            "knownWorldId": "known-world-super-near-future-dangerous",
            "name": "Uda Mamoru",
            "cost": 11,
            "description": "A human host partnered with the parasite Jaw, gaining enhanced combat capability and resilience."
        },
        {
            "id": "comp-super-near-future-dystopian-logan-wolverine",
            "knownWorldId": "known-world-super-near-future-dystopian",
            "name": "Logan / Wolverine",
            "cost": 17,
            "description": "A relentless mutant with a powerful healing factor, heightened senses and adamantium claws."
        },
        {
            "id": "comp-super-near-future-dystopian-charles-xavier",
            "knownWorldId": "known-world-super-near-future-dystopian",
            "name": "Charles Xavier",
            "cost": 15,
            "description": "A world-class telepath whose mental abilities and leadership can turn the tide without physical force."
        },
        {
            "id": "comp-super-near-future-dystopian-erik-lehnsherr-magneto",
            "knownWorldId": "known-world-super-near-future-dystopian",
            "name": "Erik Lehnsherr / Magneto",
            "cost": 19,
            "description": "A master of magnetism capable of manipulating metal and electromagnetic forces on a massive scale."
        },
        {
            "id": "comp-super-near-future-dystopian-raven-mystique",
            "knownWorldId": "known-world-super-near-future-dystopian",
            "name": "Raven / Mystique",
            "cost": 13,
            "description": "An expert infiltrator who can shapeshift to impersonate almost anyone."
        },
        {
            "id": "comp-super-near-future-dystopian-hank-mccoy-beast",
            "knownWorldId": "known-world-super-near-future-dystopian",
            "name": "Hank McCoy / Beast",
            "cost": 12,
            "description": "A brilliant scientist with enhanced strength, agility and acrobatic ability."
        },
        {
            "id": "comp-super-near-future-collapse-shotaro-kaneda",
            "knownWorldId": "known-world-super-near-future-collapse",
            "name": "Shotaro Kaneda",
            "cost": 8,
            "description": "A fearless biker and loyal friend whose courage and street smarts help him survive Neo-Tokyo."
        },
        {
            "id": "comp-super-near-future-collapse-tetsuo-shima",
            "knownWorldId": "known-world-super-near-future-collapse",
            "name": "Tetsuo Shima",
            "cost": 19,
            "description": "A volatile psychic whose telekinetic power grows to catastrophic levels."
        },
        {
            "id": "comp-super-near-future-collapse-kei",
            "knownWorldId": "known-world-super-near-future-collapse",
            "name": "Kei",
            "cost": 7,
            "description": "A committed resistance member whose resolve and practical skills make her a capable ally."
        },
        {
            "id": "comp-super-near-future-collapse-colonel-shikishima",
            "knownWorldId": "known-world-super-near-future-collapse",
            "name": "Colonel Shikishima",
            "cost": 9,
            "description": "A hard-edged military officer with strategic knowledge of the government’s secret experiments."
        },
        {
            "id": "comp-super-near-future-collapse-kiyoko",
            "knownWorldId": "known-world-super-near-future-collapse",
            "name": "Kiyoko",
            "cost": 13,
            "description": "One of the Espers whose psychic abilities and foresight help expose the Akira project."
        },
        {
            "id": "comp-super-far-future-slice-philip-j-fry",
            "knownWorldId": "known-world-super-far-future-slice",
            "name": "Philip J. Fry",
            "cost": 5,
            "description": "An optimistic delivery worker whose persistence and unexpected moments of insight help the crew."
        },
        {
            "id": "comp-super-far-future-slice-turanga-leela",
            "knownWorldId": "known-world-super-far-future-slice",
            "name": "Turanga Leela",
            "cost": 9,
            "description": "A capable pilot and natural leader with strong combat skills and sound judgment."
        },
        {
            "id": "comp-super-far-future-slice-bender-bending-rodriguez",
            "knownWorldId": "known-world-super-far-future-slice",
            "name": "Bender Bending Rodríguez",
            "cost": 8,
            "description": "A durable robot with engineering knowledge, lockpicking talent and a flexible sense of self-preservation."
        },
        {
            "id": "comp-super-far-future-slice-professor-hubert-j-farnsworth",
            "knownWorldId": "known-world-super-far-future-slice",
            "name": "Professor Hubert J. Farnsworth",
            "cost": 10,
            "description": "A brilliant but erratic inventor whose scientific creations can solve problems—or cause new ones."
        },
        {
            "id": "comp-super-far-future-slice-hermes-conrad",
            "knownWorldId": "known-world-super-far-future-slice",
            "name": "Hermes Conrad",
            "cost": 5,
            "description": "A meticulous bureaucrat and organizer who excels at logistics, paperwork and keeping operations legal."
        },
        {
            "id": "comp-super-far-future-adventure-saturn-girl",
            "knownWorldId": "known-world-super-far-future-adventure",
            "name": "Saturn Girl",
            "cost": 15,
            "description": "A powerful Legionnaire telepath whose mental abilities provide communication, defense and tactical control."
        },
        {
            "id": "comp-super-far-future-adventure-cosmic-boy",
            "knownWorldId": "known-world-super-far-future-adventure",
            "name": "Cosmic Boy",
            "cost": 14,
            "description": "A founding Legionnaire who manipulates magnetic fields to control metal and machinery."
        },
        {
            "id": "comp-super-far-future-adventure-lightning-lad",
            "knownWorldId": "known-world-super-far-future-adventure",
            "name": "Lightning Lad",
            "cost": 15,
            "description": "A bold hero who generates and directs electrical energy in combat."
        },
        {
            "id": "comp-super-far-future-adventure-brainiac-5",
            "knownWorldId": "known-world-super-far-future-adventure",
            "name": "Brainiac 5",
            "cost": 16,
            "description": "A twelfth-level intellect with advanced science, a force field belt and the Legion flight ring."
        },
        {
            "id": "comp-super-far-future-adventure-phantom-girl",
            "knownWorldId": "known-world-super-far-future-adventure",
            "name": "Phantom Girl",
            "cost": 13,
            "description": "A resourceful hero who can phase through solid matter and evade conventional attacks."
        },
        {
            "id": "comp-super-far-future-dangerous-mark-grayson-invincible",
            "knownWorldId": "known-world-super-far-future-dangerous",
            "name": "Mark Grayson / Invincible",
            "cost": 18,
            "description": "A rapidly developing Viltrumite-human hero with flight, immense strength, speed and durability."
        },
        {
            "id": "comp-super-far-future-dangerous-atom-eve",
            "knownWorldId": "known-world-super-far-future-dangerous",
            "name": "Atom Eve",
            "cost": 18,
            "description": "A powerful matter manipulator who can reshape substances, create barriers and construct complex objects."
        },
        {
            "id": "comp-super-far-future-dangerous-allen-the-alien",
            "knownWorldId": "known-world-super-far-future-dangerous",
            "name": "Allen the Alien",
            "cost": 17,
            "description": "A durable interstellar champion whose strength increases dramatically after surviving near-fatal injuries."
        },
        {
            "id": "comp-super-far-future-dangerous-robot-rudy-connors",
            "knownWorldId": "known-world-super-far-future-dangerous",
            "name": "Robot / Rudy Connors",
            "cost": 14,
            "description": "A calculating inventor and tactician who deploys advanced robotic bodies and sophisticated technology."
        },
        {
            "id": "comp-super-far-future-dangerous-debbie-grayson",
            "knownWorldId": "known-world-super-far-future-dangerous",
            "name": "Debbie Grayson",
            "cost": 5,
            "description": "A resilient and perceptive civilian whose emotional intelligence and practical judgment steady the team."
        },
        {
            "id": "comp-super-far-future-dystopian-darrow-of-lykos",
            "knownWorldId": "known-world-super-far-future-dystopian",
            "name": "Darrow of Lykos",
            "cost": 17,
            "description": "A formidable Gold insurgent whose physical enhancements, strategic mind and leadership challenge the Society."
        },
        {
            "id": "comp-super-far-future-dystopian-virginia-au-augustus",
            "knownWorldId": "known-world-super-far-future-dystopian",
            "name": "Virginia au Augustus",
            "cost": 13,
            "description": "A brilliant political strategist and leader whose composure and judgment are formidable weapons."
        },
        {
            "id": "comp-super-far-future-dystopian-sevro-au-barca",
            "knownWorldId": "known-world-super-far-future-dystopian",
            "name": "Sevro au Barca",
            "cost": 15,
            "description": "A fiercely loyal and unpredictable guerrilla commander with exceptional stealth and combat instincts."
        },
        {
            "id": "comp-super-far-future-dystopian-cassius-au-bellona",
            "knownWorldId": "known-world-super-far-future-dystopian",
            "name": "Cassius au Bellona",
            "cost": 16,
            "description": "An elite duelist whose swordsmanship, discipline and honor make him a dangerous opponent."
        },
        {
            "id": "comp-super-far-future-dystopian-victra-au-julii",
            "knownWorldId": "known-world-super-far-future-dystopian",
            "name": "Victra au Julii",
            "cost": 15,
            "description": "A fearless warrior and shrewd operator with exceptional physical capability and battlefield resolve."
        },
        {
            "id": "comp-super-far-future-collapse-zombie-spider-man",
            "knownWorldId": "known-world-super-far-future-collapse",
            "name": "Zombie Spider-Man",
            "cost": 16,
            "description": "A web-slinging hero turned infected, retaining agility, web-shooters and dangerous combat instincts."
        },
        {
            "id": "comp-super-far-future-collapse-zombie-hulk",
            "knownWorldId": "known-world-super-far-future-collapse",
            "name": "Zombie Hulk",
            "cost": 20,
            "description": "A catastrophic infected powerhouse whose immense strength makes him one of the universe’s greatest threats."
        },
        {
            "id": "comp-super-far-future-collapse-zombie-wolverine",
            "knownWorldId": "known-world-super-far-future-collapse",
            "name": "Zombie Wolverine",
            "cost": 18,
            "description": "An infected mutant whose healing factor, senses and adamantium claws remain terrifyingly effective."
        },
        {
            "id": "comp-super-far-future-collapse-zombie-scarlet-witch",
            "knownWorldId": "known-world-super-far-future-collapse",
            "name": "Zombie Scarlet Witch",
            "cost": 18,
            "description": "An infected reality-warping sorceress whose chaos magic makes direct confrontation extraordinarily dangerous."
        },
        {
            "id": "comp-super-far-future-collapse-machine-man",
            "knownWorldId": "known-world-super-far-future-collapse",
            "name": "Machine Man",
            "cost": 14,
            "description": "An adaptable android whose modular body, strength and technical skills make him a key survivor against the plague."
        },
        {
            "id": "comp-game-prehistoric-slice-isabelle",
            "knownWorldId": "known-world-game-prehistoric-slice",
            "name": "Isabelle",
            "cost": 5,
            "description": "The cheerful and capable town hall secretary who organizes community life and offers practical support."
        },
        {
            "id": "comp-game-prehistoric-slice-tom-nook",
            "knownWorldId": "known-world-game-prehistoric-slice",
            "name": "Tom Nook",
            "cost": 5,
            "description": "A shrewd but dependable entrepreneur whose construction and property expertise helps establish a settlement."
        },
        {
            "id": "comp-game-prehistoric-slice-k-k-slider",
            "knownWorldId": "known-world-game-prehistoric-slice",
            "name": "K.K. Slider",
            "cost": 5,
            "description": "A travelling musician whose calm presence and performances bring morale and community spirit."
        },
        {
            "id": "comp-game-prehistoric-slice-blathers",
            "knownWorldId": "known-world-game-prehistoric-slice",
            "name": "Blathers",
            "cost": 5,
            "description": "A knowledgeable museum curator whose expertise in fossils, fish and insects supports exploration and discovery."
        },
        {
            "id": "comp-game-prehistoric-slice-mabel-able",
            "knownWorldId": "known-world-game-prehistoric-slice",
            "name": "Mabel Able",
            "cost": 5,
            "description": "A warm-hearted tailor whose craftsmanship and eye for design help equip and outfit the community."
        },
        {
            "id": "comp-game-prehistoric-adventure-the-handler",
            "knownWorldId": "known-world-game-prehistoric-adventure",
            "name": "The Handler",
            "cost": 6,
            "description": "A resourceful Commission partner who coordinates investigations, tracks discoveries and keeps the hunter supplied."
        },
        {
            "id": "comp-game-prehistoric-adventure-the-huntsman",
            "knownWorldId": "known-world-game-prehistoric-adventure",
            "name": "The Huntsman",
            "cost": 11,
            "description": "A veteran hunter whose experience and measured judgment make him a reliable frontline mentor."
        },
        {
            "id": "comp-game-prehistoric-adventure-the-admiral",
            "knownWorldId": "known-world-game-prehistoric-adventure",
            "name": "The Admiral",
            "cost": 13,
            "description": "A seasoned leader with formidable physical strength and deep knowledge of the New World."
        },
        {
            "id": "comp-game-prehistoric-adventure-the-field-team-leader",
            "knownWorldId": "known-world-game-prehistoric-adventure",
            "name": "The Field Team Leader",
            "cost": 9,
            "description": "A capable hunter and expedition organizer who handles dangerous assignments with steady resolve."
        },
        {
            "id": "comp-game-prehistoric-adventure-serious-handler",
            "knownWorldId": "known-world-game-prehistoric-adventure",
            "name": "Serious Handler",
            "cost": 6,
            "description": "A highly competent expedition coordinator whose discipline and logistical skill keep missions on track."
        },
        {
            "id": "comp-game-prehistoric-dangerous-helena-walker",
            "knownWorldId": "known-world-game-prehistoric-dangerous",
            "name": "Helena Walker",
            "cost": 8,
            "description": "A curious biologist and survivor whose knowledge of the ARKs and creatures makes her an exceptional guide."
        },
        {
            "id": "comp-game-prehistoric-dangerous-mei-yin-li",
            "knownWorldId": "known-world-game-prehistoric-dangerous",
            "name": "Mei-Yin Li",
            "cost": 15,
            "description": "A fierce warrior from ancient China, renowned for taming and commanding powerful creatures."
        },
        {
            "id": "comp-game-prehistoric-dangerous-sir-edmund-rockwell",
            "knownWorldId": "known-world-game-prehistoric-dangerous",
            "name": "Sir Edmund Rockwell",
            "cost": 12,
            "description": "A brilliant but dangerously ambitious chemist whose scientific expertise becomes a major threat."
        },
        {
            "id": "comp-game-prehistoric-dangerous-diana-altaras",
            "knownWorldId": "known-world-game-prehistoric-dangerous",
            "name": "Diana Altaras",
            "cost": 9,
            "description": "A capable Tek survivor and engineer who brings technical knowledge and courage to the fight."
        },
        {
            "id": "comp-game-prehistoric-dangerous-santiago",
            "knownWorldId": "known-world-game-prehistoric-dangerous",
            "name": "Santiago",
            "cost": 11,
            "description": "A skilled hacker and Tek engineer whose technical ingenuity supports advanced survival operations."
        },
        {
            "id": "comp-game-prehistoric-dystopian-the-lamb",
            "knownWorldId": "known-world-game-prehistoric-dystopian",
            "name": "The Lamb",
            "cost": 17,
            "description": "The resurrected bearer of the Red Crown, a capable crusader who commands divine weapons and leads a growing cult."
        },
        {
            "id": "comp-game-prehistoric-dystopian-the-goat",
            "knownWorldId": "known-world-game-prehistoric-dystopian",
            "name": "The Goat",
            "cost": 17,
            "description": "The Lamb’s powerful co-op counterpart, equally suited to crusades and combat."
        },
        {
            "id": "comp-game-prehistoric-dystopian-narinder-the-one-who-waits",
            "knownWorldId": "known-world-game-prehistoric-dystopian",
            "name": "Narinder / The One Who Waits",
            "cost": 20,
            "description": "The former Bishop of Death, wielding immense supernatural power and deep knowledge of the Old Faith."
        },
        {
            "id": "comp-game-prehistoric-dystopian-ratau",
            "knownWorldId": "known-world-game-prehistoric-dystopian",
            "name": "Ratau",
            "cost": 6,
            "description": "The Lamb’s mentor and a seasoned former vessel who offers guidance and practical wisdom."
        },
        {
            "id": "comp-game-prehistoric-dystopian-leshy",
            "knownWorldId": "known-world-game-prehistoric-dystopian",
            "name": "Leshy",
            "cost": 15,
            "description": "The former Bishop of Chaos, a formidable divine being whose monstrous strength remains formidable."
        },
        {
            "id": "comp-game-prehistoric-collapse-aloy",
            "knownWorldId": "known-world-game-prehistoric-collapse",
            "name": "Aloy",
            "cost": 16,
            "description": "A skilled machine hunter whose Focus, precision weapons and tactical knowledge let her exploit machine weaknesses."
        },
        {
            "id": "comp-game-prehistoric-collapse-erend",
            "knownWorldId": "known-world-game-prehistoric-collapse",
            "name": "Erend",
            "cost": 10,
            "description": "A dependable Oseram fighter who brings heavy weapons, courage and loyalty to the team."
        },
        {
            "id": "comp-game-prehistoric-collapse-varl",
            "knownWorldId": "known-world-game-prehistoric-collapse",
            "name": "Varl",
            "cost": 11,
            "description": "A disciplined Nora warrior whose spear skills, tracking and steady temperament make him a trusted ally."
        },
        {
            "id": "comp-game-prehistoric-collapse-sylens",
            "knownWorldId": "known-world-game-prehistoric-collapse",
            "name": "Sylens",
            "cost": 12,
            "description": "A brilliant and secretive scholar whose technical knowledge and strategic insight unlock ancient technology."
        },
        {
            "id": "comp-game-prehistoric-collapse-talanah-khane-padish",
            "knownWorldId": "known-world-game-prehistoric-collapse",
            "name": "Talanah Khane Padish",
            "cost": 12,
            "description": "A master hunter and skilled archer whose leadership and fieldcraft make her an excellent partner."
        },
        {
            "id": "comp-game-medieval-slice-kaede-honjou-maple",
            "knownWorldId": "known-world-game-medieval-slice",
            "name": "Kaede Honjou / Maple",
            "cost": 19,
            "description": "A seemingly gentle player whose extreme defense build and unusual skills make her almost impossible to defeat."
        },
        {
            "id": "comp-game-medieval-slice-risa-shiramine-sally",
            "knownWorldId": "known-world-game-medieval-slice",
            "name": "Risa Shiramine / Sally",
            "cost": 14,
            "description": "A highly skilled gamer whose agility, reflexes and combat creativity complement Maple’s defense."
        },
        {
            "id": "comp-game-medieval-slice-kasumi",
            "knownWorldId": "known-world-game-medieval-slice",
            "name": "Kasumi",
            "cost": 12,
            "description": "A composed swordswoman with excellent technique and a powerful set of katana skills."
        },
        {
            "id": "comp-game-medieval-slice-kanade",
            "knownWorldId": "known-world-game-medieval-slice",
            "name": "Kanade",
            "cost": 13,
            "description": "A clever player who uses a broad collection of skills and spells with careful planning."
        },
        {
            "id": "comp-game-medieval-slice-kuromu",
            "knownWorldId": "known-world-game-medieval-slice",
            "name": "Kuromu",
            "cost": 11,
            "description": "A veteran great-shield user whose defensive experience and teamwork make him a dependable guildmate."
        },
        {
            "id": "comp-game-medieval-adventure-kazuma-satou",
            "knownWorldId": "known-world-game-medieval-adventure",
            "name": "Kazuma Satou",
            "cost": 0,
            "description": "a normal guy from japan, became a hikikimori after getting his heart broken. can be reliable but comes with a goddess shape package."
        },
        {
            "id": "comp-game-medieval-adventure-aqua",
            "knownWorldId": "known-world-game-medieval-adventure",
            "name": "Aqua",
            "cost": 0,
            "description": "A powerful Arch Priestess... she's insane so ignore her when she proclaims herself a goddess- with exceptional healing and purification magic. ignore the fact she's free."
        },
        {
            "id": "comp-game-medieval-adventure-megumin",
            "knownWorldId": "known-world-game-medieval-adventure",
            "name": "Megumin",
            "cost": 0,
            "description": "An explosive archwizard whose devastating Explosion spell can end a battle in one strike... that's about it. why 0 points? ..."
        },
        {
            "id": "comp-game-medieval-adventure-darkness",
            "knownWorldId": "known-world-game-medieval-adventure",
            "name": "Darkness",
            "cost": 0,
            "description": "A noble crusader with extraordinary durability who excels at drawing enemy attacks. she'll take any form of abuse. aside from teasing her name."
        },
        {
            "id": "comp-game-medieval-adventure-yunyun",
            "knownWorldId": "known-world-game-medieval-adventure",
            "name": "Yunyun",
            "cost": 6,
            "description": "the talented Crimson Demon archwizard with a broad range of practical offensive and support spells. she's a bit shy but please be her friend from now on."
        },
        {
            "id": "comp-game-medieval-dangerous-ainz-ooal-gown",
            "knownWorldId": "known-world-game-medieval-dangerous",
            "name": "Ainz Ooal Gown",
            "cost": 20,
            "description": "An overwhelmingly powerful undead magic caster with high-tier spells, summons and extensive game knowledge."
        },
        {
            "id": "comp-game-medieval-dangerous-albedo",
            "knownWorldId": "known-world-game-medieval-dangerous",
            "name": "Albedo",
            "cost": 18,
            "description": "The fiercely loyal Guardian Overseer, combining immense defense, strength and tactical command."
        },
        {
            "id": "comp-game-medieval-dangerous-shalltear-bloodfallen",
            "knownWorldId": "known-world-game-medieval-dangerous",
            "name": "Shalltear Bloodfallen",
            "cost": 19,
            "description": "A top-tier vampire guardian with devastating melee ability, magic and powerful regeneration."
        },
        {
            "id": "comp-game-medieval-dangerous-demiurge",
            "knownWorldId": "known-world-game-medieval-dangerous",
            "name": "Demiurge",
            "cost": 17,
            "description": "A master strategist and demon whose intelligence, command abilities and demonic powers make him dangerous."
        },
        {
            "id": "comp-game-medieval-dangerous-cocytus",
            "knownWorldId": "known-world-game-medieval-dangerous",
            "name": "Cocytus",
            "cost": 17,
            "description": "A warrior guardian with immense physical strength, exceptional weapon mastery and a strict sense of honor."
        },
        {
            "id": "comp-game-medieval-dystopian-naofumi-iwatani",
            "knownWorldId": "known-world-game-medieval-dystopian",
            "name": "Naofumi Iwatani",
            "cost": 15,
            "description": "The Shield Hero whose defensive skills, support abilities and resourcefulness let him protect an entire party."
        },
        {
            "id": "comp-game-medieval-dystopian-raphtalia",
            "knownWorldId": "known-world-game-medieval-dystopian",
            "name": "Raphtalia",
            "cost": 13,
            "description": "A skilled demi-human swordswoman whose speed, courage and loyalty make her a formidable frontline partner."
        },
        {
            "id": "comp-game-medieval-dystopian-filo",
            "knownWorldId": "known-world-game-medieval-dystopian",
            "name": "Filo",
            "cost": 14,
            "description": "A powerful Filolial Queen with tremendous speed, strength and aerial mobility."
        },
        {
            "id": "comp-game-medieval-dystopian-rishia-ivyred",
            "knownWorldId": "known-world-game-medieval-dystopian",
            "name": "Rishia Ivyred",
            "cost": 10,
            "description": "A determined fighter whose hidden potential and support skills grow through hard training."
        },
        {
            "id": "comp-game-medieval-dystopian-motoyasu-kitamura",
            "knownWorldId": "known-world-game-medieval-dystopian",
            "name": "Motoyasu Kitamura",
            "cost": 13,
            "description": "The Spear Hero, a capable weapon wielder whose Legendary Spear grants powerful combat options."
        },
        {
            "id": "comp-game-medieval-collapse-shiroe",
            "knownWorldId": "known-world-game-medieval-collapse",
            "name": "Shiroe",
            "cost": 10,
            "description": "A strategic Enchanter whose planning, negotiation and support magic make him an exceptional raid leader."
        },
        {
            "id": "comp-game-medieval-collapse-akatsuki",
            "knownWorldId": "known-world-game-medieval-collapse",
            "name": "Akatsuki",
            "cost": 12,
            "description": "A highly agile Assassin who excels at stealth, precision strikes and infiltration."
        },
        {
            "id": "comp-game-medieval-collapse-naotsugu",
            "knownWorldId": "known-world-game-medieval-collapse",
            "name": "Naotsugu",
            "cost": 11,
            "description": "A durable Guardian whose defensive skills and humor help keep the party safe and united."
        },
        {
            "id": "comp-game-medieval-collapse-nyanta",
            "knownWorldId": "known-world-game-medieval-collapse",
            "name": "Nyanta",
            "cost": 12,
            "description": "A refined Swashbuckler whose swordsmanship, experience and calm judgment make him a superb mentor."
        },
        {
            "id": "comp-game-medieval-collapse-marielle",
            "knownWorldId": "known-world-game-medieval-collapse",
            "name": "Marielle",
            "cost": 7,
            "description": "A charismatic guild leader whose social intelligence and organization build strong alliances."
        },
        {
            "id": "comp-game-industrial-slice-recette-lemongrass",
            "knownWorldId": "known-world-game-industrial-slice",
            "name": "Recette Lemongrass",
            "cost": 5,
            "description": "An energetic young shopkeeper whose determination and charm help her manage customers and inventory."
        },
        {
            "id": "comp-game-industrial-slice-tear",
            "knownWorldId": "known-world-game-industrial-slice",
            "name": "Tear",
            "cost": 8,
            "description": "A mysterious fairy who advises Recette and helps her navigate the demands of the item shop."
        },
        {
            "id": "comp-game-industrial-slice-louie",
            "knownWorldId": "known-world-game-industrial-slice",
            "name": "Louie",
            "cost": 9,
            "description": "A cheerful adventurer whose dungeon experience and combat skills make him a useful customer and ally."
        },
        {
            "id": "comp-game-industrial-slice-charme",
            "knownWorldId": "known-world-game-industrial-slice",
            "name": "Charme",
            "cost": 10,
            "description": "A capable adventurer with strong combat instincts who can help Recette source valuable goods."
        },
        {
            "id": "comp-game-industrial-slice-caillou",
            "knownWorldId": "known-world-game-industrial-slice",
            "name": "Caillou",
            "cost": 7,
            "description": "A dependable adventurer whose practical approach and field experience support the shop’s supply chain."
        },
        {
            "id": "comp-game-industrial-adventure-yshtola-rhul",
            "knownWorldId": "known-world-game-industrial-adventure",
            "name": "Y’shtola Rhul",
            "cost": 16,
            "description": "A brilliant Sharlayan mage whose mastery of aether and powerful spells make her an exceptional ally."
        },
        {
            "id": "comp-game-industrial-adventure-thancred-waters",
            "knownWorldId": "known-world-game-industrial-adventure",
            "name": "Thancred Waters",
            "cost": 13,
            "description": "A skilled spy and gunbreaker whose stealth, swordsmanship and tactical instincts serve the Scions well."
        },
        {
            "id": "comp-game-industrial-adventure-urianger-augurelt",
            "knownWorldId": "known-world-game-industrial-adventure",
            "name": "Urianger Augurelt",
            "cost": 14,
            "description": "A learned astrologian and scholar whose foresight, healing and arcane knowledge support the group."
        },
        {
            "id": "comp-game-industrial-adventure-alphinaud-leveilleur",
            "knownWorldId": "known-world-game-industrial-adventure",
            "name": "Alphinaud Leveilleur",
            "cost": 10,
            "description": "A gifted strategist and healer who combines diplomacy, scholarship and practical battlefield support."
        },
        {
            "id": "comp-game-industrial-adventure-estinien-wyrmblood",
            "knownWorldId": "known-world-game-industrial-adventure",
            "name": "Estinien Wyrmblood",
            "cost": 18,
            "description": "A legendary Azure Dragoon whose lance skill and experience fighting dragons make him a devastating combatant."
        },
        {
            "id": "comp-game-industrial-dangerous-pinocchio",
            "knownWorldId": "known-world-game-industrial-dangerous",
            "name": "Pinocchio",
            "cost": 14,
            "description": "A highly adaptable puppet whose Legion Arm, weapon assembly and growing humanity make him a versatile fighter."
        },
        {
            "id": "comp-game-industrial-dangerous-sophia",
            "knownWorldId": "known-world-game-industrial-dangerous",
            "name": "Sophia",
            "cost": 7,
            "description": "A mysterious guide who helps Pinocchio grow stronger and offers insight into the city’s strange events."
        },
        {
            "id": "comp-game-industrial-dangerous-eugenie",
            "knownWorldId": "known-world-game-industrial-dangerous",
            "name": "Eugenie",
            "cost": 6,
            "description": "The Hotel Krat craftswoman whose weapon expertise and practical knowledge support every expedition."
        },
        {
            "id": "comp-game-industrial-dangerous-venigni",
            "knownWorldId": "known-world-game-industrial-dangerous",
            "name": "Venigni",
            "cost": 7,
            "description": "A brilliant inventor whose engineering skill and control of the Workshop Union’s systems are invaluable."
        },
        {
            "id": "comp-game-industrial-dangerous-antonia",
            "knownWorldId": "known-world-game-industrial-dangerous",
            "name": "Antonia",
            "cost": 5,
            "description": "The steadfast owner of Hotel Krat who provides shelter, support and leadership to its survivors."
        },
        {
            "id": "comp-game-industrial-dystopian-the-captain",
            "knownWorldId": "known-world-game-industrial-dystopian",
            "name": "The Captain",
            "cost": 7,
            "description": "The player-led leader of New London, responsible for difficult laws, resource choices and the city’s survival."
        },
        {
            "id": "comp-game-industrial-dystopian-the-engineer",
            "knownWorldId": "known-world-game-industrial-dystopian",
            "name": "The Engineer",
            "cost": 6,
            "description": "A specialist role central to generator construction and maintenance, essential to keeping the city warm."
        },
        {
            "id": "comp-game-industrial-dystopian-the-scout",
            "knownWorldId": "known-world-game-industrial-dystopian",
            "name": "The Scout",
            "cost": 6,
            "description": "An expedition specialist who ventures into the frozen wastes to find supplies and survivors."
        },
        {
            "id": "comp-game-industrial-dystopian-the-medic",
            "knownWorldId": "known-world-game-industrial-dystopian",
            "name": "The Medic",
            "cost": 6,
            "description": "A vital support role who treats illness and injuries when extreme cold threatens the population."
        },
        {
            "id": "comp-game-industrial-dystopian-the-guard",
            "knownWorldId": "known-world-game-industrial-dystopian",
            "name": "The Guard",
            "cost": 7,
            "description": "A city security role tasked with maintaining order during crises and unrest."
        },
        {
            "id": "comp-game-industrial-collapse-the-general",
            "knownWorldId": "known-world-game-industrial-collapse",
            "name": "The General",
            "cost": 7,
            "description": "The campaign’s military leader, directing the defense of human colonies against overwhelming infected hordes."
        },
        {
            "id": "comp-game-industrial-collapse-the-ranger",
            "knownWorldId": "known-world-game-industrial-collapse",
            "name": "The Ranger",
            "cost": 8,
            "description": "A fast, mobile scout unit suited to reconnaissance, kiting infected and early expansion."
        },
        {
            "id": "comp-game-industrial-collapse-the-sniper",
            "knownWorldId": "known-world-game-industrial-collapse",
            "name": "The Sniper",
            "cost": 10,
            "description": "A long-range specialist who eliminates high-threat infected before they reach the defenses."
        },
        {
            "id": "comp-game-industrial-collapse-the-soldier",
            "knownWorldId": "known-world-game-industrial-collapse",
            "name": "The Soldier",
            "cost": 8,
            "description": "A dependable rifle unit who provides sustained firepower in defensive lines."
        },
        {
            "id": "comp-game-industrial-collapse-the-thanatos",
            "knownWorldId": "known-world-game-industrial-collapse",
            "name": "The Thanatos",
            "cost": 13,
            "description": "A heavy rocket artillery unit capable of devastating clustered infected from a distance."
        },
        {
            "id": "comp-game-modern-slice-bella-goth",
            "knownWorldId": "known-world-game-modern-slice",
            "name": "Bella Goth",
            "cost": 5,
            "description": "A beloved Sims icon whose curiosity, confidence and social ease make her a memorable household companion."
        },
        {
            "id": "comp-game-modern-slice-mortimer-goth",
            "knownWorldId": "known-world-game-modern-slice",
            "name": "Mortimer Goth",
            "cost": 5,
            "description": "A cultured and intellectual family man with a taste for literature, science and the unusual."
        },
        {
            "id": "comp-game-modern-slice-cassandra-goth",
            "knownWorldId": "known-world-game-modern-slice",
            "name": "Cassandra Goth",
            "cost": 5,
            "description": "A thoughtful and creative Goth family member with a strong interest in music and the arts."
        },
        {
            "id": "comp-game-modern-slice-don-lothario",
            "knownWorldId": "known-world-game-modern-slice",
            "name": "Don Lothario",
            "cost": 5,
            "description": "A charismatic romantic whose social confidence makes him adept at building relationships."
        },
        {
            "id": "comp-game-modern-slice-agnes-crumplebottom",
            "knownWorldId": "known-world-game-modern-slice",
            "name": "Agnes Crumplebottom",
            "cost": 6,
            "description": "A famously stern townie whose formidable presence and strong opinions make her hard to ignore."
        },
        {
            "id": "comp-game-modern-adventure-ash-ketchum",
            "knownWorldId": "known-world-game-modern-adventure",
            "name": "Ash Ketchum",
            "cost": 9,
            "description": "A determined Pokémon Trainer whose battle experience, adaptability and bond with his partners inspire a team."
        },
        {
            "id": "comp-game-modern-adventure-misty",
            "knownWorldId": "known-world-game-modern-adventure",
            "name": "Misty",
            "cost": 8,
            "description": "A skilled Water-type specialist and Gym Leader with strong battle instincts and a direct personality."
        },
        {
            "id": "comp-game-modern-adventure-brock",
            "knownWorldId": "known-world-game-modern-adventure",
            "name": "Brock",
            "cost": 8,
            "description": "A dependable Rock-type expert and former Gym Leader whose knowledge of Pokémon care makes him excellent support."
        },
        {
            "id": "comp-game-modern-adventure-cynthia",
            "knownWorldId": "known-world-game-modern-adventure",
            "name": "Cynthia",
            "cost": 16,
            "description": "A champion-level Trainer renowned for strategic battles and an exceptionally powerful Pokémon team."
        },
        {
            "id": "comp-game-modern-adventure-professor-oak",
            "knownWorldId": "known-world-game-modern-adventure",
            "name": "Professor Oak",
            "cost": 5,
            "description": "A leading Pokémon researcher whose encyclopedic knowledge and mentorship support any aspiring Trainer."
        },
        {
            "id": "comp-game-modern-dangerous-sung-jinwoo",
            "knownWorldId": "known-world-game-modern-dangerous",
            "name": "Sung Jinwoo",
            "cost": 20,
            "description": "The Shadow Monarch whose unique leveling ability, overwhelming physical growth and shadow army place him at the top tier."
        },
        {
            "id": "comp-game-modern-dangerous-cha-hae-in",
            "knownWorldId": "known-world-game-modern-dangerous",
            "name": "Cha Hae-In",
            "cost": 16,
            "description": "An elite S-Rank Hunter and exceptional swordswoman with extraordinary speed and combat awareness."
        },
        {
            "id": "comp-game-modern-dangerous-yoo-jinho",
            "knownWorldId": "known-world-game-modern-dangerous",
            "name": "Yoo Jinho",
            "cost": 7,
            "description": "A loyal and resourceful hunter whose leadership and financial support make him a dependable partner."
        },
        {
            "id": "comp-game-modern-dangerous-go-gunhee",
            "knownWorldId": "known-world-game-modern-dangerous",
            "name": "Go Gunhee",
            "cost": 13,
            "description": "The respected chairman of the Korean Hunters Association, possessing immense strength and sound judgment."
        },
        {
            "id": "comp-game-modern-dangerous-baek-yoonho",
            "knownWorldId": "known-world-game-modern-dangerous",
            "name": "Baek Yoonho",
            "cost": 14,
            "description": "An S-Rank Hunter whose transformation ability grants powerful close-combat strength and resilience."
        },
        {
            "id": "comp-game-modern-dystopian-seong-gi-hun",
            "knownWorldId": "known-world-game-modern-dystopian",
            "name": "Seong Gi-hun",
            "cost": 5,
            "description": "A compassionate but flawed contestant whose empathy, persistence and game experience help others survive."
        },
        {
            "id": "comp-game-modern-dystopian-cho-sang-woo",
            "knownWorldId": "known-world-game-modern-dystopian",
            "name": "Cho Sang-woo",
            "cost": 6,
            "description": "A highly intelligent strategist whose financial and analytical skills make him formidable under pressure."
        },
        {
            "id": "comp-game-modern-dystopian-kang-sae-byeok",
            "knownWorldId": "known-world-game-modern-dystopian",
            "name": "Kang Sae-byeok",
            "cost": 8,
            "description": "A resourceful North Korean defector with exceptional stealth, survival instincts and knife skills."
        },
        {
            "id": "comp-game-modern-dystopian-hwang-jun-ho",
            "knownWorldId": "known-world-game-modern-dystopian",
            "name": "Hwang Jun-ho",
            "cost": 7,
            "description": "A determined police officer and investigator skilled at infiltration and uncovering hidden operations."
        },
        {
            "id": "comp-game-modern-dystopian-ali-abdul",
            "knownWorldId": "known-world-game-modern-dystopian",
            "name": "Ali Abdul",
            "cost": 6,
            "description": "A strong, kind-hearted worker whose loyalty and physical strength make him a valuable teammate."
        },
        {
            "id": "comp-game-modern-collapse-kim-dokja",
            "knownWorldId": "known-world-game-modern-collapse",
            "name": "Kim Dokja",
            "cost": 17,
            "description": "A reader turned strategist who understands the scenarios deeply and uses knowledge, contracts and quick decisions to survive."
        },
        {
            "id": "comp-game-modern-collapse-yoo-joonghyuk",
            "knownWorldId": "known-world-game-modern-collapse",
            "name": "Yoo Joonghyuk",
            "cost": 19,
            "description": "A battle-hardened regressor with extraordinary combat ability and experience across repeated timelines."
        },
        {
            "id": "comp-game-modern-collapse-han-sooyoung",
            "knownWorldId": "known-world-game-modern-collapse",
            "name": "Han Sooyoung",
            "cost": 15,
            "description": "A sharp-witted writer and schemer whose creativity, deception and combat growth make her a formidable ally."
        },
        {
            "id": "comp-game-modern-collapse-jung-heewon",
            "knownWorldId": "known-world-game-modern-collapse",
            "name": "Jung Heewon",
            "cost": 14,
            "description": "A courageous fighter whose swordsmanship and righteous fury make her especially effective against evil beings."
        },
        {
            "id": "comp-game-modern-collapse-lee-hyunsung",
            "knownWorldId": "known-world-game-modern-collapse",
            "name": "Lee Hyunsung",
            "cost": 12,
            "description": "A loyal former soldier whose defensive skills and Iron Body ability make him a reliable shield for the group."
        },
        {
            "id": "comp-game-near-future-slice-kenji-koiso",
            "knownWorldId": "known-world-game-near-future-slice",
            "name": "Kenji Koiso",
            "cost": 6,
            "description": "A gifted teenage programmer whose mathematical skill and calm problem-solving help defend OZ."
        },
        {
            "id": "comp-game-near-future-slice-natsuki-shinohara",
            "knownWorldId": "known-world-game-near-future-slice",
            "name": "Natsuki Shinohara",
            "cost": 5,
            "description": "A resourceful and socially perceptive student whose family ties and courage help unite people."
        },
        {
            "id": "comp-game-near-future-slice-wabisuke-jinnouchi",
            "knownWorldId": "known-world-game-near-future-slice",
            "name": "Wabisuke Jinnouchi",
            "cost": 8,
            "description": "A brilliant but troubled programmer whose artificial intelligence work can reshape the digital world."
        },
        {
            "id": "comp-game-near-future-slice-sakae-jinnouchi",
            "knownWorldId": "known-world-game-near-future-slice",
            "name": "Sakae Jinnouchi",
            "cost": 7,
            "description": "The formidable family matriarch whose leadership and connections mobilize a community in crisis."
        },
        {
            "id": "comp-game-near-future-slice-kazuma-ikezawa-king-kazma",
            "knownWorldId": "known-world-game-near-future-slice",
            "name": "Kazuma Ikezawa / King Kazma",
            "cost": 13,
            "description": "A champion OZ fighter whose martial-arts avatar can defeat powerful opponents in virtual combat."
        },
        {
            "id": "comp-game-near-future-adventure-kirito-kazuto-kirigaya",
            "knownWorldId": "known-world-game-near-future-adventure",
            "name": "Kirito / Kazuto Kirigaya",
            "cost": 17,
            "description": "An elite dual-wielding swordsman whose reflexes, game knowledge and adaptability make him a top-tier player."
        },
        {
            "id": "comp-game-near-future-adventure-asuna-yuuki",
            "knownWorldId": "known-world-game-near-future-adventure",
            "name": "Asuna Yuuki",
            "cost": 16,
            "description": "A lightning-fast rapier specialist and capable leader whose courage and precision shine in battle."
        },
        {
            "id": "comp-game-near-future-adventure-sinon-shino-asada",
            "knownWorldId": "known-world-game-near-future-adventure",
            "name": "Sinon / Shino Asada",
            "cost": 13,
            "description": "A precise long-range marksman whose focus and tactical awareness make her an exceptional ranged ally."
        },
        {
            "id": "comp-game-near-future-adventure-leafa-suguha-kirigaya",
            "knownWorldId": "known-world-game-near-future-adventure",
            "name": "Leafa / Suguha Kirigaya",
            "cost": 13,
            "description": "A skilled Sylph swordswoman with aerial mobility, strong swordplay and healing magic."
        },
        {
            "id": "comp-game-near-future-adventure-klein-ryotaro-tsuboi",
            "knownWorldId": "known-world-game-near-future-adventure",
            "name": "Klein / Ryotaro Tsuboi",
            "cost": 9,
            "description": "A dependable katana user and guild leader whose loyalty and teamwork make him a trusted companion."
        },
        {
            "id": "comp-game-near-future-dangerous-kaname-sudou",
            "knownWorldId": "known-world-game-near-future-dangerous",
            "name": "Kaname Sudou",
            "cost": 14,
            "description": "A resourceful player whose powerful Sigil evolves into versatile weapon creation and tactical combat options."
        },
        {
            "id": "comp-game-near-future-dangerous-shuka-karino",
            "knownWorldId": "known-world-game-near-future-dangerous",
            "name": "Shuka Karino",
            "cost": 14,
            "description": "A fearless top-ranked player whose thread-manipulating Sigil makes her deadly at close and mid range."
        },
        {
            "id": "comp-game-near-future-dangerous-rein-kashiwagi",
            "knownWorldId": "known-world-game-near-future-dangerous",
            "name": "Rein Kashiwagi",
            "cost": 11,
            "description": "A brilliant analyst whose information-gathering Sigil and strategic mind help predict opponents’ moves."
        },
        {
            "id": "comp-game-near-future-dangerous-ryuuji-maesaka",
            "knownWorldId": "known-world-game-near-future-dangerous",
            "name": "Ryuuji Maesaka",
            "cost": 12,
            "description": "A tough and dependable fighter whose Sigil grants powerful defensive and combat utility."
        },
        {
            "id": "comp-game-near-future-dangerous-sui-souta",
            "knownWorldId": "known-world-game-near-future-dangerous",
            "name": "Sui / Souta",
            "cost": 12,
            "description": "A dual-personality player whose water-manipulating Sigil provides flexible ranged attacks and battlefield control."
        },
        {
            "id": "comp-game-near-future-dystopian-wade-watts-parzival",
            "knownWorldId": "known-world-game-near-future-dystopian",
            "name": "Wade Watts / Parzival",
            "cost": 7,
            "description": "A determined OASIS gunter whose encyclopedic knowledge of pop culture and puzzle-solving drive his quest."
        },
        {
            "id": "comp-game-near-future-dystopian-samantha-cook-art3mis",
            "knownWorldId": "known-world-game-near-future-dystopian",
            "name": "Samantha Cook / Art3mis",
            "cost": 8,
            "description": "A skilled gunter and activist whose research, agility and courage make her a strong partner."
        },
        {
            "id": "comp-game-near-future-dystopian-helen-harris-aech",
            "knownWorldId": "known-world-game-near-future-dystopian",
            "name": "Helen Harris / Aech",
            "cost": 8,
            "description": "A resourceful mechanic and loyal friend with excellent combat-game skills and technical knowledge."
        },
        {
            "id": "comp-game-near-future-dystopian-toshiro-yoshiaki-daito",
            "knownWorldId": "known-world-game-near-future-dystopian",
            "name": "Toshiro Yoshiaki / Daito",
            "cost": 9,
            "description": "A disciplined gunter and skilled OASIS combatant who values loyalty and teamwork."
        },
        {
            "id": "comp-game-near-future-dystopian-ogden-morrow",
            "knownWorldId": "known-world-game-near-future-dystopian",
            "name": "Ogden Morrow",
            "cost": 6,
            "description": "A pioneering creator of the OASIS whose experience and resources can guide the team."
        },
        {
            "id": "comp-game-near-future-collapse-ryohei-arisu",
            "knownWorldId": "known-world-game-near-future-collapse",
            "name": "Ryohei Arisu",
            "cost": 7,
            "description": "A sharp analytical thinker whose game theory and pattern recognition help solve deadly challenges."
        },
        {
            "id": "comp-game-near-future-collapse-yuzuha-usagi",
            "knownWorldId": "known-world-game-near-future-collapse",
            "name": "Yuzuha Usagi",
            "cost": 9,
            "description": "An athletic climber and survivor whose agility, tracking and composure make her an excellent partner."
        },
        {
            "id": "comp-game-near-future-collapse-shuntaro-chishiya",
            "knownWorldId": "known-world-game-near-future-collapse",
            "name": "Shuntaro Chishiya",
            "cost": 8,
            "description": "A calculating strategist who reads people and game mechanics with exceptional precision."
        },
        {
            "id": "comp-game-near-future-collapse-hikari-kuina",
            "knownWorldId": "known-world-game-near-future-collapse",
            "name": "Hikari Kuina",
            "cost": 10,
            "description": "A skilled martial artist whose agility and determination make her a formidable close-range fighter."
        },
        {
            "id": "comp-game-near-future-collapse-ann-rizuna",
            "knownWorldId": "known-world-game-near-future-collapse",
            "name": "Ann Rizuna",
            "cost": 7,
            "description": "A composed forensic specialist whose scientific reasoning and observation uncover crucial clues."
        },
        {
            "id": "comp-game-far-future-slice-the-traveler",
            "knownWorldId": "known-world-game-far-future-slice",
            "name": "The Traveler",
            "cost": 12,
            "description": "A resourceful interstellar explorer whose journey links the galaxy’s mysteries."
        },
        {
            "id": "comp-game-far-future-slice-nada",
            "knownWorldId": "known-world-game-far-future-slice",
            "name": "Nada",
            "cost": 10,
            "description": "An enigmatic Atlas entity who guides the Traveler through the simulation."
        },
        {
            "id": "comp-game-far-future-slice-polo",
            "knownWorldId": "known-world-game-far-future-slice",
            "name": "Polo",
            "cost": 9,
            "description": "A fellow explorer and cartographer who shares discoveries across the stars."
        },
        {
            "id": "comp-game-far-future-slice-artemis",
            "knownWorldId": "known-world-game-far-future-slice",
            "name": "Artemis",
            "cost": 8,
            "description": "A mysterious figure whose fate is bound to the Atlas interface."
        },
        {
            "id": "comp-game-far-future-slice-apollo",
            "knownWorldId": "known-world-game-far-future-slice",
            "name": "Apollo",
            "cost": 8,
            "description": "A mysterious figure associated with the Atlas path and its secrets."
        },
        {
            "id": "comp-game-far-future-adventure-lilith",
            "knownWorldId": "known-world-game-far-future-adventure",
            "name": "Lilith",
            "cost": 18,
            "description": "A legendary Siren whose powers make her one of Pandora’s most formidable allies."
        },
        {
            "id": "comp-game-far-future-adventure-moxxi",
            "knownWorldId": "known-world-game-far-future-adventure",
            "name": "Moxxi",
            "cost": 8,
            "description": "A charismatic proprietor and fixer who knows every dangerous corner of the frontier."
        },
        {
            "id": "comp-game-far-future-adventure-claptrap",
            "knownWorldId": "known-world-game-far-future-adventure",
            "name": "Claptrap",
            "cost": 5,
            "description": "A wisecracking robot whose unlikely persistence repeatedly saves the day."
        },
        {
            "id": "comp-game-far-future-adventure-brick",
            "knownWorldId": "known-world-game-far-future-adventure",
            "name": "Brick",
            "cost": 14,
            "description": "A former bandit leader whose raw strength makes him a frontline powerhouse."
        },
        {
            "id": "comp-game-far-future-adventure-mordecai",
            "knownWorldId": "known-world-game-far-future-adventure",
            "name": "Mordecai",
            "cost": 13,
            "description": "A deadly hunter and master sniper with a loyal bloodwing companion."
        },
        {
            "id": "comp-game-far-future-dangerous-ikora-rey",
            "knownWorldId": "known-world-game-far-future-dangerous",
            "name": "Ikora Rey",
            "cost": 15,
            "description": "A powerful Warlock and Vanguard leader, famed for her command of the Light."
        },
        {
            "id": "comp-game-far-future-dangerous-zavala",
            "knownWorldId": "known-world-game-far-future-dangerous",
            "name": "Zavala",
            "cost": 15,
            "description": "The disciplined Titan who leads the Vanguard and protects the Last City."
        },
        {
            "id": "comp-game-far-future-dangerous-cayde-6",
            "knownWorldId": "known-world-game-far-future-dangerous",
            "name": "Cayde-6",
            "cost": 14,
            "description": "A quick-witted Hunter whose courage and skill made him a legendary Guardian."
        },
        {
            "id": "comp-game-far-future-dangerous-eris-morn",
            "knownWorldId": "known-world-game-far-future-dangerous",
            "name": "Eris Morn",
            "cost": 13,
            "description": "A hardened occult specialist who studies the Hive and their dark powers."
        },
        {
            "id": "comp-game-far-future-dangerous-saint-14",
            "knownWorldId": "known-world-game-far-future-dangerous",
            "name": "Saint-14",
            "cost": 17,
            "description": "A legendary Titan whose Light and defensive skill inspire humanity."
        },
        {
            "id": "comp-game-far-future-dystopian-astrocreator-azaryn",
            "knownWorldId": "known-world-game-far-future-dystopian",
            "name": "Astrocreator Azaryn",
            "cost": 16,
            "description": "A legendary paragon whose botanical knowledge and unusual origins make her a rare imperial leader."
        },
        {
            "id": "comp-game-far-future-dystopian-keides-scion-of-vagros",
            "knownWorldId": "known-world-game-far-future-dystopian",
            "name": "Keides, Scion of Vagros",
            "cost": 14,
            "description": "A scion of Vagros whose investigation and diplomacy bring a personal story to the galactic stage."
        },
        {
            "id": "comp-game-far-future-dystopian-the-oracle",
            "knownWorldId": "known-world-game-far-future-dystopian",
            "name": "The Oracle",
            "cost": 12,
            "description": "An advanced artificial intelligence whose administrative expertise can guide an empire."
        },
        {
            "id": "comp-game-far-future-dystopian-s875-1-warform",
            "knownWorldId": "known-world-game-far-future-dystopian",
            "name": "S875.1 Warform",
            "cost": 15,
            "description": "An ancient combat machine recovered from a hostile world, built for frontline command."
        },
        {
            "id": "comp-game-far-future-dystopian-gray",
            "knownWorldId": "known-world-game-far-future-dystopian",
            "name": "Gray",
            "cost": 16,
            "description": "A nanite entity from the L-Cluster that can serve an empire in an unusual official role."
        },
        {
            "id": "comp-game-far-future-collapse-isaac-clarke",
            "knownWorldId": "known-world-game-far-future-collapse",
            "name": "Isaac Clarke",
            "cost": 13,
            "description": "An engineer forced to survive the Necromorph outbreak through ingenuity and resolve."
        },
        {
            "id": "comp-game-far-future-collapse-nicole-brennan",
            "knownWorldId": "known-world-game-far-future-collapse",
            "name": "Nicole Brennan",
            "cost": 8,
            "description": "A medical officer whose connection to Isaac drives the Ishimura tragedy."
        },
        {
            "id": "comp-game-far-future-collapse-ellie-langford",
            "knownWorldId": "known-world-game-far-future-collapse",
            "name": "Ellie Langford",
            "cost": 9,
            "description": "A survivor and pilot who becomes a vital ally in the fight to escape."
        },
        {
            "id": "comp-game-far-future-collapse-john-carver",
            "knownWorldId": "known-world-game-far-future-collapse",
            "name": "John Carver",
            "cost": 12,
            "description": "A hardened soldier who joins Isaac against the Necromorph threat."
        },
        {
            "id": "comp-game-far-future-collapse-kendra-daniels",
            "knownWorldId": "known-world-game-far-future-collapse",
            "name": "Kendra Daniels",
            "cost": 7,
            "description": "An officer whose actions help unleash the disaster aboard the Ishimura."
        },
        {
            "id": "comp-mythos-prehistoric-slice-hercules",
            "knownWorldId": "known-world-mythos-prehistoric-slice",
            "name": "Hercules",
            "cost": 16,
            "description": "The son of Zeus who earns his place among heroes through strength and compassion."
        },
        {
            "id": "comp-mythos-prehistoric-slice-megara",
            "knownWorldId": "known-world-mythos-prehistoric-slice",
            "name": "Megara",
            "cost": 7,
            "description": "A sharp-witted woman who refuses to be defined by her past."
        },
        {
            "id": "comp-mythos-prehistoric-slice-phil",
            "knownWorldId": "known-world-mythos-prehistoric-slice",
            "name": "Phil",
            "cost": 8,
            "description": "The gruff satyr trainer who turns Hercules into a true hero."
        },
        {
            "id": "comp-mythos-prehistoric-slice-pegasus",
            "knownWorldId": "known-world-mythos-prehistoric-slice",
            "name": "Pegasus",
            "cost": 9,
            "description": "Hercules’ loyal winged companion and trusted transport."
        },
        {
            "id": "comp-mythos-prehistoric-slice-hades",
            "knownWorldId": "known-world-mythos-prehistoric-slice",
            "name": "Hades",
            "cost": 19,
            "description": "The scheming god of the Underworld, dangerous through magic and cunning."
        },
        {
            "id": "comp-mythos-prehistoric-adventure-odysseus",
            "knownWorldId": "known-world-mythos-prehistoric-adventure",
            "name": "Odysseus",
            "cost": 12,
            "description": "The resourceful king of Ithaca whose cunning sustains his long journey home."
        },
        {
            "id": "comp-mythos-prehistoric-adventure-penelope",
            "knownWorldId": "known-world-mythos-prehistoric-adventure",
            "name": "Penelope",
            "cost": 6,
            "description": "The steadfast queen who protects her household while awaiting her husband."
        },
        {
            "id": "comp-mythos-prehistoric-adventure-telemachus",
            "knownWorldId": "known-world-mythos-prehistoric-adventure",
            "name": "Telemachus",
            "cost": 7,
            "description": "Odysseus’ son, who grows into a leader in his father’s absence."
        },
        {
            "id": "comp-mythos-prehistoric-adventure-athena",
            "knownWorldId": "known-world-mythos-prehistoric-adventure",
            "name": "Athena",
            "cost": 18,
            "description": "The goddess of wisdom who repeatedly guides and protects Odysseus."
        },
        {
            "id": "comp-mythos-prehistoric-adventure-circe",
            "knownWorldId": "known-world-mythos-prehistoric-adventure",
            "name": "Circe",
            "cost": 15,
            "description": "The powerful enchantress who tests and aids Odysseus on his voyage."
        },
        {
            "id": "comp-mythos-prehistoric-dangerous-kratos",
            "knownWorldId": "known-world-mythos-prehistoric-dangerous",
            "name": "Kratos",
            "cost": 20,
            "description": "A Spartan warrior and god-slayer whose strength is matched by hard-won restraint."
        },
        {
            "id": "comp-mythos-prehistoric-dangerous-atreus",
            "knownWorldId": "known-world-mythos-prehistoric-dangerous",
            "name": "Atreus",
            "cost": 13,
            "description": "Kratos’ son, an archer whose giant heritage gives him unusual power."
        },
        {
            "id": "comp-mythos-prehistoric-dangerous-freya",
            "knownWorldId": "known-world-mythos-prehistoric-dangerous",
            "name": "Freya",
            "cost": 17,
            "description": "A Vanir goddess with formidable magic, combat skill, and deep knowledge."
        },
        {
            "id": "comp-mythos-prehistoric-dangerous-mimir",
            "knownWorldId": "known-world-mythos-prehistoric-dangerous",
            "name": "Mimir",
            "cost": 8,
            "description": "A severed head whose counsel draws on vast knowledge of the Nine Realms."
        },
        {
            "id": "comp-mythos-prehistoric-dangerous-brok",
            "knownWorldId": "known-world-mythos-prehistoric-dangerous",
            "name": "Brok",
            "cost": 9,
            "description": "A master dwarf-smith and steadfast ally who crafts legendary equipment."
        },
        {
            "id": "comp-mythos-prehistoric-dystopian-perseus",
            "knownWorldId": "known-world-mythos-prehistoric-dystopian",
            "name": "Perseus",
            "cost": 15,
            "description": "The heroic slayer of Medusa who challenges the gods’ designs."
        },
        {
            "id": "comp-mythos-prehistoric-dystopian-andromeda",
            "knownWorldId": "known-world-mythos-prehistoric-dystopian",
            "name": "Andromeda",
            "cost": 7,
            "description": "The princess whose fate becomes central to Perseus’ quest."
        },
        {
            "id": "comp-mythos-prehistoric-dystopian-zeus",
            "knownWorldId": "known-world-mythos-prehistoric-dystopian",
            "name": "Zeus",
            "cost": 20,
            "description": "King of the gods, whose power and pride shape the conflict."
        },
        {
            "id": "comp-mythos-prehistoric-dystopian-acrisius",
            "knownWorldId": "known-world-mythos-prehistoric-dystopian",
            "name": "Acrisius",
            "cost": 10,
            "description": "A king whose actions set the tragedy in motion."
        },
        {
            "id": "comp-mythos-prehistoric-dystopian-calibos",
            "knownWorldId": "known-world-mythos-prehistoric-dystopian",
            "name": "Calibos",
            "cost": 14,
            "description": "A monstrous prince whose curse makes him a terror to the kingdom."
        },
        {
            "id": "comp-mythos-prehistoric-collapse-sif",
            "knownWorldId": "known-world-mythos-prehistoric-collapse",
            "name": "Sif",
            "cost": 12,
            "description": "The goddess of the Aesir whose skill and loyalty make her a trusted ally."
        },
        {
            "id": "comp-mythos-prehistoric-collapse-heimdall",
            "knownWorldId": "known-world-mythos-prehistoric-collapse",
            "name": "Heimdall",
            "cost": 17,
            "description": "The watchman of the gods, whose perception and vigilance guard the realms."
        },
        {
            "id": "comp-mythos-prehistoric-collapse-loki",
            "knownWorldId": "known-world-mythos-prehistoric-collapse",
            "name": "Loki",
            "cost": 17,
            "description": "The trickster whose shifting loyalties shape the fate of the gods."
        },
        {
            "id": "comp-mythos-prehistoric-collapse-siegfried",
            "knownWorldId": "known-world-mythos-prehistoric-collapse",
            "name": "Siegfried",
            "cost": 15,
            "description": "A legendary hero associated with the slaying of dragons and heroic trials."
        },
        {
            "id": "comp-mythos-prehistoric-collapse-brunhilde",
            "knownWorldId": "known-world-mythos-prehistoric-collapse",
            "name": "Brunhilde",
            "cost": 13,
            "description": "The Valkyrie leader who seeks to avert catastrophe through courage and guile."
        },
        {
            "id": "comp-mythos-medieval-slice-holo",
            "knownWorldId": "known-world-mythos-medieval-slice",
            "name": "Holo",
            "cost": 12,
            "description": "A wise wolf deity whose insight into trade and human nature guides the journey."
        },
        {
            "id": "comp-mythos-medieval-slice-kraft-lawrence",
            "knownWorldId": "known-world-mythos-medieval-slice",
            "name": "Kraft Lawrence",
            "cost": 6,
            "description": "A traveling merchant whose bargaining skill and pragmatism keep the pair moving."
        },
        {
            "id": "comp-mythos-medieval-slice-nora-arendt",
            "knownWorldId": "known-world-mythos-medieval-slice",
            "name": "Nora Arendt",
            "cost": 7,
            "description": "A young shepherdess whose skill with sheep makes her an invaluable companion."
        },
        {
            "id": "comp-mythos-medieval-slice-eve-boland",
            "knownWorldId": "known-world-mythos-medieval-slice",
            "name": "Eve Boland",
            "cost": 8,
            "description": "A shrewd merchant whose ambitions and alliances complicate the trading road."
        },
        {
            "id": "comp-mythos-medieval-slice-myuri",
            "knownWorldId": "known-world-mythos-medieval-slice",
            "name": "Myuri",
            "cost": 9,
            "description": "A wolf-girl whose curiosity and heritage connect her to Holo and Lawrence."
        },
        {
            "id": "comp-mythos-medieval-adventure-gawain",
            "knownWorldId": "known-world-mythos-medieval-adventure",
            "name": "Gawain",
            "cost": 14,
            "description": "A celebrated knight of the Round Table, renowned for courage and chivalry."
        },
        {
            "id": "comp-mythos-medieval-adventure-nimue",
            "knownWorldId": "known-world-mythos-medieval-adventure",
            "name": "Nimue",
            "cost": 16,
            "description": "A mysterious lake sorceress whose magic is deeply tied to the sword Excalibur."
        },
        {
            "id": "comp-mythos-medieval-adventure-mordred",
            "knownWorldId": "known-world-mythos-medieval-adventure",
            "name": "Mordred",
            "cost": 15,
            "description": "Arthur’s rebellious son, whose claim to the throne brings ruin to Camelot."
        },
        {
            "id": "comp-mythos-medieval-adventure-percival",
            "knownWorldId": "known-world-mythos-medieval-adventure",
            "name": "Percival",
            "cost": 13,
            "description": "A knight of the Grail tradition whose spiritual purity guides his quest."
        },
        {
            "id": "comp-mythos-medieval-adventure-morgan-le-fay",
            "knownWorldId": "known-world-mythos-medieval-adventure",
            "name": "Morgan le Fay",
            "cost": 17,
            "description": "A powerful enchantress whose shifting loyalties shape the fate of Camelot."
        },
        {
            "id": "comp-mythos-medieval-dangerous-hyakkimaru",
            "knownWorldId": "known-world-mythos-medieval-dangerous",
            "name": "Hyakkimaru",
            "cost": 15,
            "description": "A young warrior whose stolen body parts drive his quest to reclaim humanity."
        },
        {
            "id": "comp-mythos-medieval-dangerous-dororo",
            "knownWorldId": "known-world-mythos-medieval-dangerous",
            "name": "Dororo",
            "cost": 6,
            "description": "A resilient child thief who becomes Hyakkimaru’s closest companion."
        },
        {
            "id": "comp-mythos-medieval-dangerous-tahomaru",
            "knownWorldId": "known-world-mythos-medieval-dangerous",
            "name": "Tahomaru",
            "cost": 10,
            "description": "The ambitious brother whose choices are shaped by the cost of his family’s bargain."
        },
        {
            "id": "comp-mythos-medieval-dangerous-mio",
            "knownWorldId": "known-world-mythos-medieval-dangerous",
            "name": "Mio",
            "cost": 5,
            "description": "A compassionate woman whose kindness gives hope to abandoned children."
        },
        {
            "id": "comp-mythos-medieval-dangerous-biwamaru",
            "knownWorldId": "known-world-mythos-medieval-dangerous",
            "name": "Biwamaru",
            "cost": 9,
            "description": "A blind monk who understands the spiritual forces surrounding Hyakkimaru."
        },
        {
            "id": "comp-mythos-medieval-dystopian-the-penitent-one",
            "knownWorldId": "known-world-mythos-medieval-dystopian",
            "name": "The Penitent One",
            "cost": 17,
            "description": "A silent warrior who endures the land’s penance and confronts its monstrous faith."
        },
        {
            "id": "comp-mythos-medieval-dystopian-deogracias",
            "knownWorldId": "known-world-mythos-medieval-dystopian",
            "name": "Deogracias",
            "cost": 7,
            "description": "A learned guide who explains the twisted religious history of Cvstodia."
        },
        {
            "id": "comp-mythos-medieval-dystopian-viridiana",
            "knownWorldId": "known-world-mythos-medieval-dystopian",
            "name": "Viridiana",
            "cost": 10,
            "description": "A pilgrim whose aid can sustain the Penitent One on his journey."
        },
        {
            "id": "comp-mythos-medieval-dystopian-esdras",
            "knownWorldId": "known-world-mythos-medieval-dystopian",
            "name": "Esdras",
            "cost": 13,
            "description": "A knight whose loyalty to the church leads him into conflict."
        },
        {
            "id": "comp-mythos-medieval-dystopian-crisanta",
            "knownWorldId": "known-world-mythos-medieval-dystopian",
            "name": "Crisanta",
            "cost": 16,
            "description": "A formidable warrior whose duty and faith make her a central adversary."
        },
        {
            "id": "comp-mythos-medieval-collapse-dante",
            "knownWorldId": "known-world-mythos-medieval-collapse",
            "name": "Dante",
            "cost": 13,
            "description": "The pilgrim who journeys through Hell in search of Beatrice."
        },
        {
            "id": "comp-mythos-medieval-collapse-virgil",
            "knownWorldId": "known-world-mythos-medieval-collapse",
            "name": "Virgil",
            "cost": 16,
            "description": "The poet and guide who leads Dante through the circles of the infernal realm."
        },
        {
            "id": "comp-mythos-medieval-collapse-beatrice",
            "knownWorldId": "known-world-mythos-medieval-collapse",
            "name": "Beatrice",
            "cost": 8,
            "description": "The beloved whose fate motivates Dante’s descent."
        },
        {
            "id": "comp-mythos-medieval-collapse-lucifer",
            "knownWorldId": "known-world-mythos-medieval-collapse",
            "name": "Lucifer",
            "cost": 20,
            "description": "The fallen angel and ruler of the deepest pit of Hell."
        },
        {
            "id": "comp-mythos-medieval-collapse-minos",
            "knownWorldId": "known-world-mythos-medieval-collapse",
            "name": "Minos",
            "cost": 12,
            "description": "The infernal judge who assigns the damned to their eternal circles."
        },
        {
            "id": "comp-mythos-industrial-slice-ginko",
            "knownWorldId": "known-world-mythos-industrial-slice",
            "name": "Ginko",
            "cost": 10,
            "description": "A traveling Mushi Master who investigates strange lifeforms and helps those affected."
        },
        {
            "id": "comp-mythos-industrial-slice-adashino",
            "knownWorldId": "known-world-mythos-industrial-slice",
            "name": "Adashino",
            "cost": 6,
            "description": "A collector whose curiosity draws him to unusual Mushi and their effects."
        },
        {
            "id": "comp-mythos-industrial-slice-tanyuu-karibusa",
            "knownWorldId": "known-world-mythos-industrial-slice",
            "name": "Tanyuu Karibusa",
            "cost": 8,
            "description": "A blind woman whose inherited gift lets her record Mushi knowledge."
        },
        {
            "id": "comp-mythos-industrial-slice-nui",
            "knownWorldId": "known-world-mythos-industrial-slice",
            "name": "Nui",
            "cost": 9,
            "description": "A Mushi researcher whose history intersects with Ginko’s work."
        },
        {
            "id": "comp-mythos-industrial-slice-isaza",
            "knownWorldId": "known-world-mythos-industrial-slice",
            "name": "Isaza",
            "cost": 7,
            "description": "A knowledgeable villager whose experience offers insight into Mushi phenomena."
        },
        {
            "id": "comp-mythos-industrial-adventure-rick-oconnell",
            "knownWorldId": "known-world-mythos-industrial-adventure",
            "name": "Rick O’Connell",
            "cost": 12,
            "description": "A resourceful adventurer and soldier who repeatedly battles ancient threats."
        },
        {
            "id": "comp-mythos-industrial-adventure-evelyn-carnahan",
            "knownWorldId": "known-world-mythos-industrial-adventure",
            "name": "Evelyn Carnahan",
            "cost": 8,
            "description": "An Egyptologist whose knowledge and courage are essential to the expedition."
        },
        {
            "id": "comp-mythos-industrial-adventure-jonathan-carnahan",
            "knownWorldId": "known-world-mythos-industrial-adventure",
            "name": "Jonathan Carnahan",
            "cost": 6,
            "description": "Evelyn’s roguish brother, whose opportunism often hides genuine loyalty."
        },
        {
            "id": "comp-mythos-industrial-adventure-ardeth-bay",
            "knownWorldId": "known-world-mythos-industrial-adventure",
            "name": "Ardeth Bay",
            "cost": 10,
            "description": "A Medjai warrior sworn to protect the world from ancient evil."
        },
        {
            "id": "comp-mythos-industrial-adventure-imhotep",
            "knownWorldId": "known-world-mythos-industrial-adventure",
            "name": "Imhotep",
            "cost": 18,
            "description": "The resurrected high priest whose supernatural power threatens the living."
        },
        {
            "id": "comp-mythos-industrial-dangerous-cthulhu",
            "knownWorldId": "known-world-mythos-industrial-dangerous",
            "name": "Cthulhu",
            "cost": 20,
            "description": "The Great Old One whose awakening represents cosmic terror beyond human scale."
        },
        {
            "id": "comp-mythos-industrial-dangerous-nyarlathotep",
            "knownWorldId": "known-world-mythos-industrial-dangerous",
            "name": "Nyarlathotep",
            "cost": 20,
            "description": "A cosmic trickster and messenger whose masks manipulate human affairs."
        },
        {
            "id": "comp-mythos-industrial-dangerous-yog-sothoth",
            "knownWorldId": "known-world-mythos-industrial-dangerous",
            "name": "Yog-Sothoth",
            "cost": 20,
            "description": "An outer god embodying the totality of space-time and cosmic knowledge."
        },
        {
            "id": "comp-mythos-industrial-dangerous-randolph-carter",
            "knownWorldId": "known-world-mythos-industrial-dangerous",
            "name": "Randolph Carter",
            "cost": 8,
            "description": "An occult investigator whose encounters span the Dreamlands and cosmic mysteries."
        },
        {
            "id": "comp-mythos-industrial-dangerous-henry-armitage",
            "knownWorldId": "known-world-mythos-industrial-dangerous",
            "name": "Henry Armitage",
            "cost": 7,
            "description": "A scholar whose expertise helps confront the Cthulhu Mythos."
        },
        {
            "id": "comp-mythos-industrial-dystopian-the-bazaar",
            "knownWorldId": "known-world-mythos-industrial-dystopian",
            "name": "The Bazaar",
            "cost": 18,
            "description": "A vast, enigmatic entity whose arrival reshaped the city and its economy."
        },
        {
            "id": "comp-mythos-industrial-dystopian-the-vake",
            "knownWorldId": "known-world-mythos-industrial-dystopian",
            "name": "The Vake",
            "cost": 16,
            "description": "A monstrous presence whose identity and influence haunt the city’s mysteries."
        },
        {
            "id": "comp-mythos-industrial-dystopian-mr-pages",
            "knownWorldId": "known-world-mythos-industrial-dystopian",
            "name": "Mr Pages",
            "cost": 13,
            "description": "One of the Masters of the Bazaar, associated with secrets and correspondence."
        },
        {
            "id": "comp-mythos-industrial-dystopian-the-masters",
            "knownWorldId": "known-world-mythos-industrial-dystopian",
            "name": "The Masters",
            "cost": 17,
            "description": "The mysterious rulers whose schemes govern the Neath’s commerce and fate."
        },
        {
            "id": "comp-mythos-industrial-dystopian-the-revolutionary",
            "knownWorldId": "known-world-mythos-industrial-dystopian",
            "name": "The Revolutionary",
            "cost": 10,
            "description": "A revolutionary figure working against the city’s established order."
        },
        {
            "id": "comp-mythos-industrial-collapse-hellboy",
            "knownWorldId": "known-world-mythos-industrial-collapse",
            "name": "Hellboy",
            "cost": 18,
            "description": "A demon-born investigator who fights supernatural threats with the B.P.R.D."
        },
        {
            "id": "comp-mythos-industrial-collapse-abe-sapien",
            "knownWorldId": "known-world-mythos-industrial-collapse",
            "name": "Abe Sapien",
            "cost": 12,
            "description": "An amphibious psychic whose empathy and insight aid the team."
        },
        {
            "id": "comp-mythos-industrial-collapse-liz-sherman",
            "knownWorldId": "known-world-mythos-industrial-collapse",
            "name": "Liz Sherman",
            "cost": 15,
            "description": "A pyrokinetic agent whose fire powers are both weapon and burden."
        },
        {
            "id": "comp-mythos-industrial-collapse-johann-kraus",
            "knownWorldId": "known-world-mythos-industrial-collapse",
            "name": "Johann Kraus",
            "cost": 11,
            "description": "A spectral agent who investigates paranormal events through unusual perception."
        },
        {
            "id": "comp-mythos-industrial-collapse-lobster-johnson",
            "knownWorldId": "known-world-mythos-industrial-collapse",
            "name": "Lobster Johnson",
            "cost": 14,
            "description": "A masked vigilante and pulp hero whose legacy inspires supernatural justice."
        },
        {
            "id": "comp-mythos-modern-slice-takashi-natsume",
            "knownWorldId": "known-world-mythos-modern-slice",
            "name": "Takashi Natsume",
            "cost": 10,
            "description": "A kind-hearted teenager who can see spirits and helps them find peace."
        },
        {
            "id": "comp-mythos-modern-slice-madara-nyanko-sensei",
            "knownWorldId": "known-world-mythos-modern-slice",
            "name": "Madara / Nyanko-sensei",
            "cost": 16,
            "description": "A powerful youkai who protects Natsume while often appearing as a fat cat."
        },
        {
            "id": "comp-mythos-modern-slice-reiko-natsume",
            "knownWorldId": "known-world-mythos-modern-slice",
            "name": "Reiko Natsume",
            "cost": 9,
            "description": "Natsume’s grandmother, whose spiritual reputation shaped the Book of Friends."
        },
        {
            "id": "comp-mythos-modern-slice-shuuichi-natori",
            "knownWorldId": "known-world-mythos-modern-slice",
            "name": "Shuuichi Natori",
            "cost": 11,
            "description": "An exorcist actor who navigates the human and spirit worlds."
        },
        {
            "id": "comp-mythos-modern-slice-kaname-tanuma",
            "knownWorldId": "known-world-mythos-modern-slice",
            "name": "Kaname Tanuma",
            "cost": 6,
            "description": "Natsume’s loyal friend, who offers ordinary human support despite the supernatural."
        },
        {
            "id": "comp-mythos-modern-adventure-percy-jackson",
            "knownWorldId": "known-world-mythos-modern-adventure",
            "name": "Percy Jackson",
            "cost": 15,
            "description": "A demigod son of Poseidon whose courage and water powers make him a central hero."
        },
        {
            "id": "comp-mythos-modern-adventure-annabeth-chase",
            "knownWorldId": "known-world-mythos-modern-adventure",
            "name": "Annabeth Chase",
            "cost": 11,
            "description": "An intelligent daughter of Athena whose strategy often saves the quest."
        },
        {
            "id": "comp-mythos-modern-adventure-grover-underwood",
            "knownWorldId": "known-world-mythos-modern-adventure",
            "name": "Grover Underwood",
            "cost": 8,
            "description": "A satyr protector whose empathy and nature magic support his friends."
        },
        {
            "id": "comp-mythos-modern-adventure-nico-di-angelo",
            "knownWorldId": "known-world-mythos-modern-adventure",
            "name": "Nico di Angelo",
            "cost": 17,
            "description": "A son of Hades with formidable shadow and death-related powers."
        },
        {
            "id": "comp-mythos-modern-adventure-thalia-grace",
            "knownWorldId": "known-world-mythos-modern-adventure",
            "name": "Thalia Grace",
            "cost": 14,
            "description": "A daughter of Zeus whose combat skill and leadership make her a strong ally."
        },
        {
            "id": "comp-mythos-modern-dangerous-sam-winchester",
            "knownWorldId": "known-world-mythos-modern-dangerous",
            "name": "Sam Winchester",
            "cost": 11,
            "description": "A researcher and hunter whose knowledge of monsters is matched by compassion."
        },
        {
            "id": "comp-mythos-modern-dangerous-dean-winchester",
            "knownWorldId": "known-world-mythos-modern-dangerous",
            "name": "Dean Winchester",
            "cost": 13,
            "description": "A relentless hunter whose loyalty and combat instincts protect his family."
        },
        {
            "id": "comp-mythos-modern-dangerous-castiel",
            "knownWorldId": "known-world-mythos-modern-dangerous",
            "name": "Castiel",
            "cost": 17,
            "description": "An angel whose immense celestial power is tempered by growing humanity."
        },
        {
            "id": "comp-mythos-modern-dangerous-bobby-singer",
            "knownWorldId": "known-world-mythos-modern-dangerous",
            "name": "Bobby Singer",
            "cost": 8,
            "description": "A veteran hunter whose experience and practical wisdom anchor the team."
        },
        {
            "id": "comp-mythos-modern-dangerous-crowley",
            "knownWorldId": "known-world-mythos-modern-dangerous",
            "name": "Crowley",
            "cost": 16,
            "description": "A demon king whose deals and ambition make him a dangerous ally or enemy."
        },
        {
            "id": "comp-mythos-modern-dystopian-shadow-moon",
            "knownWorldId": "known-world-mythos-modern-dystopian",
            "name": "Shadow Moon",
            "cost": 9,
            "description": "A former convict drawn into a hidden war among the old and new gods."
        },
        {
            "id": "comp-mythos-modern-dystopian-wednesday",
            "knownWorldId": "known-world-mythos-modern-dystopian",
            "name": "Wednesday",
            "cost": 18,
            "description": "The ancient god of Wednesday who recruits Shadow into a divine conflict."
        },
        {
            "id": "comp-mythos-modern-dystopian-laura-moon",
            "knownWorldId": "known-world-mythos-modern-dystopian",
            "name": "Laura Moon",
            "cost": 8,
            "description": "A resilient woman whose return from death complicates Shadow’s journey."
        },
        {
            "id": "comp-mythos-modern-dystopian-mr-nancy",
            "knownWorldId": "known-world-mythos-modern-dystopian",
            "name": "Mr Nancy",
            "cost": 14,
            "description": "A West African trickster god whose stories and power shape the struggle."
        },
        {
            "id": "comp-mythos-modern-dystopian-easter",
            "knownWorldId": "known-world-mythos-modern-dystopian",
            "name": "Easter",
            "cost": 16,
            "description": "A goddess of spring whose ancient power remains formidable in the modern age."
        },
        {
            "id": "comp-mythos-modern-collapse-dana-polk",
            "knownWorldId": "known-world-mythos-modern-collapse",
            "name": "Dana Polk",
            "cost": 8,
            "description": "A college student whose survival instincts make her central to the ritual’s breakdown."
        },
        {
            "id": "comp-mythos-modern-collapse-marty-mikalski",
            "knownWorldId": "known-world-mythos-modern-collapse",
            "name": "Marty Mikalski",
            "cost": 9,
            "description": "A conspiracy-minded student whose discoveries expose the hidden operation."
        },
        {
            "id": "comp-mythos-modern-collapse-jules-louden",
            "knownWorldId": "known-world-mythos-modern-collapse",
            "name": "Jules Louden",
            "cost": 6,
            "description": "A friend whose presence becomes part of the facility’s engineered sacrifice."
        },
        {
            "id": "comp-mythos-modern-collapse-holden-mccrea",
            "knownWorldId": "known-world-mythos-modern-collapse",
            "name": "Holden McCrea",
            "cost": 7,
            "description": "A thoughtful student caught in the experiment’s escalating horror."
        },
        {
            "id": "comp-mythos-modern-collapse-the-director",
            "knownWorldId": "known-world-mythos-modern-collapse",
            "name": "The Director",
            "cost": 10,
            "description": "The coldly pragmatic official overseeing the ritual from the control room."
        },
        {
            "id": "comp-mythos-near-future-slice-kotoko-iwanaga",
            "knownWorldId": "known-world-mythos-near-future-slice",
            "name": "Kotoko Iwanaga",
            "cost": 8,
            "description": "A young goddess of wisdom who negotiates with supernatural beings and solves mysteries."
        },
        {
            "id": "comp-mythos-near-future-slice-kuro-sakuragawa",
            "knownWorldId": "known-world-mythos-near-future-slice",
            "name": "Kuro Sakuragawa",
            "cost": 15,
            "description": "An immortal university student whose unusual constitution draws spirits and monsters."
        },
        {
            "id": "comp-mythos-near-future-slice-saki-yumihara",
            "knownWorldId": "known-world-mythos-near-future-slice",
            "name": "Saki Yumihara",
            "cost": 7,
            "description": "A former police officer whose relationship with Kuro shapes the investigation."
        },
        {
            "id": "comp-mythos-near-future-slice-rikka-sakuragawa",
            "knownWorldId": "known-world-mythos-near-future-slice",
            "name": "Rikka Sakuragawa",
            "cost": 14,
            "description": "Kuro’s cousin, whose immortality and power make her a major supernatural threat."
        },
        {
            "id": "comp-mythos-near-future-slice-yuki-onna",
            "knownWorldId": "known-world-mythos-near-future-slice",
            "name": "Yuki-Onna",
            "cost": 12,
            "description": "A snow spirit whose loneliness and strength lead to an unexpected bond."
        },
        {
            "id": "comp-mythos-near-future-adventure-joker-ren-amamiya",
            "knownWorldId": "known-world-mythos-near-future-adventure",
            "name": "Joker / Ren Amamiya",
            "cost": 16,
            "description": "The Phantom Thieves’ leader, able to wield multiple Personas."
        },
        {
            "id": "comp-mythos-near-future-adventure-ryuji-sakamoto",
            "knownWorldId": "known-world-mythos-near-future-adventure",
            "name": "Ryuji Sakamoto",
            "cost": 10,
            "description": "A hot-blooded student whose rebellious spirit and speed make him a dependable fighter."
        },
        {
            "id": "comp-mythos-near-future-adventure-ann-takamaki",
            "knownWorldId": "known-world-mythos-near-future-adventure",
            "name": "Ann Takamaki",
            "cost": 9,
            "description": "A model whose Persona powers and determination make her a key teammate."
        },
        {
            "id": "comp-mythos-near-future-adventure-morgana",
            "knownWorldId": "known-world-mythos-near-future-adventure",
            "name": "Morgana",
            "cost": 11,
            "description": "A talking catlike guide who teaches the team about the Metaverse."
        },
        {
            "id": "comp-mythos-near-future-adventure-makoto-niijima",
            "knownWorldId": "known-world-mythos-near-future-adventure",
            "name": "Makoto Niijima",
            "cost": 12,
            "description": "A disciplined student council president whose tactical skill strengthens the group."
        },
        {
            "id": "comp-mythos-near-future-dangerous-denji",
            "knownWorldId": "known-world-mythos-near-future-dangerous",
            "name": "Denji",
            "cost": 15,
            "description": "A devil-human hybrid whose chainsaw transformation makes him a brutal fighter."
        },
        {
            "id": "comp-mythos-near-future-dangerous-power",
            "knownWorldId": "known-world-mythos-near-future-dangerous",
            "name": "Power",
            "cost": 13,
            "description": "A fiend whose blood manipulation and ferocity make her unpredictable."
        },
        {
            "id": "comp-mythos-near-future-dangerous-aki-hayakawa",
            "knownWorldId": "known-world-mythos-near-future-dangerous",
            "name": "Aki Hayakawa",
            "cost": 12,
            "description": "A disciplined Public Safety hunter whose contracts come at a steep price."
        },
        {
            "id": "comp-mythos-near-future-dangerous-makima",
            "knownWorldId": "known-world-mythos-near-future-dangerous",
            "name": "Makima",
            "cost": 19,
            "description": "A calculating Public Safety leader whose control powers make her terrifying."
        },
        {
            "id": "comp-mythos-near-future-dangerous-kishibe",
            "knownWorldId": "known-world-mythos-near-future-dangerous",
            "name": "Kishibe",
            "cost": 16,
            "description": "A veteran devil hunter whose experience makes him one of the organization’s deadliest."
        },
        {
            "id": "comp-mythos-near-future-dystopian-jesse-faden",
            "knownWorldId": "known-world-mythos-near-future-dystopian",
            "name": "Jesse Faden",
            "cost": 17,
            "description": "The Director of the Federal Bureau of Control, wielding the Service Weapon and paranatural abilities."
        },
        {
            "id": "comp-mythos-near-future-dystopian-emily-pope",
            "knownWorldId": "known-world-mythos-near-future-dystopian",
            "name": "Emily Pope",
            "cost": 7,
            "description": "A research chief whose scientific curiosity helps interpret the Oldest House."
        },
        {
            "id": "comp-mythos-near-future-dystopian-ahti",
            "knownWorldId": "known-world-mythos-near-future-dystopian",
            "name": "Ahti",
            "cost": 13,
            "description": "A mysterious janitor whose knowledge of the Bureau exceeds appearances."
        },
        {
            "id": "comp-mythos-near-future-dystopian-dylan-faden",
            "knownWorldId": "known-world-mythos-near-future-dystopian",
            "name": "Dylan Faden",
            "cost": 16,
            "description": "Jesse’s brother, whose exposure to the Hiss makes him extraordinarily dangerous."
        },
        {
            "id": "comp-mythos-near-future-dystopian-zachariah-trench",
            "knownWorldId": "known-world-mythos-near-future-dystopian",
            "name": "Zachariah Trench",
            "cost": 12,
            "description": "The former Director whose decisions helped shape the Bureau’s crisis."
        },
        {
            "id": "comp-mythos-near-future-collapse-shinji-ikari",
            "knownWorldId": "known-world-mythos-near-future-collapse",
            "name": "Shinji Ikari",
            "cost": 9,
            "description": "A reluctant pilot whose bond with Unit-01 places him at the center of the conflict."
        },
        {
            "id": "comp-mythos-near-future-collapse-rei-ayanami",
            "knownWorldId": "known-world-mythos-near-future-collapse",
            "name": "Rei Ayanami",
            "cost": 14,
            "description": "A mysterious pilot whose origins are tied to the deepest secrets of NERV."
        },
        {
            "id": "comp-mythos-near-future-collapse-asuka-langley",
            "knownWorldId": "known-world-mythos-near-future-collapse",
            "name": "Asuka Langley",
            "cost": 13,
            "description": "A fierce pilot whose skill and pride conceal deep vulnerability."
        },
        {
            "id": "comp-mythos-near-future-collapse-misato-katsuragi",
            "knownWorldId": "known-world-mythos-near-future-collapse",
            "name": "Misato Katsuragi",
            "cost": 8,
            "description": "A NERV officer whose leadership hides the burden of protecting the children."
        },
        {
            "id": "comp-mythos-near-future-collapse-gendo-ikari",
            "knownWorldId": "known-world-mythos-near-future-collapse",
            "name": "Gendo Ikari",
            "cost": 11,
            "description": "The commander whose secret agenda drives the Human Instrumentality Project."
        },
        {
            "id": "comp-mythos-far-future-slice-dream-morpheus",
            "knownWorldId": "known-world-mythos-far-future-slice",
            "name": "Dream / Morpheus",
            "cost": 19,
            "description": "The Lord of Dreams, whose realm and responsibilities shape stories and reality."
        },
        {
            "id": "comp-mythos-far-future-slice-death",
            "knownWorldId": "known-world-mythos-far-future-slice",
            "name": "Death",
            "cost": 18,
            "description": "The personification of Death, whose compassion guides all living things."
        },
        {
            "id": "comp-mythos-far-future-slice-desire",
            "knownWorldId": "known-world-mythos-far-future-slice",
            "name": "Desire",
            "cost": 16,
            "description": "An Endless sibling whose influence bends desire and identity."
        },
        {
            "id": "comp-mythos-far-future-slice-destruction",
            "knownWorldId": "known-world-mythos-far-future-slice",
            "name": "Destruction",
            "cost": 18,
            "description": "The Endless sibling who embodies destruction and eventually abandons his realm."
        },
        {
            "id": "comp-mythos-far-future-slice-matthew-the-raven",
            "knownWorldId": "known-world-mythos-far-future-slice",
            "name": "Matthew the Raven",
            "cost": 7,
            "description": "Dream’s raven companion, loyal messenger and observant confidant."
        },
        {
            "id": "comp-mythos-far-future-adventure-jack-oneill",
            "knownWorldId": "known-world-mythos-far-future-adventure",
            "name": "Jack O’Neill",
            "cost": 12,
            "description": "The witty commander whose leadership and improvisation hold SG-1 together."
        },
        {
            "id": "comp-mythos-far-future-adventure-samantha-carter",
            "knownWorldId": "known-world-mythos-far-future-adventure",
            "name": "Samantha Carter",
            "cost": 13,
            "description": "A brilliant astrophysicist and officer whose technical skill solves alien problems."
        },
        {
            "id": "comp-mythos-far-future-adventure-daniel-jackson",
            "knownWorldId": "known-world-mythos-far-future-adventure",
            "name": "Daniel Jackson",
            "cost": 8,
            "description": "An archaeologist and linguist whose knowledge unlocks ancient cultures."
        },
        {
            "id": "comp-mythos-far-future-adventure-tealc",
            "knownWorldId": "known-world-mythos-far-future-adventure",
            "name": "Teal’c",
            "cost": 15,
            "description": "A Jaffa warrior whose strength and honor make him a steadfast ally."
        },
        {
            "id": "comp-mythos-far-future-adventure-george-hammond",
            "knownWorldId": "known-world-mythos-far-future-adventure",
            "name": "George Hammond",
            "cost": 7,
            "description": "The general who oversees Stargate Command and supports the SG teams."
        },
        {
            "id": "comp-mythos-far-future-dangerous-asura",
            "knownWorldId": "known-world-mythos-far-future-dangerous",
            "name": "Asura",
            "cost": 20,
            "description": "A furious demigod whose rage becomes a force capable of challenging the gods."
        },
        {
            "id": "comp-mythos-far-future-dangerous-yasha",
            "knownWorldId": "known-world-mythos-far-future-dangerous",
            "name": "Yasha",
            "cost": 17,
            "description": "A skilled warrior and one of Asura’s closest allies."
        },
        {
            "id": "comp-mythos-far-future-dangerous-durga",
            "knownWorldId": "known-world-mythos-far-future-dangerous",
            "name": "Durga",
            "cost": 15,
            "description": "A powerful general whose divine authority shapes the conflict."
        },
        {
            "id": "comp-mythos-far-future-dangerous-wyzen",
            "knownWorldId": "known-world-mythos-far-future-dangerous",
            "name": "Wyzen",
            "cost": 16,
            "description": "A massive demigod whose strength makes him a devastating opponent."
        },
        {
            "id": "comp-mythos-far-future-dangerous-augus",
            "knownWorldId": "known-world-mythos-far-future-dangerous",
            "name": "Augus",
            "cost": 18,
            "description": "A legendary martial artist whose combat mastery tests Asura."
        },
        {
            "id": "comp-mythos-far-future-dystopian-sam",
            "knownWorldId": "known-world-mythos-far-future-dystopian",
            "name": "Sam",
            "cost": 12,
            "description": "A reluctant protagonist whose path leads him into the divine politics of a distant world."
        },
        {
            "id": "comp-mythos-far-future-dystopian-kinnall-darival",
            "knownWorldId": "known-world-mythos-far-future-dystopian",
            "name": "Kinnall Darival",
            "cost": 14,
            "description": "A central political figure whose identity and loyalties shape the novel’s mysteries."
        },
        {
            "id": "comp-mythos-far-future-dystopian-maha-samatman",
            "knownWorldId": "known-world-mythos-far-future-dystopian",
            "name": "Maha-Samatman",
            "cost": 15,
            "description": "A spiritual leader whose teachings influence the world’s social order."
        },
        {
            "id": "comp-mythos-far-future-dystopian-ravana",
            "knownWorldId": "known-world-mythos-far-future-dystopian",
            "name": "Ravana",
            "cost": 17,
            "description": "A powerful ruler associated with the epic’s mythic political conflict."
        },
        {
            "id": "comp-mythos-far-future-dystopian-yama",
            "knownWorldId": "known-world-mythos-far-future-dystopian",
            "name": "Yama",
            "cost": 18,
            "description": "A divine figure whose role connects the story to its reimagined mythology."
        },
        {
            "id": "comp-mythos-far-future-collapse-doom-slayer",
            "knownWorldId": "known-world-mythos-far-future-collapse",
            "name": "Doom Slayer",
            "cost": 20,
            "description": "The silent super-soldier whose war against Hell spans Mars and beyond."
        },
        {
            "id": "comp-mythos-far-future-collapse-samuel-hayden",
            "knownWorldId": "known-world-mythos-far-future-collapse",
            "name": "Samuel Hayden",
            "cost": 11,
            "description": "A brilliant scientist whose agenda is tied to humanity’s survival and Argent energy."
        },
        {
            "id": "comp-mythos-far-future-collapse-vega",
            "knownWorldId": "known-world-mythos-far-future-collapse",
            "name": "VEGA",
            "cost": 10,
            "description": "An artificial intelligence that supports the Slayer with analysis and systems access."
        },
        {
            "id": "comp-mythos-far-future-collapse-dr-elena-richardson",
            "knownWorldId": "known-world-mythos-far-future-collapse",
            "name": "Dr. Elena Richardson",
            "cost": 6,
            "description": "A researcher whose reports document the catastrophe at the UAC facility."
        },
        {
            "id": "comp-mythos-far-future-collapse-olivia-pierce",
            "knownWorldId": "known-world-mythos-far-future-collapse",
            "name": "Olivia Pierce",
            "cost": 12,
            "description": "A scientist whose pursuit of Argent energy helps unleash Hell’s invasion."
        },
        {
            "id": "comp-xianxia-prehistoric-slice-li-changshou",
            "knownWorldId": "known-world-xianxia-prehistoric-slice",
            "name": "Li Changshou",
            "cost": 17,
            "description": "A cautious cultivator whose planning and formation skills protect his sect."
        },
        {
            "id": "comp-xianxia-prehistoric-slice-yun-xiao",
            "knownWorldId": "known-world-xianxia-prehistoric-slice",
            "name": "Yun Xiao",
            "cost": 15,
            "description": "A powerful immortal whose bond with Li Changshou is central to the story."
        },
        {
            "id": "comp-xianxia-prehistoric-slice-lan-linge",
            "knownWorldId": "known-world-xianxia-prehistoric-slice",
            "name": "Lan Ling’e",
            "cost": 9,
            "description": "A junior disciple whose earnestness and growth make her a beloved member of the sect."
        },
        {
            "id": "comp-xianxia-prehistoric-slice-jiu-jiu",
            "knownWorldId": "known-world-xianxia-prehistoric-slice",
            "name": "Jiu Jiu",
            "cost": 8,
            "description": "A senior sister whose eccentricity and affection bring warmth to the sect."
        },
        {
            "id": "comp-xianxia-prehistoric-slice-youqin-xuanya",
            "knownWorldId": "known-world-xianxia-prehistoric-slice",
            "name": "Youqin Xuanya",
            "cost": 12,
            "description": "A gifted disciple whose talent and determination earn her place among the heroes."
        },
        {
            "id": "comp-xianxia-prehistoric-adventure-sun-wukong",
            "knownWorldId": "known-world-xianxia-prehistoric-adventure",
            "name": "Sun Wukong",
            "cost": 20,
            "description": "The Monkey King, a peerless fighter with supernatural transformations and a magical staff."
        },
        {
            "id": "comp-xianxia-prehistoric-adventure-tang-sanzang",
            "knownWorldId": "known-world-xianxia-prehistoric-adventure",
            "name": "Tang Sanzang",
            "cost": 8,
            "description": "The monk leading the pilgrimage to retrieve Buddhist scriptures."
        },
        {
            "id": "comp-xianxia-prehistoric-adventure-zhu-bajie",
            "knownWorldId": "known-world-xianxia-prehistoric-adventure",
            "name": "Zhu Bajie",
            "cost": 11,
            "description": "The gluttonous former celestial marshal whose strength aids the pilgrimage."
        },
        {
            "id": "comp-xianxia-prehistoric-adventure-sha-wujing",
            "knownWorldId": "known-world-xianxia-prehistoric-adventure",
            "name": "Sha Wujing",
            "cost": 10,
            "description": "The steadfast river demon who serves as the pilgrimage’s reliable protector."
        },
        {
            "id": "comp-xianxia-prehistoric-adventure-white-dragon-horse",
            "knownWorldId": "known-world-xianxia-prehistoric-adventure",
            "name": "白龍馬 / White Dragon Horse",
            "cost": 12,
            "description": "The dragon prince transformed into the pilgrims’ white steed."
        },
        {
            "id": "comp-xianxia-prehistoric-dangerous-jiang-ziya",
            "knownWorldId": "known-world-xianxia-prehistoric-dangerous",
            "name": "Jiang Ziya",
            "cost": 15,
            "description": "The strategist who leads the campaign against the Shang dynasty."
        },
        {
            "id": "comp-xianxia-prehistoric-dangerous-nezha",
            "knownWorldId": "known-world-xianxia-prehistoric-dangerous",
            "name": "Nezha",
            "cost": 18,
            "description": "The rebellious child deity whose divine weapons and powers make him formidable."
        },
        {
            "id": "comp-xianxia-prehistoric-dangerous-yang-jian",
            "knownWorldId": "known-world-xianxia-prehistoric-dangerous",
            "name": "Yang Jian",
            "cost": 17,
            "description": "The three-eyed warrior famed for his divine sight and martial prowess."
        },
        {
            "id": "comp-xianxia-prehistoric-dangerous-daji",
            "knownWorldId": "known-world-xianxia-prehistoric-dangerous",
            "name": "Daji",
            "cost": 14,
            "description": "The fox spirit whose schemes help bring down the Shang court."
        },
        {
            "id": "comp-xianxia-prehistoric-dangerous-king-zhou",
            "knownWorldId": "known-world-xianxia-prehistoric-dangerous",
            "name": "King Zhou",
            "cost": 12,
            "description": "The tyrant king whose rule brings the dynasty to ruin."
        },
        {
            "id": "comp-xianxia-prehistoric-dystopian-shen-li",
            "knownWorldId": "known-world-xianxia-prehistoric-dystopian",
            "name": "Shen Li",
            "cost": 17,
            "description": "A powerful female general whose fate becomes entwined with the divine Xing Zhi."
        },
        {
            "id": "comp-xianxia-prehistoric-dystopian-xing-zhi",
            "knownWorldId": "known-world-xianxia-prehistoric-dystopian",
            "name": "Xing Zhi",
            "cost": 19,
            "description": "A hidden ancient deity whose power and restraint shape the world’s balance."
        },
        {
            "id": "comp-xianxia-prehistoric-dystopian-mo-fang",
            "knownWorldId": "known-world-xianxia-prehistoric-dystopian",
            "name": "Mo Fang",
            "cost": 10,
            "description": "A companion whose loyalty and practical skill support Shen Li."
        },
        {
            "id": "comp-xianxia-prehistoric-dystopian-bi-cang-king",
            "knownWorldId": "known-world-xianxia-prehistoric-dystopian",
            "name": "Bi Cang King",
            "cost": 15,
            "description": "The formidable ruler of the Spirit Realm, known for her strength and resolve."
        },
        {
            "id": "comp-xianxia-prehistoric-dystopian-fu-rong",
            "knownWorldId": "known-world-xianxia-prehistoric-dystopian",
            "name": "Fu Rong",
            "cost": 8,
            "description": "A close ally whose position and choices affect the unfolding conflict."
        },
        {
            "id": "comp-xianxia-prehistoric-collapse-ji-ning",
            "knownWorldId": "known-world-xianxia-prehistoric-collapse",
            "name": "Ji Ning",
            "cost": 19,
            "description": "A cultivator whose rise takes him from mortal beginnings to cosmic power."
        },
        {
            "id": "comp-xianxia-prehistoric-collapse-yu-wei",
            "knownWorldId": "known-world-xianxia-prehistoric-collapse",
            "name": "Yu Wei",
            "cost": 12,
            "description": "A gifted cultivator whose bond with Ji Ning shapes his personal journey."
        },
        {
            "id": "comp-xianxia-prehistoric-collapse-ji-yichuan",
            "knownWorldId": "known-world-xianxia-prehistoric-collapse",
            "name": "Ji Yichuan",
            "cost": 11,
            "description": "Ji Ning’s father, a respected sword cultivator and protector of the Ji clan."
        },
        {
            "id": "comp-xianxia-prehistoric-collapse-yuchi-snow",
            "knownWorldId": "known-world-xianxia-prehistoric-collapse",
            "name": "Yuchi Snow",
            "cost": 9,
            "description": "Ji Ning’s mother, whose loss and restoration are central to his family story."
        },
        {
            "id": "comp-xianxia-prehistoric-collapse-ji-brightmoon",
            "knownWorldId": "known-world-xianxia-prehistoric-collapse",
            "name": "Ji Brightmoon",
            "cost": 12,
            "description": "Ji Ning’s daughter, who inherits her father’s extraordinary cultivation legacy."
        },
        {
            "id": "comp-xianxia-medieval-slice-jin-rou",
            "knownWorldId": "known-world-xianxia-medieval-slice",
            "name": "Jin Rou",
            "cost": 8,
            "description": "A transmigrator who seeks a peaceful life while adapting to a cultivation world."
        },
        {
            "id": "comp-xianxia-medieval-slice-bi-de",
            "knownWorldId": "known-world-xianxia-medieval-slice",
            "name": "Bi De",
            "cost": 12,
            "description": "Jin’s rooster disciple, a spirit beast whose cultivation and moon techniques make him a formidable guardian."
        },
        {
            "id": "comp-xianxia-medieval-slice-rou-tigu",
            "knownWorldId": "known-world-xianxia-medieval-slice",
            "name": "Rou Tigu",
            "cost": 13,
            "description": "A tiger spirit beast and disciple whose martial talent and fierce loyalty make her a standout fighter."
        },
        {
            "id": "comp-xianxia-medieval-slice-hong-meiling",
            "knownWorldId": "known-world-xianxia-medieval-slice",
            "name": "Hong Meiling",
            "cost": 8,
            "description": "Jin’s wife, a gifted healer whose medical skill supports the farm and its allies."
        },
        {
            "id": "comp-xianxia-medieval-slice-cai-xiulan",
            "knownWorldId": "known-world-xianxia-medieval-slice",
            "name": "Cai Xiulan",
            "cost": 14,
            "description": "A talented young cultivator and leader whose sword skill helps unite the Azure Hills sects."
        },
        {
            "id": "comp-xianxia-medieval-adventure-han-li",
            "knownWorldId": "known-world-xianxia-medieval-adventure",
            "name": "Han Li",
            "cost": 18,
            "description": "A pragmatic cultivator whose patience and caution carry him through perilous realms."
        },
        {
            "id": "comp-xianxia-medieval-adventure-zi-ling",
            "knownWorldId": "known-world-xianxia-medieval-adventure",
            "name": "Zi Ling",
            "cost": 12,
            "description": "A powerful cultivator and independent ally whose fate intersects with Han Li’s."
        },
        {
            "id": "comp-xianxia-medieval-adventure-nangong-wan",
            "knownWorldId": "known-world-xianxia-medieval-adventure",
            "name": "Nangong Wan",
            "cost": 14,
            "description": "A gifted cultivator whose relationship with Han Li spans many trials."
        },
        {
            "id": "comp-xianxia-medieval-adventure-mo-caihuan",
            "knownWorldId": "known-world-xianxia-medieval-adventure",
            "name": "Mo Caihuan",
            "cost": 8,
            "description": "A childhood acquaintance whose path diverges from Han Li’s cultivation."
        },
        {
            "id": "comp-xianxia-medieval-adventure-li-feiyu",
            "knownWorldId": "known-world-xianxia-medieval-adventure",
            "name": "Li Feiyu",
            "cost": 10,
            "description": "Han Li’s childhood friend, whose life changes after their village years."
        },
        {
            "id": "comp-xianxia-medieval-dangerous-xiao-yan",
            "knownWorldId": "known-world-xianxia-medieval-dangerous",
            "name": "Xiao Yan",
            "cost": 18,
            "description": "A gifted cultivator and alchemist whose rise reshapes the Dou Qi continent."
        },
        {
            "id": "comp-xianxia-medieval-dangerous-medusa-cai-lin",
            "knownWorldId": "known-world-xianxia-medieval-dangerous",
            "name": "Medusa / Cai Lin",
            "cost": 17,
            "description": "The Snake-People queen whose strength and pride make her a major force."
        },
        {
            "id": "comp-xianxia-medieval-dangerous-xiao-xuner",
            "knownWorldId": "known-world-xianxia-medieval-dangerous",
            "name": "Xiao Xun’er",
            "cost": 15,
            "description": "A Gu Clan heiress whose talent and loyalty make her a key ally."
        },
        {
            "id": "comp-xianxia-medieval-dangerous-yao-lao",
            "knownWorldId": "known-world-xianxia-medieval-dangerous",
            "name": "Yao Lao",
            "cost": 16,
            "description": "An ancient soul whose knowledge and guidance accelerate Xiao Yan’s growth."
        },
        {
            "id": "comp-xianxia-medieval-dangerous-nalan-yanran",
            "knownWorldId": "known-world-xianxia-medieval-dangerous",
            "name": "Nalan Yanran",
            "cost": 11,
            "description": "A talented young cultivator whose rivalry and growth intersect with Xiao Yan."
        },
        {
            "id": "comp-xianxia-medieval-dystopian-fang-yuan",
            "knownWorldId": "known-world-xianxia-medieval-dystopian",
            "name": "Fang Yuan",
            "cost": 20,
            "description": "A ruthless strategist who pursues immortality through calculation and sacrifice."
        },
        {
            "id": "comp-xianxia-medieval-dystopian-bai-ning-bing",
            "knownWorldId": "known-world-xianxia-medieval-dystopian",
            "name": "Bai Ning Bing",
            "cost": 17,
            "description": "A powerful Ice Path cultivator whose shifting alliances make her dangerous."
        },
        {
            "id": "comp-xianxia-medieval-dystopian-feng-jiu-ge",
            "knownWorldId": "known-world-xianxia-medieval-dystopian",
            "name": "Feng Jiu Ge",
            "cost": 18,
            "description": "A famed musician and strategist whose influence spans the Gu world."
        },
        {
            "id": "comp-xianxia-medieval-dystopian-hei-lou-lan",
            "knownWorldId": "known-world-xianxia-medieval-dystopian",
            "name": "Hei Lou Lan",
            "cost": 16,
            "description": "A fierce Hei Clan leader whose ambition and strength make her formidable."
        },
        {
            "id": "comp-xianxia-medieval-dystopian-tai-bai-yun-sheng",
            "knownWorldId": "known-world-xianxia-medieval-dystopian",
            "name": "Tai Bai Yun Sheng",
            "cost": 13,
            "description": "A veteran Gu Immortal whose wisdom and experience aid Fang Yuan."
        },
        {
            "id": "comp-xianxia-medieval-collapse-wang-lin",
            "knownWorldId": "known-world-xianxia-medieval-collapse",
            "name": "Wang Lin",
            "cost": 20,
            "description": "A determined cultivator whose path is forged by loss, persistence, and defiance."
        },
        {
            "id": "comp-xianxia-medieval-collapse-li-muwan",
            "knownWorldId": "known-world-xianxia-medieval-collapse",
            "name": "Li Muwan",
            "cost": 12,
            "description": "A gifted alchemist whose love and sacrifice profoundly affect Wang Lin."
        },
        {
            "id": "comp-xianxia-medieval-collapse-teng-huayuan",
            "knownWorldId": "known-world-xianxia-medieval-collapse",
            "name": "Teng Huayuan",
            "cost": 15,
            "description": "A powerful enemy whose feud drives Wang Lin’s early rise."
        },
        {
            "id": "comp-xianxia-medieval-collapse-situ-nan",
            "knownWorldId": "known-world-xianxia-medieval-collapse",
            "name": "Situ Nan",
            "cost": 16,
            "description": "An ancient cultivator whose knowledge and schemes aid Wang Lin."
        },
        {
            "id": "comp-xianxia-medieval-collapse-qing-shui",
            "knownWorldId": "known-world-xianxia-medieval-collapse",
            "name": "Qing Shui",
            "cost": 10,
            "description": "A cultivator whose connections and choices influence the wider conflict."
        },
        {
            "id": "comp-xianxia-industrial-slice-qin-mu",
            "knownWorldId": "known-world-xianxia-industrial-slice",
            "name": "Qin Mu",
            "cost": 18,
            "description": "A young prodigy whose path challenges the established order of the divine world."
        },
        {
            "id": "comp-xianxia-industrial-slice-ling-yuxiu",
            "knownWorldId": "known-world-xianxia-industrial-slice",
            "name": "Ling Yuxiu",
            "cost": 11,
            "description": "A talented cultivator and close companion whose leadership shapes the story."
        },
        {
            "id": "comp-xianxia-industrial-slice-granny-si",
            "knownWorldId": "known-world-xianxia-industrial-slice",
            "name": "Granny Si",
            "cost": 13,
            "description": "A wise elder whose care and secrets protect Qin Mu’s early life."
        },
        {
            "id": "comp-xianxia-industrial-slice-village-chief",
            "knownWorldId": "known-world-xianxia-industrial-slice",
            "name": "Village Chief",
            "cost": 12,
            "description": "The enigmatic leader of the village who trains Qin Mu and hides great power."
        },
        {
            "id": "comp-xianxia-industrial-slice-dragon-qilin",
            "knownWorldId": "known-world-xianxia-industrial-slice",
            "name": "Dragon Qilin",
            "cost": 15,
            "description": "A dragon qilin whose unusual nature and loyalty make him a powerful companion."
        },
        {
            "id": "comp-xianxia-industrial-adventure-huo-yuhao",
            "knownWorldId": "known-world-xianxia-industrial-adventure",
            "name": "Huo Yuhao",
            "cost": 18,
            "description": "A gifted soul master whose Spirit Eyes and extraordinary abilities define the sequel."
        },
        {
            "id": "comp-xianxia-industrial-adventure-tang-wutong",
            "knownWorldId": "known-world-xianxia-industrial-adventure",
            "name": "Tang Wutong",
            "cost": 17,
            "description": "A powerful soul master whose martial soul and lineage make her a central heroine."
        },
        {
            "id": "comp-xianxia-industrial-adventure-bei-bei",
            "knownWorldId": "known-world-xianxia-industrial-adventure",
            "name": "Bei Bei",
            "cost": 13,
            "description": "A senior Shrek student whose strength and leadership support the Tang Sect."
        },
        {
            "id": "comp-xianxia-industrial-adventure-tang-ya",
            "knownWorldId": "known-world-xianxia-industrial-adventure",
            "name": "Tang Ya",
            "cost": 10,
            "description": "A gifted teacher and founder whose choices shape the Tang Sect’s future."
        },
        {
            "id": "comp-xianxia-industrial-adventure-xu-sanshi",
            "knownWorldId": "known-world-xianxia-industrial-adventure",
            "name": "Xu Sanshi",
            "cost": 14,
            "description": "A resourceful Shrek student whose defensive skills and humor aid the team."
        },
        {
            "id": "comp-xianxia-industrial-dangerous-tang-wulin",
            "knownWorldId": "known-world-xianxia-industrial-dangerous",
            "name": "Tang Wulin",
            "cost": 18,
            "description": "A young soul master whose Golden Dragon King heritage gives him immense potential."
        },
        {
            "id": "comp-xianxia-industrial-dangerous-gu-yue",
            "knownWorldId": "known-world-xianxia-industrial-dangerous",
            "name": "Gu Yue",
            "cost": 17,
            "description": "A mysterious girl whose silver dragon heritage connects her to the dragon race."
        },
        {
            "id": "comp-xianxia-industrial-dangerous-xie-xie",
            "knownWorldId": "known-world-xianxia-industrial-dangerous",
            "name": "Xie Xie",
            "cost": 12,
            "description": "A quick and agile member of the Shrek team with spatial abilities."
        },
        {
            "id": "comp-xianxia-industrial-dangerous-xu-xiaoyan",
            "knownWorldId": "known-world-xianxia-industrial-dangerous",
            "name": "Xu Xiaoyan",
            "cost": 10,
            "description": "A talented teammate whose star-based abilities support the group."
        },
        {
            "id": "comp-xianxia-industrial-dangerous-yuanen-yehui",
            "knownWorldId": "known-world-xianxia-industrial-dangerous",
            "name": "Yuanen Yehui",
            "cost": 15,
            "description": "A powerful fighter whose abilities and lineage make her a formidable ally."
        },
        {
            "id": "comp-xianxia-industrial-dystopian-zuo-mo",
            "knownWorldId": "known-world-xianxia-industrial-dystopian",
            "name": "Zuo Mo",
            "cost": 17,
            "description": "A resourceful cultivator and formation specialist whose ingenuity drives the story."
        },
        {
            "id": "comp-xianxia-industrial-dystopian-wei-sheng",
            "knownWorldId": "known-world-xianxia-industrial-dystopian",
            "name": "Wei Sheng",
            "cost": 15,
            "description": "A gifted sword cultivator whose path intersects with Zuo Mo’s."
        },
        {
            "id": "comp-xianxia-industrial-dystopian-pu-yao",
            "knownWorldId": "known-world-xianxia-industrial-dystopian",
            "name": "Pu Yao",
            "cost": 16,
            "description": "An ancient demon whose knowledge and schemes guide Zuo Mo."
        },
        {
            "id": "comp-xianxia-industrial-dystopian-gui",
            "knownWorldId": "known-world-xianxia-industrial-dystopian",
            "name": "Gui",
            "cost": 14,
            "description": "A mysterious spirit whose memories and power become crucial to Zuo Mo."
        },
        {
            "id": "comp-xianxia-industrial-dystopian-ma-fan",
            "knownWorldId": "known-world-xianxia-industrial-dystopian",
            "name": "Ma Fan",
            "cost": 12,
            "description": "A loyal member of Zuo Mo’s group, known for practical skill and reliability."
        },
        {
            "id": "comp-xianxia-industrial-collapse-yun-che",
            "knownWorldId": "known-world-xianxia-industrial-collapse",
            "name": "Yun Che",
            "cost": 19,
            "description": "A young cultivator whose power and determination make him a central force in the divine realm."
        },
        {
            "id": "comp-xianxia-industrial-collapse-jasmine",
            "knownWorldId": "known-world-xianxia-industrial-collapse",
            "name": "Jasmine",
            "cost": 16,
            "description": "A mysterious girl whose profound power and past shape Yun Che’s destiny."
        },
        {
            "id": "comp-xianxia-industrial-collapse-cang-yue",
            "knownWorldId": "known-world-xianxia-industrial-collapse",
            "name": "Cang Yue",
            "cost": 10,
            "description": "A princess whose kindness and political position make her an important ally."
        },
        {
            "id": "comp-xianxia-industrial-collapse-xia-qingyue",
            "knownWorldId": "known-world-xianxia-industrial-collapse",
            "name": "Xia Qingyue",
            "cost": 15,
            "description": "A gifted cultivator whose talent and complicated bonds influence Yun Che’s path."
        },
        {
            "id": "comp-xianxia-industrial-collapse-mu-xuanyin",
            "knownWorldId": "known-world-xianxia-industrial-collapse",
            "name": "Mu Xuanyin",
            "cost": 18,
            "description": "A powerful Snow Song Realm master whose strength and mentorship are pivotal."
        },

        {
            "id": "comp-xianxia-modern-slice-wang-ling",
            "knownWorldId": "known-world-xianxia-modern-slice",
            "name": "Wang Ling",
            "cost": 20,
            "description": "An overwhelmingly powerful cultivator who seeks an ordinary life despite his reality-bending abilities."
        },
        {
            "id": "comp-xianxia-modern-slice-sun-rong",
            "knownWorldId": "known-world-xianxia-modern-slice",
            "name": "Sun Rong",
            "cost": 16,
            "description": "A talented student and the daughter of a powerful family, whose life repeatedly intersects with Wang Ling's."
        },
        {
            "id": "comp-xianxia-modern-slice-chen-chao",
            "knownWorldId": "known-world-xianxia-modern-slice",
            "name": "Chen Chao",
            "cost": 10,
            "description": "Wang Ling's classmate and friend, known for his loyalty and enthusiasm."
        },
        {
            "id": "comp-xianxia-modern-slice-guo-hao",
            "knownWorldId": "known-world-xianxia-modern-slice",
            "name": "Guo Hao",
            "cost": 9,
            "description": "A member of Wang Ling's school circle who brings humor and ordinary student concerns to their adventures."
        },
        {
            "id": "comp-xianxia-modern-slice-lotus-sun",
            "knownWorldId": "known-world-xianxia-modern-slice",
            "name": "Lotus Sun",
            "cost": 14,
            "description": "A prominent member of the Sun family whose status and relationships connect her to the cultivation world."
        },
        {
            "id": "comp-xianxia-modern-adventure-song-shuhang",
            "knownWorldId": "known-world-xianxia-modern-adventure",
            "name": "Song Shuhang",
            "cost": 18,
            "description": "An ordinary university student drawn into a chat group of cultivators and their extraordinary world."
        },
        {
            "id": "comp-xianxia-modern-adventure-white",
            "knownWorldId": "known-world-xianxia-modern-adventure",
            "name": "Senior White",
            "cost": 20,
            "description": "A powerful and curious cultivator whose unconventional adventures often reshape the group's plans."
        },
        {
            "id": "comp-xianxia-modern-adventure-soft-feather",
            "knownWorldId": "known-world-xianxia-modern-adventure",
            "name": "Soft Feather",
            "cost": 15,
            "description": "A cheerful young cultivator from the Spirit Butterfly Island whose curiosity leads her into strange situations."
        },
        {
            "id": "comp-xianxia-modern-adventure-yellow-mountain",
            "knownWorldId": "known-world-xianxia-modern-adventure",
            "name": "Yellow Mountain",
            "cost": 16,
            "description": "A senior cultivator and chat-group administrator who tries to keep the group's eccentric members organized."
        },
        {
            "id": "comp-xianxia-modern-adventure-three-reckless-mad-saber",
            "knownWorldId": "known-world-xianxia-modern-adventure",
            "name": "Three Reckless Mad Saber",
            "cost": 14,
            "description": "An unpredictable sword cultivator whose bold personality makes him a memorable chat-group member."
        },
        {
            "id": "comp-xianxia-modern-dangerous-lu-shu",
            "knownWorldId": "known-world-xianxia-modern-dangerous",
            "name": "Lu Shu",
            "cost": 19,
            "description": "A resourceful young man whose power grows through a peculiar system fueled by other people's negative emotions."
        },
        {
            "id": "comp-xianxia-modern-dangerous-lu-xiaoyu",
            "knownWorldId": "known-world-xianxia-modern-dangerous",
            "name": "Lu Xiaoyu",
            "cost": 16,
            "description": "Lu Shu's adopted younger sister, gifted with powerful spiritual abilities and a mischievous personality."
        },
        {
            "id": "comp-xianxia-modern-dangerous-chen-zuzu",
            "knownWorldId": "known-world-xianxia-modern-dangerous",
            "name": "Chen Zuzu",
            "cost": 10,
            "description": "A member of the emerging cultivation community navigating the upheaval of the Spiritual Qi Revival."
        },
        {
            "id": "comp-xianxia-modern-dangerous-li-xianyi",
            "knownWorldId": "known-world-xianxia-modern-dangerous",
            "name": "Li Xianyi",
            "cost": 18,
            "description": "A formidable older-generation expert whose experience makes him influential in the new cultivation order."
        },
        {
            "id": "comp-xianxia-modern-dangerous-zhang-wei",
            "knownWorldId": "known-world-xianxia-modern-dangerous",
            "name": "Zhang Wei",
            "cost": 8,
            "description": "A fellow cultivator caught up in the dangerous changes transforming modern society."
        },
        {
            "id": "comp-xianxia-modern-dystopian-chu-yun",
            "knownWorldId": "known-world-xianxia-modern-dystopian",
            "name": "Chu Yun",
            "cost": 18,
            "description": "A powerful martial artist navigating a modern world where women hold the dominant social and political power."
        },
        {
            "id": "comp-xianxia-modern-dystopian-xia-yun",
            "knownWorldId": "known-world-xianxia-modern-dystopian",
            "name": "Xia Yun",
            "cost": 14,
            "description": "A major figure in Chu Yun's complicated relationships and struggles within the reversed social hierarchy."
        },
        {
            "id": "comp-xianxia-modern-dystopian-ye-mei",
            "knownWorldId": "known-world-xianxia-modern-dystopian",
            "name": "Ye Mei",
            "cost": 15,
            "description": "A capable woman whose influence reflects the setting's unusual balance of gender and martial power."
        },
        {
            "id": "comp-xianxia-modern-dystopian-lin-xue",
            "knownWorldId": "known-world-xianxia-modern-dystopian",
            "name": "Lin Xue",
            "cost": 12,
            "description": "A martial-world personality whose ambitions and relationships complicate Chu Yun's path."
        },
        {
            "id": "comp-xianxia-modern-dystopian-jiang-rou",
            "knownWorldId": "known-world-xianxia-modern-dystopian",
            "name": "Jiang Rou",
            "cost": 11,
            "description": "A woman navigating the power structures and social expectations of the reverse-world setting."
        },
        {
            "id": "comp-xianxia-modern-collapse-luo-feng",
            "knownWorldId": "known-world-xianxia-modern-collapse",
            "name": "Luo Feng",
            "cost": 20,
            "description": "A determined warrior who rises through cultivation and genetic evolution to defend humanity."
        },
        {
            "id": "comp-xianxia-modern-collapse-hong",
            "knownWorldId": "known-world-xianxia-modern-collapse",
            "name": "Hong",
            "cost": 19,
            "description": "The powerful founder of the Dojo of Limits and one of Earth's leading defenders."
        },
        {
            "id": "comp-xianxia-modern-collapse-thunder-god",
            "knownWorldId": "known-world-xianxia-modern-collapse",
            "name": "Thunder God",
            "cost": 18,
            "description": "An influential planetary expert whose strength helps protect humanity after the Great Nirvana."
        },
        {
            "id": "comp-xianxia-modern-collapse-xu-xin",
            "knownWorldId": "known-world-xianxia-modern-collapse",
            "name": "Xu Xin",
            "cost": 15,
            "description": "Luo Feng's devoted partner, whose support remains important throughout his rise."
        },
        {
            "id": "comp-xianxia-modern-collapse-luo-hua",
            "knownWorldId": "known-world-xianxia-modern-collapse",
            "name": "Luo Hua",
            "cost": 12,
            "description": "Luo Feng's younger brother, whose life and ambitions develop alongside humanity's struggle to survive."
        },
        {
            "id": "comp-xianxia-near-future-slice-tang-wulin",
            "knownWorldId": "known-world-xianxia-near-future-slice",
            "name": "Tang Wulin",
            "cost": 19,
            "description": "A determined young soul master whose journey begins with an unusual martial soul and a love of forging."
        },
        {
            "id": "comp-xianxia-near-future-slice-gu-yue",
            "knownWorldId": "known-world-xianxia-near-future-slice",
            "name": "Gu Yue",
            "cost": 18,
            "description": "A gifted student with extraordinary elemental control and a mysterious connection to the spirit world."
        },
        {
            "id": "comp-xianxia-near-future-slice-xie-xie",
            "knownWorldId": "known-world-xianxia-near-future-slice",
            "name": "Xie Xie",
            "cost": 14,
            "description": "A talented and competitive soul master who becomes one of Tang Wulin's closest companions."
        },
        {
            "id": "comp-xianxia-near-future-slice-xu-xiaoyan",
            "knownWorldId": "known-world-xianxia-near-future-slice",
            "name": "Xu Xiaoyan",
            "cost": 14,
            "description": "A clever soul master whose control abilities make her an important member of the team."
        },
        {
            "id": "comp-xianxia-near-future-slice-yuanen-yehui",
            "knownWorldId": "known-world-xianxia-near-future-slice",
            "name": "Yuanen Yehui",
            "cost": 17,
            "description": "A powerful and disciplined soul master with a complicated martial soul and formidable combat ability."
        },
        {
            "id": "comp-xianxia-near-future-adventure-fang-ping",
            "knownWorldId": "known-world-xianxia-near-future-adventure",
            "name": "Fang Ping",
            "cost": 19,
            "description": "A modern student who exploits a mysterious wealth-based system to rise through the martial arts world."
        },
        {
            "id": "comp-xianxia-near-future-adventure-fang-yuan",
            "knownWorldId": "known-world-xianxia-near-future-adventure",
            "name": "Fang Yuan",
            "cost": 17,
            "description": "A central martial artist whose ambition and relentless pursuit of strength shape the cultivation conflict."
        },
        {
            "id": "comp-xianxia-near-future-adventure-wang-jinyang",
            "knownWorldId": "known-world-xianxia-near-future-adventure",
            "name": "Wang Jinyang",
            "cost": 15,
            "description": "An experienced martial artist who becomes an important ally and rival to Fang Ping."
        },
        {
            "id": "comp-xianxia-near-future-adventure-li-hansong",
            "knownWorldId": "known-world-xianxia-near-future-adventure",
            "name": "Li Hansong",
            "cost": 15,
            "description": "A powerful fighter whose background and strength connect him to the larger conflict between worlds."
        },
        {
            "id": "comp-xianxia-near-future-adventure-yao-chengjun",
            "knownWorldId": "known-world-xianxia-near-future-adventure",
            "name": "Yao Chengjun",
            "cost": 14,
            "description": "A talented martial artist whose competitive spirit places him among Fang Ping's notable peers."
        },
        {
            "id": "comp-xianxia-near-future-dangerous-fang-ping",
            "knownWorldId": "known-world-xianxia-near-future-dangerous",
            "name": "Fang Ping",
            "cost": 19,
            "description": "A resourceful fighter whose rapid growth makes him a major force in humanity's dimensional war."
        },
        {
            "id": "comp-xianxia-near-future-dangerous-fang-yuan",
            "knownWorldId": "known-world-xianxia-near-future-dangerous",
            "name": "Fang Yuan",
            "cost": 17,
            "description": "A formidable martial artist whose choices and rivalries shape the struggle against invading realms."
        },
        {
            "id": "comp-xianxia-near-future-dangerous-wang-jinyang",
            "knownWorldId": "known-world-xianxia-near-future-dangerous",
            "name": "Wang Jinyang",
            "cost": 15,
            "description": "A skilled fighter whose experience and loyalty make him a valuable ally in dangerous battles."
        },
        {
            "id": "comp-xianxia-near-future-dangerous-li-hansong",
            "knownWorldId": "known-world-xianxia-near-future-dangerous",
            "name": "Li Hansong",
            "cost": 15,
            "description": "A powerful combatant whose unusual origins become important to the wider dimensional conflict."
        },
        {
            "id": "comp-xianxia-near-future-dangerous-yao-chengjun",
            "knownWorldId": "known-world-xianxia-near-future-dangerous",
            "name": "Yao Chengjun",
            "cost": 14,
            "description": "A competitive martial artist whose strength earns him a place among the world's leading fighters."
        },
        {
            "id": "comp-xianxia-near-future-dystopian-wang-zheng",
            "knownWorldId": "known-world-xianxia-near-future-dystopian",
            "name": "Wang Zheng",
            "cost": 19,
            "description": "A determined young man whose talent and perseverance carry him into the brutal world of interstellar competition."
        },
        {
            "id": "comp-xianxia-near-future-dystopian-aisiya",
            "knownWorldId": "known-world-xianxia-near-future-dystopian",
            "name": "Aisiyа",
            "cost": 15,
            "description": "A key figure in Wang Zheng's personal life and the political entanglements of the stellar civilization."
        },
        {
            "id": "comp-xianxia-near-future-dystopian-lin-huiyin",
            "knownWorldId": "known-world-xianxia-near-future-dystopian",
            "name": "Lin Huiyin",
            "cost": 15,
            "description": "A prominent young woman whose relationships and status connect her to the story's elite families."
        },
        {
            "id": "comp-xianxia-near-future-dystopian-tang-yin",
            "knownWorldId": "known-world-xianxia-near-future-dystopian",
            "name": "Tang Yin",
            "cost": 14,
            "description": "A capable competitor whose presence adds another dimension to the academy's rivalries."
        },
        {
            "id": "comp-xianxia-near-future-dystopian-olivia",
            "knownWorldId": "known-world-xianxia-near-future-dystopian",
            "name": "Olivia",
            "cost": 14,
            "description": "A notable figure within the story's competitive and politically charged interstellar society."
        },
        {
            "id": "comp-xianxia-near-future-collapse-chen-xiaolian",
            "knownWorldId": "known-world-xianxia-near-future-collapse",
            "name": "Chen Xiaolian",
            "cost": 18,
            "description": "A modern man drawn into a deadly world of dungeons, monsters, and mysterious awakening powers."
        },
        {
            "id": "comp-xianxia-near-future-collapse-qiao-qiao",
            "knownWorldId": "known-world-xianxia-near-future-collapse",
            "name": "Qiao Qiao",
            "cost": 15,
            "description": "A determined companion whose survival skills and loyalty matter in the ruined world."
        },
        {
            "id": "comp-xianxia-near-future-collapse-duwei",
            "knownWorldId": "known-world-xianxia-near-future-collapse",
            "name": "Duwei",
            "cost": 16,
            "description": "A significant figure whose strength and decisions become entangled with the world's supernatural crisis."
        },
        {
            "id": "comp-xianxia-near-future-collapse-roddy",
            "knownWorldId": "known-world-xianxia-near-future-collapse",
            "name": "Roddy",
            "cost": 12,
            "description": "A fellow survivor whose role connects to the dangerous missions and alliances of the story."
        },
        {
            "id": "comp-xianxia-near-future-collapse-jack",
            "knownWorldId": "known-world-xianxia-near-future-collapse",
            "name": "Jack",
            "cost": 11,
            "description": "A participant in the struggle against the creatures and forces emerging through the world's mysterious system."
        },
        {
            "id": "comp-xianxia-far-future-slice-bai-xiaochun",
            "knownWorldId": "known-world-xianxia-far-future-slice",
            "name": "Bai Xiaochun",
            "cost": 19,
            "description": "A comically cautious cultivator whose fear of death never stops his pursuit of immortality."
        },
        {
            "id": "comp-xianxia-far-future-slice-song-junwan",
            "knownWorldId": "known-world-xianxia-far-future-slice",
            "name": "Song Junwan",
            "cost": 16,
            "description": "A powerful cultivator whose complicated relationship with Bai Xiaochun adds warmth and tension to his journey."
        },
        {
            "id": "comp-xianxia-far-future-slice-zhou-zimo",
            "knownWorldId": "known-world-xianxia-far-future-slice",
            "name": "Zhou Zimo",
            "cost": 14,
            "description": "A fellow cultivator whose connections and ambitions intersect with Bai Xiaochun's path."
        },
        {
            "id": "comp-xianxia-far-future-slice-du-lingfei",
            "knownWorldId": "known-world-xianxia-far-future-slice",
            "name": "Du Lingfei",
            "cost": 16,
            "description": "A significant companion whose identity and relationship with Bai Xiaochun develop across the story."
        },
        {
            "id": "comp-xianxia-far-future-slice-chen-man瑶",
            "knownWorldId": "known-world-xianxia-far-future-slice",
            "name": "Chen Manyao",
            "cost": 13,
            "description": "A cultivator whose schemes and alliances bring additional intrigue to Bai Xiaochun's adventures."
        },
        {
            "id": "comp-xianxia-far-future-adventure-qin-yu",
            "knownWorldId": "known-world-xianxia-far-future-adventure",
            "name": "Qin Yu",
            "cost": 19,
            "description": "A determined young man who pursues cultivation beyond conventional limits to reach the divine realms."
        },
        {
            "id": "comp-xianxia-far-future-adventure-jiang-li",
            "knownWorldId": "known-world-xianxia-far-future-adventure",
            "name": "Jiang Li",
            "cost": 17,
            "description": "Qin Yu's beloved, whose bond with him spans the mortal and divine worlds."
        },
        {
            "id": "comp-xianxia-far-future-adventure-jiang-lan",
            "knownWorldId": "known-world-xianxia-far-future-adventure",
            "name": "Jiang Lan",
            "cost": 17,
            "description": "A powerful figure whose position among the divine realms influences Qin Yu's destiny."
        },
        {
            "id": "comp-xianxia-far-future-adventure-hou-fei",
            "knownWorldId": "known-world-xianxia-far-future-adventure",
            "name": "Hou Fei",
            "cost": 16,
            "description": "Qin Yu's fierce and loyal brother-in-arms, known for his explosive strength and fiery temperament."
        },
        {
            "id": "comp-xianxia-far-future-adventure-hei-yu",
            "knownWorldId": "known-world-xianxia-far-future-adventure",
            "name": "Hei Yu",
            "cost": 15,
            "description": "A loyal companion who stands beside Qin Yu and Hou Fei throughout their rise."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-linley-baruch",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Linley Baruch",
            "cost": 20,
            "description": "A talented young warrior and mage whose journey carries him from a small clan to godlike power."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-matt-alexander",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Matt Alexander",
            "cost": 15,
            "description": "A resilient, level-headed Path of Ascension contender whose seemingly detrimental Tier 1 Talent grants exponential mana capacity and regeneration, giving him one of the highest scaling potentials in the multiverse."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-liz-moore",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Liz Moore",
            "cost": 10,
            "description": "A fierce blood-magic prodigy and daughter of two of the Empire's strongest figures, wielding a potent offensive Talent and top-tier combat instincts alongside deep political backing."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-aster-alexander",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Aster Alexander",
            "cost": 10,
            "description": "Matt's loyal, sassy snow-fox companion and adopted little sister who commands devastating ice magic and shares his explosive Path-climbing growth."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-melinda-combs",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Melinda Combs",
            "cost": 7,
            "description": "A sharp-minded prodigy who isn't an Ascender-track fighter, yet possesses an absurdly powerful, game-breaking Talent capable of warping utility and progression on a massive scale."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-delia",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Delia",
            "cost": 16,
            "description": "Linley's devoted partner, whose loyalty remains steadfast through immense danger and change."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-bebe",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Bebe",
            "cost": 17,
            "description": "A mischievous and extraordinarily powerful magical beast who becomes Linley's closest companion."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-wharton",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Wharton",
            "cost": 14,
            "description": "Linley's younger brother, who carries the Baruch family's legacy into a dangerous world."
        },
        {
            "id": "comp-xianxia-far-future-dangerous-grandpa-doh",
            "knownWorldId": "known-world-xianxia-far-future-dangerous",
            "name": "Doehring Cowart",
            "cost": 16,
            "description": "An ancient soul whose guidance helps Linley develop his magical and spiritual potential."
        },
        {
            "id": "comp-xianxia-far-future-dystopian-li-yao",
            "knownWorldId": "known-world-xianxia-far-future-dystopian",
            "name": "Li Yao",
            "cost": 19,
            "description": "A resourceful cultivator and artificer navigating an interstellar civilization divided by ideology and power."
        },
        {
            "id": "comp-xianxia-far-future-dystopian-ding-lingdang",
            "knownWorldId": "known-world-xianxia-far-future-dystopian",
            "name": "Ding Lingdang",
            "cost": 17,
            "description": "A formidable martial artist whose strength and conviction make her a major presence in Li Yao's life."
        },
        {
            "id": "comp-xianxia-far-future-dystopian-bai-kaixin",
            "knownWorldId": "known-world-xianxia-far-future-dystopian",
            "name": "Bai Kaixin",
            "cost": 14,
            "description": "A capable member of the cultivation society whose decisions reflect the competing interests of the interstellar age."
        },
        {
            "id": "comp-xianxia-far-future-dystopian-jin-xinyue",
            "knownWorldId": "known-world-xianxia-far-future-dystopian",
            "name": "Jin Xinyue",
            "cost": 16,
            "description": "A politically connected and ambitious figure whose loyalties complicate the struggle between civilizations."
        }, {
            "id": "comp-xianxia-far-future-dystopian-xu-zhengyi",
            "knownWorldId": "known-world-xianxia-far-future-dystopian",
            "name": "Xu Zhengyi",
            "cost": 13,
            "description": "A cultivator whose loyalties and decisions reflect the ideological conflicts of the interstellar age."
        }
        ,
        {
            "id": "comp-xianxia-far-future-collapse-ye-fan",
            "knownWorldId": "known-world-xianxia-far-future-collapse",
            "name": "Ye Fan",
            "cost": 20,
            "description": "A modern man transported into a vast cultivation cosmos, whose rise challenges ancient powers."
        },
        {
            "id": "comp-xianxia-far-future-collapse-pang-bo",
            "knownWorldId": "known-world-xianxia-far-future-collapse",
            "name": "Pang Bo",
            "cost": 16,
            "description": "Ye Fan's close friend, who shares the journey from Earth into the perilous world of cultivation."
        },
        {
            "id": "comp-xianxia-far-future-collapse-ji-zi",
            "knownWorldId": "known-world-xianxia-far-future-collapse",
            "name": "Ji Zi",
            "cost": 17,
            "description": "A descendant of an ancient imperial bloodline whose fate is tied to the struggles of the great clans."
        },
        {
            "id": "comp-xianxia-far-future-collapse-jiang-taixu",
            "knownWorldId": "known-world-xianxia-far-future-collapse",
            "name": "Jiang Taixu",
            "cost": 18,
            "description": "An ancient peerless expert whose return carries immense significance for the cultivation world."
        },
        {
            "id": "comp-xianxia-far-future-collapse-an-miaoyi",
            "knownWorldId": "known-world-xianxia-far-future-collapse",
            "name": "An Miaoyi",
            "cost": 16,
            "description": "A renowned cultivator whose elegance and formidable abilities make her a notable figure in the Eastern Wasteland."
        },

        {
            "id": "comp-wuxia-prehistoric-slice-po",
            "knownWorldId": "known-world-wuxia-prehistoric-slice",
            "name": "Po",
            "cost": 18,
            "description": "The enthusiastic Dragon Warrior whose love of food and kung fu helps protect the Valley of Peace."
        },
        {
            "id": "comp-wuxia-prehistoric-slice-shifu",
            "knownWorldId": "known-world-wuxia-prehistoric-slice",
            "name": "Master Shifu",
            "cost": 17,
            "description": "The demanding kung fu master who trains Po and leads the Furious Five."
        },
        {
            "id": "comp-wuxia-prehistoric-slice-tigress",
            "knownWorldId": "known-world-wuxia-prehistoric-slice",
            "name": "Tigress",
            "cost": 18,
            "description": "The disciplined and formidable leader of the Furious Five."
        },
        {
            "id": "comp-wuxia-prehistoric-slice-mantis",
            "knownWorldId": "known-world-wuxia-prehistoric-slice",
            "name": "Mantis",
            "cost": 13,
            "description": "A tiny but confident kung fu master whose speed and precision make him a dangerous opponent."
        },
        {
            "id": "comp-wuxia-prehistoric-slice-monkey",
            "knownWorldId": "known-world-wuxia-prehistoric-slice",
            "name": "Monkey",
            "cost": 14,
            "description": "A playful member of the Furious Five whose agility and acrobatic fighting style are exceptional."
        },
        {
            "id": "comp-wuxia-prehistoric-adventure-jing-ke",
            "knownWorldId": "known-world-wuxia-prehistoric-adventure",
            "name": "Jing Ke",
            "cost": 16,
            "description": "A legendary assassin whose mission places him at the center of the struggle against Qin's unification."
        },
        {
            "id": "comp-wuxia-prehistoric-adventure-gao-yue",
            "knownWorldId": "known-world-wuxia-prehistoric-adventure",
            "name": "Gao Yue",
            "cost": 14,
            "description": "A young girl whose mysterious heritage connects her to the political upheaval of the Qin era."
        },
        {
            "id": "comp-wuxia-prehistoric-adventure-tianming",
            "knownWorldId": "known-world-wuxia-prehistoric-adventure",
            "name": "Tianming",
            "cost": 17,
            "description": "A resourceful orphan whose journey draws him into the world of martial artists and ancient secrets."
        },
        {
            "id": "comp-wuxia-prehistoric-adventure-shao-yu",
            "knownWorldId": "known-world-wuxia-prehistoric-adventure",
            "name": "Xiang Shaoyu",
            "cost": 17,
            "description": "A young noble of the Chu state destined to become a major opponent of Qin's growing empire."
        },
        {
            "id": "comp-wuxia-prehistoric-adventure-gao-jianli",
            "knownWorldId": "known-world-wuxia-prehistoric-adventure",
            "name": "Gao Jianli",
            "cost": 15,
            "description": "A skilled musician and Mohist ally who resists Qin's oppressive expansion."
        },
        {
            "id": "comp-wuxia-prehistoric-dangerous-xin",
            "knownWorldId": "known-world-wuxia-prehistoric-dangerous",
            "name": "Xin",
            "cost": 18,
            "description": "An orphaned youth determined to become a great general during the wars of the Warring States."
        },
        {
            "id": "comp-wuxia-prehistoric-dangerous-ying-zheng",
            "knownWorldId": "known-world-wuxia-prehistoric-dangerous",
            "name": "Ying Zheng",
            "cost": 19,
            "description": "The ambitious king of Qin whose campaign to unify China reshapes the age."
        },
        {
            "id": "comp-wuxia-prehistoric-dangerous-he-liao-diao",
            "knownWorldId": "known-world-wuxia-prehistoric-dangerous",
            "name": "He Liao Diao",
            "cost": 15,
            "description": "A clever strategist whose knowledge and loyalty help guide Xin's growing military career."
        },
        {
            "id": "comp-wuxia-prehistoric-dangerous-bi",
            "knownWorldId": "known-world-wuxia-prehistoric-dangerous",
            "name": "Bi",
            "cost": 13,
            "description": "Xin's childhood friend and fellow soldier, sharing the hardships of the battlefield."
        },
        {
            "id": "comp-wuxia-prehistoric-dangerous-ouki",
            "knownWorldId": "known-world-wuxia-prehistoric-dangerous",
            "name": "Ouki",
            "cost": 20,
            "description": "A legendary Qin general whose battlefield presence inspires awe among allies and enemies."
        },
        {
            "id": "comp-wuxia-prehistoric-dystopian-nameless",
            "knownWorldId": "known-world-wuxia-prehistoric-dystopian",
            "name": "Nameless",
            "cost": 18,
            "description": "A skilled assassin whose carefully planned approach to the King of Qin conceals a deeper purpose."
        },
        {
            "id": "comp-wuxia-prehistoric-dystopian-broken-sword",
            "knownWorldId": "known-world-wuxia-prehistoric-dystopian",
            "name": "Broken Sword",
            "cost": 18,
            "description": "A master swordsman whose understanding of sacrifice and peace shapes the fate of the kingdom."
        },
        {
            "id": "comp-wuxia-prehistoric-dystopian-flying-snow",
            "knownWorldId": "known-world-wuxia-prehistoric-dystopian",
            "name": "Flying Snow",
            "cost": 17,
            "description": "A formidable swordswoman whose loyalty and feelings complicate the mission against Qin."
        },
        {
            "id": "comp-wuxia-prehistoric-dystopian-moon",
            "knownWorldId": "known-world-wuxia-prehistoric-dystopian",
            "name": "Moon",
            "cost": 13,
            "description": "A young warrior devoted to Flying Snow and drawn into the conflict surrounding the assassins."
        },
        {
            "id": "comp-wuxia-prehistoric-dystopian-king-of-qin",
            "knownWorldId": "known-world-wuxia-prehistoric-dystopian",
            "name": "King of Qin",
            "cost": 20,
            "description": "The ruler whose vision of a unified China makes him both the target and center of the story."
        },
        {
            "id": "comp-wuxia-prehistoric-collapse-liu-bei",
            "knownWorldId": "known-world-wuxia-prehistoric-collapse",
            "name": "Liu Bei",
            "cost": 18,
            "description": "A warlord who seeks to restore order and legitimacy amid the collapse of the Han dynasty."
        },
        {
            "id": "comp-wuxia-prehistoric-collapse-cao-cao",
            "knownWorldId": "known-world-wuxia-prehistoric-collapse",
            "name": "Cao Cao",
            "cost": 20,
            "description": "A brilliant and ruthless strategist whose ambition makes him one of the era's dominant leaders."
        },
        {
            "id": "comp-wuxia-prehistoric-collapse-sun-quan",
            "knownWorldId": "known-world-wuxia-prehistoric-collapse",
            "name": "Sun Quan",
            "cost": 18,
            "description": "The ruler of Eastern Wu who balances diplomacy and military strength against rival kingdoms."
        },
        {
            "id": "comp-wuxia-prehistoric-collapse-guan-yu",
            "knownWorldId": "known-world-wuxia-prehistoric-collapse",
            "name": "Guan Yu",
            "cost": 19,
            "description": "A renowned warrior celebrated for his loyalty, honor, and extraordinary martial skill."
        },
        {
            "id": "comp-wuxia-prehistoric-collapse-zhang-fei",
            "knownWorldId": "known-world-wuxia-prehistoric-collapse",
            "name": "Zhang Fei",
            "cost": 18,
            "description": "A fierce warrior whose strength and volatile temperament make him a formidable battlefield presence."
        },
        {
            "id": "comp-wuxia-medieval-slice-bai-zhanyu",
            "knownWorldId": "known-world-wuxia-medieval-slice",
            "name": "Bai Zhantang",
            "cost": 17,
            "description": "The seemingly lazy innkeeper whose past as a legendary thief remains difficult to conceal."
        },
        {
            "id": "comp-wuxia-medieval-slice-tong-xiangyu",
            "knownWorldId": "known-world-wuxia-medieval-slice",
            "name": "Tong Xiangyu",
            "cost": 16,
            "description": "The sharp-tongued owner of Tongfu Inn who keeps its eccentric staff and guests in line."
        },
        {
            "id": "comp-wuxia-medieval-slice-guo-furong",
            "knownWorldId": "known-world-wuxia-medieval-slice",
            "name": "Guo Furong",
            "cost": 14,
            "description": "A spirited young woman whose martial ambitions often collide with the quiet routine of the inn."
        },
        {
            "id": "comp-wuxia-medieval-slice-lu-xiucai",
            "knownWorldId": "known-world-wuxia-medieval-slice",
            "name": "Lu Xiucai",
            "cost": 12,
            "description": "A bookish scholar whose classical knowledge and nervous manner bring comic moments to the inn."
        },
        {
            "id": "comp-wuxia-medieval-slice-li-dazui",
            "knownWorldId": "known-world-wuxia-medieval-slice",
            "name": "Li Dazui",
            "cost": 11,
            "description": "The inn's cook, whose culinary ambitions rarely match the results of his dishes."
        },
        {
            "id": "comp-wuxia-medieval-adventure-guo-jing",
            "knownWorldId": "known-world-wuxia-medieval-adventure",
            "name": "Guo Jing",
            "cost": 19,
            "description": "A sincere and courageous martial artist whose steadfast nature guides his rise through the Jianghu."
        },
        {
            "id": "comp-wuxia-medieval-adventure-huang-rong",
            "knownWorldId": "known-world-wuxia-medieval-adventure",
            "name": "Huang Rong",
            "cost": 19,
            "description": "A brilliant and resourceful young woman whose intelligence complements Guo Jing's honest strength."
        },
        {
            "id": "comp-wuxia-medieval-adventure-yang-kang",
            "knownWorldId": "known-world-wuxia-medieval-adventure",
            "name": "Yang Kang",
            "cost": 17,
            "description": "A conflicted young noble whose divided loyalties shape one of the story's central tragedies."
        },
        {
            "id": "comp-wuxia-medieval-adventure-mu-nianci",
            "knownWorldId": "known-world-wuxia-medieval-adventure",
            "name": "Mu Nianci",
            "cost": 15,
            "description": "A skilled martial artist whose compassion and sense of duty shape her relationship with Yang Kang."
        },
        {
            "id": "comp-wuxia-medieval-adventure-hong-qigong",
            "knownWorldId": "known-world-wuxia-medieval-adventure",
            "name": "Hong Qigong",
            "cost": 20,
            "description": "The eccentric leader of the Beggars' Sect and one of the most powerful martial artists in the Central Plains."
        },
        {
            "id": "comp-wuxia-medieval-dangerous-yu-shu-lien",
            "knownWorldId": "known-world-wuxia-medieval-dangerous",
            "name": "Yu Shu Lien",
            "cost": 18,
            "description": "A respected warrior whose discipline and sense of honor are tested by loss and forbidden affection."
        },
        {
            "id": "comp-wuxia-medieval-dangerous-li-mu-bai",
            "knownWorldId": "known-world-wuxia-medieval-dangerous",
            "name": "Li Mu Bai",
            "cost": 19,
            "description": "A legendary swordsman seeking peace while confronting the consequences of his past."
        },
        {
            "id": "comp-wuxia-medieval-dangerous-jen-yu",
            "knownWorldId": "known-world-wuxia-medieval-dangerous",
            "name": "Jen Yu",
            "cost": 17,
            "description": "A rebellious young woman whose desire for freedom draws her into the dangerous world of the Jianghu."
        },
        {
            "id": "comp-wuxia-medieval-dangerous-lo",
            "knownWorldId": "known-world-wuxia-medieval-dangerous",
            "name": "Lo",
            "cost": 15,
            "description": "A desert bandit whose relationship with Jen Yu challenges her expectations of life and freedom."
        },
        {
            "id": "comp-wuxia-medieval-dangerous-jade-fox",
            "knownWorldId": "known-world-wuxia-medieval-dangerous",
            "name": "Jade Fox",
            "cost": 18,
            "description": "A dangerous martial artist whose resentment and pursuit of secret techniques drive the central conflict."
        },
        {
            "id": "comp-wuxia-medieval-dystopian-linghu-chong",
            "knownWorldId": "known-world-wuxia-medieval-dystopian",
            "name": "Linghu Chong",
            "cost": 19,
            "description": "A free-spirited swordsman caught between rival sects and the hypocrisy of the martial world."
        },
        {
            "id": "comp-wuxia-medieval-dystopian-ren-yingying",
            "knownWorldId": "known-world-wuxia-medieval-dystopian",
            "name": "Ren Yingying",
            "cost": 18,
            "description": "The clever and capable daughter of the Sun Moon Holy Cult's leader, whose loyalty shapes Linghu Chong's fate."
        },
        {
            "id": "comp-wuxia-medieval-dystopian-yue-buqun",
            "knownWorldId": "known-world-wuxia-medieval-dystopian",
            "name": "Yue Buqun",
            "cost": 18,
            "description": "The calculating leader of the Huashan Sect, whose respectable public image conceals ruthless ambition."
        },
        {
            "id": "comp-wuxia-medieval-dystopian-yue-lingshan",
            "knownWorldId": "known-world-wuxia-medieval-dystopian",
            "name": "Yue Lingshan",
            "cost": 14,
            "description": "Yue Buqun's daughter, whose affection and loyalties become caught in the sect's rivalries."
        },
        {
            "id": "comp-wuxia-medieval-dystopian-zuo-lengchan",
            "knownWorldId": "known-world-wuxia-medieval-dystopian",
            "name": "Zuo Lengchan",
            "cost": 19,
            "description": "The ambitious leader of the Songshan Sect who seeks to consolidate power over the orthodox martial factions."
        },
        {
            "id": "comp-wuxia-medieval-collapse-zhang-wuji",
            "knownWorldId": "known-world-wuxia-medieval-collapse",
            "name": "Zhang Wuji",
            "cost": 19,
            "description": "A young martial artist whose extraordinary inheritance places him at the heart of the struggle for the Dragon Saber."
        },
        {
            "id": "comp-wuxia-medieval-collapse-zhao-min",
            "knownWorldId": "known-world-wuxia-medieval-collapse",
            "name": "Zhao Min",
            "cost": 18,
            "description": "A clever Mongol princess whose political position and feelings for Zhang Wuji complicate the conflict."
        },
        {
            "id": "comp-wuxia-medieval-collapse-zhou-zhiruo",
            "knownWorldId": "known-world-wuxia-medieval-collapse",
            "name": "Zhou Zhiruo",
            "cost": 17,
            "description": "A talented Emei disciple whose ambition and emotional conflicts shape her changing relationship with Zhang Wuji."
        },
        {
            "id": "comp-wuxia-medieval-collapse-xiao-zhao",
            "knownWorldId": "known-world-wuxia-medieval-collapse",
            "name": "Xiao Zhao",
            "cost": 15,
            "description": "A devoted young woman whose hidden identity connects her to the larger struggle among martial factions."
        },
        {
            "id": "comp-wuxia-medieval-collapse-zhang-san-feng",
            "knownWorldId": "known-world-wuxia-medieval-collapse",
            "name": "Zhang Sanfeng",
            "cost": 20,
            "description": "The revered founder of Wudang whose wisdom and martial mastery influence generations of heroes."
        },
        {
            "id": "comp-wuxia-industrial-slice-ip-man",
            "knownWorldId": "known-world-wuxia-industrial-slice",
            "name": "Ip Man",
            "cost": 20,
            "description": "A Wing Chun grandmaster whose quiet dignity and skill guide his family and students through turbulent times."
        },
        {
            "id": "comp-wuxia-industrial-slice-cheung-wing-sing",
            "knownWorldId": "known-world-wuxia-industrial-slice",
            "name": "Cheung Wing-sing",
            "cost": 14,
            "description": "Ip Man's wife, whose practical strength and devotion anchor their family life."
        },
        {
            "id": "comp-wuxia-industrial-slice-jin-shanzhao",
            "knownWorldId": "known-world-wuxia-industrial-slice",
            "name": "Jin Shanzhao",
            "cost": 15,
            "description": "A northern martial artist whose rivalry with Ip Man becomes a test of pride and discipline."
        },
        {
            "id": "comp-wuxia-industrial-slice-zheng-ji",
            "knownWorldId": "known-world-wuxia-industrial-slice",
            "name": "Zheng Ji",
            "cost": 12,
            "description": "A local martial arts figure whose connections reflect the close-knit fighting community of Foshan."
        },
        {
            "id": "comp-wuxia-industrial-slice-zhou-qingquan",
            "knownWorldId": "known-world-wuxia-industrial-slice",
            "name": "Zhou Qingquan",
            "cost": 13,
            "description": "A local businessman and friend whose circumstances reflect the pressures facing Foshan's residents."
        },
        {
            "id": "comp-wuxia-industrial-adventure-wong-fei-hung",
            "knownWorldId": "known-world-wuxia-industrial-adventure",
            "name": "Wong Fei-hung",
            "cost": 20,
            "description": "A renowned physician and martial artist who defends his community amid foreign pressure and social change."
        },
        {
            "id": "comp-wuxia-industrial-adventure-thirteen-yi",
            "knownWorldId": "known-world-wuxia-industrial-adventure",
            "name": "Thirteen Yi",
            "cost": 16,
            "description": "A capable and independent woman whose relationship with Wong Fei-hung develops amid the changing era."
        },
        {
            "id": "comp-wuxia-industrial-adventure-lion-king",
            "knownWorldId": "known-world-wuxia-industrial-adventure",
            "name": "Lion King",
            "cost": 18,
            "description": "A formidable martial artist whose ambitions and rivalry bring danger to Wong Fei-hung's world."
        },
        {
            "id": "comp-wuxia-industrial-adventure-fu",
            "knownWorldId": "known-world-wuxia-industrial-adventure",
            "name": "Fu",
            "cost": 13,
            "description": "A member of Wong Fei-hung's circle whose loyalty is tested by the pressures of the changing city."
        },
        {
            "id": "comp-wuxia-industrial-adventure-lord-nap-lan",
            "knownWorldId": "known-world-wuxia-industrial-adventure",
            "name": "Lord Nap-lan",
            "cost": 17,
            "description": "A powerful adversary whose political influence and martial skill threaten Wong Fei-hung's community."
        },
        {
            "id": "comp-wuxia-industrial-dangerous-sing",
            "knownWorldId": "known-world-wuxia-industrial-dangerous",
            "name": "Sing",
            "cost": 17,
            "description": "A small-time crook whose attempt to join the Axe Gang draws him into the hidden world of martial arts masters."
        },
        {
            "id": "comp-wuxia-industrial-dangerous-bone",
            "knownWorldId": "known-world-wuxia-industrial-dangerous",
            "name": "Bone",
            "cost": 14,
            "description": "Sing's partner in crime, whose schemes lead them into the dangerous Pig Sty Alley."
        },
        {
            "id": "comp-wuxia-industrial-dangerous-landlord",
            "knownWorldId": "known-world-wuxia-industrial-dangerous",
            "name": "Landlord",
            "cost": 18,
            "description": "The formidable and sharp-tongued owner of Pig Sty Alley, hiding immense martial arts ability."
        },
        {
            "id": "comp-wuxia-industrial-dangerous-landlady",
            "knownWorldId": "known-world-wuxia-industrial-dangerous",
            "name": "Landlady",
            "cost": 19,
            "description": "A fearsome martial artist whose temper and sonic attacks make her one of the alley's strongest defenders."
        },
        {
            "id": "comp-wuxia-industrial-dangerous-beast",
            "knownWorldId": "known-world-wuxia-industrial-dangerous",
            "name": "The Beast",
            "cost": 20,
            "description": "An infamous kung fu master whose unmatched skill makes him a terrifying weapon for the Axe Gang."
        },
        {
            "id": "comp-wuxia-industrial-dystopian-ah-sahm",
            "knownWorldId": "known-world-wuxia-industrial-dystopian",
            "name": "Ah Sahm",
            "cost": 19,
            "description": "A skilled martial artist who arrives in San Francisco and becomes entangled in the Tong Wars."
        },
        {
            "id": "comp-wuxia-industrial-dystopian-young-jun",
            "knownWorldId": "known-world-wuxia-industrial-dystopian",
            "name": "Young Jun",
            "cost": 17,
            "description": "A member of the Hop Wei whose ambitions and friendship with Ah Sahm shape his rise in Chinatown."
        },
        {
            "id": "comp-wuxia-industrial-dystopian-lee",
            "knownWorldId": "known-world-wuxia-industrial-dystopian",
            "name": "Richard Lee",
            "cost": 16,
            "description": "An Irish police officer whose partnership with Bill puts him between law enforcement and Chinatown's rival factions."
        },
        {
            "id": "comp-wuxia-industrial-dystopian-mai-ling",
            "knownWorldId": "known-world-wuxia-industrial-dystopian",
            "name": "Mai Ling",
            "cost": 18,
            "description": "A politically astute leader whose position in the Long Zii makes her a major force in the Tong conflict."
        },
        {
            "id": "comp-wuxia-industrial-dystopian-zing",
            "knownWorldId": "known-world-wuxia-industrial-dystopian",
            "name": "Zing",
            "cost": 17,
            "description": "A ruthless leader whose ambitions and violent methods destabilize the balance among the Tongs."
        },
        {
            "id": "comp-wuxia-industrial-collapse-chen-zhen",
            "knownWorldId": "known-world-wuxia-industrial-collapse",
            "name": "Chen Zhen",
            "cost": 20,
            "description": "A martial artist who returns to Shanghai and challenges the occupation and humiliation of his people."
        },
        {
            "id": "comp-wuxia-industrial-collapse-huo-yuanjia",
            "knownWorldId": "known-world-wuxia-industrial-collapse",
            "name": "Huo Yuanjia",
            "cost": 18,
            "description": "A celebrated martial artist whose legacy inspires Chen Zhen's struggle for dignity."
        },
        {
            "id": "comp-wuxia-industrial-collapse-funako",
            "knownWorldId": "known-world-wuxia-industrial-collapse",
            "name": "Funako",
            "cost": 14,
            "description": "A Japanese martial artist whose personal connections complicate the conflict between nations."
        },
        {
            "id": "comp-wuxia-industrial-collapse-fujita",
            "knownWorldId": "known-world-wuxia-industrial-collapse",
            "name": "Fujita",
            "cost": 16,
            "description": "A powerful Japanese fighter whose presence represents the threat of the occupying forces."
        },
        {
            "id": "comp-wuxia-industrial-collapse-ryuichi-akutagawa",
            "knownWorldId": "known-world-wuxia-industrial-collapse",
            "name": "Ryuichi Akutagawa",
            "cost": 15,
            "description": "A martial arts figure whose role reflects the tensions and rivalries of occupied Shanghai."
        },
        {
            "id": "comp-wuxia-modern-slice-kenichi-shirahama",
            "knownWorldId": "known-world-wuxia-modern-slice",
            "name": "Kenichi Shirahama",
            "cost": 18,
            "description": "A timid high school student who trains under the eccentric masters of Ryozanpaku."
        },
        {
            "id": "comp-wuxia-modern-slice-miu-furinji",
            "knownWorldId": "known-world-wuxia-modern-slice",
            "name": "Miu Furinji",
            "cost": 17,
            "description": "A gifted martial artist whose kindness and skill draw Kenichi into the world of martial arts."
        },
        {
            "id": "comp-wuxia-modern-slice-hayato-furinji",
            "knownWorldId": "known-world-wuxia-modern-slice",
            "name": "Hayato Furinji",
            "cost": 20,
            "description": "The invincible grandmaster of Ryozanpaku, whose overwhelming strength hides a playful personality."
        },
        {
            "id": "comp-wuxia-modern-slice-akisame-koetsuji",
            "knownWorldId": "known-world-wuxia-modern-slice",
            "name": "Akisame Koetsuji",
            "cost": 18,
            "description": "A jujitsu master and physician who trains Kenichi with a mix of discipline and eccentric wisdom."
        },
        {
            "id": "comp-wuxia-modern-slice-sakaki-shio",
            "knownWorldId": "known-world-wuxia-modern-slice",
            "name": "Shio Sakaki",
            "cost": 18,
            "description": "A powerful karate master whose rough teaching style pushes Kenichi toward greater strength."
        },
        {
            "id": "comp-wuxia-modern-adventure-ranma-saotome",
            "knownWorldId": "known-world-wuxia-modern-adventure",
            "name": "Ranma Saotome",
            "cost": 18,
            "description": "A martial artist cursed to change sex when splashed with cold water, constantly caught in chaotic challenges."
        },
        {
            "id": "comp-wuxia-modern-adventure-akane-tendo",
            "knownWorldId": "known-world-wuxia-modern-adventure",
            "name": "Akane Tendo",
            "cost": 16,
            "description": "A strong-willed martial artist whose engagement to Ranma fuels much of the series' romantic comedy."
        },
        {
            "id": "comp-wuxia-modern-adventure-ryoga-hibiki",
            "knownWorldId": "known-world-wuxia-modern-adventure",
            "name": "Ryoga Hibiki",
            "cost": 16,
            "description": "Ranma's rival, whose terrible sense of direction and pig transformation complicate his adventures."
        },
        {
            "id": "comp-wuxia-modern-adventure-shampoo",
            "knownWorldId": "known-world-wuxia-modern-adventure",
            "name": "Shampoo",
            "cost": 17,
            "description": "A skilled Amazon warrior whose pursuit of Ranma brings fierce competition and comic misunderstandings."
        },
        {
            "id": "comp-wuxia-modern-adventure-genma-saotome",
            "knownWorldId": "known-world-wuxia-modern-adventure",
            "name": "Genma Saotome",
            "cost": 15,
            "description": "Ranma's irresponsible father, whose panda curse and questionable training methods cause endless trouble."
        },
        {
            "id": "comp-wuxia-modern-dangerous-baki-hanma",
            "knownWorldId": "known-world-wuxia-modern-dangerous",
            "name": "Baki Hanma",
            "cost": 20,
            "description": "A young fighter seeking to surpass his father through relentless training and brutal underground matches."
        },
        {
            "id": "comp-wuxia-modern-dangerous-yujiro-hanma",
            "knownWorldId": "known-world-wuxia-modern-dangerous",
            "name": "Yujiro Hanma",
            "cost": 20,
            "description": "The Ogre, widely regarded as the strongest creature on Earth and the ultimate benchmark for fighters."
        },
        {
            "id": "comp-wuxia-modern-dangerous-kaoru-hanayama",
            "knownWorldId": "known-world-wuxia-modern-dangerous",
            "name": "Kaoru Hanayama",
            "cost": 18,
            "description": "A powerful yakuza leader whose raw strength and personal code earn respect in the underground fighting world."
        },
        {
            "id": "comp-wuxia-modern-dangerous-doppo-orochi",
            "knownWorldId": "known-world-wuxia-modern-dangerous",
            "name": "Doppo Orochi",
            "cost": 18,
            "description": "A karate master whose brutal techniques and experience make him one of the series' respected fighters."
        },
        {
            "id": "comp-wuxia-modern-dangerous-jack-hanma",
            "knownWorldId": "known-world-wuxia-modern-dangerous",
            "name": "Jack Hanma",
            "cost": 18,
            "description": "Baki's half-brother, who pushes his body through extreme methods to challenge the strongest fighters."
        },
        {
            "id": "comp-wuxia-modern-dystopian-ohma-tokita",
            "knownWorldId": "known-world-wuxia-modern-dystopian",
            "name": "Ohma Tokita",
            "cost": 20,
            "description": "A fearsome fighter known as the Ashura, entering corporate matches to prove his strength."
        },
        {
            "id": "comp-wuxia-modern-dystopian-kazuo-yamashita",
            "knownWorldId": "known-world-wuxia-modern-dystopian",
            "name": "Kazuo Yamashita",
            "cost": 14,
            "description": "An ordinary salaryman thrust into the brutal Kengan matches as Ohma's reluctant representative."
        },
        {
            "id": "comp-wuxia-modern-dystopian-raian-kure",
            "knownWorldId": "known-world-wuxia-modern-dystopian",
            "name": "Raian Kure",
            "cost": 19,
            "description": "A sadistic member of the Kure clan whose extraordinary physical abilities make him a terrifying opponent."
        },
        {
            "id": "comp-wuxia-modern-dystopian-kaede-akiyama",
            "knownWorldId": "known-world-wuxia-modern-dystopian",
            "name": "Kaede Akiyama",
            "cost": 13,
            "description": "A business executive whose involvement with the Kengan Association connects corporate interests to the arena."
        },
        {
            "id": "comp-wuxia-modern-dystopian-kuroki-gensai",
            "knownWorldId": "known-world-wuxia-modern-dystopian",
            "name": "Kuroki Gensai",
            "cost": 20,
            "description": "The Devil Lance, a veteran martial artist whose mastery and composure make him a feared competitor."
        },
        {
            "id": "comp-wuxia-modern-collapse-kenshiro",
            "knownWorldId": "known-world-wuxia-modern-collapse",
            "name": "Kenshiro",
            "cost": 20,
            "description": "The successor of Hokuto Shinken who wanders the wasteland protecting the weak from violent warlords."
        },
        {
            "id": "comp-wuxia-modern-collapse-bat",
            "knownWorldId": "known-world-wuxia-modern-collapse",
            "name": "Bat",
            "cost": 14,
            "description": "A young survivor who accompanies Kenshiro and grows into a resourceful figure in the wasteland."
        },
        {
            "id": "comp-wuxia-modern-collapse-lin",
            "knownWorldId": "known-world-wuxia-modern-collapse",
            "name": "Lin",
            "cost": 14,
            "description": "A compassionate survivor whose connection to Kenshiro shapes her journey through the devastated world."
        },
        {
            "id": "comp-wuxia-modern-collapse-raoh",
            "knownWorldId": "known-world-wuxia-modern-collapse",
            "name": "Raoh",
            "cost": 20,
            "description": "Kenshiro's formidable rival, seeking to conquer the wasteland through overwhelming strength."
        },
        {
            "id": "comp-wuxia-modern-collapse-toki",
            "knownWorldId": "known-world-wuxia-modern-collapse",
            "name": "Toki",
            "cost": 19,
            "description": "A compassionate master of Hokuto Shinken whose healing abilities contrast with the brutality of the wasteland."
        },
        {
            "id": "comp-wuxia-near-future-slice-joe",
            "knownWorldId": "known-world-wuxia-near-future-slice",
            "name": "Joe",
            "cost": 18,
            "description": "An underground boxer who enters the Megalonia tournament to prove himself without relying on gear."
        },
        {
            "id": "comp-wuxia-near-future-slice-yuri",
            "knownWorldId": "known-world-wuxia-near-future-slice",
            "name": "Yuri",
            "cost": 18,
            "description": "A champion boxer whose technical mastery and rivalry with Joe drive the sport's central competition."
        },
        {
            "id": "comp-wuxia-near-future-slice-nanbu-gansaku",
            "knownWorldId": "known-world-wuxia-near-future-slice",
            "name": "Gansaku Nanbu",
            "cost": 15,
            "description": "Joe's trainer and manager, whose rough methods help turn an unknown fighter into a contender."
        },
        {
            "id": "comp-wuxia-near-future-slice-sachio",
            "knownWorldId": "known-world-wuxia-near-future-slice",
            "name": "Sachio",
            "cost": 12,
            "description": "A resourceful young member of Joe's makeshift family who helps keep their small operation running."
        },
        {
            "id": "comp-wuxia-near-future-slice-aragaki",
            "knownWorldId": "known-world-wuxia-near-future-slice",
            "name": "Aragaki",
            "cost": 15,
            "description": "A veteran boxer whose difficult past and determination make him a memorable opponent."
        },
        {
            "id": "comp-wuxia-near-future-adventure-shi-woon-yi",
            "knownWorldId": "known-world-wuxia-near-future-adventure",
            "name": "Shi-woon Yi",
            "cost": 18,
            "description": "A bullied student who is drawn into the hidden martial world and trained by the mysterious Goomoonryong."
        },
        {
            "id": "comp-wuxia-near-future-adventure-goomoonryong",
            "knownWorldId": "known-world-wuxia-near-future-adventure",
            "name": "Goomoonryong",
            "cost": 20,
            "description": "A legendary martial artist whose forbidden techniques and troubled past make him a feared Murim figure."
        },
        {
            "id": "comp-wuxia-near-future-adventure-so-sul",
            "knownWorldId": "known-world-wuxia-near-future-adventure",
            "name": "So-sul",
            "cost": 16,
            "description": "A young leader connected to the Sunwoo Clan whose position places her at the center of Murim politics."
        },
        {
            "id": "comp-wuxia-near-future-adventure-lee-shik",
            "knownWorldId": "known-world-wuxia-near-future-adventure",
            "name": "Lee Shik",
            "cost": 14,
            "description": "A Murim figure whose connections and martial knowledge help reveal the hidden society to Shi-woon."
        },
        {
            "id": "comp-wuxia-near-future-adventure-choi-yeon",
            "knownWorldId": "known-world-wuxia-near-future-adventure",
            "name": "Choi Yeon",
            "cost": 14,
            "description": "A capable martial artist whose loyalties and relationships intersect with the Sunwoo Clan."
        },
        {
            "id": "comp-wuxia-near-future-dangerous-kazuya-mishima",
            "knownWorldId": "known-world-wuxia-near-future-dangerous",
            "name": "Kazuya Mishima",
            "cost": 20,
            "description": "A ruthless fighter whose Devil Gene and family vendetta drive the Mishima conflict."
        },
        {
            "id": "comp-wuxia-near-future-dangerous-jin-kazama",
            "knownWorldId": "known-world-wuxia-near-future-dangerous",
            "name": "Jin Kazama",
            "cost": 20,
            "description": "A martial artist burdened by the Devil Gene who seeks to end the Mishima family's cycle of violence."
        },
        {
            "id": "comp-wuxia-near-future-dangerous-heihachi-mishima",
            "knownWorldId": "known-world-wuxia-near-future-dangerous",
            "name": "Heihachi Mishima",
            "cost": 20,
            "description": "The ruthless patriarch of the Mishima family whose ambition fuels generations of conflict."
        },
        {
            "id": "comp-wuxia-near-future-dangerous-nina-williams",
            "knownWorldId": "known-world-wuxia-near-future-dangerous",
            "name": "Nina Williams",
            "cost": 18,
            "description": "A highly trained assassin whose professional detachment makes her a dangerous tournament competitor."
        },
        {
            "id": "comp-wuxia-near-future-dangerous-king",
            "knownWorldId": "known-world-wuxia-near-future-dangerous",
            "name": "King",
            "cost": 17,
            "description": "A masked professional wrestler who uses his strength and fame to support orphaned children."
        },
        {
            "id": "comp-wuxia-near-future-dystopian-sunny",
            "knownWorldId": "known-world-wuxia-near-future-dystopian",
            "name": "Sunny",
            "cost": 19,
            "description": "A gifted martial artist serving a Baron while questioning the brutal order of the Badlands."
        },
        {
            "id": "comp-wuxia-near-future-dystopian-mk",
            "knownWorldId": "known-world-wuxia-near-future-dystopian",
            "name": "M.K.",
            "cost": 17,
            "description": "A young fighter whose dark power makes him both a valuable asset and a dangerous liability."
        },
        {
            "id": "comp-wuxia-near-future-dystopian-veil",
            "knownWorldId": "known-world-wuxia-near-future-dystopian",
            "name": "Veil",
            "cost": 16,
            "description": "A physician whose compassion and relationship with Sunny place her in danger among the Barons."
        },
        {
            "id": "comp-wuxia-near-future-dystopian-widow",
            "knownWorldId": "known-world-wuxia-near-future-dystopian",
            "name": "The Widow",
            "cost": 19,
            "description": "A powerful Baron who challenges the established order and commands a formidable army of Clippers."
        },
        {
            "id": "comp-wuxia-near-future-dystopian-bajie",
            "knownWorldId": "known-world-wuxia-near-future-dystopian",
            "name": "Bajie",
            "cost": 17,
            "description": "A former Clipper whose fighting skill and complicated loyalties make him a valuable ally."
        },
        {
            "id": "comp-wuxia-near-future-collapse-eli",
            "knownWorldId": "known-world-wuxia-near-future-collapse",
            "name": "Eli",
            "cost": 19,
            "description": "A solitary traveler crossing the devastated wasteland while protecting a book of immense importance."
        },
        {
            "id": "comp-wuxia-near-future-collapse-carnagie",
            "knownWorldId": "known-world-wuxia-near-future-collapse",
            "name": "Carnegie",
            "cost": 17,
            "description": "A ruthless settlement leader who seeks to use the power of the written word to control the wasteland."
        },
        {
            "id": "comp-wuxia-near-future-collapse-solara",
            "knownWorldId": "known-world-wuxia-near-future-collapse",
            "name": "Solara",
            "cost": 15,
            "description": "A young woman caught in Carnegie's control whose journey becomes connected to Eli's mission."
        },
        {
            "id": "comp-wuxia-near-future-collapse-george",
            "knownWorldId": "known-world-wuxia-near-future-collapse",
            "name": "George",
            "cost": 12,
            "description": "A survivor whose choices reflect the harsh bargains required to endure the post-apocalyptic world."
        },
        {
            "id": "comp-wuxia-near-future-collapse-redridge",
            "knownWorldId": "known-world-wuxia-near-future-collapse",
            "name": "Redridge",
            "cost": 13,
            "description": "A wasteland survivor whose circumstances illustrate the dangers of travel beyond the settlements."
        },
        {
            "id": "comp-wuxia-far-future-slice-domon-kasshu",
            "knownWorldId": "known-world-wuxia-far-future-slice",
            "name": "Domon Kasshu",
            "cost": 19,
            "description": "The passionate pilot of Shining Gundam and representative of Neo Japan in the Gundam Fight."
        },
        {
            "id": "comp-wuxia-far-future-slice-rain-mikamura",
            "knownWorldId": "known-world-wuxia-far-future-slice",
            "name": "Rain Mikamura",
            "cost": 17,
            "description": "A skilled mechanic and medical specialist who supports Domon throughout the tournament."
        },
        {
            "id": "comp-wuxia-far-future-slice-master-asia",
            "knownWorldId": "known-world-wuxia-far-future-slice",
            "name": "Master Asia",
            "cost": 20,
            "description": "The Undefeated of the East, a legendary martial artist and Domon's formidable former mentor."
        },
        {
            "id": "comp-wuxia-far-future-slice-chibodee-crockett",
            "knownWorldId": "known-world-wuxia-far-future-slice",
            "name": "Chibodee Crocket",
            "cost": 17,
            "description": "The brash representative of Neo America, whose boxing-inspired Gundam style makes him a fierce rival."
        },
        {
            "id": "comp-wuxia-far-future-slice-george-de-sand",
            "knownWorldId": "known-world-wuxia-far-future-slice",
            "name": "George de Sand",
            "cost": 16,
            "description": "The refined Neo France fighter whose fencing-inspired techniques make him a formidable competitor."
        },
        {
            "id": "comp-wuxia-far-future-adventure-gally",
            "knownWorldId": "known-world-wuxia-far-future-adventure",
            "name": "Gally",
            "cost": 19,
            "description": "A cyborg warrior with a mysterious past whose Panzer Kunst skills make her a remarkable fighter."
        },
        {
            "id": "comp-wuxia-far-future-adventure-kaos",
            "knownWorldId": "known-world-wuxia-far-future-adventure",
            "name": "Kaos",
            "cost": 16,
            "description": "A young man whose unusual abilities and connection to the surface world bring him into Gally's orbit."
        },
        {
            "id": "comp-wuxia-far-future-adventure-erika",
            "knownWorldId": "known-world-wuxia-far-future-adventure",
            "name": "Erika",
            "cost": 15,
            "description": "A figure from Gally's past whose history reveals the harsh origins of the cyborg warrior."
        },
        {
            "id": "comp-wuxia-far-future-adventure-sechs",
            "knownWorldId": "known-world-wuxia-far-future-adventure",
            "name": "Sechs",
            "cost": 18,
            "description": "A powerful warrior clone whose combat abilities and rivalry make him a major presence in the story."
        },
        {
            "id": "comp-wuxia-far-future-adventure-figure-four",
            "knownWorldId": "known-world-wuxia-far-future-adventure",
            "name": "Figure Four",
            "cost": 15,
            "description": "A determined human fighter whose kindness and persistence bring warmth to Gally's dangerous journey."
        },
        {
            "id": "comp-wuxia-far-future-dangerous-cheon-yeo-woon",
            "knownWorldId": "known-world-wuxia-far-future-dangerous",
            "name": "Cheon Yeo-Woon",
            "cost": 20,
            "description": "A young martial artist whose future nanotechnology grants him an extraordinary path to power."
        },
        {
            "id": "comp-wuxia-far-future-dangerous-nano",
            "knownWorldId": "known-world-wuxia-far-future-dangerous",
            "name": "Nano",
            "cost": 18,
            "description": "An advanced nanomachine intelligence that assists Yeo-Woon with analysis, training, and combat."
        },
        {
            "id": "comp-wuxia-far-future-dangerous-mun-kyung",
            "knownWorldId": "known-world-wuxia-far-future-dangerous",
            "name": "Mun Kyung",
            "cost": 15,
            "description": "A martial-world figure whose relationships and decisions become entangled with Yeo-Woon's rise."
        },
        {
            "id": "comp-wuxia-far-future-dangerous-cheon-mu-yeon",
            "knownWorldId": "known-world-wuxia-far-future-dangerous",
            "name": "Cheon Mu-Yeon",
            "cost": 17,
            "description": "A member of the Cheon family whose standing and martial ability matter in the struggle for power."
        },
        {
            "id": "comp-wuxia-far-future-dangerous-elder-hwan",
            "knownWorldId": "known-world-wuxia-far-future-dangerous",
            "name": "Elder Hwan",
            "cost": 14,
            "description": "An established martial-world authority whose decisions reflect the old order's resistance to change."
        },
        {
            "id": "comp-wuxia-far-future-dystopian-john-preston",
            "knownWorldId": "known-world-wuxia-far-future-dystopian",
            "name": "John Preston",
            "cost": 19,
            "description": "An elite Grammaton Cleric who begins questioning the emotionless regime he once enforced."
        },
        {
            "id": "comp-wuxia-far-future-dystopian-errol-partridge",
            "knownWorldId": "known-world-wuxia-far-future-dystopian",
            "name": "Errol Partridge",
            "cost": 15,
            "description": "A fellow cleric whose secret appreciation for forbidden art exposes the cost of the regime's control."
        },
        {
            "id": "comp-wuxia-far-future-dystopian-mary-o-brien",
            "knownWorldId": "known-world-wuxia-far-future-dystopian",
            "name": "Mary O'Brien",
            "cost": 16,
            "description": "A resistance member whose emotional freedom challenges Preston's beliefs about the world."
        },
        {
            "id": "comp-wuxia-far-future-dystopian-brandt",
            "knownWorldId": "known-world-wuxia-far-future-dystopian",
            "name": "Brandt",
            "cost": 15,
            "description": "A fellow Grammaton Cleric whose loyalty to the regime places him in conflict with Preston."
        },
        {
            "id": "comp-wuxia-far-future-dystopian-dupont",
            "knownWorldId": "known-world-wuxia-far-future-dystopian",
            "name": "Father",
            "cost": 20,
            "description": "The authoritarian leader whose ideology sustains Libria's suppression of human emotion."
        },
        {
            "id": "comp-wuxia-far-future-collapse-richard-b-riddick",
            "knownWorldId": "known-world-wuxia-far-future-collapse",
            "name": "Richard B. Riddick",
            "cost": 20,
            "description": "A dangerous survivor with exceptional night vision and combat instincts, hunted across a hostile galaxy."
        },
        {
            "id": "comp-wuxia-far-future-collapse-jack-kyra",
            "knownWorldId": "known-world-wuxia-far-future-collapse",
            "name": "Kyra",
            "cost": 16,
            "description": "A resourceful survivor whose complicated history with Riddick shapes her choices."
        },
        {
            "id": "comp-wuxia-far-future-collapse-imam",
            "knownWorldId": "known-world-wuxia-far-future-collapse",
            "name": "Imam",
            "cost": 15,
            "description": "A religious leader whose faith and compassion contrast with the violence surrounding Riddick."
        },
        {
            "id": "comp-wuxia-far-future-collapse-lord-marshall",
            "knownWorldId": "known-world-wuxia-far-future-collapse",
            "name": "Lord Marshal",
            "cost": 19,
            "description": "The leader of the Necromongers, whose crusade threatens civilizations throughout the galaxy."
        },
        {
            "id": "comp-wuxia-far-future-collapse-vaako",
            "knownWorldId": "known-world-wuxia-far-future-collapse",
            "name": "Vaako",
            "cost": 18,
            "description": "A high-ranking Necromonger commander whose ambition and loyalty are tested by the empire's leadership."
        },
        {
            "id": "comp-normal-prehistoric-slice-quest-for-fire-naoh",
            "knownWorldId": "known-world-normal-prehistoric-slice-quest-for-fire",
            "name": "Naoh",
            "cost": 16,
            "description": "A determined member of the Ulhamr tribe entrusted with finding fire and securing his people's survival."
        },
        {
            "id": "comp-normal-prehistoric-slice-quest-for-fire-amoukar",
            "knownWorldId": "known-world-normal-prehistoric-slice-quest-for-fire",
            "name": "Amoukar",
            "cost": 13,
            "description": "One of Naoh's companions on the dangerous journey to recover the tribe's lost fire."
        },
        {
            "id": "comp-normal-prehistoric-slice-quest-for-fire-gaw",
            "knownWorldId": "known-world-normal-prehistoric-slice-quest-for-fire",
            "name": "Gaw",
            "cost": 13,
            "description": "A fellow Ulhamr warrior who helps Naoh face the dangers of the prehistoric wilderness."
        },
        {
            "id": "comp-normal-prehistoric-slice-quest-for-fire-ika",
            "knownWorldId": "known-world-normal-prehistoric-slice-quest-for-fire",
            "name": "Ika",
            "cost": 15,
            "description": "A member of the Ivaka tribe whose knowledge of fire-making changes Naoh's understanding of survival."
        },
        {
            "id": "comp-normal-prehistoric-slice-quest-for-fire-faouhm",
            "knownWorldId": "known-world-normal-prehistoric-slice-quest-for-fire",
            "name": "Faouhm",
            "cost": 11,
            "description": "A member of the Ivaka community whose people preserve knowledge essential to making fire."
        },
        {
            "id": "comp-normal-prehistoric-slice-clan-of-cave-bear-ayla",
            "knownWorldId": "known-world-normal-prehistoric-slice-the-clan-of-the-cave-bear",
            "name": "Ayla",
            "cost": 18,
            "description": "A resilient Cro-Magnon girl raised by Neanderthals, whose independence challenges the Clan's traditions."
        },
        {
            "id": "comp-normal-prehistoric-slice-clan-of-cave-bear-iza",
            "knownWorldId": "known-world-normal-prehistoric-slice-the-clan-of-the-cave-bear",
            "name": "Iza",
            "cost": 16,
            "description": "The Clan's medicine woman who adopts Ayla and teaches her healing and survival skills."
        },
        {
            "id": "comp-normal-prehistoric-slice-clan-of-cave-bear-creb",
            "knownWorldId": "known-world-normal-prehistoric-slice-the-clan-of-the-cave-bear",
            "name": "Creb",
            "cost": 17,
            "description": "The Mog-ur and spiritual leader of the Clan, who recognizes Ayla's unusual potential."
        },
        {
            "id": "comp-normal-prehistoric-slice-clan-of-cave-bear-brun",
            "knownWorldId": "known-world-normal-prehistoric-slice-the-clan-of-the-cave-bear",
            "name": "Brun",
            "cost": 15,
            "description": "The Clan's leader, responsible for maintaining its traditions and protecting its members."
        },
        {
            "id": "comp-normal-prehistoric-slice-clan-of-cave-bear-broud",
            "knownWorldId": "known-world-normal-prehistoric-slice-the-clan-of-the-cave-bear",
            "name": "Broud",
            "cost": 14,
            "description": "A proud young hunter whose hostility toward Ayla grows from jealousy and rigid Clan customs."
        },
        {
            "id": "comp-normal-prehistoric-adventure-one-million-years-bc-tumak",
            "knownWorldId": "known-world-normal-prehistoric-adventure-one-million-years-b-c",
            "name": "Tumak",
            "cost": 15,
            "description": "A young cave dweller cast out from his tribe who encounters unfamiliar peoples and dangers."
        },
        {
            "id": "comp-normal-prehistoric-adventure-one-million-years-bc-loana",
            "knownWorldId": "known-world-normal-prehistoric-adventure-one-million-years-b-c",
            "name": "Loana",
            "cost": 16,
            "description": "A member of the Shell People who helps Tumak and introduces him to a different way of life."
        },
        {
            "id": "comp-normal-prehistoric-adventure-one-million-years-bc-akoba",
            "knownWorldId": "known-world-normal-prehistoric-adventure-one-million-years-b-c",
            "name": "Akoba",
            "cost": 12,
            "description": "A member of Tumak's tribe whose survival depends on strength and adaptation."
        },
        {
            "id": "comp-normal-prehistoric-adventure-one-million-years-bc-payo",
            "knownWorldId": "known-world-normal-prehistoric-adventure-one-million-years-b-c",
            "name": "Payo",
            "cost": 11,
            "description": "A member of the Shell People whose community faces constant threats from predators and rival tribes."
        },
        {
            "id": "comp-normal-prehistoric-adventure-one-million-years-bc-sakana",
            "knownWorldId": "known-world-normal-prehistoric-adventure-one-million-years-b-c",
            "name": "Sakana",
            "cost": 12,
            "description": "A tribal figure whose actions reflect the harsh competition and alliances of prehistoric life."
        },
        {
            "id": "comp-normal-prehistoric-adventure-lost-world-challenger",
            "knownWorldId": "known-world-normal-prehistoric-adventure-the-lost-world",
            "name": "Professor George Edward Challenger",
            "cost": 18,
            "description": "An outspoken scientist whose conviction that prehistoric animals survive in an isolated plateau drives the expedition."
        },
        {
            "id": "comp-normal-prehistoric-adventure-lost-world-edward-malone",
            "knownWorldId": "known-world-normal-prehistoric-adventure-the-lost-world",
            "name": "Edward Malone",
            "cost": 14,
            "description": "A young journalist who joins the expedition to prove his courage and earn a place in the world."
        },
        {
            "id": "comp-normal-prehistoric-adventure-lost-world-lord-john-roxton",
            "knownWorldId": "known-world-normal-prehistoric-adventure-the-lost-world",
            "name": "Lord John Roxton",
            "cost": 17,
            "description": "An experienced adventurer and hunter whose courage and practical skills prove invaluable on the plateau."
        },
        {
            "id": "comp-normal-prehistoric-adventure-lost-world-professor-summerlee",
            "knownWorldId": "known-world-normal-prehistoric-adventure-the-lost-world",
            "name": "Professor Summerlee",
            "cost": 15,
            "description": "A skeptical academic whose scientific expertise helps document the expedition's discoveries."
        },
        {
            "id": "comp-normal-prehistoric-adventure-lost-world-zambo",
            "knownWorldId": "known-world-normal-prehistoric-adventure-the-lost-world",
            "name": "Zambo",
            "cost": 13,
            "description": "A loyal and capable assistant who supports the expedition through its most dangerous challenges."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-walking-with-dinosaurs-a-big-al",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-walking-with-dinosaurs-a",
            "name": "Big Al",
            "cost": 16,
            "description": "The famous Allosaurus featured in the companion documentary, whose fossil record reveals a life of injury and survival."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-walking-with-dinosaurs-a-nigel-marven",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-walking-with-dinosaurs-a",
            "name": "Nigel Marven",
            "cost": 15,
            "description": "The natural history presenter who guides viewers through prehistoric ecosystems in the later Walking with series."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-walking-with-dinosaurs-a-dakota",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-walking-with-dinosaurs-a",
            "name": "Dakota",
            "cost": 12,
            "description": "A young Dakotaraptor featured in prehistoric documentary storytelling about predator behavior and survival."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-walking-with-dinosaurs-a-patchi",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-walking-with-dinosaurs-a",
            "name": "Patchi",
            "cost": 15,
            "description": "The young Pachyrhinosaurus protagonist of Walking with Dinosaurs, following his herd through a dangerous migration."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-walking-with-dinosaurs-a-scar",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-walking-with-dinosaurs-a",
            "name": "Scar",
            "cost": 13,
            "description": "A rival Pachyrhinosaurus whose competition with Patchi reflects the harsh pressures of herd life."
        },

        {
            "id": "comp-normal-prehistoric-dangerous-dinosaur-aladar",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur",
            "name": "Aladar",
            "cost": 18,
            "description": "An orphaned Iguanodon raised by lemurs who leads a herd toward a safe nesting ground."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-dinosaur-zaam",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur",
            "name": "Zini",
            "cost": 12,
            "description": "A talkative lemur whose humor and loyalty help Aladar through the migration."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-dinosaur-zaam",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur",
            "name": "Kron",
            "cost": 18,
            "description": "The rigid leader of the migrating dinosaur herd who prioritizes survival above compassion."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-dinosaur-neera",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur",
            "name": "Neera",
            "cost": 16,
            "description": "A compassionate Iguanodon who questions Kron's harsh leadership and supports Aladar."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-dinosaur-bruton",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur",
            "name": "Bruton",
            "cost": 15,
            "description": "A hardened herd member whose outlook changes after facing the dangers of the journey."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-raptor-red-a-raptor-red",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a",
            "name": "Raptor Red",
            "cost": 18,
            "description": "A female Utahraptor whose life is shaped by hunting, territory, family, and survival."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-raptor-red-a-blue",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a",
            "name": "Blue",
            "cost": 14,
            "description": "A fellow Utahraptor whose companionship and hunting instincts are central to Red's life."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-raptor-red-a-ostrom",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a",
            "name": "Ostrom",
            "cost": 13,
            "description": "A Utahraptor whose interactions reflect the dangers and social dynamics of the pack."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-raptor-red-a-allosaurus",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a",
            "name": "Allosaurus",
            "cost": 17,
            "description": "A formidable predator whose presence makes the prehistoric landscape dangerous for smaller hunters."
        },
        {
            "id": "comp-normal-prehistoric-dangerous-raptor-red-a-deinonychus",
            "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a",
            "name": "Deinonychus",
            "cost": 15,
            "description": "A smaller dromaeosaur whose hunting behavior reflects the competitive ecosystem around Red."
        },
        {
            "id": "comp-normal-medieval-slice-the-pillars-of-tom-builder",
            "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of",
            "name": "Tom Builder",
            "cost": 17,
            "description": "A master mason whose dream of building a great cathedral shapes his family's difficult journey."
        },
        {
            "id": "comp-normal-medieval-slice-the-pillars-of-philip",
            "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of",
            "name": "Prior Philip",
            "cost": 18,
            "description": "The determined monk who becomes responsible for Kingsbridge Priory and its ambitious cathedral project."
        },
        {
            "id": "comp-normal-medieval-slice-the-pillars-of-aliena",
            "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of",
            "name": "Aliena",
            "cost": 17,
            "description": "A dispossessed noblewoman who fights to rebuild her family's fortunes through trade."
        },
        {
            "id": "comp-normal-medieval-slice-the-pillars-of-jack-jackson",
            "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of",
            "name": "Jack Jackson",
            "cost": 18,
            "description": "Tom's gifted stepson whose architectural curiosity develops into exceptional building skill."
        },
        {
            "id": "comp-normal-medieval-slice-the-pillars-of-waleran-bigod",
            "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of",
            "name": "Waleran Bigod",
            "cost": 18,
            "description": "An ambitious churchman whose political maneuvering threatens the people of Kingsbridge."
        },
        {
            "id": "comp-normal-medieval-slice-the-name-of-the-rose-william-baskerville",
            "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose",
            "name": "William of Baskerville",
            "cost": 19,
            "description": "A Franciscan friar whose logical investigations uncover disturbing secrets within an isolated abbey."
        },
        {
            "id": "comp-normal-medieval-slice-the-name-of-the-rose-adso",
            "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose",
            "name": "Adso of Melk",
            "cost": 15,
            "description": "William's young novice companion, recording the mysteries and lessons of their time at the abbey."
        },
        {
            "id": "comp-normal-medieval-slice-the-name-of-the-rose-jorge",
            "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose",
            "name": "Jorge of Burgos",
            "cost": 17,
            "description": "An elderly blind monk whose rigid beliefs conceal the abbey's most dangerous secret."
        },
        {
            "id": "comp-normal-medieval-slice-the-name-of-the-rose-bernardo-gui",
            "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose",
            "name": "Bernardo Gui",
            "cost": 16,
            "description": "An inquisitor whose arrival brings religious authority and political intimidation to the investigation."
        },
        {
            "id": "comp-normal-medieval-slice-the-name-of-the-rose-severinus",
            "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose",
            "name": "Severinus",
            "cost": 13,
            "description": "The abbey's herbalist, whose knowledge of medicinal plants becomes relevant to the unfolding mystery."
        },
        {
            "id": "comp-normal-medieval-slice-the-decameron-pampinea",
            "knownWorldId": "known-world-normal-medieval-slice-the-decameron",
            "name": "Pampinea",
            "cost": 16,
            "description": "The eldest of the young Florentines who organizes the group's retreat from plague-stricken Florence."
        },
        {
            "id": "comp-normal-medieval-slice-the-decameron-filomena",
            "knownWorldId": "known-world-normal-medieval-slice-the-decameron",
            "name": "Filomena",
            "cost": 14,
            "description": "One of the storytellers whose observations and tales help sustain the group's shared escape."
        },
        {
            "id": "comp-normal-medieval-slice-the-decameron-dioneo",
            "knownWorldId": "known-world-normal-medieval-slice-the-decameron",
            "name": "Dioneo",
            "cost": 15,
            "description": "A witty storyteller known for irreverent tales and a willingness to challenge convention."
        },
        {
            "id": "comp-normal-medieval-slice-the-decameron-fiammetta",
            "knownWorldId": "known-world-normal-medieval-slice-the-decameron",
            "name": "Fiammetta",
            "cost": 15,
            "description": "A graceful storyteller whose contributions explore love, fortune, and human character."
        },
        {
            "id": "comp-normal-medieval-slice-the-decameron-panorfilo",
            "knownWorldId": "known-world-normal-medieval-slice-the-decameron",
            "name": "Panfilo",
            "cost": 14,
            "description": "One of the ten companions whose stories offer perspective on virtue, desire, and misfortune."
        },
        {
            "id": "comp-normal-medieval-adventure-the-three-musketeers-dartagnan",
            "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers",
            "name": "d'Artagnan",
            "cost": 19,
            "description": "An ambitious young Gascon who travels to Paris hoping to join the king's Musketeers."
        },
        {
            "id": "comp-normal-medieval-adventure-the-three-musketeers-athos",
            "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers",
            "name": "Athos",
            "cost": 18,
            "description": "A reserved and honorable Musketeer whose noble bearing conceals a painful past."
        },
        {
            "id": "comp-normal-medieval-adventure-the-three-musketeers-aramis",
            "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers",
            "name": "Aramis",
            "cost": 17,
            "description": "A cultured Musketeer who balances swordsmanship with religious and political ambitions."
        },
        {
            "id": "comp-normal-medieval-adventure-the-three-musketeers-ps",
            "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers",
            "name": "Porthos",
            "cost": 17,
            "description": "A bold and larger-than-life Musketeer whose strength and appetite match his confidence."
        },
        {
            "id": "comp-normal-medieval-adventure-the-three-musketeers-milady",
            "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers",
            "name": "Milady de Winter",
            "cost": 19,
            "description": "A brilliant and dangerous agent whose schemes place her at the heart of the royal intrigue."
        },
        {
            "id": "comp-normal-medieval-adventure-ivanhoe-a-historical-ivanhoe",
            "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical",
            "name": "Wilfred of Ivanhoe",
            "cost": 18,
            "description": "A disinherited Saxon knight seeking honor and reconciliation amid Norman-Saxon tensions."
        },
        {
            "id": "comp-normal-medieval-adventure-ivanhoe-a-historical-rebecca",
            "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical",
            "name": "Rebecca",
            "cost": 18,
            "description": "A gifted healer whose courage and dignity are tested by prejudice and persecution."
        },
        {
            "id": "comp-normal-medieval-adventure-ivanhoe-a-historical-rowena",
            "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical",
            "name": "Lady Rowena",
            "cost": 15,
            "description": "A noble Saxon woman whose marriage prospects are entangled with family loyalty and political rivalry."
        },
        {
            "id": "comp-normal-medieval-adventure-ivanhoe-a-historical-brian-de-bois-guilbert",
            "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical",
            "name": "Brian de Bois-Guilbert",
            "cost": 18,
            "description": "A powerful Templar knight whose desire for Rebecca brings him into conflict with his vows."
        },
        {
            "id": "comp-normal-medieval-adventure-ivanhoe-a-historical-robin-hood",
            "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical",
            "name": "Robin Hood",
            "cost": 17,
            "description": "The legendary outlaw who aids the oppressed and supports Ivanhoe against corrupt authority."
        },
        {
            "id": "comp-normal-medieval-adventure-the-adventures-of-robin-hood-robin",
            "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood",
            "name": "Robin Hood",
            "cost": 20,
            "description": "The legendary outlaw of Sherwood Forest who resists unjust rule and protects ordinary people."
        },
        {
            "id": "comp-normal-medieval-adventure-the-adventures-of-robin-hood-marian",
            "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood",
            "name": "Maid Marian",
            "cost": 17,
            "description": "Robin's courageous ally whose noble connections and resourcefulness aid the outlaw band."
        },
        {
            "id": "comp-normal-medieval-adventure-the-adventures-of-robin-hood-little-john",
            "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood",
            "name": "Little John",
            "cost": 17,
            "description": "Robin's loyal lieutenant, known for his strength, humor, and skill with the quarterstaff."
        },
        {
            "id": "comp-normal-medieval-adventure-the-adventures-of-robin-hood-friar-tuck",
            "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood",
            "name": "Friar Tuck",
            "cost": 15,
            "description": "A jovial cleric and formidable fighter who offers the outlaws shelter and practical support."
        },
        {
            "id": "comp-normal-medieval-adventure-the-adventures-of-robin-hood-sheriff",
            "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood",
            "name": "Sheriff of Nottingham",
            "cost": 18,
            "description": "The corrupt royal official determined to capture Robin and crush resistance in the shire."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-last-kingdom-uhtred",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom",
            "name": "Uhtred of Bebbanburg",
            "cost": 20,
            "description": "A Saxon-born warrior raised by Danes who struggles between competing loyalties and his ancestral home."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-last-kingdom-alfred",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom",
            "name": "King Alfred",
            "cost": 19,
            "description": "The determined ruler of Wessex whose vision of a unified England depends on uneasy alliances."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-last-kingdom-brida",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom",
            "name": "Brida",
            "cost": 17,
            "description": "A fierce woman raised among Danes whose loyalties and personal history intersect with Uhtred's."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-last-kingdom-fin",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom",
            "name": "Finan",
            "cost": 16,
            "description": "An Irish warrior and trusted companion whose humor and fighting skill make him indispensable."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-last-kingdom-aethelflaed",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom",
            "name": "Æthelflæd",
            "cost": 18,
            "description": "Alfred's daughter whose political intelligence and leadership help shape Mercia's future."
        },
        {
            "id": "comp-normal-medieval-dangerous-vikings-a-ragnar-lothbrok",
            "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a",
            "name": "Ragnar Lothbrok",
            "cost": 20,
            "description": "An ambitious Norse farmer and raider whose voyages and victories transform his standing."
        },
        {
            "id": "comp-normal-medieval-dangerous-vikings-a-lagertha",
            "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a",
            "name": "Lagertha",
            "cost": 19,
            "description": "A formidable shield-maiden whose independence and leadership earn her lasting respect."
        },
        {
            "id": "comp-normal-medieval-dangerous-vikings-a-floki",
            "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a",
            "name": "Floki",
            "cost": 17,
            "description": "An eccentric shipbuilder and devoted follower of the Norse gods."
        },
        {
            "id": "comp-normal-medieval-dangerous-vikings-a-rollo",
            "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a",
            "name": "Rollo",
            "cost": 18,
            "description": "Ragnar's formidable brother whose jealousy and ambitions repeatedly reshape their alliance."
        },
        {
            "id": "comp-normal-medieval-dangerous-vikings-a-bjorn",
            "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a",
            "name": "Bjorn Ironside",
            "cost": 18,
            "description": "Ragnar's son whose growth into a warrior and leader carries the family's legacy forward."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-king-a-grounded-amleth",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded",
            "name": "Amleth",
            "cost": 19,
            "description": "A prince driven by vengeance after his father's murder and his family's violent displacement."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-king-a-grounded-fjolnir",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded",
            "name": "Fjölnir",
            "cost": 18,
            "description": "The usurping ruler whose past crimes make him the focus of Amleth's revenge."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-king-a-grounded-gudrun",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded",
            "name": "Queen Gudrún",
            "cost": 16,
            "description": "Amleth's mother, whose choices reveal the complicated truth behind the royal family's downfall."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-king-a-grounded-olga",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded",
            "name": "Olga",
            "cost": 16,
            "description": "A Slavic woman whose knowledge and courage help Amleth navigate the world of his enemies."
        },
        {
            "id": "comp-normal-medieval-dangerous-the-king-a-grounded-aurvandil",
            "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded",
            "name": "King Aurvandil",
            "cost": 17,
            "description": "Amleth's father, whose murder sets the saga of betrayal and revenge in motion."
        },
        {
            "id": "comp-normal-industrial-slice-anne-with-an-e-anne-shirley",
            "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e",
            "name": "Anne Shirley",
            "cost": 17,
            "description": "An imaginative orphan whose arrival at Green Gables transforms the lives of its residents."
        },
        {
            "id": "comp-normal-industrial-slice-anne-with-an-e-marilla",
            "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e",
            "name": "Marilla Cuthbert",
            "cost": 16,
            "description": "A practical and reserved woman who gradually becomes a caring guardian to Anne."
        },
        {
            "id": "comp-normal-industrial-slice-anne-with-an-e-matthew",
            "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e",
            "name": "Matthew Cuthbert",
            "cost": 15,
            "description": "A gentle farmer whose quiet affection gives Anne a sense of belonging."
        },
        {
            "id": "comp-normal-industrial-slice-anne-with-an-e-diana",
            "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e",
            "name": "Diana Barry",
            "cost": 14,
            "description": "Anne's loyal best friend who shares her adventures and youthful dreams."
        },
        {
            "id": "comp-normal-industrial-slice-anne-with-an-e-gilbert",
            "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e",
            "name": "Gilbert Blythe",
            "cost": 16,
            "description": "A bright classmate whose rivalry with Anne develops into mutual respect and affection."
        },
        {
            "id": "comp-normal-industrial-slice-the-gilded-age-bertha-russell",
            "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age",
            "name": "Bertha Russell",
            "cost": 18,
            "description": "An ambitious social climber determined to secure her family's place among New York's elite."
        },
        {
            "id": "comp-normal-industrial-slice-the-gilded-age-george-russell",
            "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age",
            "name": "George Russell",
            "cost": 18,
            "description": "A powerful railroad magnate whose business instincts and wealth reshape the city's social order."
        },
        {
            "id": "comp-normal-industrial-slice-the-gilded-age-marian-brook",
            "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age",
            "name": "Marian Brook",
            "cost": 15,
            "description": "A young woman from Pennsylvania navigating New York society and its restrictive expectations."
        },
        {
            "id": "comp-normal-industrial-slice-the-gilded-age-ada-forte",
            "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age",
            "name": "Ada Forte",
            "cost": 14,
            "description": "A kindhearted woman whose religious convictions and family ties shape her place in society."
        },
        {
            "id": "comp-normal-industrial-slice-the-gilded-age-agnes",
            "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age",
            "name": "Agnes van Rhijn",
            "cost": 16,
            "description": "A proud old-money matriarch determined to preserve traditional standards and family reputation."
        },
        {
            "id": "comp-normal-industrial-slice-north-and-south-margaret-hale",
            "knownWorldId": "known-world-normal-industrial-slice-north-and-south",
            "name": "Margaret Hale",
            "cost": 17,
            "description": "A principled young woman whose move to an industrial town exposes her to class conflict and social change."
        },
        {
            "id": "comp-normal-industrial-slice-north-and-south-john-thornton",
            "knownWorldId": "known-world-normal-industrial-slice-north-and-south",
            "name": "John Thornton",
            "cost": 18,
            "description": "A mill owner whose discipline and ambition are challenged by Margaret's social conscience."
        },
        {
            "id": "comp-normal-industrial-slice-north-and-south-nicholas-higgins",
            "knownWorldId": "known-world-normal-industrial-slice-north-and-south",
            "name": "Nicholas Higgins",
            "cost": 15,
            "description": "A working-class union organizer whose convictions reflect the hardships of factory labor."
        },
        {
            "id": "comp-normal-industrial-slice-north-and-south-bessy",
            "knownWorldId": "known-world-normal-industrial-slice-north-and-south",
            "name": "Bessy Higgins",
            "cost": 13,
            "description": "A mill worker whose illness reveals the human cost of industrial production."
        },
        {
            "id": "comp-normal-industrial-slice-north-and-south-mr-bell",
            "knownWorldId": "known-world-normal-industrial-slice-north-and-south",
            "name": "Mr. Bell",
            "cost": 14,
            "description": "Margaret's godfather, whose business interests and generosity connect the novel's families."
        },
        {
            "id": "comp-normal-industrial-adventure-twenty-thousand-leagues-under-ney",
            "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under",
            "name": "Captain Nemo",
            "cost": 20,
            "description": "The enigmatic commander of the Nautilus, whose advanced vessel carries him beyond ordinary society."
        },
        {
            "id": "comp-normal-industrial-adventure-twenty-thousand-leagues-under-pierre-aronnax",
            "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under",
            "name": "Professor Pierre Aronnax",
            "cost": 17,
            "description": "A marine biologist whose scientific curiosity draws him into Nemo's extraordinary voyage."
        },
        {
            "id": "comp-normal-industrial-adventure-twenty-thousand-leagues-under-conseil",
            "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under",
            "name": "Conseil",
            "cost": 14,
            "description": "Aronnax's devoted assistant, whose orderly knowledge of marine classification aids the expedition."
        },
        {
            "id": "comp-normal-industrial-adventure-twenty-thousand-leagues-under-ned-land",
            "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under",
            "name": "Ned Land",
            "cost": 16,
            "description": "A skilled Canadian harpooner whose desire for freedom often clashes with life aboard the Nautilus."
        },
        {
            "id": "comp-normal-industrial-adventure-twenty-thousand-leagues-under-farragut",
            "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under",
            "name": "Commander Farragut",
            "cost": 15,
            "description": "The naval commander whose pursuit of the mysterious sea monster leads to the Nautilus encounter."
        },
        {
            "id": "comp-normal-industrial-adventure-around-the-world-in-eighty-days-phileas-fogg",
            "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days",
            "name": "Phileas Fogg",
            "cost": 18,
            "description": "A precise and wealthy English gentleman who wagers that he can circumnavigate the globe in eighty days."
        },
        {
            "id": "comp-normal-industrial-adventure-around-the-world-in-eighty-days-passepartout",
            "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days",
            "name": "Passepartout",
            "cost": 16,
            "description": "Fogg's resourceful French valet whose flexibility and courage repeatedly rescue the journey."
        },
        {
            "id": "comp-normal-industrial-adventure-around-the-world-in-eighty-days-aouda",
            "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days",
            "name": "Aouda",
            "cost": 15,
            "description": "A young Indian woman rescued by Fogg and Passepartout who becomes their companion."
        },
        {
            "id": "comp-normal-industrial-adventure-around-the-world-in-eighty-days-fix",
            "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days",
            "name": "Detective Fix",
            "cost": 15,
            "description": "A determined police detective who mistakes Fogg for a bank robber and follows him across continents."
        },
        {
            "id": "comp-normal-industrial-adventure-around-the-world-in-eighty-days-stuart",
            "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days",
            "name": "Andrew Stuart",
            "cost": 12,
            "description": "A Reform Club member whose wager sets Fogg's extraordinary race around the world in motion."
        },
        {
            "id": "comp-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin-arsene",
            "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin",
            "name": "Arsène Lupin",
            "cost": 20,
            "description": "A gentleman thief whose disguises, intelligence, and theatrical flair outwit the authorities."
        },
        {
            "id": "comp-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin-ganimard",
            "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin",
            "name": "Inspector Ganimard",
            "cost": 16,
            "description": "A persistent detective whose determination to capture Lupin makes him a recurring adversary."
        },
        {
            "id": "comp-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin-isidore",
            "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin",
            "name": "Isidore Beautrelet",
            "cost": 15,
            "description": "A gifted young investigator whose sharp reasoning brings him into conflict with Lupin."
        },
        {
            "id": "comp-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin-herlock",
            "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin",
            "name": "Herlock Sholmes",
            "cost": 18,
            "description": "A celebrated consulting detective whose rivalry with Lupin tests both men's ingenuity."
        },
        {
            "id": "comp-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin-raymonde",
            "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin",
            "name": "Raymonde de Saint-Véran",
            "cost": 14,
            "description": "A woman whose connection to Lupin reveals the personal stakes behind his criminal adventures."
        },
        {
            "id": "comp-normal-industrial-dangerous-from-hell-fred-abbeline",
            "knownWorldId": "known-world-normal-industrial-dangerous-from-hell",
            "name": "Inspector Frederick Abberline",
            "cost": 18,
            "description": "A troubled detective investigating the Whitechapel murders amid corruption and political secrecy."
        },
        {
            "id": "comp-normal-industrial-dangerous-from-hell-mary-kelly",
            "knownWorldId": "known-world-normal-industrial-dangerous-from-hell",
            "name": "Mary Jane Kelly",
            "cost": 14,
            "description": "A Whitechapel resident whose precarious life places her close to the center of the investigation."
        },
        {
            "id": "comp-normal-industrial-dangerous-from-hell-william-gull",
            "knownWorldId": "known-world-normal-industrial-dangerous-from-hell",
            "name": "Sir William Gull",
            "cost": 18,
            "description": "A royal physician whose role in the story connects elite power to the crimes in Whitechapel."
        },
        {
            "id": "comp-normal-industrial-dangerous-from-hell-netley",
            "knownWorldId": "known-world-normal-industrial-dangerous-from-hell",
            "name": "John Netley",
            "cost": 15,
            "description": "A coachman whose knowledge of London's streets makes him a significant figure in the conspiracy."
        },
        {
            "id": "comp-normal-industrial-dangerous-from-hell-ben-kid",
            "knownWorldId": "known-world-normal-industrial-dangerous-from-hell",
            "name": "Ben Kidney",
            "cost": 13,
            "description": "A Whitechapel figure whose circumstances reflect the poverty and exploitation of the district."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-alienist-laszlo",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist",
            "name": "Dr. Laszlo Kreizler",
            "cost": 19,
            "description": "A pioneering criminal psychologist who applies emerging behavioral science to a series of murders."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-alienist-john-moore",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist",
            "name": "John Schuyler Moore",
            "cost": 16,
            "description": "A newspaper illustrator whose social access and investigative instincts support Kreizler's work."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-alienist-sara-howard",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist",
            "name": "Sara Howard",
            "cost": 17,
            "description": "An ambitious secretary who becomes a capable investigator in a male-dominated profession."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-alienist-marcus-isaacson",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist",
            "name": "Marcus Isaacson",
            "cost": 15,
            "description": "A detective whose forensic interests and careful observation aid the investigation."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-alienist-lucius-isaacson",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist",
            "name": "Lucius Isaacson",
            "cost": 15,
            "description": "Marcus's brother and fellow detective, bringing technical curiosity to the pursuit of the killer."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-terror-a-francis-crozier",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a",
            "name": "Francis Crozier",
            "cost": 19,
            "description": "The experienced captain of HMS Terror, struggling to lead his crew through an Arctic disaster."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-terror-a-john-franklin",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a",
            "name": "Sir John Franklin",
            "cost": 18,
            "description": "The expedition commander whose authority and decisions shape the doomed search for the Northwest Passage."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-terror-a-james-fitzjames",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a",
            "name": "James Fitzjames",
            "cost": 17,
            "description": "A senior officer whose ambition and adaptability are tested by the expedition's worsening conditions."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-terror-a-dr-goodsir",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a",
            "name": "Dr. Harry Goodsir",
            "cost": 15,
            "description": "The expedition's assistant surgeon and naturalist, committed to observation and helping the crew."
        },
        {
            "id": "comp-normal-industrial-dangerous-the-terror-a-cornelius-hickey",
            "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a",
            "name": "Cornelius Hickey",
            "cost": 17,
            "description": "A volatile crewman whose opportunism and defiance become increasingly dangerous as order collapses."
        },
        {
            "id": "comp-normal-industrial-dystopian-hard-times-thomas-gradgrind",
            "knownWorldId": "known-world-normal-industrial-dystopian-hard-times",
            "name": "Thomas Gradgrind",
            "cost": 17,
            "description": "A schoolmaster devoted to facts and utilitarian principles whose worldview damages his family."
        },
        {
            "id": "comp-normal-industrial-dystopian-hard-times-louisa",
            "knownWorldId": "known-world-normal-industrial-dystopian-hard-times",
            "name": "Louisa Gradgrind",
            "cost": 17,
            "description": "Gradgrind's daughter, whose emotional needs conflict with the rational education imposed upon her."
        },
        {
            "id": "comp-normal-industrial-dystopian-hard-times-thomas-bounderby",
            "knownWorldId": "known-world-normal-industrial-dystopian-hard-times",
            "name": "Josiah Bounderby",
            "cost": 18,
            "description": "A wealthy industrialist whose self-made-man story conceals hypocrisy and exploitation."
        },
        {
            "id": "comp-normal-industrial-dystopian-hard-times-stephen-blackpool",
            "knownWorldId": "known-world-normal-industrial-dystopian-hard-times",
            "name": "Stephen Blackpool",
            "cost": 15,
            "description": "A factory worker whose honesty and hardship expose the injustice of industrial society."
        },
        {
            "id": "comp-normal-industrial-dystopian-hard-times-sissy-jupe",
            "knownWorldId": "known-world-normal-industrial-dystopian-hard-times",
            "name": "Sissy Jupe",
            "cost": 14,
            "description": "A circus-raised girl whose empathy and imagination challenge the rigid world of facts."
        },
        {
            "id": "comp-normal-industrial-dystopian-germinal-a-etienne-lantier",
            "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a",
            "name": "Étienne Lantier",
            "cost": 18,
            "description": "An unemployed mechanic who becomes a miner and helps organize resistance to harsh working conditions."
        },
        {
            "id": "comp-normal-industrial-dystopian-germinal-a-catherine",
            "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a",
            "name": "Catherine Maheu",
            "cost": 15,
            "description": "A young miner whose difficult circumstances reflect the brutal realities of life in the pit."
        },
        {
            "id": "comp-normal-industrial-dystopian-germinal-a-maheu",
            "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a",
            "name": "Maheu",
            "cost": 16,
            "description": "A respected miner and family man caught between the demands of survival and labor solidarity."
        },
        {
            "id": "comp-normal-industrial-dystopian-germinal-a-chaval",
            "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a",
            "name": "Chaval",
            "cost": 15,
            "description": "A violent miner whose jealousy and self-interest complicate the workers' struggle."
        },
        {
            "id": "comp-normal-industrial-dystopian-germinal-a-souvarine",
            "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a",
            "name": "Souvarine",
            "cost": 17,
            "description": "A radical Russian mechanic whose revolutionary convictions lead him toward extreme action."
        },
        {
            "id": "comp-normal-industrial-dystopian-the-time-machine-time-traveller",
            "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine",
            "name": "The Time Traveller",
            "cost": 18,
            "description": "A Victorian scientist who journeys into the distant future and discovers humanity's divided descendants."
        },
        {
            "id": "comp-normal-industrial-dystopian-the-time-machine-wena",
            "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine",
            "name": "Weena",
            "cost": 15,
            "description": "An affectionate Eloi woman whose bond with the Time Traveller reveals the vulnerability of her people."
        },
        {
            "id": "comp-normal-industrial-dystopian-the-time-machine-morlock",
            "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine",
            "name": "The Morlocks",
            "cost": 17,
            "description": "The subterranean descendants of humanity whose hidden society sustains itself beneath the Eloi's world."
        },
        {
            "id": "comp-normal-industrial-dystopian-the-time-machine-filby",
            "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine",
            "name": "Filby",
            "cost": 13,
            "description": "A skeptical dinner guest who questions the Time Traveller's extraordinary claims."
        },
        {
            "id": "comp-normal-industrial-dystopian-the-time-machine-medical-man",
            "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine",
            "name": "The Medical Man",
            "cost": 12,
            "description": "A member of the Time Traveller's circle whose scientific perspective frames the original account."
        },
        {
            "id": "comp-normal-industrial-collapse-the-war-of-the-worlds-narrator",
            "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds",
            "name": "The Narrator",
            "cost": 17,
            "description": "An unnamed writer who recounts the Martian invasion and the collapse of ordinary English life."
        },
        {
            "id": "comp-normal-industrial-collapse-the-war-of-the-worlds-artilleryman",
            "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds",
            "name": "The Artilleryman",
            "cost": 15,
            "description": "A soldier whose grand plans for rebuilding society reveal the desperation of the invasion's survivors."
        },
        {
            "id": "comp-normal-industrial-collapse-the-war-of-the-worlds-ogilvy",
            "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds",
            "name": "Ogilvy",
            "cost": 14,
            "description": "An astronomer whose observations precede humanity's first encounter with the Martian cylinders."
        },
        {
            "id": "comp-normal-industrial-collapse-the-war-of-the-worlds-curate",
            "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds",
            "name": "The Curate",
            "cost": 13,
            "description": "A shaken clergyman whose crisis of faith mirrors the terror and uncertainty of the invasion."
        },
        {
            "id": "comp-normal-industrial-collapse-the-war-of-the-worlds-martian",
            "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds",
            "name": "The Martians",
            "cost": 20,
            "description": "The technologically superior invaders whose machines overwhelm Earth's defenses."
        },
        {
            "id": "comp-normal-industrial-collapse-the-scarlet-plague-james-smith",
            "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague",
            "name": "James Howard Smith",
            "cost": 17,
            "description": "An elderly survivor who remembers the pandemic that destroyed industrial civilization."
        },
        {
            "id": "comp-normal-industrial-collapse-the-scarlet-plague-edwin",
            "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague",
            "name": "Edwin",
            "cost": 13,
            "description": "Smith's grandson, growing up in a primitive society that struggles to understand the old world."
        },
        {
            "id": "comp-normal-industrial-collapse-the-scarlet-plague-hare-lip",
            "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague",
            "name": "Hare-Lip",
            "cost": 13,
            "description": "A young descendant of the survivors whose curiosity exposes the gap between generations."
        },
        {
            "id": "comp-normal-industrial-collapse-the-scarlet-plague-wolf",
            "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague",
            "name": "The Wolf",
            "cost": 14,
            "description": "A member of the post-collapse community whose behavior reflects the harsh new social order."
        },
        {
            "id": "comp-normal-industrial-collapse-the-scarlet-plague-vesta",
            "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague",
            "name": "Vesta Van Warden",
            "cost": 15,
            "description": "A figure from Smith's memories whose life represents the lost privileges of the pre-plague world."
        },
        {
            "id": "comp-normal-industrial-collapse-the-last-man-lionel-verney",
            "knownWorldId": "known-world-normal-industrial-collapse-the-last-man",
            "name": "Lionel Verney",
            "cost": 18,
            "description": "A self-educated narrator whose life unfolds as a plague gradually empties the world."
        },
        {
            "id": "comp-normal-industrial-collapse-the-last-man-adrian",
            "knownWorldId": "known-world-normal-industrial-collapse-the-last-man",
            "name": "Adrian",
            "cost": 17,
            "description": "A noble and idealistic young man whose leadership is tested as civilization disintegrates."
        },
        {
            "id": "comp-normal-industrial-collapse-the-last-man-perdita",
            "knownWorldId": "known-world-normal-industrial-collapse-the-last-man",
            "name": "Perdita",
            "cost": 16,
            "description": "A passionate woman whose marriage and personal loyalties are caught in the novel's political conflicts."
        },
        {
            "id": "comp-normal-industrial-collapse-the-last-man-idris",
            "knownWorldId": "known-world-normal-industrial-collapse-the-last-man",
            "name": "Idris",
            "cost": 16,
            "description": "A devoted woman whose family ties connect her to the novel's central circle of friends."
        },
        {
            "id": "comp-normal-industrial-collapse-the-last-man-clara",
            "knownWorldId": "known-world-normal-industrial-collapse-the-last-man",
            "name": "Clara",
            "cost": 13,
            "description": "A child whose vulnerability emphasizes the human cost of the spreading epidemic."
        },
        {
            "id": "comp-normal-modern-slice-parks-and-recreation-leslie-knope",
            "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation",
            "name": "Leslie Knope",
            "cost": 18,
            "description": "An relentlessly enthusiastic public servant devoted to improving Pawnee through local government."
        },
        {
            "id": "comp-normal-modern-slice-parks-and-recreation-ron-swanson",
            "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation",
            "name": "Ron Swanson",
            "cost": 18,
            "description": "The libertarian parks director whose love of woodworking and privacy contrasts with Leslie's optimism."
        },
        {
            "id": "comp-normal-modern-slice-parks-and-recreation-ann-perkins",
            "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation",
            "name": "Ann Perkins",
            "cost": 15,
            "description": "A nurse and Leslie's close friend whose practical perspective grounds the department's antics."
        },
        {
            "id": "comp-normal-modern-slice-parks-and-recreation-tom-haverford",
            "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation",
            "name": "Tom Haverford",
            "cost": 14,
            "description": "A style-conscious government employee whose entrepreneurial schemes rarely go as planned."
        },
        {
            "id": "comp-normal-modern-slice-parks-and-recreation-april-ludgate",
            "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation",
            "name": "April Ludgate",
            "cost": 15,
            "description": "A sarcastic intern whose deadpan humor gradually gives way to unexpected professional ambition."
        },
        {
            "id": "comp-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly-jake-peralta",
            "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly",
            "name": "Jake Peralta",
            "cost": 18,
            "description": "A talented but immature detective whose love of puzzles and action movies shapes his police work."
        },
        {
            "id": "comp-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly-amy-santiago",
            "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly",
            "name": "Amy Santiago",
            "cost": 17,
            "description": "An ambitious detective whose meticulous preparation and competitive streak drive her career."
        },
        {
            "id": "comp-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly-raymond-holt",
            "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly",
            "name": "Raymond Holt",
            "cost": 18,
            "description": "The squad's disciplined captain whose dry humor and steady leadership hold the precinct together."
        },
        {
            "id": "comp-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly-rosa-diaz",
            "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly",
            "name": "Rosa Diaz",
            "cost": 17,
            "description": "A fiercely private detective whose intimidating presence hides deep loyalty to her colleagues."
        },
        {
            "id": "comp-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly-terry-jeffords",
            "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly",
            "name": "Terry Jeffords",
            "cost": 16,
            "description": "A devoted sergeant and family man whose strength is matched by his care for the squad."
        },
        {
            "id": "comp-normal-modern-slice-kaguya-sama-love-is-war-kaguya-shinomiya",
            "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war",
            "name": "Kaguya Shinomiya",
            "cost": 18,
            "description": "A brilliant student council vice president who treats romance as a strategic contest."
        },
        {
            "id": "comp-normal-modern-slice-kaguya-sama-love-is-war-miyuki-shirogane",
            "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war",
            "name": "Miyuki Shirogane",
            "cost": 18,
            "description": "The hardworking student council president whose pride keeps him from confessing his feelings."
        },
        {
            "id": "comp-normal-modern-slice-kaguya-sama-love-is-war-chika-fujiwara",
            "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war",
            "name": "Chika Fujiwara",
            "cost": 15,
            "description": "A cheerful student council secretary whose unpredictable games disrupt Kaguya and Miyuki's plans."
        },
        {
            "id": "comp-normal-modern-slice-kaguya-sama-love-is-war-yu-ishigami",
            "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war",
            "name": "Yu Ishigami",
            "cost": 15,
            "description": "A gloomy treasurer whose sharp observations and hidden kindness emerge through the council's antics."
        },
        {
            "id": "comp-normal-modern-slice-kaguya-sama-love-is-war-ai-hayasaka",
            "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war",
            "name": "Ai Hayasaka",
            "cost": 17,
            "description": "Kaguya's highly capable attendant who manages her schemes while navigating her own identity."
        },
        {
            "id": "comp-normal-modern-adventure-the-secret-life-of-walter-mitty-walter-mitty",
            "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty",
            "name": "Walter Mitty",
            "cost": 17,
            "description": "A quiet photo editor whose vivid daydreams give way to a real journey across the world."
        },
        {
            "id": "comp-normal-modern-adventure-the-secret-life-of-walter-mitty-cheryl-melhoff",
            "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty",
            "name": "Cheryl Melhoff",
            "cost": 15,
            "description": "Walter's colleague and love interest whose encouragement helps him step beyond routine."
        },
        {
            "id": "comp-normal-modern-adventure-the-secret-life-of-walter-mitty-sean-oconnell",
            "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty",
            "name": "Sean O'Connell",
            "cost": 18,
            "description": "A celebrated photojournalist whose elusive search for the perfect image inspires Walter's adventure."
        },
        {
            "id": "comp-normal-modern-adventure-the-secret-life-of-walter-mitty-ted-hendricks",
            "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty",
            "name": "Ted Hendricks",
            "cost": 14,
            "description": "A corporate executive whose restructuring plans threaten Walter's workplace and sense of purpose."
        },
        {
            "id": "comp-normal-modern-adventure-the-secret-life-of-walter-mitty-odessa",
            "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty",
            "name": "Edna Mitty",
            "cost": 13,
            "description": "Walter's mother, whose family concerns and practical support remain important during his travels."
        },
        {
            "id": "comp-normal-modern-adventure-the-amazing-race-phil-keoghan",
            "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race",
            "name": "Phil Keoghan",
            "cost": 18,
            "description": "The host whose clues and pit-stop announcements guide teams through the global competition."
        },
        {
            "id": "comp-normal-modern-adventure-the-amazing-race-colin-gu",
            "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race",
            "name": "Colin Gu",
            "cost": 15,
            "description": "A competitor known for strategic intensity and a memorable journey through the race."
        },
        {
            "id": "comp-normal-modern-adventure-the-amazing-race-christie-woods",
            "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race",
            "name": "Christie Woods",
            "cost": 15,
            "description": "A determined racer whose teamwork and resilience are tested by demanding international challenges."
        },
        {
            "id": "comp-normal-modern-adventure-the-amazing-race-rob-mariano",
            "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race",
            "name": "Rob Mariano",
            "cost": 16,
            "description": "A competitive reality-TV strategist whose confidence and tactical thinking shape his racing style."
        },
        {
            "id": "comp-normal-modern-adventure-the-amazing-race-amber-brkich",
            "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race",
            "name": "Amber Brkich",
            "cost": 15,
            "description": "A racer whose adaptability and partnership skills are tested across unfamiliar countries."
        },
        {
            "id": "comp-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure-clarkson",
            "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure",
            "name": "Jeremy Clarkson",
            "cost": 17,
            "description": "A provocative presenter whose enthusiasm for cars drives the show's ambitious automotive challenges."
        },
        {
            "id": "comp-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure-hammond",
            "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure",
            "name": "Richard Hammond",
            "cost": 16,
            "description": "A presenter and motoring enthusiast known for his adventurous spirit and love of performance cars."
        },
        {
            "id": "comp-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure-may",
            "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure",
            "name": "James May",
            "cost": 16,
            "description": "A methodical presenter whose engineering curiosity and dry humor shape the team's journeys."
        },
        {
            "id": "comp-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure-stig",
            "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure",
            "name": "The Stig",
            "cost": 18,
            "description": "The mysterious test driver whose precise laps establish the benchmark for the show's car reviews."
        },
        {
            "id": "comp-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure-chris-harris",
            "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure",
            "name": "Chris Harris",
            "cost": 16,
            "description": "A racing driver and journalist whose technical expertise brings detailed analysis to modern car tests."
        },
        {
            "id": "comp-normal-modern-dangerous-sicario-a-grounded-kate-macer",
            "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded",
            "name": "Kate Macer",
            "cost": 18,
            "description": "An FBI agent whose moral certainty is challenged by the opaque methods of a cross-border task force."
        },
        {
            "id": "comp-normal-modern-dangerous-sicario-a-grounded-alejandro",
            "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded",
            "name": "Alejandro Gillick",
            "cost": 19,
            "description": "A mysterious operative whose personal mission is entangled with the war against cartel leadership."
        },
        {
            "id": "comp-normal-modern-dangerous-sicario-a-grounded-matt-graver",
            "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded",
            "name": "Matt Graver",
            "cost": 18,
            "description": "A pragmatic government adviser who directs covert operations against powerful criminal networks."
        },
        {
            "id": "comp-normal-modern-dangerous-sicario-a-grounded-steve-forsing",
            "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded",
            "name": "Steve Forsing",
            "cost": 16,
            "description": "A seasoned intelligence operative whose methods reflect the moral compromises of the task force."
        },
        {
            "id": "comp-normal-modern-dangerous-sicario-a-grounded-fausto-alarrcon",
            "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded",
            "name": "Fausto Alarcón",
            "cost": 17,
            "description": "A cartel leader whose power and brutality make him the target of the operation."
        },
        {
            "id": "comp-normal-modern-dangerous-heat-neil-mccauley",
            "knownWorldId": "known-world-normal-modern-dangerous-heat",
            "name": "Neil McCauley",
            "cost": 19,
            "description": "A disciplined professional thief whose carefully planned heists collide with his desire for a different life."
        },
        {
            "id": "comp-normal-modern-dangerous-heat-vincent-hanna",
            "knownWorldId": "known-world-normal-modern-dangerous-heat",
            "name": "Vincent Hanna",
            "cost": 19,
            "description": "A relentless LAPD detective whose dedication to the pursuit strains his personal relationships."
        },
        {
            "id": "comp-normal-modern-dangerous-heat-chris-shiherlis",
            "knownWorldId": "known-world-normal-modern-dangerous-heat",
            "name": "Chris Shiherlis",
            "cost": 17,
            "description": "A skilled member of McCauley's crew whose family troubles threaten the group's discipline."
        },
        {
            "id": "comp-normal-modern-dangerous-heat-nate",
            "knownWorldId": "known-world-normal-modern-dangerous-heat",
            "name": "Nate",
            "cost": 15,
            "description": "A criminal fixer whose contacts and discretion help the crew manage its operations."
        },
        {
            "id": "comp-normal-modern-dangerous-heat-justine-hanna",
            "knownWorldId": "known-world-normal-modern-dangerous-heat",
            "name": "Justine Hanna",
            "cost": 14,
            "description": "Vincent's wife, whose strained marriage reveals the personal cost of his obsessive police work."
        },
        {
            "id": "comp-normal-modern-dangerous-the-raid-rama",
            "knownWorldId": "known-world-normal-modern-dangerous-the-raid",
            "name": "Rama",
            "cost": 20,
            "description": "A rookie police officer trapped inside a criminal stronghold during a dangerous raid."
        },
        {
            "id": "comp-normal-modern-dangerous-the-raid-jaka",
            "knownWorldId": "known-world-normal-modern-dangerous-the-raid",
            "name": "Jaka",
            "cost": 17,
            "description": "A seasoned officer whose leadership helps the surviving members of the raid team."
        },
        {
            "id": "comp-normal-modern-dangerous-the-raid-mad-dog",
            "knownWorldId": "known-world-normal-modern-dangerous-the-raid",
            "name": "Mad Dog",
            "cost": 19,
            "description": "A brutal enforcer whose close-combat skill makes him one of the building's most dangerous fighters."
        },
        {
            "id": "comp-normal-modern-dangerous-the-raid-andi",
            "knownWorldId": "known-world-normal-modern-dangerous-the-raid",
            "name": "Andi",
            "cost": 17,
            "description": "A criminal insider whose connection to Rama complicates the struggle to escape the building."
        },
        {
            "id": "comp-normal-modern-dangerous-the-raid-tama",
            "knownWorldId": "known-world-normal-modern-dangerous-the-raid",
            "name": "Tama",
            "cost": 18,
            "description": "The ruthless crime lord who controls the apartment block and commands its armed occupants."
        },
        {
            "id": "comp-normal-modern-dystopian-the-handmaid-s-tale-june-osborne",
            "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale",
            "name": "June Osborne",
            "cost": 20,
            "description": "A handmaid whose determination to survive and reunite with her family fuels resistance to Gilead."
        },
        {
            "id": "comp-normal-modern-dystopian-the-handmaid-s-tale-serena-joy",
            "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale",
            "name": "Serena Joy Waterford",
            "cost": 18,
            "description": "A powerful commander's wife whose role in creating Gilead conflicts with her own restricted status."
        },
        {
            "id": "comp-normal-modern-dystopian-the-handmaid-s-tale-fred-waterford",
            "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale",
            "name": "Fred Waterford",
            "cost": 18,
            "description": "A high-ranking commander who uses Gilead's theocratic system to maintain power and control."
        },
        {
            "id": "comp-normal-modern-dystopian-the-handmaid-s-tale-moira",
            "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale",
            "name": "Moira Strand",
            "cost": 17,
            "description": "June's fiercely independent friend whose escape from Gilead makes her a symbol of resistance."
        },
        {
            "id": "comp-normal-modern-dystopian-the-handmaid-s-tale-aunt-lydia",
            "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale",
            "name": "Aunt Lydia",
            "cost": 17,
            "description": "A strict enforcer responsible for training and disciplining handmaids under Gilead's laws."
        },
        {
            "id": "comp-normal-modern-dystopian-the-man-in-the-high-castle-juliana-crain",
            "knownWorldId": "known-world-normal-modern-dystopian-the-man-in",
            "name": "Juliana Crain",
            "cost": 18,
            "description": "A young woman whose discovery of mysterious films draws her into resistance against the occupying powers."
        },
        {
            "id": "comp-normal-modern-dystopian-the-man-in-the-high-castle-john-smith",
            "knownWorldId": "known-world-normal-modern-dystopian-the-man-in",
            "name": "John Smith",
            "cost": 19,
            "description": "A high-ranking Nazi official whose family life and ambition are shaped by the alternate regime."
        },
        {
            "id": "comp-normal-modern-dystopian-the-man-in-the-high-castle-frank-frink",
            "knownWorldId": "known-world-normal-modern-dystopian-the-man-in",
            "name": "Frank Frink",
            "cost": 16,
            "description": "A Jewish-American craftsman whose survival and defiance draw him into the resistance."
        },
        {
            "id": "comp-normal-modern-dystopian-the-man-in-the-high-castle-nobusuke-tagawa",
            "knownWorldId": "known-world-normal-modern-dystopian-the-man-in",
            "name": "Nobusuke Tagomi",
            "cost": 17,
            "description": "A Japanese trade minister whose spiritual curiosity and diplomatic position complicate his loyalties."
        },
        {
            "id": "comp-normal-modern-dystopian-the-man-in-the-high-castle-joe-blake",
            "knownWorldId": "known-world-normal-modern-dystopian-the-man-in",
            "name": "Joe Blake",
            "cost": 16,
            "description": "A young resistance courier whose hidden identity makes him a dangerous and conflicted figure."
        },
        {
            "id": "comp-normal-modern-dystopian-the-prisoner-a-number-six",
            "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a",
            "name": "Number Six",
            "cost": 20,
            "description": "A former intelligence agent imprisoned in the Village who refuses to surrender his identity."
        },
        {
            "id": "comp-normal-modern-dystopian-the-prisoner-a-number-two",
            "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a",
            "name": "Number Two",
            "cost": 17,
            "description": "The rotating authority figure tasked with extracting information and submission from Number Six."
        },
        {
            "id": "comp-normal-modern-dystopian-the-prisoner-a-the-butler",
            "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a",
            "name": "The Butler",
            "cost": 13,
            "description": "A quiet Village attendant whose polite service reinforces the unsettling routines of the community."
        },
        {
            "id": "comp-normal-modern-dystopian-the-prisoner-a-nadia",
            "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a",
            "name": "Nadia",
            "cost": 14,
            "description": "A fellow prisoner whose apparent alliances and motives remain uncertain within the Village."
        },
        {
            "id": "comp-normal-modern-dystopian-the-prisoner-a-number-forty-eight",
            "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a",
            "name": "Number Forty-Eight",
            "cost": 15,
            "description": "A rebellious young prisoner whose refusal to conform exposes the Village's methods of control."
        },
        {
            "id": "comp-normal-modern-collapse-the-last-of-us-joel-miller",
            "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us",
            "name": "Joel Miller",
            "cost": 20,
            "description": "A hardened survivor who escorts Ellie across a devastated United States while confronting his past."
        },
        {
            "id": "comp-normal-modern-collapse-the-last-of-us-ellie-williams",
            "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us",
            "name": "Ellie Williams",
            "cost": 19,
            "description": "A resilient teenager whose immunity may hold the key to humanity's future."
        },
        {
            "id": "comp-normal-modern-collapse-the-last-of-us-tess",
            "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us",
            "name": "Tess",
            "cost": 17,
            "description": "A resourceful smuggler whose partnership with Joel is built on trust and hard choices."
        },
        {
            "id": "comp-normal-modern-collapse-the-last-of-us-tommy",
            "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us",
            "name": "Tommy Miller",
            "cost": 17,
            "description": "Joel's younger brother whose search for a better community tests their family bond."
        },
        {
            "id": "comp-normal-modern-collapse-the-last-of-us-marlene",
            "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us",
            "name": "Marlene",
            "cost": 17,
            "description": "The leader of the Fireflies whose mission to develop a cure places Ellie at the center of a moral dilemma."
        },
        {
            "id": "comp-normal-modern-collapse-world-war-z-gerry-lane",
            "knownWorldId": "known-world-normal-modern-collapse-world-war-z",
            "name": "Gerry Lane",
            "cost": 19,
            "description": "A former United Nations investigator sent across the world to understand and counter the zombie pandemic."
        },
        {
            "id": "comp-normal-modern-collapse-world-war-z-karen-lane",
            "knownWorldId": "known-world-normal-modern-collapse-world-war-z",
            "name": "Karen Lane",
            "cost": 15,
            "description": "Gerry's wife, whose safety and family responsibilities remain central to his decisions."
        },
        {
            "id": "comp-normal-modern-collapse-world-war-z-segen",
            "knownWorldId": "known-world-normal-modern-collapse-world-war-z",
            "name": "Segen",
            "cost": 16,
            "description": "An Israeli soldier who joins Gerry's mission after surviving the outbreak in Jerusalem."
        },
        {
            "id": "comp-normal-modern-collapse-world-war-z-jurgen-warmbrunn",
            "knownWorldId": "known-world-normal-modern-collapse-world-war-z",
            "name": "Jurgen Warmbrunn",
            "cost": 17,
            "description": "An Israeli intelligence official whose early warning and defensive strategy shape the response."
        },
        {
            "id": "comp-normal-modern-collapse-world-war-z-thomas",
            "knownWorldId": "known-world-normal-modern-collapse-world-war-z",
            "name": "Thomas",
            "cost": 13,
            "description": "A young survivor whose escape from the outbreak highlights the vulnerability of ordinary families."
        },
        {
            "id": "comp-normal-modern-collapse-28-days-later-jim",
            "knownWorldId": "known-world-normal-modern-collapse-28-days-later",
            "name": "Jim",
            "cost": 18,
            "description": "A bicycle courier who awakens in an abandoned London and struggles to understand the outbreak."
        },
        {
            "id": "comp-normal-modern-collapse-28-days-later-selena",
            "knownWorldId": "known-world-normal-modern-collapse-28-days-later",
            "name": "Selena",
            "cost": 18,
            "description": "A pragmatic survivor whose strict rules for survival are tested by her growing trust in others."
        },
        {
            "id": "comp-normal-modern-collapse-28-days-later-mark",
            "knownWorldId": "known-world-normal-modern-collapse-28-days-later",
            "name": "Mark",
            "cost": 14,
            "description": "A survivor who helps Jim and Selena navigate the dangers of the infected city."
        },
        {
            "id": "comp-normal-modern-collapse-28-days-later-frank",
            "knownWorldId": "known-world-normal-modern-collapse-28-days-later",
            "name": "Frank",
            "cost": 16,
            "description": "A resourceful father who shelters survivors in a fortified apartment block."
        },
        {
            "id": "comp-normal-modern-collapse-28-days-later-hannah",
            "knownWorldId": "known-world-normal-modern-collapse-28-days-later",
            "name": "Hannah",
            "cost": 15,
            "description": "Frank's daughter, whose resilience and optimism endure despite the collapse around her."
        },
        {
            "id": "comp-normal-modern-collapse-train-to-busan-seok-woo",
            "knownWorldId": "known-world-normal-modern-collapse-train-to-busan",
            "name": "Seok-woo",
            "cost": 18,
            "description": "A work-focused father who must protect his daughter during the outbreak aboard a train."
        },
        {
            "id": "comp-normal-modern-collapse-train-to-busan-su-an",
            "knownWorldId": "known-world-normal-modern-collapse-train-to-busan",
            "name": "Su-an",
            "cost": 15,
            "description": "Seok-woo's young daughter whose empathy challenges the selfishness of the adults around her."
        },
        {
            "id": "comp-normal-modern-collapse-train-to-busan-sang-hwa",
            "knownWorldId": "known-world-normal-modern-collapse-train-to-busan",
            "name": "Sang-hwa",
            "cost": 18,
            "description": "A courageous passenger who risks himself to protect his pregnant wife and fellow travelers."
        },
        {
            "id": "comp-normal-modern-collapse-train-to-busan-seong-kyeong",
            "knownWorldId": "known-world-normal-modern-collapse-train-to-busan",
            "name": "Seong-kyeong",
            "cost": 16,
            "description": "Sang-hwa's pregnant wife, whose determination and resourcefulness help the survivors."
        },
        {
            "id": "comp-normal-modern-collapse-train-to-busan-yong-suk",
            "knownWorldId": "known-world-normal-modern-collapse-train-to-busan",
            "name": "Yong-suk",
            "cost": 17,
            "description": "A ruthless corporate executive whose fear and self-preservation put other passengers at risk."
        },
        {
            "id": "comp-normal-near-future-slice-after-yang-jake",
            "knownWorldId": "known-world-normal-near-future-slice-after-yang",
            "name": "Jake",
            "cost": 16,
            "description": "A father who investigates the memories of his family's android companion after a sudden malfunction."
        },
        {
            "id": "comp-normal-near-future-slice-after-yang-kira",
            "knownWorldId": "known-world-normal-near-future-slice-after-yang",
            "name": "Kyra",
            "cost": 15,
            "description": "Jake's wife, whose relationship with their daughter and Yang is central to the family's grief."
        },
        {
            "id": "comp-normal-near-future-slice-after-yang-mika",
            "knownWorldId": "known-world-normal-near-future-slice-after-yang",
            "name": "Mika",
            "cost": 14,
            "description": "Jake and Kyra's daughter, whose bond with Yang gives the android a place in the family."
        },
        {
            "id": "comp-normal-near-future-slice-after-yang-yang",
            "knownWorldId": "known-world-normal-near-future-slice-after-yang",
            "name": "Yang",
            "cost": 18,
            "description": "A companion android whose stored memories reveal a rich inner life and connections beyond his owners."
        },
        {
            "id": "comp-normal-near-future-slice-after-yang-ada",
            "knownWorldId": "known-world-normal-near-future-slice-after-yang",
            "name": "Ada",
            "cost": 15,
            "description": "A young woman whose connection to Yang reveals unexpected dimensions of his experience."
        },
        {
            "id": "comp-normal-near-future-slice-eve-no-jikan-a-rikuo",
            "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a",
            "name": "Rikuo Sakisaka",
            "cost": 16,
            "description": "A student who begins questioning society's assumptions about androids after discovering a hidden café."
        },
        {
            "id": "comp-normal-near-future-slice-eve-no-jikan-a-masachika",
            "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a",
            "name": "Masaki",
            "cost": 15,
            "description": "Rikuo's friend whose views on androids are shaped by family experience and social expectations."
        },
        {
            "id": "comp-normal-near-future-slice-eve-no-jikan-a-sami",
            "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a",
            "name": "Sammy",
            "cost": 14,
            "description": "Rikuo's household android whose behavior raises questions about artificial personalities."
        },
        {
            "id": "comp-normal-near-future-slice-eve-no-jikan-a-nagi",
            "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a",
            "name": "Nagi",
            "cost": 16,
            "description": "The owner of the café where humans and androids meet without social distinctions."
        },
        {
            "id": "comp-normal-near-future-slice-eve-no-jikan-a-akiko",
            "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a",
            "name": "Akiko",
            "cost": 13,
            "description": "A café regular whose interactions help reveal the varied relationships between humans and androids."
        },
        {
            "id": "comp-normal-near-future-slice-the-creator-joshua",
            "knownWorldId": "known-world-normal-near-future-slice-the-creator",
            "name": "Joshua",
            "cost": 18,
            "description": "A former soldier drawn into a conflict over artificial intelligence and the future of humanity."
        },
        {
            "id": "comp-normal-near-future-slice-the-creator-alphie",
            "knownWorldId": "known-world-normal-near-future-slice-the-creator",
            "name": "Alphie",
            "cost": 19,
            "description": "A childlike AI whose unusual abilities make her central to the struggle between humans and machines."
        },
        {
            "id": "comp-normal-near-future-slice-the-creator-maya",
            "knownWorldId": "known-world-normal-near-future-slice-the-creator",
            "name": "Maya",
            "cost": 16,
            "description": "Joshua's wife, whose disappearance shapes his choices and connection to the AI conflict."
        },
        {
            "id": "comp-normal-near-future-slice-the-creator-harun",
            "knownWorldId": "known-world-normal-near-future-slice-the-creator",
            "name": "Harun",
            "cost": 15,
            "description": "An AI sympathizer whose community provides shelter and assistance to Joshua and Alphie."
        },
        {
            "id": "comp-normal-near-future-slice-the-creator-colonel-howell",
            "knownWorldId": "known-world-normal-near-future-slice-the-creator",
            "name": "Colonel Howell",
            "cost": 17,
            "description": "A military commander whose pursuit of advanced AI reflects humanity's fear of losing control."
        },
        {
            "id": "comp-normal-near-future-adventure-for-all-mankind-ed-baldwin",
            "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind",
            "name": "Edward Baldwin",
            "cost": 19,
            "description": "A veteran NASA astronaut whose career spans the alternate history of the space race."
        },
        {
            "id": "comp-normal-near-future-adventure-for-all-mankind-molly-cobb",
            "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind",
            "name": "Molly Cobb",
            "cost": 17,
            "description": "A pioneering astronaut whose skill and determination challenge barriers in the space program."
        },
        {
            "id": "comp-normal-near-future-adventure-for-all-mankind-margo-madison",
            "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind",
            "name": "Margo Madison",
            "cost": 18,
            "description": "A brilliant NASA engineer whose leadership and political choices shape the agency's future."
        },
        {
            "id": "comp-normal-near-future-adventure-for-all-mankind-karen-baldwin",
            "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind",
            "name": "Karen Baldwin",
            "cost": 15,
            "description": "Ed's wife, whose life is deeply affected by the demands and risks of the space program."
        },
        {
            "id": "comp-normal-near-future-adventure-for-all-mankind-danielle-poole",
            "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind",
            "name": "Danielle Poole",
            "cost": 18,
            "description": "A skilled astronaut whose leadership and diplomacy become essential to ambitious missions."
        },
        {
            "id": "comp-normal-near-future-dangerous-district-9-wikus",
            "knownWorldId": "known-world-normal-near-future-dangerous-district-9",
            "name": "Wikus van de Merwe",
            "cost": 18,
            "description": "A bureaucrat whose exposure to alien technology transforms him into a hunted outsider."
        },
        {
            "id": "comp-normal-near-future-dangerous-district-9-christopher-johnson",
            "knownWorldId": "known-world-normal-near-future-dangerous-district-9",
            "name": "Christopher Johnson",
            "cost": 18,
            "description": "An alien resident seeking to return home and reverse the suffering of his people."
        },
        {
            "id": "comp-normal-near-future-dangerous-district-9-obesandjo",
            "knownWorldId": "known-world-normal-near-future-dangerous-district-9",
            "name": "Obesandjo",
            "cost": 16,
            "description": "A Nigerian gang leader whose interest in alien weapons makes him a dangerous presence in District 9."
        },
        {
            "id": "comp-normal-near-future-dangerous-district-9-tania",
            "knownWorldId": "known-world-normal-near-future-dangerous-district-9",
            "name": "Tania van de Merwe",
            "cost": 15,
            "description": "Wikus's wife, whose loyalty is tested when her husband becomes the subject of a government hunt."
        },
        {
            "id": "comp-normal-near-future-dangerous-district-9-piet-smith",
            "knownWorldId": "known-world-normal-near-future-dangerous-district-9",
            "name": "Piet Smit",
            "cost": 16,
            "description": "A senior official whose involvement in the relocation operation exposes the cruelty of the system."
        },
        {
            "id": "comp-normal-near-future-dangerous-source-code-colter-stevens",
            "knownWorldId": "known-world-normal-near-future-dangerous-source-code",
            "name": "Colter Stevens",
            "cost": 19,
            "description": "A military pilot repeatedly sent into a simulated final period of a stranger's life to prevent an attack."
        },
        {
            "id": "comp-normal-near-future-dangerous-source-code-christina-warren",
            "knownWorldId": "known-world-normal-near-future-dangerous-source-code",
            "name": "Christina Warren",
            "cost": 15,
            "description": "A passenger whose life becomes central to Stevens's repeated attempts to identify the bomber."
        },
        {
            "id": "comp-normal-near-future-dangerous-source-code-goodwin",
            "knownWorldId": "known-world-normal-near-future-dangerous-source-code",
            "name": "Colleen Goodwin",
            "cost": 17,
            "description": "The Air Force officer who communicates with Stevens and struggles with the ethics of the mission."
        },
        {
            "id": "comp-normal-near-future-dangerous-source-code-rutledge",
            "knownWorldId": "known-world-normal-near-future-dangerous-source-code",
            "name": "Dr. Rutledge",
            "cost": 18,
            "description": "The scientist overseeing the Source Code program whose priorities conflict with Stevens's autonomy."
        },
        {
            "id": "comp-normal-near-future-dangerous-source-code-derek-frost",
            "knownWorldId": "known-world-normal-near-future-dangerous-source-code",
            "name": "Derek Frost",
            "cost": 16,
            "description": "The bomber whose actions make the commuter train simulation a race against time."
        },
        {
            "id": "comp-normal-near-future-dystopian-cyberpunk-2077-v",
            "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077",
            "name": "V",
            "cost": 20,
            "description": "A mercenary whose life changes after a heist leaves them sharing their mind with Johnny Silverhand."
        },
        {
            "id": "comp-normal-near-future-dystopian-cyberpunk-2077-johnny-silverhand",
            "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077",
            "name": "Johnny Silverhand",
            "cost": 20,
            "description": "A rebellious rockerboy construct whose hatred of Arasaka shapes his uneasy partnership with V."
        },
        {
            "id": "comp-normal-near-future-dystopian-cyberpunk-2077-judy-alvarez",
            "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077",
            "name": "Judy Alvarez",
            "cost": 17,
            "description": "A braindance editor whose technical skill and concern for vulnerable people draw her into Night City's conflicts."
        },
        {
            "id": "comp-normal-near-future-dystopian-cyberpunk-2077-pan-am",
            "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077",
            "name": "Panam Palmer",
            "cost": 18,
            "description": "An independent nomad whose loyalty to her clan and fierce determination make her a powerful ally."
        },
        {
            "id": "comp-normal-near-future-dystopian-cyberpunk-2077-rogue",
            "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077",
            "name": "Rogue Amendiares",
            "cost": 19,
            "description": "A legendary fixer whose influence over Night City's mercenary underworld spans decades."
        },
        {
            "id": "comp-normal-near-future-dystopian-blade-runner-2049-a-k",
            "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a",
            "name": "K",
            "cost": 19,
            "description": "A replicant blade runner whose investigation threatens the fragile boundaries between humans and artificial beings."
        },
        {
            "id": "comp-normal-near-future-dystopian-blade-runner-2049-a-deckard",
            "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a",
            "name": "Rick Deckard",
            "cost": 19,
            "description": "A former blade runner whose hidden past connects him to a mystery capable of changing society."
        },
        {
            "id": "comp-normal-near-future-dystopian-blade-runner-2049-a-joi",
            "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a",
            "name": "Joi",
            "cost": 16,
            "description": "A holographic companion whose relationship with K raises questions about affection and artificial identity."
        },
        {
            "id": "comp-normal-near-future-dystopian-blade-runner-2049-a-luv",
            "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a",
            "name": "Luv",
            "cost": 18,
            "description": "A powerful replicant executive assistant whose loyalty to Wallace makes her a formidable adversary."
        },
        {
            "id": "comp-normal-near-future-dystopian-blade-runner-2049-a-niander-wallace",
            "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a",
            "name": "Niander Wallace",
            "cost": 19,
            "description": "A corporate visionary whose ambition to perfect replicant production drives the world's power struggles."
        },

        { "id": "comp-aladar", "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur", "name": "Aladar", "cost": 15, "description": "A compassionate Iguanodon who protects his herd and challenges the harsh rules of survival." },
        { "id": "comp-neera", "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur", "name": "Neera", "cost": 12, "description": "An independent Iguanodon who values courage and family loyalty." },
        { "id": "comp-kron", "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur", "name": "Kron", "cost": 18, "description": "A ruthless herd leader who believes strength and speed are the only paths to survival." },
        { "id": "comp-bruton", "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur", "name": "Bruton", "cost": 10, "description": "A hardened scout whose distrust gradually gives way to loyalty." },
        { "id": "comp-zini", "knownWorldId": "known-world-normal-prehistoric-dangerous-dinosaur", "name": "Zini", "cost": 7, "description": "A quick-witted lemur who uses humor to cope with danger." },

        { "id": "comp-raptor-red", "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a", "name": "Red", "cost": 20, "description": "A resourceful female Utahraptor whose instincts and experience guide her through a dangerous prehistoric world." },
        { "id": "comp-raptor-blue", "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a", "name": "Blue", "cost": 12, "description": "A fellow Utahraptor whose survival depends on vigilance and cooperation." },
        { "id": "comp-raptor-green", "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a", "name": "Green", "cost": 11, "description": "A member of the Utahraptor world, adapted to the demands of hunting and defending territory." },
        { "id": "comp-raptor-amber", "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a", "name": "Amber", "cost": 9, "description": "A Utahraptor whose fortunes are shaped by the dangers of the Cretaceous ecosystem." },
        { "id": "comp-raptor-brown", "knownWorldId": "known-world-normal-prehistoric-dangerous-raptor-red-a", "name": "Brown", "cost": 8, "description": "A dinosaur companion suited to tracking prey and avoiding larger predators." },

        { "id": "comp-tom-builder", "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of", "name": "Tom Builder", "cost": 15, "description": "A master builder whose lifelong ambition is to construct a great cathedral." },
        { "id": "comp-jack-jackson", "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of", "name": "Jack Jackson", "cost": 16, "description": "An imaginative stonemason and architect with an unusual gift for design." },
        { "id": "comp-aliena", "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of", "name": "Aliena", "cost": 14, "description": "A determined merchant who rebuilds her fortunes through the wool trade." },
        { "id": "comp-prior-philip", "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of", "name": "Prior Philip", "cost": 17, "description": "A disciplined monk devoted to rebuilding Kingsbridge and strengthening its priory." },
        { "id": "comp-ellen-kingsbridge", "knownWorldId": "known-world-normal-medieval-slice-the-pillars-of", "name": "Ellen", "cost": 13, "description": "An independent woman of the forest, fiercely protective of her family." },

        { "id": "comp-william-baskerville", "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose", "name": "William of Baskerville", "cost": 19, "description": "A Franciscan friar whose reason and powers of observation drive his investigation." },
        { "id": "comp-adso-melk", "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose", "name": "Adso of Melk", "cost": 12, "description": "William's young novice companion, recording the mysteries of the abbey." },
        { "id": "comp-jorge-burgos", "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose", "name": "Jorge of Burgos", "cost": 17, "description": "An elderly blind monk who guards the abbey's secrets and its forbidden knowledge." },
        { "id": "comp-bernardo-gui", "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose", "name": "Bernardo Gui", "cost": 16, "description": "An inquisitor whose rigid certainty makes him a dangerous opponent." },
        { "id": "comp-severinus", "knownWorldId": "known-world-normal-medieval-slice-the-name-of-the-rose", "name": "Severinus", "cost": 10, "description": "The abbey's herbalist, knowledgeable about medicinal plants and remedies." },

        { "id": "comp-panfilo-decameron", "knownWorldId": "known-world-normal-medieval-slice-the-decameron", "name": "Panfilo", "cost": 12, "description": "One of the storytellers who seeks refuge from the plague outside Florence." },
        { "id": "comp-fiammetta-decameron", "knownWorldId": "known-world-normal-medieval-slice-the-decameron", "name": "Fiammetta", "cost": 13, "description": "A perceptive storyteller whose tales explore love, wit, and fortune." },
        { "id": "comp-filostrato", "knownWorldId": "known-world-normal-medieval-slice-the-decameron", "name": "Filostrato", "cost": 10, "description": "A member of the storytelling company, often drawn to tales of unhappy love." },
        { "id": "comp-emilia-decameron", "knownWorldId": "known-world-normal-medieval-slice-the-decameron", "name": "Emilia", "cost": 11, "description": "One of the young women who helps sustain the group's daily storytelling." },
        { "id": "comp-dioneo", "knownWorldId": "known-world-normal-medieval-slice-the-decameron", "name": "Dioneo", "cost": 14, "description": "A playful storyteller known for irreverent humor and bold tales." },

        { "id": "comp-dartagnan", "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers", "name": "D’Artagnan", "cost": 18, "description": "An ambitious Gascon swordsman whose courage and loyalty earn him allies." },
        { "id": "comp-athos", "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers", "name": "Athos", "cost": 17, "description": "A noble and reserved musketeer with a troubled past and formidable skill." },
        { "id": "comp-porthos", "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers", "name": "Porthos", "cost": 15, "description": "A powerful, sociable musketeer with a taste for fine clothes and grand gestures." },
        { "id": "comp-aramis", "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers", "name": "Aramis", "cost": 16, "description": "A cultured musketeer divided between military service and religious ambition." },
        { "id": "comp-constance-bonacieux", "knownWorldId": "known-world-normal-medieval-adventure-the-three-musketeers", "name": "Constance Bonacieux", "cost": 12, "description": "The queen's trusted attendant, drawn into dangerous court intrigue." },

        { "id": "comp-ivanhoe", "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical", "name": "Wilfred of Ivanhoe", "cost": 18, "description": "A disinherited knight striving to restore his honor and win recognition." },
        { "id": "comp-rebecca-ivanhoe", "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical", "name": "Rebecca", "cost": 15, "description": "A skilled healer whose courage and compassion withstand prejudice." },
        { "id": "comp-rowena", "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical", "name": "Lady Rowena", "cost": 12, "description": "A noble Saxon woman caught between family expectations and political conflict." },
        { "id": "comp-brian-de-bois-guilbert", "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical", "name": "Brian de Bois-Guilbert", "cost": 17, "description": "A formidable Templar knight driven by ambition and conflicting passions." },
        { "id": "comp-gurth", "knownWorldId": "known-world-normal-medieval-adventure-ivanhoe-a-historical", "name": "Gurth", "cost": 9, "description": "Ivanhoe's loyal swineherd, practical and steadfast in difficult circumstances." },

        { "id": "comp-robin-hood", "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood", "name": "Robin Hood", "cost": 19, "description": "An outlaw archer who fights injustice and shares his gains with the poor." },
        { "id": "comp-marian", "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood", "name": "Maid Marian", "cost": 15, "description": "A resourceful noblewoman who supports Robin's cause." },
        { "id": "comp-little-john", "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood", "name": "Little John", "cost": 16, "description": "Robin's imposing and dependable friend, skilled with the quarterstaff." },
        { "id": "comp-friar-tuck", "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood", "name": "Friar Tuck", "cost": 12, "description": "A jovial friar whose strength, appetite, and loyalty make him a valuable ally." },
        { "id": "comp-will-scarlet", "knownWorldId": "known-world-normal-medieval-adventure-the-adventures-of-robin-hood", "name": "Will Scarlet", "cost": 13, "description": "A spirited member of the outlaws, known for his skill and daring." },

        { "id": "comp-uhtred", "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom", "name": "Uhtred of Bebbanburg", "cost": 20, "description": "A Saxon-born warrior raised by Danes, torn between competing loyalties." },
        { "id": "comp-alfred", "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom", "name": "King Alfred", "cost": 18, "description": "A calculating and devout king determined to unite the English kingdoms." },
        { "id": "comp-brida", "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom", "name": "Brida", "cost": 15, "description": "A fierce warrior whose Danish identity shapes her loyalties and choices." },
        { "id": "comp-fin an", "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom", "name": "Finan", "cost": 14, "description": "Uhtred's loyal Irish companion, quick with a blade and a sharp remark." },
        { "id": "comp-beocca", "knownWorldId": "known-world-normal-medieval-dangerous-the-last-kingdom", "name": "Beocca", "cost": 11, "description": "A compassionate priest who remains a steady moral presence amid warfare." },

        { "id": "comp-ragnar-lothbrok", "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a", "name": "Ragnar Lothbrok", "cost": 20, "description": "An ambitious Norse raider and leader driven by exploration and conquest." },
        { "id": "comp-lagertha", "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a", "name": "Lagertha", "cost": 18, "description": "A formidable shield-maiden and leader who commands respect in battle." },
        { "id": "comp-floki", "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a", "name": "Floki", "cost": 15, "description": "An eccentric shipbuilder whose craft and beliefs shape Viking voyages." },
        { "id": "comp-rollo", "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a", "name": "Rollo", "cost": 16, "description": "A powerful warrior whose ambition often places him at odds with his kin." },
        { "id": "comp-athelstan", "knownWorldId": "known-world-normal-medieval-dangerous-vikings-a", "name": "Athelstan", "cost": 12, "description": "A former monk navigating the collision of Christian and Norse cultures." },

        { "id": "comp-henry-v", "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded", "name": "Henry V", "cost": 20, "description": "A young English king confronting rebellion, duty, and the burden of war." },
        { "id": "comp-dauphin", "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded", "name": "The Dauphin", "cost": 17, "description": "The French heir whose confidence and provocations intensify the conflict." },
        { "id": "comp-williams", "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded", "name": "William", "cost": 13, "description": "A loyal soldier serving Henry through the hardships of the campaign." },
        { "id": "comp-fluellen", "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded", "name": "Fluellen", "cost": 14, "description": "A disciplined Welsh captain who values military order and honor." },
        { "id": "comp-bardolph", "knownWorldId": "known-world-normal-medieval-dangerous-the-king-a-grounded", "name": "Bardolph", "cost": 10, "description": "A longtime companion of Henry whose rough humor masks a troubled past." },

        { "id": "comp-anne-shirley", "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e", "name": "Anne Shirley", "cost": 16, "description": "An imaginative orphan whose optimism and vivid language transform her new home." },
        { "id": "comp-matthew-cuthbert", "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e", "name": "Matthew Cuthbert", "cost": 12, "description": "A gentle farmer whose quiet kindness gives Anne a sense of belonging." },
        { "id": "comp-marilla-cuthbert", "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e", "name": "Marilla Cuthbert", "cost": 14, "description": "A practical guardian whose stern exterior gradually softens." },
        { "id": "comp-diana-barry", "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e", "name": "Diana Barry", "cost": 10, "description": "Anne's loyal friend and confidante, sharing her hopes and adventures." },
        { "id": "comp-gilbert-blythe", "knownWorldId": "known-world-normal-industrial-slice-anne-with-an-e", "name": "Gilbert Blythe", "cost": 13, "description": "A bright and ambitious student who becomes Anne's academic rival and friend." },

        { "id": "comp-bertha-russell", "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age", "name": "Bertha Russell", "cost": 17, "description": "A determined social climber intent on securing a place among New York's elite." },
        { "id": "comp-george-russell", "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age", "name": "George Russell", "cost": 16, "description": "A powerful railroad magnate whose business instincts shape his family's fortunes." },
        { "id": "comp-marian-brook", "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age", "name": "Marian Brook", "cost": 12, "description": "A young woman navigating the expectations and rivalries of high society." },
        { "id": "comp-ada-forte", "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age", "name": "Ada Brook", "cost": 10, "description": "A kind-hearted woman whose sheltered life is challenged by changing circumstances." },
        { "id": "comp-agnes-van-rhijn", "knownWorldId": "known-world-normal-industrial-slice-the-gilded-age", "name": "Agnes van Rhijn", "cost": 15, "description": "A formidable society matriarch determined to preserve old New York traditions." },

        { "id": "comp-margaret-hale", "knownWorldId": "known-world-normal-industrial-slice-north-and-south", "name": "Margaret Hale", "cost": 16, "description": "A principled young woman confronting industrial hardship and social divisions." },
        { "id": "comp-john-thornton", "knownWorldId": "known-world-normal-industrial-slice-north-and-south", "name": "John Thornton", "cost": 18, "description": "A mill owner whose discipline and ambition are challenged by labor unrest." },
        { "id": "comp-nicholas-higgins", "knownWorldId": "known-world-normal-industrial-slice-north-and-south", "name": "Nicholas Higgins", "cost": 14, "description": "A working-class mill hand and union advocate who speaks for his fellow workers." },
        { "id": "comp-bessy-higgins", "knownWorldId": "known-world-normal-industrial-slice-north-and-south", "name": "Bessy Higgins", "cost": 11, "description": "A young mill worker whose illness reveals the human cost of industrial labor." },
        { "id": "comp-hannah-thornton", "knownWorldId": "known-world-normal-industrial-slice-north-and-south", "name": "Hannah Thornton", "cost": 13, "description": "John's strong-willed mother, protective of her family and its reputation." },

        { "id": "comp-captain-nemo", "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under", "name": "Captain Nemo", "cost": 20, "description": "The enigmatic commander of the Nautilus, brilliant in science and fiercely independent." },
        { "id": "comp-pierre-aronnax", "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under", "name": "Professor Pierre Aronnax", "cost": 16, "description": "A marine scientist fascinated by the mysteries of the ocean." },
        { "id": "comp-ned-land", "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under", "name": "Ned Land", "cost": 14, "description": "A skilled harpooner whose practical instincts make him wary of captivity." },
        { "id": "comp-conseil", "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under", "name": "Conseil", "cost": 11, "description": "Aronnax's methodical and loyal assistant, knowledgeable about marine classification." },
        { "id": "comp-farragut", "knownWorldId": "known-world-normal-industrial-adventure-twenty-thousand-leagues-under", "name": "Commander Farragut", "cost": 13, "description": "The naval commander tasked with pursuing the mysterious sea creature." },

        { "id": "comp-phileas-fogg", "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days", "name": "Phileas Fogg", "cost": 18, "description": "A precise English gentleman who wagers that he can circle the globe in eighty days." },
        { "id": "comp-passepartout", "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days", "name": "Passepartout", "cost": 15, "description": "Fogg's resourceful valet, whose adaptability proves essential during the journey." },
        { "id": "comp-aouda", "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days", "name": "Aouda", "cost": 14, "description": "A courageous traveler who joins Fogg's party and develops her own independence." },
        { "id": "comp-fix", "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days", "name": "Inspector Fix", "cost": 13, "description": "A determined detective who mistakes Fogg for a bank robber." },
        { "id": "comp-jean-passepartout", "knownWorldId": "known-world-normal-industrial-adventure-around-the-world-in-eighty-days", "name": "Sir Francis Cromarty", "cost": 10, "description": "A British brigadier who accompanies the travelers through part of their route." },

        { "id": "comp-arsene-lupin", "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin", "name": "Arsène Lupin", "cost": 20, "description": "A charming gentleman thief whose disguises and clever schemes outwit the authorities." },
        { "id": "comp-ganimard", "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin", "name": "Inspector Ganimard", "cost": 15, "description": "A persistent detective determined to bring Lupin to justice." },
        { "id": "comp-herlock-sholmes", "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin", "name": "Herlock Sholmes", "cost": 18, "description": "A celebrated detective whose intellect makes him Lupin's worthy adversary." },
        { "id": "comp-isidore-beautrelet", "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin", "name": "Isidore Beautrelet", "cost": 14, "description": "A young investigator whose persistence uncovers clues others overlook." },
        { "id": "comp-raymonde-de-saint-veran", "knownWorldId": "known-world-normal-industrial-adventure-the-extraordinary-adventures-of-ars-ne-lupin", "name": "Raymonde de Saint-Véran", "cost": 12, "description": "A courageous woman whose connection to Lupin draws her into his dangerous world." },

        { "id": "comp-frederick-abberline", "knownWorldId": "known-world-normal-industrial-dangerous-from-hell", "name": "Frederick Abberline", "cost": 18, "description": "A police inspector investigating the Whitechapel murders in Victorian London." },
        { "id": "comp-william-gull", "knownWorldId": "known-world-normal-industrial-dangerous-from-hell", "name": "William Gull", "cost": 19, "description": "A royal physician whose involvement lies at the heart of the story's conspiracy." },
        { "id": "comp-mary-kelly", "knownWorldId": "known-world-normal-industrial-dangerous-from-hell", "name": "Mary Jane Kelly", "cost": 12, "description": "A vulnerable Whitechapel resident whose life is caught in the terror of the murders." },
        { "id": "comp-netley", "knownWorldId": "known-world-normal-industrial-dangerous-from-hell", "name": "John Netley", "cost": 14, "description": "A coachman drawn into the shadowy events surrounding Gull." },
        { "id": "comp-mary-nichols", "knownWorldId": "known-world-normal-industrial-dangerous-from-hell", "name": "Mary Ann Nichols", "cost": 10, "description": "A Whitechapel woman whose fate forms part of the historical mystery." },

        { "id": "comp-laszlo-kreizler", "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist", "name": "Dr. Laszlo Kreizler", "cost": 19, "description": "A pioneering psychologist who studies criminal behavior and investigates violent crimes." },
        { "id": "comp-john-moore", "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist", "name": "John Schuyler Moore", "cost": 14, "description": "A newspaper illustrator and observer who assists Kreizler's investigation." },
        { "id": "comp-sara-howard", "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist", "name": "Sara Howard", "cost": 16, "description": "An ambitious investigator determined to prove her abilities in a male-dominated institution." },
        { "id": "comp-marcus-isaacson", "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist", "name": "Marcus Isaacson", "cost": 13, "description": "A detective whose forensic skill contributes to the investigation." },
        { "id": "comp-lucius-isaacson", "knownWorldId": "known-world-normal-industrial-dangerous-the-alienist", "name": "Lucius Isaacson", "cost": 13, "description": "A methodical investigator and Marcus's partner in examining evidence." },

        { "id": "comp-francis-crozier", "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a", "name": "Francis Crozier", "cost": 19, "description": "An experienced naval commander struggling to keep his expedition alive in the Arctic." },
        { "id": "comp-john-franklin", "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a", "name": "John Franklin", "cost": 17, "description": "The expedition leader whose search for the Northwest Passage becomes a desperate ordeal." },
        { "id": "comp-james-fitzjames", "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a", "name": "James Fitzjames", "cost": 15, "description": "A charismatic naval officer confronting the collapse of order and morale." },
        { "id": "comp-harry-goodsir", "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a", "name": "Harry Goodsir", "cost": 13, "description": "A naturalist and assistant surgeon who observes the expedition's grim conditions." },
        { "id": "comp-cornelius-hickey", "knownWorldId": "known-world-normal-industrial-dangerous-the-terror-a", "name": "Cornelius Hickey", "cost": 16, "description": "A volatile sailor whose ambition and resentment threaten the crew." },

        { "id": "comp-thomas-gradgrind", "knownWorldId": "known-world-normal-industrial-dystopian-hard-times", "name": "Thomas Gradgrind", "cost": 16, "description": "A utilitarian educator who insists that facts should govern every part of life." },
        { "id": "comp-louisa-gradgrind", "knownWorldId": "known-world-normal-industrial-dystopian-hard-times", "name": "Louisa Gradgrind", "cost": 14, "description": "A daughter raised to suppress emotion, struggling with the consequences of that upbringing." },
        { "id": "comp-sissy-jupe", "knownWorldId": "known-world-normal-industrial-dystopian-hard-times", "name": "Sissy Jupe", "cost": 13, "description": "A circus-raised young woman whose imagination and compassion challenge rigid social rules." },
        { "id": "comp-stephen-blackpool", "knownWorldId": "known-world-normal-industrial-dystopian-hard-times", "name": "Stephen Blackpool", "cost": 12, "description": "An honest factory worker trapped by poverty and an unhappy marriage." },
        { "id": "comp-josiah-bounderby", "knownWorldId": "known-world-normal-industrial-dystopian-hard-times", "name": "Josiah Bounderby", "cost": 17, "description": "A wealthy mill owner who boasts of his self-made success and dismisses workers' grievances." },

        { "id": "comp-etienne-lantier", "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a", "name": "Étienne Lantier", "cost": 18, "description": "A young miner whose arrival helps ignite a workers' movement." },
        { "id": "comp-catherine-maheu", "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a", "name": "Catherine Maheu", "cost": 13, "description": "A young mine worker caught between family obligations and harsh working conditions." },
        { "id": "comp-maheu", "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a", "name": "Maheu", "cost": 15, "description": "A veteran miner whose family bears the cost of exploitation." },
        { "id": "comp-chaval", "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a", "name": "Chaval", "cost": 14, "description": "A volatile miner whose rivalry and possessiveness intensify tensions." },
        { "id": "comp-souvarine", "knownWorldId": "known-world-normal-industrial-dystopian-germinal-a", "name": "Souvarine", "cost": 16, "description": "A politically radical worker whose uncompromising beliefs shape his actions." },

        { "id": "comp-time-traveller", "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine", "name": "The Time Traveller", "cost": 19, "description": "A Victorian inventor who journeys into the distant future to investigate humanity's fate." },
        { "id": "comp-weena", "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine", "name": "Weena", "cost": 12, "description": "A gentle Eloi who forms a bond with the Time Traveller." },
        { "id": "comp-morlock-leader", "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine", "name": "The Morlocks", "cost": 16, "description": "The subterranean descendants of humanity, adapted to life beneath the surface." },
        { "id": "comp-filby", "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine", "name": "Filby", "cost": 10, "description": "The Time Traveller's skeptical acquaintance who questions his extraordinary account." },
        { "id": "comp-medical-man", "knownWorldId": "known-world-normal-industrial-dystopian-the-time-machine", "name": "The Medical Man", "cost": 9, "description": "A dinner guest who listens to the Time Traveller's explanation of his experiment." },

        { "id": "comp-george-wells", "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds", "name": "The Narrator", "cost": 17, "description": "An unnamed writer who documents the Martian invasion and the collapse of ordinary life." },
        { "id": "comp-ogilvy", "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds", "name": "Ogilvy", "cost": 13, "description": "An astronomer whose observations reveal the first signs of the Martian arrival." },
        { "id": "comp-artilleryman", "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds", "name": "The Artilleryman", "cost": 15, "description": "A soldier who survives the invasion and imagines rebuilding human society." },
        { "id": "comp-curate", "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds", "name": "The Curate", "cost": 11, "description": "A clergyman whose faith is tested by the destruction around him." },
        { "id": "comp-narrators-wife", "knownWorldId": "known-world-normal-industrial-collapse-the-war-of-the-worlds", "name": "The Narrator's Wife", "cost": 10, "description": "The narrator's family anchor, separated from him during the invasion." },

        { "id": "comp-james-howard-smith", "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague", "name": "James Howard Smith", "cost": 18, "description": "An elderly survivor recounting the plague that destroyed modern civilization." },
        { "id": "comp-edwin", "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague", "name": "Edwin", "cost": 12, "description": "A young descendant of the survivors, unfamiliar with the old world's institutions." },
        { "id": "comp-hare-lip", "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague", "name": "Hare-Lip", "cost": 11, "description": "A member of the post-plague community learning about the lost civilization." },
        { "id": "comp-virginia", "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague", "name": "Virginia", "cost": 10, "description": "A young survivor whose world is shaped by the customs of the new age." },
        { "id": "comp-vesta-van-warden", "knownWorldId": "known-world-normal-industrial-collapse-the-scarlet-plague", "name": "Vesta Van Warden", "cost": 14, "description": "A remnant of the old social order whose memories preserve a vanished way of life." },

        { "id": "comp-lionel-verney", "knownWorldId": "known-world-normal-industrial-collapse-the-last-man", "name": "Lionel Verney", "cost": 18, "description": "The narrator and survivor chronicling a plague that empties the world." },
        { "id": "comp-perdita-verney", "knownWorldId": "known-world-normal-industrial-collapse-the-last-man", "name": "Perdita Verney", "cost": 13, "description": "Lionel's sister, whose passionate nature shapes her relationships." },
        { "id": "comp-idris", "knownWorldId": "known-world-normal-industrial-collapse-the-last-man", "name": "Idris", "cost": 15, "description": "A devoted companion whose loyalty becomes vital as society disintegrates." },
        { "id": "comp-raymond", "knownWorldId": "known-world-normal-industrial-collapse-the-last-man", "name": "Lord Raymond", "cost": 17, "description": "A charismatic political and military figure whose ambitions shape national events." },
        { "id": "comp-evadne", "knownWorldId": "known-world-normal-industrial-collapse-the-last-man", "name": "Evadne Zaimi", "cost": 12, "description": "A Greek woman whose love and political ideals complicate the lives around her." },

        { "id": "comp-leslie-knope", "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation", "name": "Leslie Knope", "cost": 17, "description": "An relentlessly optimistic public servant devoted to improving her community." },
        { "id": "comp-ron-swanson", "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation", "name": "Ron Swanson", "cost": 16, "description": "A private and self-reliant parks director with strong opinions about government." },
        { "id": "comp-ann-perkins", "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation", "name": "Ann Perkins", "cost": 12, "description": "A caring nurse and Leslie's close friend, often offering practical perspective." },
        { "id": "comp-tom-haverford", "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation", "name": "Tom Haverford", "cost": 11, "description": "An entrepreneurial and image-conscious employee always chasing a new venture." },
        { "id": "comp-april-ludgate", "knownWorldId": "known-world-normal-modern-slice-parks-and-recreation", "name": "April Ludgate", "cost": 13, "description": "A dry-witted public employee whose deadpan attitude hides unexpected loyalty." },

        { "id": "comp-jake-peralta", "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly", "name": "Jake Peralta", "cost": 16, "description": "A talented but immature detective who loves puzzles, action films, and solving cases." },
        { "id": "comp-amy-santiago", "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly", "name": "Amy Santiago", "cost": 15, "description": "An ambitious detective whose organization and preparation keep the squad focused." },
        { "id": "comp-raymond-holt", "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly", "name": "Raymond Holt", "cost": 18, "description": "The squad's disciplined captain, known for precision and an understated sense of humor." },
        { "id": "comp-rosa-diaz", "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly", "name": "Rosa Diaz", "cost": 16, "description": "A tough and private detective with formidable instincts and a sharp edge." },
        { "id": "comp-charles-boyle", "knownWorldId": "known-world-normal-modern-slice-brooklyn-nine-nine-modern-police-station-workplace-comedy-with-mostly", "name": "Charles Boyle", "cost": 12, "description": "A loyal detective and enthusiastic friend whose culinary interests are legendary." },

        { "id": "comp-kaguya-shinomiya", "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war", "name": "Kaguya Shinomiya", "cost": 18, "description": "A brilliant and proud student council vice president who struggles to confess her feelings." },
        { "id": "comp-miyuki-shirogane", "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war", "name": "Miyuki Shirogane", "cost": 18, "description": "The hardworking student council president determined to excel despite his modest background." },
        { "id": "comp-chika-fujiwara", "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war", "name": "Chika Fujiwara", "cost": 13, "description": "An unpredictable student council secretary whose playful schemes disrupt romantic strategy." },
        { "id": "comp-yu-ishigami", "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war", "name": "Yu Ishigami", "cost": 14, "description": "A socially withdrawn treasurer with a sharp sense of justice and hidden kindness." },
        { "id": "comp-ai-hayasaka", "knownWorldId": "known-world-normal-modern-slice-kaguya-sama-love-is-war", "name": "Ai Hayasaka", "cost": 15, "description": "Kaguya's capable attendant and confidante, skilled at disguises and quick thinking." },

        { "id": "comp-walter-mitty", "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty", "name": "Walter Mitty", "cost": 17, "description": "A quiet photo editor whose daydreams give way to a real journey of courage." },
        { "id": "comp-cheryl-mel hoff", "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty", "name": "Cheryl Melhoff", "cost": 13, "description": "A colleague whose encouragement helps Walter find confidence and purpose." },
        { "id": "comp-sean-omalley", "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty", "name": "Sean O'Connell", "cost": 18, "description": "An elusive photographer whose search for the perfect image sends Walter across the world." },
        { "id": "comp-ted-hendricks", "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty", "name": "Ted Hendricks", "cost": 11, "description": "A demanding new manager whose corporate priorities threaten Walter's workplace." },
        { "id": "comp-odessa-mitty", "knownWorldId": "known-world-normal-modern-adventure-the-secret-life-of-walter-mitty", "name": "Odessa Mitty", "cost": 10, "description": "Walter's supportive sister, connected to his everyday life and family responsibilities." },

        { "id": "comp-phil-keoghan", "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race", "name": "Phil Keoghan", "cost": 17, "description": "The longtime host who greets teams at checkpoints and explains each leg's challenges." },
        { "id": "comp-rob-mariano", "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race", "name": "Rob Mariano", "cost": 15, "description": "A competitive racer known for strategic thinking and confident social play." },
        { "id": "comp-amber-brkich", "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race", "name": "Amber Brkich", "cost": 13, "description": "A resourceful competitor whose partnership and adaptability shape her race." },
        { "id": "comp-colin-guinn", "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race", "name": "Colin Guinn", "cost": 14, "description": "A fiercely competitive racer whose determination is tested by the journey." },
        { "id": "comp-christie-woods", "knownWorldId": "known-world-normal-modern-adventure-the-amazing-race", "name": "Christie Woods", "cost": 12, "description": "A team racer whose navigation, patience, and partnership skills matter on the road." },

        { "id": "comp-jeremy-clarkson", "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure", "name": "Jeremy Clarkson", "cost": 16, "description": "A provocative motoring presenter known for bold opinions and ambitious driving challenges." },
        { "id": "comp-richard-hammond", "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure", "name": "Richard Hammond", "cost": 15, "description": "An enthusiastic presenter with a fascination for performance cars and engineering." },
        { "id": "comp-james-may", "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure", "name": "James May", "cost": 14, "description": "A thoughtful presenter whose technical curiosity and dry humor complement the team." },
        { "id": "comp-the-stig", "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure", "name": "The Stig", "cost": 18, "description": "The mysterious test driver whose precision on the track puts cars to the test." },
        { "id": "comp-chris-harris", "knownWorldId": "known-world-normal-modern-adventure-top-gear-modern-travel-engineering-and-automotive-adventure", "name": "Chris Harris", "cost": 15, "description": "A skilled automotive journalist and driver with a deep understanding of performance vehicles." },

        { "id": "comp-kate-macer", "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded", "name": "Kate Macer", "cost": 17, "description": "An FBI agent whose moral convictions are tested by a covert border operation." },
        { "id": "comp-alejandro-gillick", "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded", "name": "Alejandro Gillick", "cost": 20, "description": "A mysterious operative driven by personal vengeance and a ruthless sense of purpose." },
        { "id": "comp-matt-graver", "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded", "name": "Matt Graver", "cost": 18, "description": "A pragmatic government agent who operates in the gray areas of covert warfare." },
        { "id": "comp-steve-forsing", "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded", "name": "Steve Forsing", "cost": 14, "description": "A seasoned intelligence operative accustomed to dangerous assignments." },
        { "id": "comp-manuel-diaz", "knownWorldId": "known-world-normal-modern-dangerous-sicario-a-grounded", "name": "Manuel Díaz", "cost": 15, "description": "A cartel-connected figure whose operations expose the violence of the drug trade." },

        { "id": "comp-neil-mccauley", "knownWorldId": "known-world-normal-modern-dangerous-heat", "name": "Neil McCauley", "cost": 19, "description": "A disciplined professional thief who lives by strict rules and careful planning." },
        { "id": "comp-vincent-hanna", "knownWorldId": "known-world-normal-modern-dangerous-heat", "name": "Vincent Hanna", "cost": 19, "description": "A relentless LAPD detective whose dedication to the job strains his personal life." },
        { "id": "comp-chris-shiherlis", "knownWorldId": "known-world-normal-modern-dangerous-heat", "name": "Chris Shiherlis", "cost": 16, "description": "A skilled member of McCauley's crew struggling to balance crime and family." },
        { "id": "comp-nate-heat", "knownWorldId": "known-world-normal-modern-dangerous-heat", "name": "Nate", "cost": 13, "description": "A discreet fixer who helps professional criminals arrange their operations." },
        { "id": "comp-justine-hanna", "knownWorldId": "known-world-normal-modern-dangerous-heat", "name": "Justine Hanna", "cost": 12, "description": "Vincent's wife, increasingly alienated by his obsessive work habits." },

        { "id": "comp-rama", "knownWorldId": "known-world-normal-modern-dangerous-the-raid", "name": "Rama", "cost": 19, "description": "A rookie police officer whose endurance and fighting ability are tested during a building raid." },
        { "id": "comp-jaka", "knownWorldId": "known-world-normal-modern-dangerous-the-raid", "name": "Jaka", "cost": 14, "description": "A fellow officer trying to survive the assault on the criminal stronghold." },
        { "id": "comp-bowo", "knownWorldId": "known-world-normal-modern-dangerous-the-raid", "name": "Bowo", "cost": 12, "description": "A member of the raid team whose courage is tested under extreme pressure." },
        { "id": "comp-mad-dog", "knownWorldId": "known-world-normal-modern-dangerous-the-raid", "name": "Mad Dog", "cost": 18, "description": "A brutal enforcer whose combat skill makes him a formidable threat." },
        { "id": "comp-andi", "knownWorldId": "known-world-normal-modern-dangerous-the-raid", "name": "Andi", "cost": 15, "description": "A man caught between loyalty to his brother and the criminal world around him." },

        { "id": "comp-june-osborne", "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale", "name": "June Osborne", "cost": 19, "description": "A determined woman resisting Gilead's oppression and fighting to reunite her family." },
        { "id": "comp-serena-joy", "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale", "name": "Serena Joy", "cost": 17, "description": "A powerful commander's wife whose ideology collides with the system she helped create." },
        { "id": "comp-moira-strand", "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale", "name": "Moira Strand", "cost": 16, "description": "June's fiercely independent friend, determined to resist authoritarian control." },
        { "id": "comp-nick-blaine", "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale", "name": "Nick Blaine", "cost": 14, "description": "A guarded driver whose loyalties and secrets complicate life in Gilead." },
        { "id": "comp-aunt-lydia", "knownWorldId": "known-world-normal-modern-dystopian-the-handmaid-s-tale", "name": "Aunt Lydia", "cost": 18, "description": "A strict enforcer who maintains Gilead's system through fear and indoctrination." },

        { "id": "comp-juliana-crain", "knownWorldId": "known-world-normal-modern-dystopian-the-man-in", "name": "Juliana Crain", "cost": 18, "description": "A resilient woman drawn into the resistance after discovering a mysterious film." },
        { "id": "comp-frank-frink", "knownWorldId": "known-world-normal-modern-dystopian-the-man-in", "name": "Frank Frink", "cost": 14, "description": "A Jewish craftsman struggling to survive under the Pacific States' occupation." },
        { "id": "comp-joe-blake", "knownWorldId": "known-world-normal-modern-dystopian-the-man-in", "name": "Joe Blake", "cost": 16, "description": "An undercover operative whose loyalties are more complicated than they first appear." },
        { "id": "comp-nobusuke-tagara", "knownWorldId": "known-world-normal-modern-dystopian-the-man-in", "name": "Nobusuke Tagomi", "cost": 17, "description": "A Japanese trade official navigating the political tensions of the Pacific States." },
        { "id": "comp-john-smith", "knownWorldId": "known-world-normal-modern-dystopian-the-man-in", "name": "John Smith", "cost": 19, "description": "A high-ranking Nazi official whose family life conflicts with his position in the regime." },

        { "id": "comp-number-six", "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a", "name": "Number Six", "cost": 19, "description": "A former intelligence agent determined to uncover the purpose of the Village and escape." },
        { "id": "comp-number-two", "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a", "name": "Number Two", "cost": 17, "description": "The Village's changing administrator, tasked with extracting information from Number Six." },
        { "id": "comp-number-eight", "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a", "name": "Number Eight", "cost": 12, "description": "A fellow resident whose identity and motives are entangled with Village control." },
        { "id": "comp-the-butler", "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a", "name": "The Butler", "cost": 13, "description": "A quiet Village attendant who serves Number Two and maintains its routines." },
        { "id": "comp-nadia-rakowski", "knownWorldId": "known-world-normal-modern-dystopian-the-prisoner-a", "name": "Nadia Rakowski", "cost": 14, "description": "A resident whose presence complicates Number Six's attempts to understand the Village." },

        { "id": "comp-joel-miller", "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us", "name": "Joel Miller", "cost": 20, "description": "A hardened survivor who protects those he cares about in a devastated world." },
        { "id": "comp-ellie-williams", "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us", "name": "Ellie Williams", "cost": 19, "description": "A resourceful teenager whose immunity and determination make her central to humanity's hopes." },
        { "id": "comp-tess-servo", "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us", "name": "Tess", "cost": 15, "description": "A pragmatic smuggler who knows how to navigate the dangers of the quarantine zones." },
        { "id": "comp-tommy-miller", "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us", "name": "Tommy Miller", "cost": 14, "description": "Joel's brother, a capable survivor seeking a more stable community." },
        { "id": "comp-marlene", "knownWorldId": "known-world-normal-modern-collapse-the-last-of-us", "name": "Marlene", "cost": 16, "description": "The leader of the Fireflies, committed to finding a cure for the infection." },

        { "id": "comp-gerry-lane", "knownWorldId": "known-world-normal-modern-collapse-world-war-z", "name": "Gerry Lane", "cost": 19, "description": "A former UN investigator traveling across the world to understand and counter the outbreak." },
        { "id": "comp-segen", "knownWorldId": "known-world-normal-modern-collapse-world-war-z", "name": "Segen", "cost": 15, "description": "An Israeli soldier whose quick thinking helps Gerry survive an outbreak." },
        { "id": "comp-jurgen-warmbrunn", "knownWorldId": "known-world-normal-modern-collapse-world-war-z", "name": "Jurgen Warmbrunn", "cost": 16, "description": "A high-ranking Israeli official who explains the country's preparations against the infected." },
        { "id": "comp-thomas-fassbach", "knownWorldId": "known-world-normal-modern-collapse-world-war-z", "name": "Thomas Fassbach", "cost": 12, "description": "A young scientist whose expertise is sought during the global emergency." },
        { "id": "comp-karin-lane", "knownWorldId": "known-world-normal-modern-collapse-world-war-z", "name": "Karin Lane", "cost": 13, "description": "Gerry's wife, trying to keep their family safe as civilization breaks down." },

        { "id": "comp-jim-28-days", "knownWorldId": "known-world-normal-modern-collapse-28-days-later", "name": "Jim", "cost": 17, "description": "A bicycle courier who wakes in an abandoned London and struggles to understand the outbreak." },
        { "id": "comp-selena", "knownWorldId": "known-world-normal-modern-collapse-28-days-later", "name": "Selena", "cost": 18, "description": "A tough survivor who relies on speed, caution, and decisive action." },
        { "id": "comp-hannah-28-days", "knownWorldId": "known-world-normal-modern-collapse-28-days-later", "name": "Hannah", "cost": 13, "description": "A young survivor traveling with her father and learning to navigate the infected world." },
        { "id": "comp-frank-28-days", "knownWorldId": "known-world-normal-modern-collapse-28-days-later", "name": "Frank", "cost": 14, "description": "A protective father who tries to create a safe future for his daughter." },
        { "id": "comp-major-henry-west", "knownWorldId": "known-world-normal-modern-collapse-28-days-later", "name": "Major Henry West", "cost": 16, "description": "A military officer whose promises of safety conceal a dangerous agenda." },

        { "id": "comp-seok-woo", "knownWorldId": "known-world-normal-modern-collapse-train-to-busan", "name": "Seok-woo", "cost": 18, "description": "A work-focused father forced to protect his daughter during a sudden outbreak." },
        { "id": "comp-suh-an", "knownWorldId": "known-world-normal-modern-collapse-train-to-busan", "name": "Soo-an", "cost": 12, "description": "Seok-woo's daughter, whose compassion contrasts with the panic around her." },
        { "id": "comp-sang-hwa", "knownWorldId": "known-world-normal-modern-collapse-train-to-busan", "name": "Sang-hwa", "cost": 17, "description": "A strong and selfless passenger who risks himself to protect others." },
        { "id": "comp-seong-kyeong", "knownWorldId": "known-world-normal-modern-collapse-train-to-busan", "name": "Seong-kyeong", "cost": 13, "description": "Sang-hwa's pregnant wife, resilient and determined to survive." },
        { "id": "comp-yong-guk", "knownWorldId": "known-world-normal-modern-collapse-train-to-busan", "name": "Yong-guk", "cost": 14, "description": "A high-school baseball player whose loyalty to his teammates is tested." },

        { "id": "comp-yang", "knownWorldId": "known-world-normal-near-future-slice-after-yang", "name": "Yang", "cost": 18, "description": "An android companion whose memories become central to a family's understanding of identity." },
        { "id": "comp-jake", "knownWorldId": "known-world-normal-near-future-slice-after-yang", "name": "Jake", "cost": 15, "description": "A father investigating Yang's memories while reconsidering his relationship with technology." },
        { "id": "comp-kyra", "knownWorldId": "known-world-normal-near-future-slice-after-yang", "name": "Kyra", "cost": 14, "description": "Jake's wife, navigating grief and family life after Yang's malfunction." },
        { "id": "comp-mika", "knownWorldId": "known-world-normal-near-future-slice-after-yang", "name": "Mika", "cost": 12, "description": "The young daughter whose bond with Yang shapes the family's emotional journey." },
        { "id": "comp-ada-after-yang", "knownWorldId": "known-world-normal-near-future-slice-after-yang", "name": "Ada", "cost": 13, "description": "A woman from Yang's memories who helps reveal his private inner life." },

        { "id": "comp-rikuo", "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a", "name": "Rikuo", "cost": 15, "description": "A student who begins questioning the boundaries between humans and androids." },
        { "id": "comp-sammy-eve", "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a", "name": "Sammy", "cost": 14, "description": "Rikuo's household android, whose behavior leads him to investigate a hidden café." },
        { "id": "comp-masachika-eve", "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a", "name": "Masaki", "cost": 13, "description": "Rikuo's friend, initially more suspicious of androids and their autonomy." },
        { "id": "comp-akiko-eve", "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a", "name": "Akiko", "cost": 16, "description": "The owner of the café where humans and androids meet without social distinction." },
        { "id": "comp-naoko-eve", "knownWorldId": "known-world-normal-near-future-slice-eve-no-jikan-a", "name": "Nagi", "cost": 12, "description": "A café regular who contributes to the quiet, accepting atmosphere of Eve no Jikan." },

        { "id": "comp-joshua-taylor", "knownWorldId": "known-world-normal-near-future-slice-the-creator", "name": "Joshua Taylor", "cost": 18, "description": "A former soldier drawn into a conflict over advanced artificial intelligence." },
        { "id": "comp-alphie", "knownWorldId": "known-world-normal-near-future-slice-the-creator", "name": "Alphie", "cost": 19, "description": "A childlike AI whose unusual abilities make her central to the struggle between humans and machines." },
        { "id": "comp-harun", "knownWorldId": "known-world-normal-near-future-slice-the-creator", "name": "Harun", "cost": 15, "description": "A resistance fighter whose loyalties are shaped by the human cost of the conflict." },
        { "id": "comp-drew", "knownWorldId": "known-world-normal-near-future-slice-the-creator", "name": "Drew", "cost": 13, "description": "A military figure connected to Joshua's past and the mission to find Alphie." },
        { "id": "comp-colonel-howell", "knownWorldId": "known-world-normal-near-future-slice-the-creator", "name": "Colonel Howell", "cost": 16, "description": "A military commander pursuing the strategic objectives of the anti-AI campaign." },

        { "id": "comp-ed-baldwin", "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind", "name": "Edward Baldwin", "cost": 19, "description": "A veteran astronaut whose experience and stubborn resolve shape the space program." },
        { "id": "comp-karen-baldwin", "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind", "name": "Karen Baldwin", "cost": 13, "description": "A family anchor whose life is deeply affected by the demands of space exploration." },
        { "id": "comp-molly-cobb", "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind", "name": "Molly Cobb", "cost": 18, "description": "A pioneering astronaut determined to prove herself in a competitive space program." },
        { "id": "comp-margo-madison", "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind", "name": "Margo Madison", "cost": 17, "description": "A brilliant engineer and administrator whose decisions shape NASA's future." },
        { "id": "comp-danielle-poole", "knownWorldId": "known-world-normal-near-future-adventure-for-all-mankind", "name": "Danielle Poole", "cost": 16, "description": "A capable astronaut and leader who fights for equal opportunity in space." },

        { "id": "comp-wikus-van-de-merwe", "knownWorldId": "known-world-normal-near-future-dangerous-district-9", "name": "Wikus van de Merwe", "cost": 17, "description": "A bureaucrat transformed by exposure to alien biotechnology and hunted by his own organization." },
        { "id": "comp-christopher-johnson", "knownWorldId": "known-world-normal-near-future-dangerous-district-9", "name": "Christopher Johnson", "cost": 18, "description": "An intelligent alien refugee seeking a way to return home with his son." },
        { "id": "comp-tania-van-de-merwe", "knownWorldId": "known-world-normal-near-future-dangerous-district-9", "name": "Tania van de Merwe", "cost": 12, "description": "Wikus's wife, whose concern for him is tested by fear and uncertainty." },
        { "id": "comp-koobus-venter", "knownWorldId": "known-world-normal-near-future-dangerous-district-9", "name": "Koobus Venter", "cost": 16, "description": "A ruthless military commander tasked with enforcing the relocation operation." },
        { "id": "comp-obesandjo", "knownWorldId": "known-world-normal-near-future-dangerous-district-9", "name": "Obesandjo", "cost": 14, "description": "A violent gang leader seeking alien weaponry for his own power." },

        { "id": "comp-colter-stevens", "knownWorldId": "known-world-normal-near-future-dangerous-source-code", "name": "Colter Stevens", "cost": 19, "description": "A decorated soldier repeatedly sent into a simulated reconstruction of a train journey." },
        { "id": "comp-christina-warren", "knownWorldId": "known-world-normal-near-future-dangerous-source-code", "name": "Christina Warren", "cost": 14, "description": "A passenger whose life becomes central to Stevens's repeated mission." },
        { "id": "comp-goodwin", "knownWorldId": "known-world-normal-near-future-dangerous-source-code", "name": "Colleen Goodwin", "cost": 17, "description": "A military officer guiding Stevens through the experimental program." },
        { "id": "comp-rutledge", "knownWorldId": "known-world-normal-near-future-dangerous-source-code", "name": "Dr. Rutledge", "cost": 16, "description": "The scientist overseeing the Source Code project and its ethical compromises." },
        { "id": "comp-derek-frost", "knownWorldId": "known-world-normal-near-future-dangerous-source-code", "name": "Derek Frost", "cost": 12, "description": "A passenger whose identity and actions are part of the train investigation." },

        { "id": "comp-v-cyberpunk", "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077", "name": "V", "cost": 20, "description": "A mercenary navigating Night City's gangs, corporations, and dangerous cybernetic underworld." },
        { "id": "comp-johnny-silverhand", "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077", "name": "Johnny Silverhand", "cost": 19, "description": "A rebellious rocker and digital engram who wages war against corporate power." },
        { "id": "comp-pan am-palmer", "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077", "name": "Panam Palmer", "cost": 16, "description": "A determined nomad whose loyalty to her clan shapes her choices in Night City." },
        { "id": "comp-judy-alvarez", "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077", "name": "Judy Álvarez", "cost": 15, "description": "A talented braindance editor who cares deeply about people trapped by exploitation." },
        { "id": "comp-goro-takemura", "knownWorldId": "known-world-normal-near-future-dystopian-cyberpunk-2077", "name": "Goro Takemura", "cost": 17, "description": "A disciplined former Arasaka bodyguard caught in a struggle for corporate succession." },

        { "id": "comp-k", "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a", "name": "K", "cost": 19, "description": "A replicant blade runner whose investigation challenges his understanding of identity and memory." },
        { "id": "comp-rick-deckard", "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a", "name": "Rick Deckard", "cost": 18, "description": "A former blade runner living in isolation with knowledge that powerful forces want hidden." },
        { "id": "comp-joi", "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a", "name": "Joi", "cost": 15, "description": "A holographic companion whose relationship with K raises questions about artificial intimacy." },
        { "id": "comp-luv", "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a", "name": "Luv", "cost": 18, "description": "A highly capable replicant executive assistant who carries out Wallace's orders." },
        { "id": "comp-niander-wallace", "knownWorldId": "known-world-normal-near-future-dystopian-blade-runner-2049-a", "name": "Niander Wallace", "cost": 20, "description": "A powerful industrialist seeking to expand replicant production and control." }
        ,
        { "id": "comp-akane-tsunemori", "knownWorldId": "known-world-normal-near-future-dystopian-psycho-pass-a", "name": "Akane Tsunemori", "cost": 18, "description": "An idealistic inspector who questions the Sibyl System while pursuing justice." },
        { "id": "comp-shinya-kogami", "knownWorldId": "known-world-normal-near-future-dystopian-psycho-pass-a", "name": "Shinya Kogami", "cost": 19, "description": "A skilled former inspector turned Enforcer, driven by his pursuit of criminals." },
        { "id": "comp-nobuchika-ginoza", "knownWorldId": "known-world-normal-near-future-dystopian-psycho-pass-a", "name": "Nobuchika Ginoza", "cost": 15, "description": "A disciplined inspector whose strict adherence to the system conceals personal conflict." },
        { "id": "comp-shusei-kagari", "knownWorldId": "known-world-normal-near-future-dystopian-psycho-pass-a", "name": "Shusei Kagari", "cost": 13, "description": "A witty Enforcer who has lived under the Sibyl System's judgment since childhood." },
        { "id": "comp-shion-karanomori", "knownWorldId": "known-world-normal-near-future-dystopian-psycho-pass-a", "name": "Shion Karanomori", "cost": 14, "description": "A forensic analyst who supports the inspectors with technical expertise and sharp insight." },

        { "id": "comp-vincent-freeman", "knownWorldId": "known-world-normal-near-future-dystopian-gattaca-a", "name": "Vincent Freeman", "cost": 19, "description": "A genetically disadvantaged man who risks everything to pursue his dream of spaceflight." },
        { "id": "comp-irene-cassini", "knownWorldId": "known-world-normal-near-future-dystopian-gattaca-a", "name": "Irene Cassini", "cost": 15, "description": "A talented colleague whose genetic profile complicates her ambitions and relationships." },
        { "id": "comp-jerome-morrow", "knownWorldId": "known-world-normal-near-future-dystopian-gattaca-a", "name": "Jerome Eugene Morrow", "cost": 18, "description": "A genetically superior former athlete who lends Vincent his identity." },
        { "id": "comp-anton-freeman", "knownWorldId": "known-world-normal-near-future-dystopian-gattaca-a", "name": "Anton Freeman", "cost": 14, "description": "Vincent's genetically favored brother, whose rivalry with him began in childhood." },
        { "id": "comp-hugo", "knownWorldId": "known-world-normal-near-future-dystopian-gattaca-a", "name": "Hugo", "cost": 10, "description": "A Gattaca employee whose work exposes the routine surveillance of genetic identity." },

        { "id": "comp-zac-hobson", "knownWorldId": "known-world-normal-near-future-collapse-the-quiet-earth", "name": "Zac Hobson", "cost": 19, "description": "A scientist who awakens to find himself apparently alone after a global catastrophe." },
        { "id": "comp-joanne", "knownWorldId": "known-world-normal-near-future-collapse-the-quiet-earth", "name": "Joanne", "cost": 13, "description": "A fellow survivor whose arrival challenges Zac's assumptions about the new world." },
        { "id": "comp-api", "knownWorldId": "known-world-normal-near-future-collapse-the-quiet-earth", "name": "Api", "cost": 14, "description": "A survivor whose presence forces difficult questions about trust and cooperation." },
        { "id": "comp-zac-hobson-journal", "knownWorldId": "known-world-normal-near-future-collapse-the-quiet-earth", "name": "Zac's Recorded Self", "cost": 11, "description": "The reflective voice preserved in Zac's recordings, documenting his changing state of mind." },
        { "id": "comp-the-voice-quiet-earth", "knownWorldId": "known-world-normal-near-future-collapse-the-quiet-earth", "name": "The Voice", "cost": 9, "description": "An unexplained presence associated with the strange global event." },

        { "id": "comp-eric-early", "knownWorldId": "known-world-normal-near-future-collapse-the-rover-a", "name": "Eric", "cost": 17, "description": "A solitary drifter navigating a brutal society after economic collapse." },
        { "id": "comp-rey", "knownWorldId": "known-world-normal-near-future-collapse-the-rover-a", "name": "Rey", "cost": 14, "description": "A young man whose connection to a stolen vehicle draws him into Eric's journey." },
        { "id": "comp-archer", "knownWorldId": "known-world-normal-near-future-collapse-the-rover-a", "name": "Archer", "cost": 13, "description": "A dangerous criminal whose gang operates amid the breakdown of social order." },
        { "id": "comp-caleb", "knownWorldId": "known-world-normal-near-future-collapse-the-rover-a", "name": "Caleb", "cost": 11, "description": "A survivor whose choices reflect the harsh compromises of the collapsed world." },
        { "id": "comp-dorothy", "knownWorldId": "known-world-normal-near-future-collapse-the-rover-a", "name": "Dorothy", "cost": 10, "description": "A vulnerable traveler caught in the violent aftermath of societal collapse." },

        { "id": "comp-clarke-griffin", "knownWorldId": "known-world-normal-near-future-collapse-the-100", "name": "Clarke Griffin", "cost": 19, "description": "A resourceful leader who repeatedly faces impossible decisions about survival." },
        { "id": "comp-bellamy-blake", "knownWorldId": "known-world-normal-near-future-collapse-the-100", "name": "Bellamy Blake", "cost": 17, "description": "A protective and determined survivor whose leadership evolves through conflict." },
        { "id": "comp-octavia-blake", "knownWorldId": "known-world-normal-near-future-collapse-the-100", "name": "Octavia Blake", "cost": 16, "description": "A fierce fighter whose identity is transformed by life among the Grounders." },
        { "id": "comp-raven-reyes", "knownWorldId": "known-world-normal-near-future-collapse-the-100", "name": "Raven Reyes", "cost": 18, "description": "A brilliant mechanic and engineer who solves problems with ingenuity." },
        { "id": "comp-monty-green", "knownWorldId": "known-world-normal-near-future-collapse-the-100", "name": "Monty Green", "cost": 14, "description": "A thoughtful scientist and cultivator whose knowledge helps preserve human life." },

        { "id": "comp-ed-mercer", "knownWorldId": "known-world-normal-far-future-slice-the-orville", "name": "Ed Mercer", "cost": 18, "description": "The captain of the Orville, balancing exploration, diplomacy, and crew welfare." },
        { "id": "comp-kelly-grayson", "knownWorldId": "known-world-normal-far-future-slice-the-orville", "name": "Kelly Grayson", "cost": 17, "description": "The first officer whose leadership and judgment help guide the ship through crises." },
        { "id": "comp-bortus", "knownWorldId": "known-world-normal-far-future-slice-the-orville", "name": "Bortus", "cost": 15, "description": "A Moclan officer whose rigid cultural background often meets the crew's diverse values." },
        { "id": "comp-gordon-malloy", "knownWorldId": "known-world-normal-far-future-slice-the-orville", "name": "Gordon Malloy", "cost": 16, "description": "The ship's gifted helmsman, known for exceptional piloting and irreverent humor." },
        { "id": "comp-claire-finn", "knownWorldId": "known-world-normal-far-future-slice-the-orville", "name": "Claire Finn", "cost": 14, "description": "The ship's chief medical officer, committed to caring for the crew." },

        { "id": "comp-arthur-dent", "knownWorldId": "known-world-normal-far-future-slice-the-restaurant-at", "name": "Arthur Dent", "cost": 17, "description": "An ordinary human swept into extraordinary interstellar journeys." },
        { "id": "comp-ford-prefect", "knownWorldId": "known-world-normal-far-future-slice-the-restaurant-at", "name": "Ford Prefect", "cost": 18, "description": "A hitchhiking researcher for the Guide, resourceful and familiar with galactic oddities." },
        { "id": "comp-zaphod-beeblebrox", "knownWorldId": "known-world-normal-far-future-slice-the-restaurant-at", "name": "Zaphod Beeblebrox", "cost": 16, "description": "An eccentric former Galactic President with a talent for attracting trouble." },
        { "id": "comp-trillian", "knownWorldId": "known-world-normal-far-future-slice-the-restaurant-at", "name": "Trillian", "cost": 15, "description": "A human astrophysicist who adapts to life among the galaxy's stranger inhabitants." },
        { "id": "comp-marvin-paranoid-android", "knownWorldId": "known-world-normal-far-future-slice-the-restaurant-at", "name": "Marvin the Paranoid Android", "cost": 14, "description": "A chronically depressed robot with extraordinary intelligence and a bleak outlook." },

        { "id": "comp-sibling-dex", "knownWorldId": "known-world-normal-far-future-slice-a-psalm-for-the-wild-built", "name": "Sister Dex", "cost": 16, "description": "A tea monk seeking purpose by traveling between settlements and listening to people's concerns." },
        { "id": "comp-mosscap", "knownWorldId": "known-world-normal-far-future-slice-a-psalm-for-the-wild-built", "name": "Mosscap", "cost": 18, "description": "A curious robot exploring humanity after machines gained independence." },
        { "id": "comp-sibling-fisher", "knownWorldId": "known-world-normal-far-future-slice-a-psalm-for-the-wild-built", "name": "Sibling Fisher", "cost": 11, "description": "A tea monk whose life reflects the quiet routines and mutual care of the settlements." },
        { "id": "comp-sibling-fern", "knownWorldId": "known-world-normal-far-future-slice-a-psalm-for-the-wild-built", "name": "Sibling Fern", "cost": 10, "description": "A member of the tea monk tradition, grounded in community and everyday work." },
        { "id": "comp-sibling-lark", "knownWorldId": "known-world-normal-far-future-slice-a-psalm-for-the-wild-built", "name": "Sibling Lark", "cost": 9, "description": "A tea monk whose world is shaped by the gentle customs of post-industrial society." },

        { "id": "comp-valerian", "knownWorldId": "known-world-normal-far-future-adventure-valerian-and-the-city-of", "name": "Valerian", "cost": 18, "description": "A daring space-time agent tasked with protecting the interstellar order." },
        { "id": "comp-laureline", "knownWorldId": "known-world-normal-far-future-adventure-valerian-and-the-city-of", "name": "Laureline", "cost": 18, "description": "A capable agent whose intelligence and courage frequently outmatch her partner's bravado." },
        { "id": "comp-commander-arun", "knownWorldId": "known-world-normal-far-future-adventure-valerian-and-the-city-of", "name": "Commander Arun Filitt", "cost": 16, "description": "A high-ranking officer whose decisions shape the fate of Alpha." },
        { "id": "comp-bubble", "knownWorldId": "known-world-normal-far-future-adventure-valerian-and-the-city-of", "name": "Bubble", "cost": 13, "description": "A shape-shifting entertainer who becomes an unexpected ally." },
        { "id": "comp-emperor-haban-lima", "knownWorldId": "known-world-normal-far-future-adventure-valerian-and-the-city-of", "name": "Emperor Haban-Limaï", "cost": 12, "description": "A leader among the peaceful Pearls, determined to protect his people." },

        { "id": "comp-john-carter", "knownWorldId": "known-world-normal-far-future-adventure-john-carter-a", "name": "John Carter", "cost": 19, "description": "A former Confederate soldier transported to Mars, where his strength and courage make him a formidable warrior." },
        { "id": "comp-dejah-thoris", "knownWorldId": "known-world-normal-far-future-adventure-john-carter-a", "name": "Dejah Thoris", "cost": 18, "description": "A brilliant Martian princess and scientist determined to protect Helium." },
        { "id": "comp-tars-tarkas", "knownWorldId": "known-world-normal-far-future-adventure-john-carter-a", "name": "Tars Tarkas", "cost": 17, "description": "A Thark warrior whose honor and compassion distinguish him among his people." },
        { "id": "comp-sola", "knownWorldId": "known-world-normal-far-future-adventure-john-carter-a", "name": "Sola", "cost": 14, "description": "A compassionate Thark who helps Carter understand Martian customs." },
        { "id": "comp-sab-than", "knownWorldId": "known-world-normal-far-future-adventure-john-carter-a", "name": "Sab Than", "cost": 15, "description": "A powerful Zodangan prince whose ambitions threaten the balance of Barsoom." },

        { "id": "comp-flash-gordon", "knownWorldId": "known-world-normal-far-future-adventure-flash-gordon-classic", "name": "Flash Gordon", "cost": 19, "description": "An athletic Earth hero who becomes the central opponent of Ming's tyranny." },
        { "id": "comp-dale-arden", "knownWorldId": "known-world-normal-far-future-adventure-flash-gordon-classic", "name": "Dale Arden", "cost": 15, "description": "A courageous companion whose intelligence and resolve help Flash navigate Mongo." },
        { "id": "comp-dr-zarkov", "knownWorldId": "known-world-normal-far-future-adventure-flash-gordon-classic", "name": "Dr. Hans Zarkov", "cost": 17, "description": "A brilliant scientist whose inventions and knowledge make interplanetary travel possible." },
        { "id": "comp-ming-merciless", "knownWorldId": "known-world-normal-far-future-adventure-flash-gordon-classic", "name": "Ming the Merciless", "cost": 20, "description": "The ruthless emperor of Mongo, determined to expand his dominion." },
        { "id": "comp-princess-aura", "knownWorldId": "known-world-normal-far-future-adventure-flash-gordon-classic", "name": "Princess Aura", "cost": 14, "description": "Ming's daughter, whose shifting loyalties complicate the struggle for Mongo." },

        { "id": "comp-yang-wenli", "knownWorldId": "known-world-normal-far-future-dangerous-legend-of", "name": "Yang Wen-li", "cost": 20, "description": "A brilliant strategist who values civilian lives and constitutional government." },
        { "id": "comp-reinhard-von-lohengramm", "knownWorldId": "known-world-normal-far-future-dangerous-legend-of", "name": "Reinhard von Lohengramm", "cost": 20, "description": "An ambitious military genius determined to remake the Galactic Empire." },
        { "id": "comp-julian-mintz", "knownWorldId": "known-world-normal-far-future-dangerous-legend-of", "name": "Julian Mintz", "cost": 15, "description": "Yang's young ward and protégé, steadily developing into a capable officer." },
        { "id": "comp-kircheis", "knownWorldId": "known-world-normal-far-future-dangerous-legend-of", "name": "Siegfried Kircheis", "cost": 18, "description": "Reinhard's loyal friend and trusted military partner." },
        { "id": "comp-oberstein", "knownWorldId": "known-world-normal-far-future-dangerous-legend-of", "name": "Paul von Oberstein", "cost": 17, "description": "A calculating Imperial officer whose political insight makes him indispensable and feared." },

        { "id": "comp-william-adama", "knownWorldId": "known-world-normal-far-future-dangerous-battlestar-galactica", "name": "William Adama", "cost": 20, "description": "The commander of Galactica, determined to protect humanity's surviving fleet." },
        { "id": "comp-laura-roslin", "knownWorldId": "known-world-normal-far-future-dangerous-battlestar-galactica", "name": "Laura Roslin", "cost": 19, "description": "A political leader thrust into guiding humanity after the destruction of the Colonies." },
        { "id": "comp-kara-thrace", "knownWorldId": "known-world-normal-far-future-dangerous-battlestar-galactica", "name": "Kara Thrace", "cost": 18, "description": "A daring Viper pilot whose skill and impulsiveness make her both invaluable and unpredictable." },
        { "id": "comp-lee-adama", "knownWorldId": "known-world-normal-far-future-dangerous-battlestar-galactica", "name": "Lee Adama", "cost": 17, "description": "A principled pilot and officer balancing military duty with political responsibility." },
        { "id": "comp-gaius-baltar", "knownWorldId": "known-world-normal-far-future-dangerous-battlestar-galactica", "name": "Gaius Baltar", "cost": 16, "description": "A brilliant scientist whose ambition and secrets have enormous consequences for humanity." },

        { "id": "comp-logan-5", "knownWorldId": "known-world-normal-far-future-dystopian-logan-s-run", "name": "Logan 5", "cost": 19, "description": "A Sandman who questions the rules of his controlled society and searches for Sanctuary." },
        { "id": "comp-jessica-6", "knownWorldId": "known-world-normal-far-future-dystopian-logan-s-run", "name": "Jessica 6", "cost": 16, "description": "A dissenter who helps Logan challenge the city's system of compulsory death." },
        { "id": "comp-francis-7", "knownWorldId": "known-world-normal-far-future-dystopian-logan-s-run", "name": "Francis 7", "cost": 15, "description": "A loyal Sandman whose pursuit of runners tests his friendship with Logan." },
        { "id": "comp-box-logans-run", "knownWorldId": "known-world-normal-far-future-dystopian-logan-s-run", "name": "Box", "cost": 12, "description": "A strange automated being encountered beyond the city, with an unsettling purpose." },
        { "id": "comp-old-man-logan", "knownWorldId": "known-world-normal-far-future-dystopian-logan-s-run", "name": "The Old Man", "cost": 11, "description": "A rare survivor of the outside world whose existence challenges the city's beliefs." },

        { "id": "comp-thx-1138", "knownWorldId": "known-world-normal-far-future-dystopian-thx-1138", "name": "THX 1138", "cost": 19, "description": "A factory worker who begins resisting a society built around chemical control and obedience." },
        { "id": "comp-luh-3417", "knownWorldId": "known-world-normal-far-future-dystopian-thx-1138", "name": "LUH 3417", "cost": 16, "description": "THX's housemate, whose decision to stop taking medication sparks their rebellion." },
        { "id": "comp-sen-5241", "knownWorldId": "known-world-normal-far-future-dystopian-thx-1138", "name": "SEN 5241", "cost": 15, "description": "An ambitious citizen who manipulates the system to gain control over his living arrangements." },
        { "id": "comp-shell-dwellers", "knownWorldId": "known-world-normal-far-future-dystopian-thx-1138", "name": "The Shell Dwellers", "cost": 10, "description": "A population confined within the controlled underground environment." },
        { "id": "comp-control-room-operator", "knownWorldId": "known-world-normal-far-future-dystopian-thx-1138", "name": "Control Room Operator", "cost": 9, "description": "A functionary who monitors the citizens through the society's pervasive surveillance systems." },

        { "id": "comp-hanley", "knownWorldId": "known-world-normal-far-future-dystopian-the-outer-limits", "name": "Robert Hanley", "cost": 12, "description": "A recurring human figure associated with the anthology's explorations of scientific uncertainty." },
        { "id": "comp-ross", "knownWorldId": "known-world-normal-far-future-dystopian-the-outer-limits", "name": "Dr. Ross", "cost": 13, "description": "A scientist whose work confronts the unpredictable consequences of advanced technology." },
        { "id": "comp-jessica-holland", "knownWorldId": "known-world-normal-far-future-dystopian-the-outer-limits", "name": "Jessica Holland", "cost": 14, "description": "A character from the anthology's psychological and speculative stories." },
        { "id": "comp-martin-senescu", "knownWorldId": "known-world-normal-far-future-dystopian-the-outer-limits", "name": "Martin Senescu", "cost": 15, "description": "A museum worker whose encounters reveal the strange and unsettling nature of the unknown." },
        { "id": "comp-ellen-woods", "knownWorldId": "known-world-normal-far-future-dystopian-the-outer-limits", "name": "Ellen Woods", "cost": 11, "description": "A character whose experiences reflect the anthology's interest in human vulnerability and the uncanny." },

        { "id": "comp-brother-francis", "knownWorldId": "known-world-normal-far-future-collapse-a-canticle-for-leibowitz", "name": "Brother Francis Gerard", "cost": 17, "description": "A young monk whose discovery helps preserve knowledge from the lost technological age." },
        { "id": "comp-isaac-edward-leibowitz", "knownWorldId": "known-world-normal-far-future-collapse-a-canticle-for-leibowitz", "name": "Isaac Edward Leibowitz", "cost": 18, "description": "The engineer whose legacy inspires an order dedicated to preserving ancient knowledge." },
        { "id": "comp-dom-zerchi", "knownWorldId": "known-world-normal-far-future-collapse-a-canticle-for-leibowitz", "name": "Dom Zerchi", "cost": 16, "description": "An abbot confronting the moral and spiritual dangers of a renewed nuclear age." },
        { "id": "comp-thon-taddeo", "knownWorldId": "known-world-normal-far-future-collapse-a-canticle-for-leibowitz", "name": "Thon Taddeo", "cost": 14, "description": "A scholar whose curiosity helps revive scientific understanding." },
        { "id": "comp-benjamin", "knownWorldId": "known-world-normal-far-future-collapse-a-canticle-for-leibowitz", "name": "Benjamin Eleazar bar Joshua", "cost": 13, "description": "A mysterious wanderer whose long life connects different eras of the post-apocalyptic world." },

        { "id": "comp-cugel", "knownWorldId": "known-world-normal-far-future-collapse-the-dying-earth", "name": "Cugel the Clever", "cost": 18, "description": "A cunning rogue whose schemes frequently land him in extraordinary trouble." },
        { "id": "comp-t'sais", "knownWorldId": "known-world-normal-far-future-collapse-the-dying-earth", "name": "T'sais", "cost": 15, "description": "A woman from a distant world who struggles with the nature of beauty and emotion." },
        { "id": "comp-t'sain", "knownWorldId": "known-world-normal-far-future-collapse-the-dying-earth", "name": "T'sain", "cost": 14, "description": "A figure associated with the strange and fading civilizations of the Dying Earth." },
        { "id": "comp-rhialto", "knownWorldId": "known-world-normal-far-future-collapse-the-dying-earth", "name": "Rhialto the Marvellous", "cost": 17, "description": "A powerful magician whose elegant ambitions are repeatedly disrupted by rivals." },
        { "id": "comp-iucounu", "knownWorldId": "known-world-normal-far-future-collapse-the-dying-earth", "name": "Iucounu the Laughing Magician", "cost": 16, "description": "An eccentric sorcerer whose magic and humor conceal dangerous intentions." },

        { "id": "comp-severian", "knownWorldId": "known-world-normal-far-future-collapse-the-book-of-the-new-sun", "name": "Severian", "cost": 20, "description": "An apprentice torturer who becomes an influential figure in a decaying far-future world." },
        { "id": "comp-thecla", "knownWorldId": "known-world-normal-far-future-collapse-the-book-of-the-new-sun", "name": "Thecla", "cost": 15, "description": "A noblewoman whose imprisonment changes Severian's understanding of compassion." },
        { "id": "comp-dorcas", "knownWorldId": "known-world-normal-far-future-collapse-the-book-of-the-new-sun", "name": "Dorcas", "cost": 14, "description": "A mysterious woman revived from the dead who accompanies Severian on his journey." },
        { "id": "comp-jolenta", "knownWorldId": "known-world-normal-far-future-collapse-the-book-of-the-new-sun", "name": "Jolenta", "cost": 13, "description": "A striking performer whose beauty and vulnerability are shaped by manipulation." },
        { "id": "comp-vodalus", "knownWorldId": "known-world-normal-far-future-collapse-the-book-of-the-new-sun", "name": "Vodalus", "cost": 17, "description": "A revolutionary nobleman who opposes the established order of the Commonwealth." },

        { "id": "comp-myne", "knownWorldId": "known-world-magic-medieval-slice-ascendance-of-a-bookworm", "name": "Myne", "cost": 19, "description": "A book-loving girl reborn into a world where books are rare and expensive." },
        { "id": "comp-ferdinand", "knownWorldId": "known-world-magic-medieval-slice-ascendance-of-a-bookworm", "name": "Ferdinand", "cost": 18, "description": "A highly capable priest and noble whose magical knowledge helps guide Myne." },
        { "id": "comp-lutz", "knownWorldId": "known-world-magic-medieval-slice-ascendance-of-a-bookworm", "name": "Lutz", "cost": 14, "description": "Myne's loyal childhood friend and business partner in her bookmaking ambitions." },
        { "id": "comp-benno", "knownWorldId": "known-world-magic-medieval-slice-ascendance-of-a-bookworm", "name": "Benno", "cost": 15, "description": "A sharp merchant who helps turn Myne's inventions into viable businesses." },
        { "id": "comp-turi", "knownWorldId": "known-world-magic-medieval-slice-ascendance-of-a-bookworm", "name": "Tuuli", "cost": 12, "description": "Myne's caring older sister, skilled at sewing and attentive to family life." },

        { "id": "comp-moomintroll", "knownWorldId": "known-world-magic-medieval-slice-the-moomins-a-whimsical", "name": "Moomintroll", "cost": 17, "description": "A gentle and curious Moomin who values friendship, family, and adventure." },
        { "id": "comp-snufkin", "knownWorldId": "known-world-magic-medieval-slice-the-moomins-a-whimsical", "name": "Snufkin", "cost": 18, "description": "A wandering philosopher who treasures independence and the natural world." },
        { "id": "comp-little-my", "knownWorldId": "known-world-magic-medieval-slice-the-moomins-a-whimsical", "name": "Little My", "cost": 15, "description": "A fearless and sharp-tongued character who speaks her mind without hesitation." },
        { "id": "comp-moominmamma", "knownWorldId": "known-world-magic-medieval-slice-the-moomins-a-whimsical", "name": "Moominmamma", "cost": 14, "description": "A warm and practical mother who offers shelter and reassurance to everyone." },
        { "id": "comp-moominpappa", "knownWorldId": "known-world-magic-medieval-slice-the-moomins-a-whimsical", "name": "Moominpappa", "cost": 13, "description": "An adventurous father who enjoys telling stories and reflecting on his past." },

        { "id": "comp-brendan-kells", "knownWorldId": "known-world-magic-medieval-slice-the-secret-of-kells", "name": "Brendan", "cost": 17, "description": "A young monk whose artistic talent leads him into a magical forest." },
        { "id": "comp-abbot-cellis", "knownWorldId": "known-world-magic-medieval-slice-the-secret-of-kells", "name": "Abbot Cellach", "cost": 15, "description": "The cautious abbot who prioritizes the monastery's defense and survival." },
        { "id": "comp-ashling-kells", "knownWorldId": "known-world-magic-medieval-slice-the-secret-of-kells", "name": "Aisling", "cost": 18, "description": "A mysterious forest spirit who guides Brendan through the woods." },
        { "id": "comp-brother-aidan", "knownWorldId": "known-world-magic-medieval-slice-the-secret-of-kells", "name": "Brother Aidan", "cost": 16, "description": "An illuminated manuscript artist who entrusts Brendan with an important creative mission." },
        { "id": "comp-pangur-ban", "knownWorldId": "known-world-magic-medieval-slice-the-secret-of-kells", "name": "Pangur Bán", "cost": 10, "description": "A white cat whose companionship accompanies Brendan through the monastery and forest." },

        { "id": "comp-aladdin-magi", "knownWorldId": "known-world-magic-medieval-adventure-magi-the-labyrinth-of-magic", "name": "Aladdin", "cost": 19, "description": "A young Magi who travels the world seeking to understand its people and guide its future." },
        { "id": "comp-alibaba-sal uja", "knownWorldId": "known-world-magic-medieval-adventure-magi-the-labyrinth-of-magic", "name": "Alibaba Saluja", "cost": 17, "description": "A former prince seeking to build a better future through courage and friendship." },
        { "id": "comp-morgiana", "knownWorldId": "known-world-magic-medieval-adventure-magi-the-labyrinth-of-magic", "name": "Morgiana", "cost": 16, "description": "A powerful Fanalis fighter overcoming the legacy of enslavement." },
        { "id": "comp-sinbad", "knownWorldId": "known-world-magic-medieval-adventure-magi-the-labyrinth-of-magic", "name": "Sinbad", "cost": 20, "description": "A charismatic king and adventurer whose influence spans several nations." },
        { "id": "comp-ja'far-magi", "knownWorldId": "known-world-magic-medieval-adventure-magi-the-labyrinth-of-magic", "name": "Ja'far", "cost": 15, "description": "Sinbad's capable adviser, combining political skill with formidable combat ability." },

        { "id": "comp-rand-al-thor", "knownWorldId": "known-world-magic-medieval-adventure-the-wheel-of-time", "name": "Rand al'Thor", "cost": 20, "description": "The Dragon Reborn, whose immense power places the fate of the world on his shoulders." },
        { "id": "comp-mat-cauthon", "knownWorldId": "known-world-magic-medieval-adventure-the-wheel-of-time", "name": "Matrim Cauthon", "cost": 18, "description": "A clever gambler and soldier whose luck and tactical instincts make him a remarkable leader." },
        { "id": "comp-perrin-aybara", "knownWorldId": "known-world-magic-medieval-adventure-the-wheel-of-time", "name": "Perrin Aybara", "cost": 17, "description": "A thoughtful blacksmith with a deep connection to wolves and a growing sense of leadership." },
        { "id": "comp-egwene-alvere", "knownWorldId": "known-world-magic-medieval-adventure-the-wheel-of-time", "name": "Egwene al'Vere", "cost": 18, "description": "A determined young woman who rises through the ranks of the Aes Sedai." },
        { "id": "comp-nynaeve-almeara", "knownWorldId": "known-world-magic-medieval-adventure-the-wheel-of-time", "name": "Nynaeve al'Meara", "cost": 17, "description": "A formidable healer whose stubborn courage and strength in the One Power are legendary." },

        { "id": "comp-eragon", "knownWorldId": "known-world-magic-medieval-adventure-the-inheritance-cycle", "name": "Eragon", "cost": 19, "description": "A young Dragon Rider whose discovery of a dragon egg changes the fate of Alagaësia." },
        { "id": "comp-saphira", "knownWorldId": "known-world-magic-medieval-adventure-the-inheritance-cycle", "name": "Saphira", "cost": 20, "description": "Eragon's intelligent and fiercely loyal dragon companion." },
        { "id": "comp-arya-dragon", "knownWorldId": "known-world-magic-medieval-adventure-the-inheritance-cycle", "name": "Arya", "cost": 17, "description": "An elven warrior and diplomat skilled in magic and swordsmanship." },
        { "id": "comp-brom", "knownWorldId": "known-world-magic-medieval-adventure-the-inheritance-cycle", "name": "Brom", "cost": 18, "description": "A mysterious storyteller who trains Eragon in the ways of the Dragon Riders." },
        { "id": "comp-murtagh", "knownWorldId": "known-world-magic-medieval-adventure-the-inheritance-cycle", "name": "Murtagh", "cost": 16, "description": "A skilled swordsman whose complicated heritage shapes his loyalties." },

        { "id": "comp-crookaker", "knownWorldId": "known-world-magic-medieval-dangerous-the-black-company", "name": "Croaker", "cost": 18, "description": "The Company's physician and annalist, recording the mercenaries' grim campaigns." },
        { "id": "comp-silent-black-company", "knownWorldId": "known-world-magic-medieval-dangerous-the-black-company", "name": "Silent", "cost": 14, "description": "A quiet sorcerer whose magical abilities make him a valuable Company member." },
        { "id": "comp-one-eye", "knownWorldId": "known-world-magic-medieval-dangerous-the-black-company", "name": "One-Eye", "cost": 15, "description": "A cantankerous wizard whose magical rivalry with Silent is a constant source of tension." },
        { "id": "comp-taken-soulcatcher", "knownWorldId": "known-world-magic-medieval-dangerous-the-black-company", "name": "Soulcatcher", "cost": 19, "description": "One of the Taken, a powerful sorcerer whose identity and motives remain elusive." },
        { "id": "comp-lady-black-company", "knownWorldId": "known-world-magic-medieval-dangerous-the-black-company", "name": "The Lady", "cost": 20, "description": "A formidable sorceress whose power shapes the Company's dangerous political world." },

        { "id": "comp-ganoes-paran", "knownWorldId": "known-world-magic-medieval-dangerous-malazan-book-of", "name": "Ganoes Paran", "cost": 18, "description": "A soldier whose fate becomes entangled with gods, ascendants, and the Malazan Empire." },
        { "id": "comp-quick-ben", "knownWorldId": "known-world-magic-medieval-dangerous-malazan-book-of", "name": "Quick Ben", "cost": 19, "description": "A resourceful mage whose many magical talents conceal a complicated past." },
        { "id": "comp-kruppe", "knownWorldId": "known-world-magic-medieval-dangerous-malazan-book-of", "name": "Kruppe", "cost": 16, "description": "An eccentric and seemingly harmless figure with extraordinary insight and influence." },
        { "id": "comp-icarium", "knownWorldId": "known-world-magic-medieval-dangerous-malazan-book-of", "name": "Icarium", "cost": 20, "description": "A powerful wanderer whose destructive potential is matched by his search for understanding." },
        { "id": "comp-karsa-orlong", "knownWorldId": "known-world-magic-medieval-dangerous-malazan-book-of", "name": "Karsa Orlong", "cost": 19, "description": "A formidable Teblor warrior whose journey challenges his inherited beliefs." },

        { "id": "comp-rin", "knownWorldId": "known-world-magic-medieval-dystopian-the-poppy-war-a", "name": "Fang Runin", "cost": 19, "description": "A determined war orphan whose shamanic powers draw her into the center of imperial conflict." },
        { "id": "comp-jiang", "knownWorldId": "known-world-magic-medieval-dystopian-the-poppy-war-a", "name": "Jiang Ziya", "cost": 17, "description": "A mysterious mentor who teaches Rin about the gods and the power of shamanism." },
        { "id": "comp-nezha", "knownWorldId": "known-world-magic-medieval-dystopian-the-poppy-war-a", "name": "Nezha", "cost": 16, "description": "A gifted military student whose rivalry and loyalties become increasingly complicated." },
        { "id": "comp-kitay", "knownWorldId": "known-world-magic-medieval-dystopian-the-poppy-war-a", "name": "Kitay", "cost": 15, "description": "Rin's intelligent and loyal friend, skilled in strategy and scholarship." },
        { "id": "comp-altan-trengsin", "knownWorldId": "known-world-magic-medieval-dystopian-the-poppy-war-a", "name": "Altan Trengsin", "cost": 18, "description": "A powerful Speerly commander whose past and ambitions deeply affect Rin." },

        { "id": "comp-logen-ninefingers", "knownWorldId": "known-world-magic-medieval-dystopian-the-first-law", "name": "Logen Ninefingers", "cost": 19, "description": "A notorious Northman trying to escape his violent reputation." },
        { "id": "comp-jezal-dan-luthar", "knownWorldId": "known-world-magic-medieval-dystopian-the-first-law", "name": "Jezal dan Luthar", "cost": 16, "description": "A vain young noble whose ambitions are tested by war and political intrigue." },
        { "id": "comp-glokta", "knownWorldId": "known-world-magic-medieval-dystopian-the-first-law", "name": "Sand dan Glokta", "cost": 18, "description": "A crippled former soldier turned inquisitor, skilled at uncovering secrets through ruthless methods." },
        { "id": "comp-bayaz", "knownWorldId": "known-world-magic-medieval-dystopian-the-first-law", "name": "Bayaz", "cost": 20, "description": "A powerful First of the Magi whose influence reaches into the foundations of the Union." },
        { "id": "comp-ferro-malice", "knownWorldId": "known-world-magic-medieval-dystopian-the-first-law", "name": "Ferro Maljinn", "cost": 17, "description": "A fierce fugitive driven by vengeance and distrust of those who wield power." },

        { "id": "comp-essun", "knownWorldId": "known-world-magic-medieval-dystopian-the-broken-earth", "name": "Essun", "cost": 20, "description": "A powerful orogene searching for her daughter in a world repeatedly devastated by catastrophic seasons." },
        { "id": "comp-damaya", "knownWorldId": "known-world-magic-medieval-dystopian-the-broken-earth", "name": "Damaya", "cost": 15, "description": "A young orogene taken to the Fulcrum to be trained and controlled." },
        { "id": "comp-syenite", "knownWorldId": "known-world-magic-medieval-dystopian-the-broken-earth", "name": "Syenite", "cost": 17, "description": "A talented orogene whose assignments reveal the cruelty of the established order." },
        { "id": "comp-alabaster", "knownWorldId": "known-world-magic-medieval-dystopian-the-broken-earth", "name": "Alabaster", "cost": 19, "description": "An exceptionally powerful orogene who understands the world's deeper geological secrets." },
        { "id": "comp-hoa", "knownWorldId": "known-world-magic-medieval-dystopian-the-broken-earth", "name": "Hoa", "cost": 16, "description": "A mysterious companion whose knowledge and unusual nature connect to the world's ancient history." },

        { "id": "comp-wil-ohmsford", "knownWorldId": "known-world-magic-medieval-collapse-the-shannara-chronicles", "name": "Wil Ohmsford", "cost": 18, "description": "A young healer and descendant of the Shannara line who discovers the power of the Elfstones." },
        { "id": "comp-amberle-eles sedil", "knownWorldId": "known-world-magic-medieval-collapse-the-shannara-chronicles", "name": "Amberle Elessedil", "cost": 17, "description": "An Elven princess chosen for a dangerous mission to protect the Ellcrys." },
        { "id": "comp-eri tr ea", "knownWorldId": "known-world-magic-medieval-collapse-the-shannara-chronicles", "name": "Eretria", "cost": 16, "description": "A resourceful Rover whose independence and survival skills make her a formidable ally." },
        { "id": "comp-allanon", "knownWorldId": "known-world-magic-medieval-collapse-the-shannara-chronicles", "name": "Allanon", "cost": 19, "description": "An ancient Druid guiding the younger generation against the forces threatening the Four Lands." },
        { "id": "comp-ander-eles sedil", "knownWorldId": "known-world-magic-medieval-collapse-the-shannara-chronicles", "name": "Ander Elessedil", "cost": 15, "description": "An Elven prince who must assume leadership when his kingdom faces catastrophe." },

        { "id": "comp-elric-melnibone", "knownWorldId": "known-world-magic-medieval-collapse-the-elric-saga", "name": "Elric of Melniboné", "cost": 20, "description": "An albino emperor and sorcerer whose bond with the sword Stormbringer carries terrible consequences." },
        { "id": "comp-moorcock-cymoril", "knownWorldId": "known-world-magic-medieval-collapse-the-elric-saga", "name": "Cymoril", "cost": 14, "description": "Elric's beloved, whose fate is entwined with the politics and sorcery of Melniboné." },
        { "id": "comp-moondog", "knownWorldId": "known-world-magic-medieval-collapse-the-elric-saga", "name": "Moonglum", "cost": 16, "description": "Elric's loyal companion, offering friendship and practical judgment on their journeys." },
        { "id": "comp-yyrkoon", "knownWorldId": "known-world-magic-medieval-collapse-the-elric-saga", "name": "Yyrkoon", "cost": 17, "description": "Elric's ambitious cousin, determined to claim the throne of Melniboné." },
        { "id": "comp-stormbringer", "knownWorldId": "known-world-magic-medieval-collapse-the-elric-saga", "name": "Stormbringer", "cost": 19, "description": "A sentient black sword that grants Elric power while feeding on souls." },

        { "id": "comp-celia-bowen", "knownWorldId": "known-world-magic-industrial-slice-the-night-circus", "name": "Celia Bowen", "cost": 19, "description": "A gifted illusionist whose magical performances become central to the circus's competition." },
        { "id": "comp-marco-alisdair", "knownWorldId": "known-world-magic-industrial-slice-the-night-circus", "name": "Marco Alisdair", "cost": 18, "description": "A magician whose intricate enchantments shape the circus's extraordinary attractions." },
        { "id": "comp-chandresh-lefevre", "knownWorldId": "known-world-magic-industrial-slice-the-night-circus", "name": "Chandresh Lefèvre", "cost": 15, "description": "The flamboyant impresario who creates and oversees the mysterious Night Circus." },
        { "id": "comp-poppet", "knownWorldId": "known-world-magic-industrial-slice-the-night-circus", "name": "Poppet", "cost": 14, "description": "A red-haired performer born into the circus, gifted with visions of the future." },
        { "id": "comp-widget", "knownWorldId": "known-world-magic-industrial-slice-the-night-circus", "name": "Widget", "cost": 14, "description": "Poppet's twin brother, whose ability to see the past makes him an unusual storyteller." },

        { "id": "comp-chava", "knownWorldId": "known-world-magic-industrial-slice-the-golem-and-the-jinni", "name": "Chava", "cost": 18, "description": "A golem newly arrived in New York, learning to navigate human society and emotion." },
        { "id": "comp-ahmed", "knownWorldId": "known-world-magic-industrial-slice-the-golem-and-the-jinni", "name": "Ahmad", "cost": 18, "description": "A jinni freed from captivity, struggling to adapt to life in a human city." },
        { "id": "comp-michael-levy", "knownWorldId": "known-world-magic-industrial-slice-the-golem-and-the-jinni", "name": "Michael Levy", "cost": 13, "description": "A baker whose kindness helps Chava find a place in the immigrant community." },
        { "id": "comp-sophia-winston", "knownWorldId": "known-world-magic-industrial-slice-the-golem-and-the-jinni", "name": "Sophia Winston", "cost": 14, "description": "A young woman whose encounter with Ahmad connects her to the supernatural world." },
        { "id": "comp-dunya", "knownWorldId": "known-world-magic-industrial-slice-the-golem-and-the-jinni", "name": "Dunya", "cost": 15, "description": "A jinni whose history and powers are tied to Ahmad's distant past." },

        { "id": "comp-tip-oz", "knownWorldId": "known-world-magic-industrial-slice-the-marvelous-land-of-oz", "name": "Tip", "cost": 16, "description": "A clever young traveler whose escape from a strict guardian sets the adventure in motion." },
        { "id": "comp-jack-pumpkinhead", "knownWorldId": "known-world-magic-industrial-slice-the-marvelous-land-of-oz", "name": "Jack Pumpkinhead", "cost": 13, "description": "A friendly artificial being with a pumpkin for a head and a gentle disposition." },
        { "id": "comp-woot-the-wanderer", "knownWorldId": "known-world-magic-industrial-slice-the-marvelous-land-of-oz", "name": "Woot the Wanderer", "cost": 12, "description": "A curious traveler who becomes involved in the changing politics of Oz." },
        { "id": "comp-general-jinjur", "knownWorldId": "known-world-magic-industrial-slice-the-marvelous-land-of-oz", "name": "General Jinjur", "cost": 15, "description": "The leader of a rebellion seeking to overthrow Oz's established rulers." },
        { "id": "comp-princess-ozma", "knownWorldId": "known-world-magic-industrial-slice-the-marvelous-land-of-oz", "name": "Princess Ozma", "cost": 18, "description": "The rightful ruler of Oz, whose return restores order and legitimacy to the kingdom." },

        { "id": "comp-noe-archiviste", "knownWorldId": "known-world-magic-industrial-adventure-the-case-study-of-vanitas", "name": "Noé Archiviste", "cost": 17, "description": "A vampire searching for the truth behind the Book of Vanitas and the curse of his kind." },
        { "id": "comp-vanitas", "knownWorldId": "known-world-magic-industrial-adventure-the-case-study-of-vanitas", "name": "Vanitas", "cost": 19, "description": "A human doctor who uses a mysterious grimoire to treat cursed vampires." },
        { "id": "comp-jeanne-vanitas", "knownWorldId": "known-world-magic-industrial-adventure-the-case-study-of-vanitas", "name": "Jeanne", "cost": 17, "description": "A powerful vampire known as the Hellfire Witch, struggling between duty and affection." },
        { "id": "comp-dominique-de-sade", "knownWorldId": "known-world-magic-industrial-adventure-the-case-study-of-vanitas", "name": "Dominique de Sade", "cost": 15, "description": "A confident vampire noblewoman and Noé's close friend." },
        { "id": "comp-luca-oriflamme", "knownWorldId": "known-world-magic-industrial-adventure-the-case-study-of-vanitas", "name": "Luca Oriflamme", "cost": 14, "description": "A young vampire noble seeking to protect his family and uncover the source of a curse." },

        { "id": "comp-william-james-moriarty", "knownWorldId": "known-world-magic-industrial-adventure-moriarty-the-patriot", "name": "William James Moriarty", "cost": 20, "description": "A brilliant strategist seeking to dismantle Britain's rigid class system through calculated crime." },
        { "id": "comp-albert-moriarty", "knownWorldId": "known-world-magic-industrial-adventure-moriarty-the-patriot", "name": "Albert James Moriarty", "cost": 16, "description": "A nobleman who supports William's plan to challenge the aristocratic establishment." },
        { "id": "comp-louis-moriarty", "knownWorldId": "known-world-magic-industrial-adventure-moriarty-the-patriot", "name": "Louis James Moriarty", "cost": 15, "description": "William's devoted younger brother and an important member of his secret organization." },
        { "id": "comp-sherlock-holmes-moriarty", "knownWorldId": "known-world-magic-industrial-adventure-moriarty-the-patriot", "name": "Sherlock Holmes", "cost": 19, "description": "An extraordinary detective whose curiosity brings him into conflict with Moriarty." },
        { "id": "comp-john-watson-moriarty", "knownWorldId": "known-world-magic-industrial-adventure-moriarty-the-patriot", "name": "John H. Watson", "cost": 14, "description": "A former military doctor and Sherlock's loyal companion." },

        { "id": "comp-philo-strand", "knownWorldId": "known-world-magic-industrial-adventure-carnival-row-an", "name": "Philo", "cost": 18, "description": "A half-fae detective investigating murders amid growing prejudice and political tension." },
        { "id": "comp-vignette-stonemoss", "knownWorldId": "known-world-magic-industrial-adventure-carnival-row-an", "name": "Vignette Stonemoss", "cost": 17, "description": "A fierce faerie refugee who fights for the survival and dignity of her people." },
        { "id": "comp-imogen-spurnrose", "knownWorldId": "known-world-magic-industrial-adventure-carnival-row-an", "name": "Imogen Spurnrose", "cost": 15, "description": "A society woman whose relationship with an unusual neighbor challenges her assumptions." },
        { "id": "comp-agreus-astrayon", "knownWorldId": "known-world-magic-industrial-adventure-carnival-row-an", "name": "Agreus Astrayon", "cost": 16, "description": "A wealthy faun who confronts the rigid class boundaries of Burgue society." },
        { "id": "comp-tourmaline-larou", "knownWorldId": "known-world-magic-industrial-adventure-carnival-row-an", "name": "Tourmaline Larou", "cost": 13, "description": "A faerie poet and close friend of Vignette, navigating life in a hostile city." },

        { "id": "comp-vi", "knownWorldId": "known-world-magic-industrial-dangerous-arcane", "name": "Vi", "cost": 19, "description": "A tough fighter from Zaun whose loyalty to her sister drives her through Piltover's conflicts." },
        { "id": "comp-jinx", "knownWorldId": "known-world-magic-industrial-dangerous-arcane", "name": "Jinx", "cost": 20, "description": "An unpredictable inventor and marksman whose fractured past shapes her destructive choices." },
        { "id": "comp-caitlyn-kiramman", "knownWorldId": "known-world-magic-industrial-dangerous-arcane", "name": "Caitlyn Kiramman", "cost": 17, "description": "An idealistic enforcer determined to uncover corruption and protect the vulnerable." },
        { "id": "comp-jayce-talis", "knownWorldId": "known-world-magic-industrial-dangerous-arcane", "name": "Jayce Talis", "cost": 17, "description": "An inventor and politician whose work with Hextech transforms Piltover." },
        { "id": "comp-viktor-arcane", "knownWorldId": "known-world-magic-industrial-dangerous-arcane", "name": "Viktor", "cost": 18, "description": "A brilliant scientist seeking technological solutions to human weakness and suffering." },

        { "id": "comp-grayson-order-1886", "knownWorldId": "known-world-magic-industrial-dangerous-the-order-1886", "name": "Lady Igraine", "cost": 16, "description": "A skilled Knight of the Order who fights supernatural threats in Victorian London." },
        { "id": "comp-galahad", "knownWorldId": "known-world-magic-industrial-dangerous-the-order-1886", "name": "Sir Galahad", "cost": 19, "description": "A veteran Knight whose experience and judgment guide the Order through dangerous conspiracies." },
        { "id": "comp-lafayette", "knownWorldId": "known-world-magic-industrial-dangerous-the-order-1886", "name": "Marquis de Lafayette", "cost": 15, "description": "An inventive and resourceful Knight who supports the Order's missions." },
        { "id": "comp-nicola-tesla-order", "knownWorldId": "known-world-magic-industrial-dangerous-the-order-1886", "name": "Nikola Tesla", "cost": 18, "description": "The brilliant inventor responsible for many of the Order's advanced devices." },
        { "id": "comp-lucan", "knownWorldId": "known-world-magic-industrial-dangerous-the-order-1886", "name": "Lucan", "cost": 17, "description": "A Knight whose personal history connects him to the supernatural enemies of the Order." },

        { "id": "comp-isaac-dan-der-grimnebulin", "knownWorldId": "known-world-magic-industrial-dystopian-perdido-street-station", "name": "Isaac Dan der Grimnebulin", "cost": 18, "description": "A scientist whose experiments with crisis energy unleash a dangerous creature." },
        { "id": "comp-lin", "knownWorldId": "known-world-magic-industrial-dystopian-perdido-street-station", "name": "Lin", "cost": 15, "description": "A khepri artist navigating the city's prejudice and underground networks." },
        { "id": "comp-yagharek", "knownWorldId": "known-world-magic-industrial-dystopian-perdido-street-station", "name": "Yagharek", "cost": 16, "description": "A garuda seeking to regain the ability to fly after being punished by his people." },
        { "id": "comp-mr-motte", "knownWorldId": "known-world-magic-industrial-dystopian-perdido-street-station", "name": "Mr. Motley", "cost": 17, "description": "A powerful crime figure whose influence reaches into New Crobuzon's darkest corners." },
        { "id": "comp-bell is-coldwine", "knownWorldId": "known-world-magic-industrial-dystopian-perdido-street-station", "name": "Bellis Coldwine", "cost": 14, "description": "A linguist whose journey takes her far from the city and into a dangerous maritime world." },

        { "id": "comp-bell is-coldwine-scar", "knownWorldId": "known-world-magic-industrial-dystopian-the-scar-a-dangerous", "name": "Bellis Coldwine", "cost": 17, "description": "A linguist caught up in a voyage to the floating city of Armada." },
        { "id": "comp-tanner-sack", "knownWorldId": "known-world-magic-industrial-dystopian-the-scar-a-dangerous", "name": "Tanner Sack", "cost": 15, "description": "A former prisoner whose life changes after joining the people of Armada." },
        { "id": "comp-utchin", "knownWorldId": "known-world-magic-industrial-dystopian-the-scar-a-dangerous", "name": "Uther Doul", "cost": 18, "description": "A formidable fighter and adviser whose skills make him central to Armada's power." },
        { "id": "comp-silas-fennec", "knownWorldId": "known-world-magic-industrial-dystopian-the-scar-a-dangerous", "name": "Silas Fennec", "cost": 14, "description": "A secretive agent whose activities threaten the fragile balance aboard Armada." },
        { "id": "comp-molk", "knownWorldId": "known-world-magic-industrial-dystopian-the-scar-a-dangerous", "name": "The Brucolac", "cost": 16, "description": "A powerful vampire whose influence complicates the politics of the floating city." },

        { "id": "comp-judas-united", "knownWorldId": "known-world-magic-industrial-dystopian-the-iron-council-an", "name": "Judah Low", "cost": 19, "description": "A revolutionary leader whose journey becomes entwined with the struggle for workers' freedom." },
        { "id": "comp-orphan", "knownWorldId": "known-world-magic-industrial-dystopian-the-iron-council-an", "name": "Cutter", "cost": 15, "description": "A committed member of the revolutionary movement, shaped by loyalty and political struggle." },
        { "id": "comp-orsine", "knownWorldId": "known-world-magic-industrial-dystopian-the-iron-council-an", "name": "Ori", "cost": 13, "description": "A young revolutionary whose experiences reveal the costs of resistance." },
        { "id": "comp-spiral-jake", "knownWorldId": "known-world-magic-industrial-dystopian-the-iron-council-an", "name": "Spiral Jacobs", "cost": 14, "description": "A figure associated with the labor movement and the contested future of the Iron Council." },
        { "id": "comp-captain-miller-iron", "knownWorldId": "known-world-magic-industrial-dystopian-the-iron-council-an", "name": "Captain Militant", "cost": 16, "description": "A military figure whose actions intersect with the revolutionary struggle." },

        { "id": "comp-nausicaa", "knownWorldId": "known-world-magic-industrial-collapse-nausica-of-the-valley-of", "name": "Nausicaä", "cost": 20, "description": "A compassionate princess who seeks understanding between humanity and the natural world." },
        { "id": "comp-asbel", "knownWorldId": "known-world-magic-industrial-collapse-nausica-of-the-valley-of", "name": "Asbel", "cost": 16, "description": "A young Pejite prince whose determination is shaped by the destruction of his home." },
        { "id": "comp-yupa", "knownWorldId": "known-world-magic-industrial-collapse-nausica-of-the-valley-of", "name": "Lord Yupa", "cost": 18, "description": "A seasoned swordsman and explorer who investigates the mysteries of the toxic jungle." },
        { "id": "comp-kushana", "knownWorldId": "known-world-magic-industrial-collapse-nausica-of-the-valley-of", "name": "Kushana", "cost": 17, "description": "A formidable Tolmekian commander whose ambitions and convictions drive her military campaigns." },
        { "id": "comp-mito", "knownWorldId": "known-world-magic-industrial-collapse-nausica-of-the-valley-of", "name": "Mito", "cost": 13, "description": "A loyal member of Nausicaä's household guard and a skilled pilot." },

        { "id": "comp-tom-natsworthy", "knownWorldId": "known-world-magic-industrial-collapse-mortal-engines", "name": "Tom Natsworthy", "cost": 17, "description": "A young apprentice historian whose life changes after being thrown out of London." },
        { "id": "comp-hester-shaw", "knownWorldId": "known-world-magic-industrial-collapse-mortal-engines", "name": "Hester Shaw", "cost": 19, "description": "A determined survivor driven by revenge and the search for justice." },
        { "id": "comp-anna-fang", "knownWorldId": "known-world-magic-industrial-collapse-mortal-engines", "name": "Anna Fang", "cost": 18, "description": "An airship captain and resistance leader opposing the predatory traction cities." },
        { "id": "comp-katherine-valentine", "knownWorldId": "known-world-magic-industrial-collapse-mortal-engines", "name": "Katherine Valentine", "cost": 15, "description": "A young Londoner whose discoveries challenge her understanding of her father." },
        { "id": "comp-thaddeus-valentine", "knownWorldId": "known-world-magic-industrial-collapse-mortal-engines", "name": "Thaddeus Valentine", "cost": 16, "description": "A respected historian whose ambition conceals dangerous secrets." },

        { "id": "comp-ashitaka", "knownWorldId": "known-world-magic-industrial-collapse-princess-mononoke-a", "name": "Ashitaka", "cost": 19, "description": "A young prince seeking to understand the conflict between industrial humanity and the forest spirits." },
        { "id": "comp-san", "knownWorldId": "known-world-magic-industrial-collapse-princess-mononoke-a", "name": "San", "cost": 18, "description": "A human raised by wolves who fiercely defends the forest and its inhabitants." },
        { "id": "comp-eboshi", "knownWorldId": "known-world-magic-industrial-collapse-princess-mononoke-a", "name": "Lady Eboshi", "cost": 17, "description": "The determined leader of Irontown, committed to protecting her workers and expanding industry." },
        { "id": "comp-jigo", "knownWorldId": "known-world-magic-industrial-collapse-princess-mononoke-a", "name": "Jigo", "cost": 14, "description": "A cunning agent whose pursuit of the Forest Spirit serves powerful interests." },
        { "id": "comp-moro", "knownWorldId": "known-world-magic-industrial-collapse-princess-mononoke-a", "name": "Moro", "cost": 18, "description": "The ancient wolf goddess who raised San and protects the forest from human expansion." },

        { "id": "comp-luz-noceda", "knownWorldId": "known-world-magic-modern-slice-the-owl-house-a", "name": "Luz Noceda", "cost": 18, "description": "An imaginative human girl who learns magic and finds belonging in the Boiling Isles." },
        { "id": "comp-ed a-clawthorne", "knownWorldId": "known-world-magic-modern-slice-the-owl-house-a", "name": "Eda Clawthorne", "cost": 19, "description": "The rebellious Owl Lady, a powerful witch who teaches Luz to challenge magical conventions." },
        { "id": "comp-king-owl-house", "knownWorldId": "known-world-magic-modern-slice-the-owl-house-a", "name": "King", "cost": 15, "description": "A small creature with grand ambitions who becomes Luz's loyal companion." },
        { "id": "comp-amity-blight", "knownWorldId": "known-world-magic-modern-slice-the-owl-house-a", "name": "Amity Blight", "cost": 16, "description": "A talented young witch who grows beyond her family's expectations." },
        { "id": "comp-willow-park", "knownWorldId": "known-world-magic-modern-slice-the-owl-house-a", "name": "Willow Park", "cost": 14, "description": "A kind and powerful plant witch whose confidence grows through friendship." },

        { "id": "comp-sabrina-spellman", "knownWorldId": "known-world-magic-modern-slice-sabrina", "name": "Sabrina Spellman", "cost": 18, "description": "A teenage witch balancing ordinary school life with her magical heritage." },
        { "id": "comp-hilda-spellman", "knownWorldId": "known-world-magic-modern-slice-sabrina", "name": "Hilda Spellman", "cost": 15, "description": "One of Sabrina's aunts, warm-hearted and skilled in household magic." },
        { "id": "comp-zelda-spellman", "knownWorldId": "known-world-magic-modern-slice-sabrina", "name": "Zelda Spellman", "cost": 16, "description": "Sabrina's strict and knowledgeable aunt, devoted to witchcraft and family." },
        { "id": "comp-harvey-kinkle", "knownWorldId": "known-world-magic-modern-slice-sabrina", "name": "Harvey Kinkle", "cost": 12, "description": "Sabrina's kind-hearted boyfriend, often caught up in supernatural events." },
        { "id": "comp-salem-saberhagen", "knownWorldId": "known-world-magic-modern-slice-sabrina", "name": "Salem Saberhagen", "cost": 14, "description": "A sarcastic talking cat with a magical past and a taste for mischief." },

        { "id": "comp-harry-dresden", "knownWorldId": "known-world-magic-modern-adventure-the-dresden-files", "name": "Harry Dresden", "cost": 20, "description": "Chicago's professional wizard detective, investigating supernatural crimes and threats." },
        { "id": "comp-karrin-murphy", "knownWorldId": "known-world-magic-modern-adventure-the-dresden-files", "name": "Karrin Murphy", "cost": 17, "description": "A determined police officer who works alongside Dresden despite the dangers." },
        { "id": "comp-bob-skull", "knownWorldId": "known-world-magic-modern-adventure-the-dresden-files", "name": "Bob the Skull", "cost": 15, "description": "A spirit of intellect whose magical knowledge and dry humor assist Dresden." },
        { "id": "comp-michael-carpenter", "knownWorldId": "known-world-magic-modern-adventure-the-dresden-files", "name": "Michael Carpenter", "cost": 18, "description": "A Knight of the Cross whose faith and courage make him a powerful ally." },
        { "id": "comp-molly-carpenter", "knownWorldId": "known-world-magic-modern-adventure-the-dresden-files", "name": "Molly Carpenter", "cost": 16, "description": "A gifted practitioner of magic whose life becomes closely tied to Dresden's." },

        { "id": "comp-mildred-hubble", "knownWorldId": "known-world-magic-modern-adventure-the-worst-witch", "name": "Mildred Hubble", "cost": 17, "description": "An accident-prone young witch whose determination often outweighs her lack of confidence." },
        { "id": "comp-maud-spellbody", "knownWorldId": "known-world-magic-modern-adventure-the-worst-witch", "name": "Maud Spellbody", "cost": 14, "description": "Mildred's loyal friend, practical and supportive through magical mishaps." },
        { "id": "comp-enid-nightshade", "knownWorldId": "known-world-magic-modern-adventure-the-worst-witch", "name": "Enid Nightshade", "cost": 14, "description": "A lively student whose friendship helps Mildred find her place at the academy." },
        { "id": "comp-miss-cackle", "knownWorldId": "known-world-magic-modern-adventure-the-worst-witch", "name": "Miss Cackle", "cost": 16, "description": "The kind headmistress of Cackle's Academy, guiding her students with patience." },
        { "id": "comp-miss-hardbroom", "knownWorldId": "known-world-magic-modern-adventure-the-worst-witch", "name": "Miss Hardbroom", "cost": 15, "description": "A strict potions teacher whose high standards challenge the young witches." },
                {
            "id": "comp-known-world-mythos-medieval-adventure-fate-grand-order-mash-kyrielight",
            "knownWorldId": "known-world-mythos-medieval-adventure-fate-grand-order",
            "name": "Mash Kyrielight",
            "cost": 16,
            "description": "A devoted Demi-Servant fused with Sir Galahad, wielding a massive round-table shield capable of blocking world-ending Noble Phantasms."
        },
        {
            "id": "comp-known-world-mythos-medieval-adventure-fate-grand-order-artoria-pendragon",
            "knownWorldId": "known-world-mythos-medieval-adventure-fate-grand-order",
            "name": "Artoria Pendragon",
            "cost": 19,
            "description": "The King of Knights summoned as a top-tier Saber Servant, wielding Excalibur and unmatched instincts in battle."
        },
        {
            "id": "comp-known-world-mythos-medieval-adventure-fate-grand-order-gilgamesh",
            "knownWorldId": "known-world-mythos-medieval-adventure-fate-grand-order",
            "name": "Gilgamesh",
            "cost": 20,
            "description": "The ancient King of Heroes, commanding the Gate of Babylon's endless treasury of divine prototypes and overwhelming arrogance."
        },
        {
            "id": "comp-known-world-mythos-medieval-adventure-fate-grand-order-scathach",
            "knownWorldId": "known-world-mythos-medieval-adventure-fate-grand-order",
            "name": "Scáthach",
            "cost": 19,
            "description": "The immortal Queen of the Land of Shadows, a peerless spear master and rune mage who trained heroes like Cú Chulainn."
        },
        {
            "id": "comp-known-world-mythos-medieval-adventure-fate-grand-order-leonardo-da-vinci",
            "knownWorldId": "known-world-mythos-medieval-adventure-fate-grand-order",
            "name": "Leonardo da Vinci",
            "cost": 15,
            "description": "A universal genius Servant whose inventions, Spirit Origin engineering, and strategic support keep Chaldea's expeditions running."
        },

        {
            "id": "comp-known-world-magic-modern-dangerous-fate-stay-night-shirou-emiya",
            "knownWorldId": "known-world-magic-modern-dangerous-fate-stay-night",
            "name": "Shirou Emiya",
            "cost": 14,
            "description": "A stubborn mage specializing in Tracing and Projection magic, capable of replicating legendary weapons and deploying Unlimited Blade Works."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-fate-stay-night-rin-tohsaka",
            "knownWorldId": "known-world-magic-modern-dangerous-fate-stay-night",
            "name": "Rin Tohsaka",
            "cost": 15,
            "description": "An elite modern magus wielding jewel magecraft, sharp tactical judgment, and deep knowledge of Holy Grail War politics."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-fate-stay-night-saber",
            "knownWorldId": "known-world-magic-modern-dangerous-fate-stay-night",
            "name": "Saber (Artoria Pendragon)",
            "cost": 19,
            "description": "An honorable Saber-class Servant possessing immense magic resistance, Invisible Air, and the holy sword Excalibur."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-fate-stay-night-archer",
            "knownWorldId": "known-world-magic-modern-dangerous-fate-stay-night",
            "name": "Archer (EMIYA)",
            "cost": 18,
            "description": "A pragmatic Counter Guardian skilled in sniping, dual-blade close combat, and projecting countless Noble Phantasms."
        },
        {
            "id": "comp-known-world-magic-modern-dangerous-fate-stay-night-illyasviel-von-einzbern",
            "knownWorldId": "known-world-magic-modern-dangerous-fate-stay-night",
            "name": "Illyasviel von Einzbern",
            "cost": 17,
            "description": "An Einzbern homunculus master with immense magical circuits, wire-bird familiars, and control over the berserk Hercules."
        },

        {
            "id": "comp-known-world-normal-modern-slice-classroom-of-the-elite-kiyotaka-ayanokoji",
            "knownWorldId": "known-world-normal-modern-slice-classroom-of-the-elite",
            "name": "Kiyotaka Ayanokoji",
            "cost": 17,
            "description": "A White Room masterpiece concealing peak physical conditioning, ruthless psychological manipulation, and genius-level intellect behind a quiet demeanor."
        },
        {
            "id": "comp-known-world-normal-modern-slice-classroom-of-the-elite-suzune-horikita",
            "knownWorldId": "known-world-normal-modern-slice-classroom-of-the-elite",
            "name": "Suzune Horikita",
            "cost": 11,
            "description": "A disciplined, academically top-tier student and martial artist who gradually grows into a capable class leader."
        },
        {
            "id": "comp-known-world-normal-modern-slice-classroom-of-the-elite-kei-karuizawa",
            "knownWorldId": "known-world-normal-modern-slice-classroom-of-the-elite",
            "name": "Kei Karuizawa",
            "cost": 9,
            "description": "An observant social connector whose influence over class hierarchies and covert information-gathering make her a valuable ally."
        },
        {
            "id": "comp-known-world-normal-modern-slice-classroom-of-the-elite-arisu-sakayanagi",
            "knownWorldId": "known-world-normal-modern-slice-classroom-of-the-elite",
            "name": "Arisu Sakayanagi",
            "cost": 14,
            "description": "The brilliant, calculating leader of Class A whose strategic foresight and political command rival Ayanokoji."
        },
        {
            "id": "comp-known-world-normal-modern-slice-classroom-of-the-elite-honami-ichinose",
            "knownWorldId": "known-world-normal-modern-slice-classroom-of-the-elite",
            "name": "Honami Ichinose",
            "cost": 10,
            "description": "A charismatic, deeply trusted class leader skilled at diplomacy, resource pooling, and uniting large groups."
        },

        {
            "id": "comp-known-world-normal-modern-slice-oregairu-hachiman-hikigaya",
            "knownWorldId": "known-world-normal-modern-slice-oregairu",
            "name": "Hachiman Hikigaya",
            "cost": 9,
            "description": "A cynical, hyper-observant loner whose sharp reading of social dynamics solves interpersonal problems—even at his own expense."
        },
        {
            "id": "comp-known-world-normal-modern-slice-oregairu-yukino-yukinoshita",
            "knownWorldId": "known-world-normal-modern-slice-oregairu",
            "name": "Yukino Yukinoshita",
            "cost": 10,
            "description": "The sharp-tongued, multi-talented Service Club president whose intelligence, composure, and honesty anchor the group."
        },
        {
            "id": "comp-known-world-normal-modern-slice-oregairu-yui-yuigahama",
            "knownWorldId": "known-world-normal-modern-slice-oregairu",
            "name": "Yui Yuigahama",
            "cost": 7,
            "description": "A warm, emotionally perceptive student whose social intuition helps bridge communication gaps."
        },
        {
            "id": "comp-known-world-normal-modern-slice-oregairu-iroha-isshiki",
            "knownWorldId": "known-world-normal-modern-slice-oregairu",
            "name": "Iroha Isshiki",
            "cost": 7,
            "description": "A cunning student council president skilled at delegation, charm, and navigating school politics."
        },
        {
            "id": "comp-known-world-normal-modern-slice-oregairu-shizuka-hiratsuka",
            "knownWorldId": "known-world-normal-modern-slice-oregairu",
            "name": "Shizuka Hiratsuka",
            "cost": 10,
            "description": "A perceptive teacher and martial artist whose mentorship and direct advice keep students on the right path."
        },

        {
            "id": "comp-known-world-normal-modern-slice-hayate-the-combat-butler-hayate-ayasaki",
            "knownWorldId": "known-world-normal-modern-slice-hayate-the-combat-butler",
            "name": "Hayate Ayasaki",
            "cost": 17,
            "description": "An absurdly resilient combat butler capable of superhuman speed, domestic perfection, and cutting through massive threats despite endless misfortune."
        },
        {
            "id": "comp-known-world-normal-modern-slice-hayate-the-combat-butler-nagi-sanzenin",
            "knownWorldId": "known-world-normal-modern-slice-hayate-the-combat-butler",
            "name": "Nagi Sanzenin",
            "cost": 11,
            "description": "A billionaire heiress whose vast financial resources, eccentric logic, and unexpected loyalty fund the household's adventures."
        },
        {
            "id": "comp-known-world-normal-modern-slice-hayate-the-combat-butler-maria",
            "knownWorldId": "known-world-normal-modern-slice-hayate-the-combat-butler",
            "name": "Maria",
            "cost": 14,
            "description": "A poised, multi-talented maid whose calm authority, intellect, and hidden combat prowess keep the mansion running smoothly."
        },
        {
            "id": "comp-known-world-normal-modern-slice-hayate-the-combat-butler-hinagiku-katsura",
            "knownWorldId": "known-world-normal-modern-slice-hayate-the-combat-butler",
            "name": "Hinagiku Katsura",
            "cost": 15,
            "description": "Hakuou Academy's disciplined student council president and wooden-sword prodigy with strong leadership and combat instincts."
        },
        {
            "id": "comp-known-world-normal-modern-slice-hayate-the-combat-butler-athena-tennousu",
            "knownWorldId": "known-world-normal-modern-slice-hayate-the-combat-butler",
            "name": "Athena Tennousu",
            "cost": 16,
            "description": "Hayate's childhood mentor and an accomplished martial artist with deep ties to the Royal Garden's supernatural mysteries."
        },
        {
            "id": "comp-known-world-game-medieval-adventure-minecraft-steve",
            "knownWorldId": "known-world-game-medieval-adventure-minecraft",
            "name": "Steve",
            "cost": 16,
            "description": "A tireless builder, miner, and warrior who can carry tons of blocks in his pockets, craft gear from scratch, and slay dragons."
        },
        {
            "id": "comp-known-world-game-medieval-adventure-minecraft-alex",
            "knownWorldId": "known-world-game-medieval-adventure-minecraft",
            "name": "Alex",
            "cost": 16,
            "description": "An agile survivalist, redstone tinkerer, and explorer skilled with bows, elytra flight, and resource gathering."
        },
        {
            "id": "comp-known-world-game-medieval-adventure-minecraft-iron-golem",
            "knownWorldId": "known-world-game-medieval-adventure-minecraft",
            "name": "Iron Golem",
            "cost": 13,
            "description": "A towering, tireless construct whose immense durability and knockback strikes protect settlements from hostile mobs."
        },
        {
            "id": "comp-known-world-game-medieval-adventure-minecraft-master-villager",
            "knownWorldId": "known-world-game-medieval-adventure-minecraft",
            "name": "Master Librarian Villager",
            "cost": 8,
            "description": "A resourceful trader who supplies enchanted books, emeralds, and reliable village infrastructure."
        },
        {
            "id": "comp-known-world-game-medieval-adventure-minecraft-tamed-wolf",
            "knownWorldId": "known-world-game-medieval-adventure-minecraft",
            "name": "Armored Wolf",
            "cost": 7,
            "description": "A fiercely loyal canine companion outfitted in wolf armor that relentlessly attacks anything threatening its owner."
        },
        {
            "id": "comp-known-world-super-near-future-dangerous-zenless-zone-zero-belle",
            "knownWorldId": "known-world-super-near-future-dangerous-zenless-zone-zero",
            "name": "Belle (Phaethon)",
            "cost": 12,
            "description": "Half of the legendary Proxy duo Phaethon, able to remotely pilot Eous inside Hollows for real-time navigation and tactical support."
        },
        {
            "id": "comp-known-world-super-near-future-dangerous-zenless-zone-zero-wise",
            "knownWorldId": "known-world-super-near-future-dangerous-zenless-zone-zero",
            "name": "Wise (Phaethon)",
            "cost": 12,
            "description": "A calm, analytical Proxy and video-store manager whose Hollow Carrot calculations and network connections keep Raiders alive."
        },
        {
            "id": "comp-known-world-super-near-future-dangerous-zenless-zone-zero-anby-demara",
            "knownWorldId": "known-world-super-near-future-dangerous-zenless-zone-zero",
            "name": "Anby Demara",
            "cost": 15,
            "description": "A composed Cunning Hares operative with mysterious military training and lightning-fast electric swordplay."
        },
        {
            "id": "comp-known-world-super-near-future-dangerous-zenless-zone-zero-billy-kid",
            "knownWorldId": "known-world-super-near-future-dangerous-zenless-zone-zero",
            "name": "Billy Kid",
            "cost": 14,
            "description": "An energetic cyborg gunslinger whose flashy Starlight Knight antics conceal lethal dual-revolver marksmanship."
        },
        {
            "id": "comp-known-world-super-near-future-dangerous-zenless-zone-zero-hoshimi-miyabi",
            "knownWorldId": "known-world-super-near-future-dangerous-zenless-zone-zero",
            "name": "Hoshimi Miyabi",
            "cost": 19,
            "description": "The youngest Void Hunter and chief of Section 6, wielding frost-flame swordsmanship capable of cleaving through massive Ethereals."
        },
        {
            "id": "comp-known-world-super-near-future-collapse-honkai-impact-3rd-kiana-kaslana",
            "knownWorldId": "known-world-super-near-future-collapse-honkai-impact-3rd",
            "name": "Kiana Kaslana",
            "cost": 20,
            "description": "The Herrscher of Finality and courageous Valkyrie who commands void, flame, and origin powers to protect humanity."
        },
        {
            "id": "comp-known-world-super-near-future-collapse-honkai-impact-3rd-raiden-mei",
            "knownWorldId": "known-world-super-near-future-collapse-honkai-impact-3rd",
            "name": "Raiden Mei",
            "cost": 19,
            "description": "The Herrscher of Origin and Thunder, combining master katana technique with devastating electromagnetic power."
        },
        {
            "id": "comp-known-world-super-near-future-collapse-honkai-impact-3rd-bronya-zaychik",
            "knownWorldId": "known-world-super-near-future-collapse-honkai-impact-3rd",
            "name": "Bronya Zaychik",
            "cost": 19,
            "description": "The Herrscher of Truth and master strategist capable of reconstructing any weapon or technology humanity can comprehend."
        },
        {
            "id": "comp-known-world-super-near-future-collapse-honkai-impact-3rd-fu-hua",
            "knownWorldId": "known-world-super-near-future-collapse-honkai-impact-3rd",
            "name": "Fu Hua",
            "cost": 19,
            "description": "An immortal Previous Era warrior and martial master of Mount Taixuan who guards Shenzhou across millennia."
        },
        {
            "id": "comp-known-world-super-near-future-collapse-honkai-impact-3rd-theresa-apocalypse",
            "knownWorldId": "known-world-super-near-future-collapse-honkai-impact-3rd",
            "name": "Theresa Apocalypse",
            "cost": 17,
            "description": "Principal of St. Freya and wielder of the Divine Key Oath of Judah, combining fierce loyalty with formidable Honkai-sealing chains."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-genshin-impact-aether-lumine",
            "knownWorldId": "known-world-magic-medieval-adventure-genshin-impact",
            "name": "The Traveler (Aether / Lumine)",
            "cost": 18,
            "description": "A world-hopping Outlander capable of resonating with all seven elements without a Vision and purifying abyssal corruption."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-genshin-impact-paimon",
            "knownWorldId": "known-world-magic-medieval-adventure-genshin-impact",
            "name": "Paimon",
            "cost": 7,
            "description": "A floating, energetic travel guide with local knowledge of Teyvat's customs, food, and adventurers' guilds."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-genshin-impact-zhongli",
            "knownWorldId": "known-world-magic-medieval-adventure-genshin-impact",
            "name": "Zhongli",
            "cost": 20,
            "description": "A composed Liyue consultant and the retired Geo Archon Rex Lapis, wielding unbreakable shields, meteor strikes, and millennia of wisdom."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-genshin-impact-raiden-shogun",
            "knownWorldId": "known-world-magic-medieval-adventure-genshin-impact",
            "name": "Raiden Shogun (Ei)",
            "cost": 20,
            "description": "The Electro Archon of Inazuma, a peerless martial artist whose Musou no Hitotachi blade can cleave islands in two."
        },
        {
            "id": "comp-known-world-magic-medieval-adventure-genshin-impact-furina",
            "knownWorldId": "known-world-magic-medieval-adventure-genshin-impact",
            "name": "Furina",
            "cost": 14,
            "description": "Fontaine's theatrical superstar and former Hydro Archon figurehead, supported by her Salon Solitaire water summons and keen dramatic intuition."
        },
        {
            "id": "comp-known-world-super-far-future-adventure-honkai-star-rail-trailblazer",
            "knownWorldId": "known-world-super-far-future-adventure-honkai-star-rail",
            "name": "The Trailblazer (Caelus / Stelle)",
            "cost": 18,
            "description": "An Astral Express Nameless housing a Stellaron within their body, able to walk multiple Aeon Paths in battle."
        },
        {
            "id": "comp-known-world-super-far-future-adventure-honkai-star-rail-march-7th",
            "knownWorldId": "known-world-super-far-future-adventure-honkai-star-rail",
            "name": "March 7th",
            "cost": 14,
            "description": "An enthusiastic Astral Express companion skilled with Six-Phased Ice archery and Xianzhou swordplay."
        },
        {
            "id": "comp-known-world-super-far-future-adventure-honkai-star-rail-dan-heng",
            "knownWorldId": "known-world-super-far-future-adventure-honkai-star-rail",
            "name": "Dan Heng",
            "cost": 18,
            "description": "The Astral Express's calm archivist and spearman, hiding the Vidyadhara High Elder power of Imbibitor Lunae."
        },
        {
            "id": "comp-known-world-super-far-future-adventure-honkai-star-rail-himeko",
            "knownWorldId": "known-world-super-far-future-adventure-honkai-star-rail",
            "name": "Himeko",
            "cost": 16,
            "description": "The resourceful navigator who repaired the Astral Express, commanding orbital laser drones and steady leadership."
        },
        {
            "id": "comp-known-world-super-far-future-adventure-honkai-star-rail-welt-yang",
            "knownWorldId": "known-world-super-far-future-adventure-honkai-star-rail",
            "name": "Welt Yang",
            "cost": 19,
            "description": "A seasoned world-traveler and former Herrscher of Reason wielding the Star of Eden to manipulate gravity and black holes."
        }

    ]
}