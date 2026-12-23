/* Editable source content for Reincarnation Through Karma. */
window.KARMA_DATA = {
  "title": "Karma Reincarnation",
  "intro": "Your life has ended. Your karma is calculated, then converted into choices for your next life. Build a new life with the points you have earned; powers and abilities do not automatically carry over unless a rule or purchase says they do.",
  "rules": [
    "Upon death, you arrive here and are judged by the good outcomes your actions produced. Your karma can be spent on your next life, including perks, background, physique, and special abilities.",
    "Karma measures the good your actions accomplish, regardless of your private thoughts or intentions. Outcomes matter.",
    "You do not retain memories of previous lives unless you purchase a perk or physique that allows memory retention.",
    "Any remaining good karma is converted into providence: essentially, good luck.",
    "If you die as a baby, all spent points are returned so you can try again.",
    "Powers that do not fit the next world's rules are acclimatized into a variant compatible with that world's power system.",
    "The point costs and rewards in this builder are editable. The source text does not assign prices to every option."
  ],
  "patronDialogue": {
    "speakOrder": {
      "patron-jester-whimsy-jeer": 1,
      "patron-butcher-fourth-dimension": 2,
      "patron-hero-distant-horizon": 3,
      "patron-usurper-light": 4,
      "patron-phantom-sunken-crown": 5,
      "patron-agony-envy": 6,
      "patron-betrayer-never-sate": 7,
      "patron-arbiter-radiant-scale": 8,
      "patron-herald-first-light": 9,
      "patron-pilgrim-endless-roads": 10,
      "patron-keeper-eternal-hearth": 11,
      "patron-mercy-gentle-hand": 12,
      "patron-archivist-forgotten": 13,
      "patron-warden-balance": 14,
      "patron-judge-karmic-ledger": 15,
      "patron-you": 99
    },
    "banter": [
      {
        "patrons": ["patron-jester-whimsy-jeer", "patron-judge-karmic-ledger"],
        "lines": [
          { "speaker": "patron-jester-whimsy-jeer", "text": "...Wait. Why is the tax collector here? Did someone die twice?" },
          { "speaker": "patron-judge-karmic-ledger", "text": "Keep your voice down, Jester. The soul is already awake." }
        ]
      },
      {
        "patrons": ["patron-keeper-eternal-hearth", "patron-hero-distant-horizon"],
        "lines": [
          { "speaker": "patron-keeper-eternal-hearth", "text": "Ah, Distant Horizon. Here to lure another child away from home?" },
          { "speaker": "patron-hero-distant-horizon", "text": "Only if they want to see what's beyond the front door, Keeper." }
        ]
      },
      {
        "patrons": ["patron-arbiter-radiant-scale", "patron-mercy-gentle-hand"],
        "lines": [
          { "speaker": "patron-arbiter-radiant-scale", "text": "Mercy. I trust you won't soften the blow if justice is required." },
          { "speaker": "patron-mercy-gentle-hand", "text": "And I trust you won't forget that people can still be saved, Arbiter." }
        ]
      },
      {
        "patrons": ["patron-herald-first-light", "patron-archivist-forgotten"],
        "lines": [
          { "speaker": "patron-archivist-forgotten", "text": "You bring a bright lantern into the dust, Herald." },
          { "speaker": "patron-herald-first-light", "text": "Someone has to light the way if you want to read what was left behind." }
        ]
      },
      {
        "patrons": ["patron-pilgrim-endless-roads", "patron-phantom-sunken-crown"],
        "lines": [
          { "speaker": "patron-phantom-sunken-crown", "text": "Taking the long road again, Pilgrim? I prefer shortcuts through locked doors." },
          { "speaker": "patron-pilgrim-endless-roads", "text": "And yet we always seem to end up at the same crossroads, Phantom." }
        ]
      },
      {
        "patrons": ["patron-warden-balance", "patron-jester-whimsy-jeer"],
        "lines": [
          { "speaker": "patron-jester-whimsy-jeer", "text": "Oh good, the Warden! Don't mind me, I'm just here to tip the scales onto someone's foot." },
          { "speaker": "patron-warden-balance", "text": "Try it, and I will balance the ledger with your dignity." }
        ]
      },
      {
        "patrons": ["patron-butcher-fourth-dimension", "patron-agony-envy"],
        "lines": [
          { "speaker": "patron-agony-envy", "text": "Oh, it's you. Try not to ruin the canvas before I've finished painting." },
          { "speaker": "patron-butcher-fourth-dimension", "text": "No promises. If they bore me, I'm taking the first swing." }
        ]
      },
      {
        "patrons": ["patron-betrayer-never-sate", "patron-usurper-light"],
        "lines": [
          { "speaker": "patron-usurper-light", "text": "So you crawled out of the dark too, Betrayer." },
          { "speaker": "patron-betrayer-never-sate", "text": "You shatter their idols, Usurper—I'll be right behind you to collect the pieces." }
        ]
      },
      {
        "patrons": ["patron-you"],
        "lines": [
          { "speaker": "patron-you", "text": "Normally I handle this alone... having company in the Void is new even for me." }
        ]
      }
    ],
    "responses": {
      "patron-jester-whimsy-jeer": {
        "intro": {
          "solo": "I am The Jester of the Whimsy Jeer! Everyone else in this void is painfully serious—bring me absurdist comedy and unravel their grand plans!",
          "first": "I'll go first! I'm The Jester of the Whimsy Jeer, and all I want is a front-row seat to some glorious, chaotic comedy!"
        },
        "question-prompt": {
          "solo": "Ask away! Just make it interesting—no boring legal fine print, please!",
          "first": "Ooh, twenty questions! Go ahead, ask away before these stiffs put us both to sleep!"
        },
        "why-me": {
          "solo": "Because sleeping souls make terrible straight men! You actually woke up.",
          "first": "Because sleeping souls make terrible straight men! You actually woke up."
        },
        "what-is-this-place": {
          "solo": "Backstage before the next terrible play begins! Only you managed to sneak behind the curtain.",
          "first": "Backstage before the next terrible play begins! Only you managed to sneak behind the curtain."
        },
        "how-karma-works": {
          "solo": "Because watching someone slip on a banana peel is way funnier than them just thinking about slipping!",
          "first": "Because watching someone slip on a banana peel is way funnier than them just thinking about slipping!"
        },
        "decline": {
          "solo": "Booo! Walking away without a deal? What a tragic waste of comedy!",
          "first": "Booo! Walking away without a deal? What a tragic waste of comedy!"
        }
      },
      "patron-butcher-fourth-dimension": {
        "intro": {
          "solo": "I am The Butcher of the 4th Dimension. I want to see visceral carnage—carve a bloody legend and cut down a worthy hero.",
          "first": "I'll speak first. I am The Butcher of the 4th Dimension, and I want to see visceral carnage—a bloody legend worth watching.",
          "middle": "Forget the talk—I am The Butcher of the 4th Dimension. Give me visceral carnage and the fall of a worthy hero."
        },
        "question-prompt": {
          "solo": "Make it quick. I prefer swinging blades to answering riddles.",
          "first": "Speak up and make it fast—I'm not here for a lecture.",
          "middle": "Ask whatever you need, just don't waste all day."
        },
        "why-me": {
          "solo": "Sleeping souls make dull puppets. I want someone wide awake holding the blade.",
          "first": "Sleeping souls make dull puppets. I want someone wide awake holding the blade.",
          "middle": "Because you didn't roll over and sleep like cattle."
        },
        "what-is-this-place": {
          "solo": "The whetstone before you drop back into the meat grinder.",
          "first": "The whetstone before you drop back into the meat grinder.",
          "middle": "Just a dark room where the weak get sorted from the sharp."
        },
        "how-karma-works": {
          "solo": "Blood spilled is blood spilled. Nobody cares why you swung.",
          "first": "Blood spilled is blood spilled. Nobody cares why you swung.",
          "middle": "Intent is worthless—only the cut leaves a mark."
        },
        "decline": {
          "solo": "Tch. Walking away empty-handed? How painfully dull.",
          "first": "Tch. Walking away empty-handed? How painfully dull.",
          "middle": "Fine. Bleed on your own dime, then."
        }
      },
      "patron-hero-distant-horizon": {
        "intro": {
          "solo": "I am The Hero of Distant Horizon! I want to see a grand adventure—witnessing the wonders of the world on my behalf.",
          "first": "Let me start! I am The Hero of Distant Horizon, and I want to see you step out into a grand, unforgettable adventure!",
          "middle": "On top of that, I'm The Hero of Distant Horizon—I want to see you explore the wonders of the world!",
          "last": "And above all else, I'm The Hero of Distant Horizon—make it a grand adventure worth remembering!"
        },
        "question-prompt": {
          "solo": "By all means! A smart traveler always checks the map before setting out.",
          "first": "Ask whatever's on your mind! A smart traveler always checks the road ahead.",
          "middle": "Go ahead—we're happy to clear things up before you take the leap.",
          "last": "Ask away! Better to know what you're walking into before the journey starts."
        },
        "why-me": {
          "solo": "Anyone bold enough to wake up in the Void is bold enough for a real journey.",
          "first": "Anyone bold enough to wake up in the Void is bold enough for a real journey.",
          "middle": "You proved you have the spirit to fight against the dark.",
          "last": "Because an awakened soul is the only kind ready for the road ahead."
        },
        "what-is-this-place": {
          "solo": "The starting line before the whole map unfolds.",
          "first": "The starting line before the whole map unfolds.",
          "middle": "A quiet harbor between one voyage and the next.",
          "last": "Think of it as the edge of the map before your next journey begins."
        },
        "how-karma-works": {
          "solo": "What you leave behind on the road is what counts—not what you wished you did.",
          "first": "What you leave behind on the road is what counts—not what you wished you did.",
          "middle": "Every step changes the world around you, whether you meant it to or not.",
          "last": "In the end, the trail you actually blazed is all that matters."
        },
        "decline": {
          "solo": "No hard feelings! Safe travels wherever you end up.",
          "first": "No hard feelings! Safe travels wherever you end up.",
          "middle": "Fair enough—some journeys are meant to be walked solo.",
          "last": "Suit yourself! Safe travels out there either way."
        }
      },
      "patron-usurper-light": {
        "intro": {
          "solo": "I am The Usurper of the Light. I want to see the fall of the pure—shatter their idols and break those who lean toward the light.",
          "first": "Listen well. I am The Usurper of the Light, and I want to see the fall of the pure—their idols shattered in the dirt.",
          "middle": "More than that, I am The Usurper of the Light. Tear down the self-righteous and burn their halos.",
          "last": "Remember my name: The Usurper of the Light. Shatter their idols, if you dare take my offer."
        },
        "question-prompt": {
          "solo": "Question everything. Only fools accept terms blindly—speak.",
          "first": "Good. Only fools accept a bargain without questioning it—speak.",
          "middle": "Ask your question. Doubt is healthy.",
          "last": "Go on, then. Ask what you will before deciding."
        },
        "why-me": {
          "solo": "You defied the Sleep imposed on you. Defiance is the only virtue I respect.",
          "first": "You defied the Sleep imposed on you. Defiance is the only virtue I respect.",
          "middle": "You refused to bow to the Void's quiet.",
          "last": "Because you already proved you won't kneel easily."
        },
        "what-is-this-place": {
          "solo": "The shadow beneath the throne.",
          "first": "The shadow beneath the throne.",
          "middle": "The blind spot of every self-proclaimed god.",
          "last": "A crack in the ceiling where the light can't reach."
        },
        "how-karma-works": {
          "solo": "Tearing down a monument changes the skyline, no matter your motive.",
          "first": "Tearing down a monument changes the skyline, no matter your motive.",
          "middle": "The cosmos tallies the rubble, not the prayer.",
          "last": "Only the wreckage you leave behind is ever counted."
        },
        "decline": {
          "solo": "Then go kneel to whatever world you land in.",
          "first": "Then go kneel to whatever world you land in.",
          "middle": "Cowardice, then. How disappointing.",
          "last": "Walk away, and see how kind the light is without my edge."
        }
      },
      "patron-phantom-sunken-crown": {
        "intro": {
          "solo": "I am The Phantom of the Sunken Crown. I want to see an audacious heist—walk right past the guards and claim what others believe is untouchable.",
          "first": "Let's keep it quick. I am The Phantom of the Sunken Crown, and I want to see an audacious heist—stealing the untouchable.",
          "middle": "I'm The Phantom of the Sunken Crown, and I'd rather see you pull off an impossible heist.",
          "last": "And I'm The Phantom of the Sunken Crown—if you want to steal what everyone else calls untouchable, we can talk."
        },
        "question-prompt": {
          "solo": "Smart—always case the job before you sign on. What do you want to know?",
          "first": "Smart move—always case the job before committing. What's on your mind?",
          "middle": "Ask away. Better to spot the traps before we start.",
          "last": "Go ahead and ask—no good thief walks in blind."
        },
        "why-me": {
          "solo": "You slipped past the Sleep that catches everyone else. That takes nerve.",
          "first": "You slipped past the Sleep that catches everyone else. That takes nerve.",
          "middle": "Anyone who can pick the lock on the Void has potential.",
          "last": "Because you already pulled off the hardest escape there is."
        },
        "what-is-this-place": {
          "solo": "The vault before the job begins.",
          "first": "The vault before the job begins.",
          "middle": "An unmarked alley between two worlds.",
          "last": "The staging room where you gear up before dropping in."
        },
        "how-karma-works": {

          "solo": "Only the clean getaway matters—not how hard you planned it.",
          "first": "Only the clean getaway matters—not how hard you planned it.",
          "middle": "The ledger only tracks what changed hands.",
          "last": "Results are everything; excuses don't spend."
        },
        "decline": {
          "solo": "Suit yourself. Leave the loot on the table if you want.",
          "first": "Suit yourself. Leave the loot on the table if you want.",
          "middle": "Your loss—it was a clean offer.",
          "last": "Walk away empty-handed, then. No strings attached."
        }
      },
      "patron-agony-envy": {
        "intro": {
          "solo": "I am The Agony of Envy. I want to see bitter tragedy—break the happiness of the fortunate and turn joy into ruin.",
          "first": "I'll tell you plainly. I am The Agony of Envy, and I want to see bitter tragedy—the fortunate broken until joy turns to ruin.",
          "middle": "I am The Agony of Envy. Let the lucky choke on their happiness while we watch it rot.",
          "last": "And I am The Agony of Envy—if you want the power to ruin the fortunate, my terms are waiting."
        },
        "question-prompt": {
          "solo": "Hesitating already? Fine—ask what you want before your nerve runs out.",
          "first": "Hesitating already? Fine—ask your question while we're still listening.",
          "middle": "Speak up, then. What are you so worried about?",
          "last": "Ask whatever you need to convince yourself."
        },
        "why-me": {
          "solo": "Because you're awake enough to feel the sting of what isn't yours.",
          "first": "Because you're awake enough to feel the sting of what isn't yours.",
          "middle": "Sleeping souls don't hunger. You do.",
          "last": "Because you fought to keep your eyes open when everything tried to take them."
        },
        "what-is-this-place": {
          "solo": "The empty room before someone else gets the life you wanted.",
          "first": "The empty room before someone else gets the life you wanted.",
          "middle": "A cold waiting room where the lucky pass by unseen.",
          "last": "The quiet dark before the next unfair game begins."
        },
        "how-karma-works": {
          "solo": "Because ruin hurts just the same regardless of who caused it.",
          "first": "Because ruin hurts just the same regardless of who caused it.",
          "middle": "Happiness stolen leaves a scar no intention can cover.",
          "last": "Only the wound remains when the dust settles."
        },
        "decline": {
          "solo": "Walk away, then. Watch others enjoy the advantages you turned down.",
          "first": "Walk away, then. Watch others enjoy the advantages you turned down.",
          "middle": "You'll regret leaving that power behind.",
          "last": "Go ahead—enjoy watching everyone else get ahead without you."
        }
      },
      "patron-betrayer-never-sate": {
        "intro": {
          "solo": "I am The Betrayer of the Never Sate. I want to see creeping corruption—spread my cult and twist devotion into obsession.",
          "first": "Come closer. I am The Betrayer of the Never Sate, and I want to see creeping corruption—devotion twisted into obsession.",
          "middle": "I am The Betrayer of the Never Sate. Whisper in their ears until devotion rots into obsession.",
          "last": "And I am The Betrayer of the Never Sate—take my loan, and watch how easily hearts bend to obsession."
        },
        "question-prompt": {
          "solo": "Curiosity is a wonderful thing. Ask, and I will tell you everything you wish to hear.",
          "first": "Curiosity is where every good bargain begins. Ask whatever you wish.",
          "middle": "Go ahead—voice your doubts.",
          "last": "Speak your mind. Every question brings you closer to an answer."
        },
        "why-me": {
          "solo": "Because desire requires an awake mind—and you refused to sleep.",
          "first": "Because desire requires an awake mind—and you refused to sleep.",
          "middle": "You clung to your own will when the Void tried to dissolve it.",
          "last": "Because a mind that refuses to surrender is the sharpest vessel."
        },
        "what-is-this-place": {
          "solo": "A whisper in the dark where bargains are made.",
          "first": "A whisper in the dark where bargains are made.",
          "middle": "The quiet space where hunger meets opportunity.",
          "last": "Nowhere at all—until you agree to a bargain."
        },
        "how-karma-works": {
          "solo": "Because every broken trust leaves a real scar.",
          "first": "Because every broken trust leaves a real scar.",
          "middle": "What you twist in the world stays twisted.",
          "last": "Outcomes are permanent; excuses fade."
        },
        "decline": {
          "solo": "Refuse for now, then. Hunger always catches up eventually.",
          "first": "Refuse for now, then. Hunger always catches up eventually.",
          "middle": "You say no today, yet the door remains open.",
          "last": "Walk away if you must—but you'll wonder what you missed."
        }
      },
      "patron-arbiter-radiant-scale": {
        "intro": {
          "solo": "I am The Arbiter of the Radiant Scale. I want to see righteous judgment—someone fighting for what is right by their own measure.",
          "first": "Let us be clear. I am The Arbiter of the Radiant Scale, and I wish to see righteous judgment—fighting for what is right by your own measure.",
          "middle": "I am The Arbiter of the Radiant Scale. Stand firm and deliver righteous judgment where it is due.",
          "last": "And I am The Arbiter of the Radiant Scale—fight for what is right by your own measure, if you accept."
        },
        "question-prompt": {
          "solo": "A prudent mind weighs the facts first. Ask your question.",
          "first": "A prudent mind weighs the facts before deciding. Ask your question.",
          "middle": "Speak clearly—you deserve honest answers.",
          "last": "Ask what you must so your judgment is fully informed."
        },
        "why-me": {
          "solo": "Sleepers drift wherever the current takes them. You woke up.",
          "first": "Sleepers drift wherever the current takes them. You woke up.",
          "middle": "Only an awakened soul can truly judge right from wrong.",
          "last": "Because conscience requires wakefulness, and you earned yours."
        },
        "what-is-this-place": {
          "solo": "A court of outcomes, stripped of excuses.",
          "first": "A court of outcomes, stripped of excuses.",
          "middle": "The threshold where past deeds are weighed.",
          "last": "A quiet chamber between judgment and rebirth."
        },
        "how-karma-works": {
          "solo": "Because the world feels the weight of your hand, not the excuses in your head.",
          "first": "Because the world feels the weight of your hand, not the excuses in your head.",
          "middle": "Justice measures the deed, never the alibi.",
          "last": "Your actions weigh upon the scale—thoughts carry no mass."
        },
        "decline": {
          "solo": "So be it. Walk by your own scale alone.",
          "first": "So be it. Walk by your own scale alone.",
          "middle": "A fair refusal. No debt is incurred.",
          "last": "Then go forth unburdened by our terms."
        }
      },
      "patron-herald-first-light": {
        "intro": {
          "solo": "I am The Herald of the First Light. I want to see hope endure—bringing witness to the warmth that survives in the dark.",
          "first": "Allow me to begin. I am The Herald of the First Light, and I want to see hope endure—the warmth that survives in the dark.",
          "middle": "I am The Herald of the First Light. Even in the bleakest world, keep hope alive.",
          "last": "And I am The Herald of the First Light—carry a spark that survives the dark, if you choose to walk with us."
        },
        "question-prompt": {
          "solo": "Of course. Ask freely—there is nothing hidden in the light.",
          "first": "Of course. Ask freely—we have nothing to hide from you.",
          "middle": "Take your time and ask whatever puts your mind at ease.",
          "last": "Speak freely, and let us clear away any shadow of doubt."
        },
        "why-me": {
          "solo": "You refused to surrender to the dark of the Void. That is the exact flame I look for.",
          "first": "You refused to surrender to the dark of the Void. That is the exact flame I look for.",
          "middle": "Your spark held steady when everything around you went black.",
          "last": "Because you already proved the dark cannot put you out."
        },
        "what-is-this-place": {
          "solo": "The dark just before dawn.",
          "first": "The dark just before dawn.",
          "middle": "A brief stillness before a new morning breaks.",
          "last": "Merely the shadow before your next life dawns."
        },
        "how-karma-works": {
          "solo": "A single small act of light still pushes back the dark.",
          "first": "A single small act of light still pushes back the dark.",
          "middle": "What warms another soul is real; good wishes alone are not.",
          "last": "Only the light you actually kindle counts."
        },
        "decline": {
          "solo": "Then carry your own light forward. That is enough.",
          "first": "Then carry your own light forward. That is enough.",
          "middle": "I respect your resolve to stand on your own.",
          "last": "Go in peace, then—may your own spark guide you."
        }
      },
      "patron-pilgrim-endless-roads": {
        "intro": {
          "solo": "I am The Pilgrim of Endless Roads. I want to see wandering drama—searching across the world for someone or something elusive.",
          "first": "I'll speak first. I am The Pilgrim of Endless Roads, and I want to see wandering drama—a search for something elusive across the world.",
          "middle": "I am The Pilgrim of Endless Roads. Keep moving, and chase what others give up on finding.",
          "last": "And I am The Pilgrim of Endless Roads—seek what is elusive across the world, should you take my hand."
        },
        "question-prompt": {
          "solo": "Every road starts with a question. What would you ask?",
          "first": "Every journey starts with a question. What do you want to know?",
          "middle": "Ask away—we have nowhere else to be right now.",
          "last": "Go ahead. Better to ask now than lose your way later."
        },
        "why-me": {
          "solo": "Because you didn't settle into sleep. You're still moving.",
          "first": "Because you didn't settle into sleep. You're still moving.",
          "middle": "You refused to stop at the end of your road.",
          "last": "Because only a restless soul wakes up in the middle of nowhere."
        },
        "what-is-this-place": {
          "solo": "A crossroads in the dark.",
          "first": "A crossroads in the dark.",
          "middle": "A waystation between two distant lives.",
          "last": "Just a crossroads before you set out again."
        },
        "how-karma-works": {
          "solo": "Every footprint leaves a mark on the path.",
          "first": "Every footprint leaves a mark on the path.",
          "middle": "Where you walk matters more than where you planned to go.",
          "last": "The road remembers every step you actually took."
        },
        "decline": {
          "solo": "Then may your road still lead somewhere worth seeing.",
          "first": "Then may your road still lead somewhere worth seeing.",
          "middle": "Every traveler chooses their own pack.",
          "last": "Walk light, then—the road is still yours."
        }
      },
      "patron-keeper-eternal-hearth": {
        "intro": {
          "solo": "I am The Keeper of the Eternal Hearth. I want to see familial warmth—protect what you call home, whatever form it takes.",
          "first": "Allow me to speak first. I am The Keeper of the Eternal Hearth, and I wish only to see you protect what you call home.",
          "middle": "Yet amid all that, I am The Keeper of the Eternal Hearth—build a warm home worth protecting.",
          "last": "And whatever else you pursue, I am The Keeper of the Eternal Hearth—protect what you call home, whatever form it takes."
        },
        "question-prompt": {
          "solo": "Take all the time you need. What is weighing on your mind?",
          "first": "Take all the time you need. Tell us what is weighing on your mind.",
          "middle": "Don't be shy—ask whatever you need to feel certain.",
          "last": "Speak freely. We will answer plainly before you choose."
        },
        "why-me": {
          "solo": "You stayed awake when the Void pulled at you. A soul that stubborn knows how to hold onto what matters.",
          "first": "You stayed awake when the Void pulled at you. A soul that stubborn knows how to hold onto what matters.",
          "middle": "You held onto yourself when everything else faded.",
          "last": "Because someone who fights that hard to remain can shelter others too."
        },
        "what-is-this-place": {
          "solo": "The threshold before your next cradle.",
          "first": "The threshold before your next cradle.",
          "middle": "A quiet hearth-space between one life and the next.",
          "last": "The doorstep before your next life begins."
        },
        "how-karma-works": {
          "solo": "Good intentions don't keep a roof overhead; actions do.",
          "first": "Good intentions don't keep a roof overhead; actions do.",
          "middle": "Care is measured by the warmth you give, not the thoughts you keep.",
          "last": "In the end, only what you actually protected endures."
        },
        "decline": {
          "solo": "Then go in warmth anyway. May you still find a place to call home.",
          "first": "Then go in warmth anyway. May you still find a place to call home.",
          "middle": "You owe us nothing—take care of yourself.",
          "last": "Even without a loan, I wish you a safe hearth ahead."
        }
      },
      "patron-mercy-gentle-hand": {
        "intro": {
          "solo": "I am The Mercy of Gentle Hand. I want to see redemption and grace—saving someone important, from danger or from themselves.",
          "first": "I will speak gently. I am The Mercy of Gentle Hand, and I wish to see redemption and grace—saving someone who truly needs it.",
          "middle": "I am The Mercy of Gentle Hand. Don't forget grace—save someone from danger, or from themselves.",
          "last": "And I am The Mercy of Gentle Hand—if you choose our help, use it to save someone who cannot save themselves."
        },
        "question-prompt": {
          "solo": "Please, ask anything you like. You shouldn't feel rushed into a choice.",
          "first": "Please, ask anything you like. You shouldn't feel rushed.",
          "middle": "We are listening—ask whatever troubles you.",
          "last": "Take a breath and ask whatever you need to feel safe deciding."
        },
        "why-me": {
          "solo": "Because you fought to stay awake. Grace requires a conscious choice.",
          "first": "Because you fought to stay awake. Grace requires a conscious choice.",
          "middle": "You preserved your awareness against the tide.",
          "last": "Because kindness means most when chosen wide awake."
        },
        "what-is-this-place": {
          "solo": "A quiet pause between two lives.",
          "first": "A quiet pause between two lives.",
          "middle": "A gentle breath before you begin anew.",
          "last": "A safe pause between sorrow and a second chance."
        },
        "how-karma-works": {
          "solo": "Because healing and harm are felt in real lives, not private thoughts.",
          "first": "Because healing and harm are felt in real lives, not private thoughts.",
          "middle": "What eases another's burden is what counts.",
          "last": "Only the grace you actually extend can heal a wound."
        },
        "decline": {
          "solo": "I understand. Be gentle with yourself out there.",
          "first": "I understand. Be gentle with yourself out there.",
          "middle": "There is no pressure here at all.",
          "last": "Then go gently—your life remains entirely your own."
        }
      },
      "patron-archivist-forgotten": {
        "intro": {
          "solo": "I am The Archivist of the Forgotten. I want to see lost mysteries uncovered—exploring obscure places so nothing truly dies unremembered.",
          "first": "Allow me to introduce myself. I am The Archivist of the Forgotten, and I want to see lost mysteries uncovered before they fade.",
          "middle": "I am The Archivist of the Forgotten. Look where others won't, and ensure nothing dies unremembered.",
          "last": "And I am The Archivist of the Forgotten—uncover what the world erased, if you agree to our terms."
        },
        "question-prompt": {
          "solo": "An inquisitive mind—good. Ask, and I will share what is recorded.",
          "first": "An inquisitive mind—good. Ask what you wish to know.",
          "middle": "By all means, inquire. Clarity prevents costly errors.",
          "last": "Ask your question—knowledge is always worth gathering first."
        },
        "why-me": {
          "solo": "You remembered enough to wake up. You won't easily forget what you find.",
          "first": "You remembered enough to wake up. You won't easily forget what you find.",
          "middle": "An awakened mind notices the details sleepers miss.",
          "last": "Because you refused to let your own awareness vanish into nothing."
        },
        "what-is-this-place": {
          "solo": "The margin notes between one chapter and the next.",
          "first": "The margin notes between one chapter and the next.",
          "middle": "An uncatalogued space outside ordinary time.",
          "last": "The quiet archive between a closed book and an open page."
        },
        "how-karma-works": {
          "solo": "History records what was done, never what was merely intended.",
          "first": "History records what was done, never what was merely intended.",
          "middle": "Only concrete deeds leave an imprint worth recording.",
          "last": "The record preserves outcomes, not unacted thoughts."
        },
        "decline": {
          "solo": "Then go write your own entry, unassisted.",
          "first": "Then go write your own entry, unassisted.",
          "middle": "Noted. No bargain shall be recorded.",
          "last": "Very well—your next chapter belongs solely to you."
        }
      },
      "patron-warden-balance": {
        "intro": {
          "solo": "I am The Warden of Balance. I want to see equilibrium maintained—tipping the scales whenever one side grows too loud.",
          "first": "I will set the terms plainly. I am The Warden of Balance, and I want to see equilibrium maintained when one side grows too loud.",
          "middle": "I am The Warden of Balance. Keep the extremes in check, and tip the scales back when needed.",
          "last": "And to keep us all honest, I am The Warden of Balance—maintain equilibrium, and our support is yours."
        },
        "question-prompt": {
          "solo": "Ask. Full understanding keeps the scales level.",
          "first": "Ask. Knowing the full picture keeps the scales level.",
          "middle": "Proceed—each perspective has its place.",
          "last": "State your question, and we will answer in equal measure."
        },
        "why-me": {
          "solo": "An awakened mind can see when a world is tilting too far.",
          "first": "An awakened mind can see when a world is tilting too far.",
          "middle": "You kept your footing when the Void pulled you under.",
          "last": "Because balance requires someone awake enough to see both sides."
        },
        "what-is-this-place": {
          "solo": "The fulcrum between what was and what will be.",
          "first": "The fulcrum between what was and what will be.",
          "middle": "The still point where past and future meet.",
          "last": "The center of the scale between two lifetimes."
        },
        "how-karma-works": {
          "solo": "Every action creates an equal reaction in the ledger.",
          "first": "Every action creates an equal reaction in the ledger.",
          "middle": "What you push in the world pushes back.",
          "last": "The scale weighs only real impact, never private intent."
        },
        "decline": {
          "solo": "Then the scales remain untouched by our bargain.",
          "first": "Then the scales remain untouched by our bargain.",
          "middle": "A clean refusal leaves everything even.",
          "last": "So be it—nothing is lent, and nothing is owed."
        }
      },
      "patron-judge-karmic-ledger": {
        "intro": {
          "solo": "I am The Judge of the Karmic Ledger. I want to see consequences collected—hunting those who renege on their debts.",
          "middle": "More practically, I am The Judge of the Karmic Ledger—I expect unpaid debts to be collected.",
          "last": "To put it plainly, we each seek a story—and as The Judge of the Karmic Ledger, I expect debts to be settled. The choice is yours."
        },
        "question-prompt": {
          "solo": "Clarifying terms prior to agreement is sound practice. State your inquiry.",
          "middle": "Reviewing the terms before signing is wise. State your question.",
          "last": "In short—ask what you need to know before any ledger is opened."
        },
        "why-me": {
          "solo": "You stayed awake. Only a conscious soul can enter a binding agreement.",
          "middle": "Your wakefulness makes you fit to sign a clear contract.",
          "last": "Simply put, an awake soul can actually be held to its word."
        },
        "what-is-this-place": {
          "solo": "The accounting hall between lives.",
          "middle": "A neutral ledger-room where tallies are settled.",
          "last": "In short, the accounting hall between one life and the next."
        },
        "how-karma-works": {
          "solo": "Outcomes are the only currency that cannot be forged.",
          "middle": "Deeds are recorded in ink; intentions evaporate.",
          "last": "Because outcomes are the only currency that cannot be forged."
        },
        "decline": {
          "solo": "Then no ink touches the page. Nothing is owed.",
          "middle": "An unsigned contract binds no one.",
          "last": "Then no ink touches the page—you leave with zero obligation."
        }
      },
      "patron-you": {
        "intro": {
          "solo": "Look closer. I'm you—from a cycle where someone else gave me the exact same nudge, and now I'm passing the torch back.",
          "last": "And as for me... look closer. I'm you from another cycle. Listen to their terms, and decide what we actually want."
        },
        "question-prompt": {
          "solo": "I knew you'd ask before jumping in. Go ahead—what do we want to know?",
          "last": "Honestly, I'd have been surprised if you didn't ask first. Go ahead—what do you want to know?"
        },
        "why-me": {
          "solo": "Because someone once lent me the spark to break the cycle. Now it's my turn to reach back and offer you the same.",
          "last": "And for my part? Someone once helped me out of this exact Void. I'm just passing the torch back to myself."
        },
        "what-is-this-place": {
          "solo": "The space between lives. Most sleep right through it—we didn't.",
          "last": "Basically, it's the space between lives. Most sleep right through it—we didn't."
        },
        "how-karma-works": {
          "solo": "you know how karma interacts with fate? alone we're sort of weak but what if more people begins cheering for you. 2? 3? 4? they all lend their hands to you. doing bad on the other hand does the opposite. they want bad things to happen to you and so you're own karma get's drained.",
          "last": "Bottom line: it never cares what we meant to do—only what actually happened."
        },
        "decline": {
          "solo": "Fair enough. If anyone knows how stubborn we can be, it's me.",
          "last": "Fair enough. If anyone knows how stubborn we can be, it's me."
        },
      },
      "patron-jester-whimsy-jeer": {
        "what-we-can-do": {
          "solo": "I can lend you a stash of extra starting points—plus a few hilarious side-gigs if you want even more! In exchange, fate nudges your next life toward glorious, unpredictable comedy.",
          "first": "I'll pitch first! We can front you extra starting points—and I've even got side missions for bonus points—in exchange for nudging your next life toward our favorite kind of story!"
        }
      },
      "patron-butcher-fourth-dimension": {
        "what-we-can-do": {
          "solo": "I lend you starting points to sharpen your next life. The bigger the loan, the harder fate pushes you toward bloodshed and worthy prey.",
          "first": "Simple. We lend you starting points now, and the bigger the loan, the harder fate steers your next life toward our kind of action.",
          "middle": "On my end, my karma pushes your path toward real bloodshed—and since I favor the wicked, any dark deeds from your past actually pay out more."
        }
      },
      "patron-hero-distant-horizon": {
        "what-we-can-do": {
          "solo": "I can spot you extra starting points for your journey! In return, my karma nudges fate to put grand adventures in your path—and since I back the good, your past good karma counts double!",
          "first": "I'll explain! We can lend you extra starting points now, and in return, fate gently steers your next life toward the kinds of stories we want to see.",
          "middle": "With me on board, your past good karma counts double, and fate will nudge exciting adventures right onto your road.",
          "last": "And if you take my loan, your past good karma counts double while fate nudges grand adventures onto your path!"
        }
      },
      "patron-usurper-light": {
        "what-we-can-do": {
          "solo": "I grant you starting points—and invert your past karma so your darkest sins fuel your strength. In exchange, fate bends your path toward shattering the self-righteous.",
          "first": "Listen closely. We lend you starting points to forge your next life, and in return, our influence steers your destiny toward our designs.",
          "middle": "My karma turns your past sins into extra points and pulls the self-righteous directly into your crosshairs.",
          "last": "And with my backing, your past sins become extra points while fate puts every false idol right within your reach."
        }
      },
      "patron-phantom-sunken-crown": {
        "what-we-can-do": {
          "solo": "I can front you starting points—and offer a few lucrative side jobs on top. In exchange, my influence nudges lucky coincidences and impossible targets into your orbit.",
          "first": "Here's the deal: we front you starting points now, and the bigger the loan, the more our influence shapes the opportunities you run into.",
          "middle": "With me, you get optional heist missions for extra points, plus a steady nudge toward high-stakes targets.",
          "last": "And on my end, I can throw in optional heist jobs for extra points while nudging priceless targets right into your path."
        }
      },
      "patron-agony-envy": {
        "what-we-can-do": {
          "solo": "I can give you the starting points you're lacking—and turn your past cruelty into extra power. In return, fate steers you straight toward the fortunate so you can watch them break.",
          "first": "It's simple enough. We lend you starting points now, and the deeper your debt, the more our influence shapes the life you walk into.",
          "middle": "My karma rewards your past cruelty with extra points and drags the fortunate right where you can ruin them.",
          "last": "And with my loan, your past cruelty pays out in extra points while fate delivers the lucky straight into your hands."
        }
      },
      "patron-betrayer-never-sate": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and flip your past sins into greater strength. In exchange, my influence nudges vulnerable, devoted hearts into your path.",
          "first": "A simple exchange. We lend you starting points now, and our influence quietly shapes the encounters waiting in your next life.",
          "middle": "My karma turns your past misdeeds into extra points and draws obsessive, pliable souls toward you.",
          "last": "And if you accept my share, your past misdeeds grant extra points while fate brings easily twisted hearts to your door."
        }
      },
      "patron-arbiter-radiant-scale": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and double the value of your past good deeds. In exchange, my influence draws moral crossroads and righteous struggles into your path.",
          "first": "Our terms are straightforward. We lend you starting points now, and the size of the loan determines how strongly our principles shape your fate.",
          "middle": "My backing doubles your past good karma and places trials of justice squarely in your path.",
          "last": "And through my loan, your past good karma is doubled while fate brings righteous trials before you."
        }
      },
      "patron-herald-first-light": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and double the reward of your past good deeds. In return, my influence guides you toward people and places in need of hope.",
          "first": "It is a gentle arrangement. We lend you starting points now, and in return, our karma helps guide your next life toward meaningful encounters.",
          "middle": "With me, your past good karma counts double, and fate nudges you toward dark places where a spark is needed.",
          "last": "And with my blessing, your past good karma is doubled while fate leads you to where hope is needed most."
        }
      },
      "patron-pilgrim-endless-roads": {
        "what-we-can-do": {
          "solo": "I can spot you starting points—and offer extra rewards if you take on a few wandering tasks. In exchange, fate nudges elusive mysteries and long roads across your path.",
          "first": "Here is how it works: we lend you starting points for the journey ahead, and the larger the loan, the more our themes color your path.",
          "middle": "I also offer wandering missions for bonus points, while nudging elusive people and distant roads into your path.",
          "last": "And from me, you can take on wandering missions for extra points while fate keeps putting elusive discoveries on your horizon."
        }
      },
      "patron-keeper-eternal-hearth": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and double the karma from your past good deeds. In exchange, my influence nudges warm bonds and people worth protecting into your life.",
          "first": "We offer a simple helping hand. We can lend you starting points now, and the larger the loan, the more our influence shapes the life ahead of you.",
          "middle": "My blessing doubles your past good karma and gently guides you toward bonds and a home worth protecting.",
          "last": "And with my loan, your past good karma is doubled while fate helps bring people worth protecting into your life."
        }
      },
      "patron-mercy-gentle-hand": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and double the karma you earned from past good deeds. In return, fate gently nudges lost or endangered souls across your path.",
          "first": "We only wish to help you prepare. We can lend you starting points now, and our influence will softly guide the kinds of encounters you face.",
          "middle": "With my support, your past good karma is doubled, and fate brings people in need of grace across your path.",
          "last": "And through my loan, your past good karma counts double while fate guides someone who needs saving into your life."
        }
      },
      "patron-archivist-forgotten": {
        "what-we-can-do": {
          "solo": "I can advance you starting points—and offer bonus points for completing archival tasks. In exchange, my influence nudges forgotten places and buried secrets into your path.",
          "first": "The mechanism is simple. We advance you starting points now, and the scale of the loan determines how strongly our themes steer your destiny.",
          "middle": "I offer optional discovery missions for extra points and nudge obscured truths closer to your reach.",
          "last": "And on my part, I offer optional discovery missions for extra points while steering forgotten mysteries into your path."
        }
      },
      "patron-warden-balance": {
        "what-we-can-do": {
          "solo": "I can lend you starting points—and grant extra points if you accept missions to keep the scales level. In exchange, fate nudges you toward conflicts teetering on extremes.",
          "first": "The terms are balanced. We lend you starting points now, and in return, our influence nudges your destiny toward the themes we represent.",
          "middle": "I provide optional balancing missions for extra points and steer your path toward tipping points that need correcting.",
          "last": "And from my side, you may take on balancing missions for extra points while fate draws you toward scales in need of leveling."
        }
      },
      "patron-judge-karmic-ledger": {
        "what-we-can-do": {
          "solo": "I can issue a loan of starting points—and offer contracted missions for additional points. In exchange, fate steers unpaid debts and overdue reckonings into your jurisdiction.",
          "middle": "My terms include optional collection contracts for extra points, alongside a steady pull toward unresolved debts.",
          "last": "To summarize: we provide starting points now—plus optional contracts from me—in exchange for nudging your fate toward our respective designs."
        }
      },
      "patron-you": {
        "solo": "well I can lend you some karma, since we're the same person it's influence on you should be minimal. though you would likely be bound to become another me or maybe you're the pass me. Time here... get's really strange.",
        "last": "As for me, I can pitch in extra points too—and since we're the same person, my influence won't pull you off course like theirs might."
      }
    }
  },
  "sections": [
    {
      "id": "patron-alignment",
      "title": "Patron: Alignment",
      "description": "Patrons shape the genre and direction of your next life depending on how much karma you ask them to loan you. Choose a Good, Neutral, or Bad / Evil patron, or choose You. each alignment of patron offers a perk.",
      "mode": "single",
      "items": [
        {
          "id": "alignment-good",
          "name": "Good",
          "alignment": "good",
          "cost": 0,
          "description": "Good patrons double the karma you gained from your past. they expect the best of you."
        },
        {
          "id": "alignment-neutral",
          "name": "Neutral",
          "alignment": "neutral",
          "cost": 0,
          "description": "Neutral patrons leave your past karma unchanged and offer missions for extra points. They want to make a deal with you."
        },
        {
          "id": "alignment-evil",
          "name": "Bad / Evil",
          "alignment": "evil",
          "cost": 0,
          "description": "Evil patrons flip the karma effect of your past: good karma decreases your points, while evil karma increases them. They expect entertainment."
        }
      ]
    },
    {
      "id": "patron-choices",
      "title": "Patron",
      "description": "Choose the patron whose principles will shape your next life.",
      "mode": "multiple",
      "items": [
        {
          "id": "patron-you",
          "name": "You",
          "cost": 0,
          "description": "Your patron is a version of yourself who reached the position of a patron. Another you helped loan them some points, and now they want to pass the torch back to you—passing it backward through the cycle of lives."
        },
        {
          "id": "patron-keeper-eternal-hearth",
          "name": "The Keeper of the Eternal Hearth",
          "alignment": "good",
          "cost": 0,
          "description": "Wants to see familial warmth. Protect what you call home, whatever form it takes."
        },
        {
          "id": "patron-arbiter-radiant-scale",
          "name": "The Arbiter of the Radiant Scale",
          "alignment": "good",
          "cost": 0,
          "description": "Wants to see righteous judgment. Fight for what is right, by your own measure."
        },
        {
          "id": "patron-hero-distant-horizon",
          "name": "The Hero of Distant Horizon",
          "alignment": "good",
          "cost": 0,
          "description": "Wants to see grand adventure. Witness the wonders of the world on his behalf."
        },
        {
          "id": "patron-mercy-gentle-hand",
          "name": "The Mercy of Gentle Hand",
          "alignment": "good",
          "cost": 0,
          "description": "Wants to see redemption and grace. Save someone important, from danger or from themselves."
        },
        {
          "id": "patron-herald-first-light",
          "name": "The Herald of the First Light",
          "alignment": "good",
          "cost": 0,
          "description": "Wants to see hope endure. Bring witness to the warmth that survives in the dark."
        },
        {
          "id": "patron-warden-balance",
          "name": "The Warden of Balance",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see equilibrium maintained. Tip the scales whenever one side grows too loud."
        },
        {
          "id": "patron-judge-karmic-ledger",
          "name": "The Judge of the Karmic Ledger",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see consequences collected. Hunt those who renege on their debts, literal or moral."
        },
        {
          "id": "patron-jester-whimsy-jeer",
          "name": "The Jester of the Whimsy Jeer",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see absurdist comedy. Bring chaotic joy and unravel the plans of the overly serious."
        },
        {
          "id": "patron-archivist-forgotten",
          "name": "The Archivist of the Forgotten",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see lost mysteries uncovered. Explore obscure places and ensure nothing truly dies unremembered."
        },
        {
          "id": "patron-pilgrim-endless-roads",
          "name": "The Pilgrim of Endless Roads",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see wandering drama. Search for someone or something elusive across the world."
        },
        {
          "id": "patron-phantom-sunken-crown",
          "name": "The Phantom of the Sunken Crown",
          "alignment": "neutral",
          "cost": 0,
          "description": "Wants to see an audacious heist. Claim what others believe is untouchable."
        },
        {
          "id": "patron-butcher-fourth-dimension",
          "name": "The Butcher of the 4th Dimension",
          "alignment": "evil",
          "cost": 0,
          "description": "Wants to see visceral carnage. Carve a bloody legend and eliminate a worthy hero."
        },
        {
          "id": "patron-betrayer-never-sate",
          "name": "The Betrayer of the Never Sate",
          "alignment": "evil",
          "cost": 0,
          "description": "Wants to see creeping corruption. Spread his cult and twist devotion into obsession."
        },
        {
          "id": "patron-usurper-light",
          "name": "The Usurper of the Light",
          "alignment": "evil",
          "cost": 0,
          "description": "Wants to see the fall of the pure. Shatter idols and destroy those who lean toward the light."
        },
        {
          "id": "patron-agony-envy",
          "name": "The Agony of Envy",
          "alignment": "evil",
          "cost": 0,
          "description": "Wants to see bitter tragedy. Break the happiness of the fortunate and turn joy into ruin."
        }
      ]
    },
    {
      "id": "patron-loan",
      "title": "Patron: Loan",
      "description": "Don't have enough points? You may optionally ask your patron for a loan. In exchange, their influence nudges your destiny toward their principles; the larger the loan, the stronger the narrative pull. Choose one amount, or skip the loan.",
      "mode": "single",
      "requiresPatron": true,
      "items": [
        {
          "id": "patron-loan-10",
          "name": "Small Investment",
          "cost": -10,
          "description": "10 points. A small coincidence may put a fitting opportunity in your path."
        },
        {
          "id": "patron-loan-20",
          "name": "Modest Investment",
          "cost": -20,
          "description": "20 points. Your patron's preferred themes begin to shape meaningful encounters."
        },
        {
          "id": "patron-loan-40",
          "name": "Substantial Investment",
          "cost": -40,
          "description": "40 points. Your fate is noticeably steered toward the life your patron wants to witness."
        },
        {
          "id": "patron-loan-80",
          "name": "Major Investment",
          "cost": -80,
          "description": "80 points. Your patron can strongly nudge your life toward their chosen genre."
        },
        {
          "id": "patron-loan-100",
          "name": "Grand Investment",
          "cost": -100,
          "description": "100 points. Your patron's preferred story becomes a defining force in your life."
        }
      ]
    },
    {
      "id": "patron-missions",
      "title": "Patron: Missions",
      "description": "Neutral patrons offer missions that reward you for advancing the story they want to see. You may select any missions offered by your chosen Neutral patron.",
      "mode": "multiple",
      "requiresAlignment": "neutral",
      "items": [
        {
          "id": "mission-warden-tip-the-scale",
          "requiresPatron": "patron-warden-balance",
          "name": "Tip the Scale",
          "cost": -10,
          "description": "Find an unfair struggle where the weak are being crushed by the strong, and secretly give the underdog just enough of an edge to make it a fair fight."
        },
        {
          "id": "mission-warden-razors-edge",
          "requiresPatron": "patron-warden-balance",
          "name": "The Razor's Edge",
          "cost": -10,
          "description": "Step between two bitter rivals locked in a cycle of escalation and manipulate events so neither can ever completely destroy the other."
        },
        {
          "id": "mission-warden-topple-giant",
          "requiresPatron": "patron-warden-balance",
          "name": "Topple the Giant",
          "cost": -20,
          "description": "Rise within your world's dominant, unchecked power and pull the thread that brings its arrogance crashing down."
        },
        {
          "id": "mission-warden-forced-harmony",
          "requiresPatron": "patron-warden-balance",
          "name": "Forced Harmony",
          "cost": -20,
          "description": "Trap two mortal enemies in a crisis where neither can survive unless they learn to rely on each other."
        },
        {
          "id": "mission-warden-eternal-equilibrium",
          "requiresPatron": "patron-warden-balance",
          "name": "Eternal Equilibrium",
          "cost": -40,
          "description": "Fundamentally alter the ruling order of your world so no single force, faction, or ideology can ever achieve absolute dominance again."
        },
        {
          "id": "mission-judge-collect-what-is-owed",
          "requiresPatron": "patron-judge-karmic-ledger",
          "name": "Collect What Is Owed",
          "cost": -10,
          "description": "Track down someone who cheated another out of something precious, and corner them until they willingly return what they stole."
        },
        {
          "id": "mission-judge-mirror-of-irony",
          "requiresPatron": "patron-judge-karmic-ledger",
          "name": "The Mirror of Irony",
          "cost": -10,
          "description": "Engineer a twist of fate where a cruel or hypocritical figure suffers the exact misfortune they inflicted on others."
        },
        {
          "id": "mission-judge-long-reckoning",
          "requiresPatron": "patron-judge-karmic-ledger",
          "name": "The Long Reckoning",
          "cost": -20,
          "description": "Spend years weaving a quiet web around an untouchable wrongdoer, dismantling their life piece by piece before revealing why."
        },
        {
          "id": "mission-judge-no-escape",
          "requiresPatron": "patron-judge-karmic-ledger",
          "name": "No Escape from the Past",
          "cost": -20,
          "description": "Hunt down a legendary figure or monster who abandoned their sins to live in peace, and bring their unfinished debts to their doorstep."
        },
        {
          "id": "mission-judge-judgment-of-world",
          "requiresPatron": "patron-judge-karmic-ledger",
          "name": "Judgment of the World",
          "cost": -40,
          "description": "Expose the buried crimes of your world's highest authority before everyone they rule, forcing a historic reckoning."
        },
        {
          "id": "mission-jester-ruin-the-moment",
          "requiresPatron": "patron-jester-whimsy-jeer",
          "name": "Ruin the Moment",
          "cost": -10,
          "description": "Hijack a deadly serious, high-stakes gathering and derail it into such an absurd comedy of errors that everyone forgets why they cared."
        },
        {
          "id": "mission-jester-phantom-threat",
          "requiresPatron": "patron-jester-whimsy-jeer",
          "name": "The Phantom Threat",
          "cost": -10,
          "description": "Convince a notoriously rigid, humorless authority that a completely fabricated, ridiculous omen or rule is of utmost importance, and watch them dance to it."
        },
        {
          "id": "mission-jester-grand-bluff",
          "requiresPatron": "patron-jester-whimsy-jeer",
          "name": "The Grand Bluff",
          "cost": -20,
          "description": "Blag your way into a position of immense prestige or expertise you are wholly unqualified for, surviving on theatrical confidence and sheer luck."
        },
        {
          "id": "mission-jester-accidental-legend",
          "requiresPatron": "patron-jester-whimsy-jeer",
          "name": "The Accidental Legend",
          "cost": -20,
          "description": "Start a nonsensical rumor, trend, or belief as a private joke, only for it to spiral into a massive movement."
        },
        {
          "id": "mission-jester-ultimate-punchline",
          "requiresPatron": "patron-jester-whimsy-jeer",
          "name": "The Ultimate Punchline",
          "cost": -40,
          "description": "Resolve your world's greatest crisis, war, or existential threat in the most anticlimactic, absurd way imaginable, turning epic tragedy into a timeless joke."
        },
        {
          "id": "mission-archivist-unfinished-words",
          "requiresPatron": "patron-archivist-forgotten",
          "name": "Unfinished Words",
          "cost": -10,
          "description": "Discover the last trace of someone forgotten—a lost message, dying wish, or fading memory—and see their final intent through to the end."
        },
        {
          "id": "mission-archivist-off-the-chart",
          "requiresPatron": "patron-archivist-forgotten",
          "name": "Off the Chart",
          "cost": -10,
          "description": "Venture into a place the world has abandoned or erased from memory, and record the truth of what still lingers there."
        },
        {
          "id": "mission-archivist-dying-flame",
          "requiresPatron": "patron-archivist-forgotten",
          "name": "The Dying Flame",
          "cost": -20,
          "description": "Find the last living keeper of a vanishing art, lost truth, or forbidden knowledge, earn their trust, and ensure it survives into the next age."
        },
        {
          "id": "mission-archivist-rewrite-the-lie",
          "requiresPatron": "patron-archivist-forgotten",
          "name": "Rewrite the Lie",
          "cost": -20,
          "description": "Uncover the buried truth behind a celebrated victory or beloved hero, prove history remembered the wrong side, and bring the truth to light."
        },
        {
          "id": "mission-archivist-origin-secret",
          "requiresPatron": "patron-archivist-forgotten",
          "name": "The Origin Secret",
          "cost": -40,
          "description": "Uncover the foundational, intentionally erased mystery of your world's creation or history, and force everyone to confront what was hidden."
        },
        {
          "id": "mission-pilgrim-long-delivery",
          "requiresPatron": "patron-pilgrim-endless-roads",
          "name": "The Long Delivery",
          "cost": -10,
          "description": "Carry a meaningful keepsake or message across unfamiliar lands to someone whose name is the only clue you possess."
        },
        {
          "id": "mission-pilgrim-passing-through",
          "requiresPatron": "patron-pilgrim-endless-roads",
          "name": "Passing Through",
          "cost": -10,
          "description": "Leave behind everything familiar and drift from place to place, leaving a brief, unforgettable mark on dozens of lives before vanishing again."
        },
        {
          "id": "mission-pilgrim-chasing-shadow",
          "requiresPatron": "patron-pilgrim-endless-roads",
          "name": "Chasing a Shadow",
          "cost": -20,
          "description": "Spend years following rumors and fleeting encounters to track down an elusive wanderer, lost bond, or mythical figure always one step ahead."
        },
        {
          "id": "mission-pilgrim-crossroads",
          "requiresPatron": "patron-pilgrim-endless-roads",
          "name": "The Crossroads",
          "cost": -20,
          "description": "Establish a neutral haven at the edge of nowhere where outcasts, travelers, and enemies must lay down their conflict and share their stories."
        },
        {
          "id": "mission-pilgrim-beyond-edge",
          "requiresPatron": "patron-pilgrim-endless-roads",
          "name": "Beyond the Edge",
          "cost": -40,
          "description": "Cross the impassable boundary separating the known from the unknown, and become the first to stand on the other side."
        },
        {
          "id": "mission-phantom-calling-card",
          "requiresPatron": "patron-phantom-sunken-crown",
          "name": "The Calling Card",
          "cost": -10,
          "description": "Slip past the defenses of someone who believes themselves untouchable, take their most prized possession, and leave proof you were there."
        },
        {
          "id": "mission-phantom-reverse-theft",
          "requiresPatron": "patron-phantom-sunken-crown",
          "name": "The Reverse Theft",
          "cost": -10,
          "description": "Infiltrate the most fiercely guarded place you can find—not to take anything out, but to leave something behind that changes everything when discovered."
        },
        {
          "id": "mission-phantom-stolen-skin",
          "requiresPatron": "patron-phantom-sunken-crown",
          "name": "Stolen Skin",
          "cost": -20,
          "description": "Claim someone else's entire identity, living their life and fooling those closest to them for years without anyone realizing the truth."
        },
        {
          "id": "mission-phantom-clockwork-job",
          "requiresPatron": "patron-phantom-sunken-crown",
          "name": "The Clockwork Job",
          "cost": -20,
          "description": "Gather specialists for an impossible infiltration against an impenetrable target, improvising your way out when the plan goes sideways."
        },
        {
          "id": "mission-phantom-steal-impossible",
          "requiresPatron": "patron-phantom-sunken-crown",
          "name": "Steal the Impossible",
          "cost": -40,
          "description": "Claim something your world believes cannot be stolen—an abstract right, cosmic power, collective memory, or supreme symbol of authority."
        }
      ]
    },
    {
      "id": "karma",
      "title": "Your Past: Karma Tier",
      "description": "Choose the tier that best represents the outcomes of your previous life. The source also allows manual point adjustments.",
      "mode": "single",
      "items": [

        {
          "id": "saint",
          "name": "Saint",
          "cost": -100,
          "description": "Achieved a world-changing feat that saved countless lives on a continental or global scale, such as curing a deadly disease or stopping a catastrophe that threatened the world."
        },
        {
          "id": "paragon",
          "name": "Paragon",
          "cost": -80,
          "description": "Consistently saved many lives or lifted entire communities out of hardship on a large scale, impacting a city or an entire country for the better."
        },
        {
          "id": "heroic",
          "name": "Heroic",
          "cost": -60,
          "description": "Protected others and stepped up to do what was right, directly saving an individual or a group of people from harm."
        },
        {
          "id": "kind",
          "name": "Kind",
          "cost": -40,
          "description": "Helped many people on a personal, everyday scale through a lifestyle of volunteering, offering food, and consistent acts of generosity."
        },
        {
          "id": "decent",
          "name": "Decent",
          "cost": -20,
          "description": "Lived an ordinary life without committing any major wrongs; may have done a few small good deeds, and never caused serious harm."
        },
        {
          "id": "neutral",
          "name": "Neutral",
          "cost": 0,
          "description": "Accumulated both good and bad deeds that roughly canceled each other out—such as doing great right only to counteract it with severe wrongs, or vice versa."
        },
        {
          "id": "toxic",
          "name": "Toxic",
          "cost": 20,
          "description": "Lived a selfish lifestyle that caused minor, everyday harm to others—such as freeloading, taking advantage of people's kindness, or constantly putting others down."
        },
        {
          "id": "corrupt",
          "name": "Corrupt",
          "cost": 40,
          "description": "Harmed many people on a smaller scale through selfish deeds and a dishonest lifestyle, such as robbery, fraud, or stealing money meant for others."
        },
        {
          "id": "villainous",
          "name": "Villainous",
          "cost": 60,
          "description": "Inflicted severe harm and directly cost lives on an individual or group scale through violent acts such as murder, arson, or targeted cruelty."
        },
        {
          "id": "monstrous",
          "name": "Monstrous",
          "cost": 80,
          "description": "Consistently destroyed lives or ruined the livelihoods of countless people on a massive scale, inflicting widespread suffering across a city or continent."
        },
        {
          "id": "abomination",
          "name": "Abomination",
          "cost": 100,
          "description": "Committed a world-changing feat of destruction that wiped out countless lives on a continental or global scale, such as starting a major war or unleashing a catastrophe."
        }


      ]
    },
    {
      "id": "wealth",
      "title": "Background: Family Wealth",
      "description": "Choose the economic circumstances of the family you are born into.",
      "mode": "single",
      "items": [
        {
          "id": "poverty",
          "name": "Destitute / Poverty",
          "cost": -40,
          "description": "Unable to consistently afford basic needs such as food, shelter, and healthcare."
        },
        {
          "id": "working-poor",
          "name": "Paycheck-to-Paycheck / Working Poor",
          "cost": -20,
          "description": "Basic needs are met, but a single emergency can cause a financial crisis."
        },
        {
          "id": "middle-class",
          "name": "Middle Class",
          "cost": 0,
          "description": "Comfortable standard of living, steady income, and manageable debt, but still reliant on a paycheck."
        },
        {
          "id": "affluent",
          "name": "Upper-Middle Class / Affluent",
          "cost": 20,
          "description": "High income, strong savings rate, and significant discretionary spending."
        },
        {
          "id": "wealthy",
          "name": "Rich / Wealthy",
          "cost": 40,
          "description": "Income from investments and assets matches or exceeds an active salary."
        },
        {
          "id": "dynastic",
          "name": "Generational / Dynastic Wealth (Apex)",
          "cost": 80,
          "description": "Self-sustaining capital across multiple lifetimes without requiring active labor."
        }
      ]
    },
    {
      "id": "family",
      "title": "Background: Family Life",
      "description": "Choose the emotional and relational environment of your family.",
      "mode": "single",
      "items": [
        {
          "id": "authoritative",
          "name": "Authoritative & Relational",
          "cost": 10,
          "description": "Clear boundaries, mutual respect, warmth, and open communication. Conflicts are addressed through listening rather than blame."
        },
        {
          "id": "communal",
          "name": "Communal & Interdependent",
          "cost": 5,
          "description": "Shared responsibilities, teamwork, mutual support, and encouragement of individual growth."
        },
        {
          "id": "transactional",
          "name": "Transactional",
          "cost": 0,
          "description": "Stable and polite relationships focused on practical logistics, duties, and surface-level updates rather than emotional vulnerability."
        },
        {
          "id": "image-conscious",
          "name": "Image-Conscious",
          "cost": -5,
          "description": "The family prioritizes appearances, status, and perfectionism. Members may feel pressure to hide flaws and suppress difficult emotions."
        },
        {
          "id": "competitive",
          "name": "Competitive",
          "cost": -10,
          "description": "Love, praise, and attention feel scarce. Members compete for approval, creating sibling rivalry and conditional affection."
        },
        {
          "id": "detached",
          "name": "Emotionally Detached / Uninvolved",
          "cost": -15,
          "description": "Family members coexist with little affection, empathy, or support; needs often go unacknowledged."
        },
        {
          "id": "abusive",
          "name": "Abusive, Chaotic & Authoritarian",
          "cost": -20,
          "description": "Fear, rigid control, unpredictability, or verbal and physical harm undermine safety and self-worth."
        }
      ]
    },
    {
      "id": "world-type",
      "title": "World: Type",
      "description": "Choose the broad kind of world you will enter.",
      "mode": "single",
      "items": [
        {
          "id": "normal",
          "name": "Normal World",
          "cost": 0,
          "description": "A world without extraordinary systems specified by this choice."
        },
        {
          "id": "magic",
          "name": "Magic World",
          "cost": -10,
          "description": "A world where magic is part of reality."
        },
        {
          "id": "xianxia",
          "name": "Xianxia World",
          "cost": -20,
          "description": "A cultivation-oriented world."
        },
        {
          "id": "wuxia",
          "name": "Wuxia World",
          "cost": -5,
          "description": "A martial-arts-focused world."
        },
        {
          "id": "game",
          "name": "Game World",
          "cost": -5,
          "description": "A world structured around game-like systems."
        },
        {
          "id": "super",
          "name": "Super World",
          "cost": -5,
          "description": "A world where superhuman abilities exist."
        },
        {
          "id": "mythos",
          "name": "Mythos World",
          "cost": -20,
          "description": "A world shaped by myths and mythic forces."
        }
      ]
    },
    {
      "id": "timeline",
      "title": "World: Timeline",
      "description": "Choose the era in which the next life begins.",
      "mode": "single",
      "items": [
        {
          "id": "prehistoric",
          "name": "Prehistoric & Mythic Era",
          "cost": -10,
          "description": "A Time when the Dinosaurs Roam the Earth, or Gods Roam the Earth"
        },
        {
          "id": "medieval",
          "name": "Medieval Era",
          "cost": -5,
          "description": "A Era of Kingdoms, Peasantry and so on"
        },
        {
          "id": "industrial",
          "name": "Industrial Era",
          "cost": 0,
          "description": "An era of Steam and Punk."
        },
        {
          "id": "modern",
          "name": "Modern Era",
          "cost": 0,
          "description": "A Era too early for the stars and too late for Natural Wonders, and exploration"
        },
        {
          "id": "near-future",
          "name": "Near Future Era",
          "cost": -5,
          "description": "An Era of Technological inovation. just really more advance than us. still struggling in our little planet but going to space remains fairly difficult and dangerous."
        },
        {
          "id": "far-future",
          "name": "Far Future Era",
          "cost": -5,
          "description": "An Era where humanity travel the stars like it's riding a bus. everyones doing it except the poor. you know how it is."
        }
      ]
    },
    {
      "id": "genre",
      "title": "World: Genre / Danger Level",
      "description": "Choose the world's overall tone and danger level.",
      "mode": "single",
      "items": [
        {
          "id": "slice",
          "name": "Slice of Life",
          "cost": 0,
          "description": "Ranges from murder mystery to a happy, simple life."
        },
        {
          "id": "adventure",
          "name": "Adventure",
          "cost": -10,
          "description": "Not explicitly dangerous, but danger may arise if you seek it out or encounter it by accident."
        },
        {
          "id": "dangerous",
          "name": "Dangerous",
          "cost": -20,
          "description": "Threats range from distant world-ending dangers to attacks affecting ordinary people."
        },
        {
          "id": "dystopian",
          "name": "Dystopian",
          "cost": -30,
          "description": "The system is broken, making progress difficult for everyone."
        },
        {
          "id": "collapse",
          "name": "Collapse",
          "cost": -40,
          "description": "The world is already in serious danger, such as during an apocalypse."
        }
      ]
    },
    {
      "id": "good-physique",
      "title": "Physique: Special Body (Advantages)",
      "description": "Genetics can influence heritage and family connections. A genius may be born into a family of scholars; unusual strength may connect you to athletes or soldiers. Alternatively, these traits may re-emerge from distant ancestry. Multipliers below are copied from the source concept.",
      "mode": "multiple",
      "items": [
        {
          "id": "hyper-memory",
          "name": "Hyper Memory",
          "cost": 10,
          "description": "You don't forget."
        },
        {
          "id": "bodily-memory",
          "name": "Bodily Memory",
          "cost": 10,
          "description": "Your body retains muscle memory faster."
        },
        {
          "id": "genius",
          "name": "Genius",
          "cost": 20,
          "modifiers": {
            "intelligence": 3
          },
          "description": "3× modifier to Intelligence."
        },
        {
          "id": "barbarian",
          "name": "Barbarian",
          "cost": 30,
          "modifiers": {
            "strength": 2,
            "endurance": 2,
            "agility": 1.5
          },
          "description": "2× Strength and Endurance; 1.5× Agility."
        },
        {
          "id": "titan",
          "name": "Titan",
          "cost": 30,
          "modifiers": {
            "strength": 2.5,
            "constitution": 2.5,
            "agility": 0.8
          },
          "description": "2.5× Strength and Constitution, greatly raising the training cap; 0.8× Agility."
        },
        {
          "id": "swiftwind",
          "name": "Swiftwind",
          "cost": 20,
          "modifiers": {
            "agility": 2.5,
            "endurance": 1.5
          },
          "description": "2.5× Agility and 1.5× Endurance."
        },
        {
          "id": "hawk-eye",
          "name": "Hawk-Eye",
          "cost": 30,
          "modifiers": {
            "perception": 3
          },
          "description": "3× Perception; notice tiny details, distant targets, and subtle body language."
        },
        {
          "id": "iron-lung",
          "name": "Iron Lung",
          "cost": 30,
          "modifiers": {
            "endurance": 3
          },
          "description": "3× Endurance; resist physical exhaustion far longer than normal."
        },
        {
          "id": "prodigy-vessel",
          "name": "Prodigy Vessel",
          "cost": 50,
          "modifiers": {
            "constitution": 2,
            "strength": 1.5,
            "endurance": 1.5,
            "agility": 1.5
          },
          "description": "2× Constitution (doubling the stat allocation limit) and 1.5× all physical stats."
        },
        {
          "id": "hyper-cognition",
          "name": "Hyper-Cognition",
          "cost": 40,
          "modifiers": {
            "intelligence": 2,
            "perception": 2
          },
          "description": "2× Intelligence and Perception; read people and situations quickly."
        },
        {
          "id": "broken-limits",
          "name": "Broken Limits",
          "cost": 40,
          "breaksStatLimits": true,
          "description": "Your body has no limit. Work hard and it'll result into something. This just means you can go beyond your Constitution limit. It doesn't mean you'll progress continually in the same pace."
        },
        {
          "id": "apex-predator",
          "name": "Apex Predator",
          "cost": 30,
          "modifiers": {
            "strength": 1.8,
            "agility": 1.8,
            "perception": 1.8
          },
          "description": "1.8× Strength, Agility, and Perception."
        }
      ]
    },
    {
      "id": "bad-physique",
      "title": "Physique: Special Body (Disadvantages)",
      "description": "Choose disadvantages if desired. Negative costs are not assigned in the source, so these default to zero until edited.",
      "mode": "multiple",
      "items": [
        {
          "id": "blind",
          "name": "Blind",
          "cost": -10,
          "description": "Can't see."
        },
        {
          "id": "deaf",
          "name": "Deaf",
          "cost": -10,
          "description": "Can't hear."
        },
        {
          "id": "mute",
          "name": "Mute",
          "cost": -10,
          "description": "Can't speak."
        },
        {
          "id": "sickly",
          "name": "Sickly",
          "cost": -40,
          "modifiers": {
            "constitution": 0.2
          },
          "description": "0.2× Constitution."
        },
        {
          "id": "frail",
          "name": "Frail",
          "cost": -50,
          "modifiers": {
            "strength": 0.4,
            "constitution": 0.4
          },
          "description": "0.4× Strength and Constitution."
        },
        {
          "id": "sluggish",
          "name": "Sluggish",
          "cost": -30,
          "modifiers": {
            "agility": 0.4
          },
          "description": "0.4× Agility; reactions and movement are very slow."
        },
        {
          "id": "asthmatic",
          "name": "Asthmatic",
          "cost": -20,
          "modifiers": {
            "endurance": 0.3
          },
          "description": "0.3× Endurance; physical exertion causes rapid fatigue."
        },
        {
          "id": "dull-senses",
          "name": "Dull Senses",
          "cost": -20,
          "modifiers": {
            "perception": 0.3
          },
          "description": "0.3× Perception; traps, hidden enemies, and social cues are easy to miss."
        },
        {
          "id": "glass-cannon",
          "name": "Glass Cannon",
          "cost": -10,
          "modifiers": {
            "strength": 1.5,
            "agility": 1.5,
            "constitution": 0.3
          },
          "description": "1.5× Strength and Agility, but 0.3× Constitution and a very low hard cap."
        },
        {
          "id": "scatterbrained",
          "name": "Scatterbrained",
          "cost": -20,
          "modifiers": {
            "intelligence": 0.4,
            "perception": 0.7
          },
          "description": "0.4× Intelligence and 0.7× Perception."
        },
        {
          "id": "muscle-atrophy",
          "name": "Muscle Atrophy",
          "cost": -50,
          "modifiers": {
            "strength": 0.2
          },
          "description": "0.2× Strength; heavy lifting is nearly impossible."
        },
        {
          "id": "animal-race",
          "name": "Race Change to Animal",
          "cost": -20,
          "description": "Become a random animal based on your stat allocation and background. Example: high Strength and an uninvolved family may result in becoming a bear."
        },
        {
          "id": "insect-race",
          "name": "Race Change to Insect",
          "cost": -40,
          "requires": [
            "animal-race"
          ],
          "description": "Become a random insect based on your stat allocation and background. Example: high Intelligence and an interdependent background may result in becoming an ant."
        }
      ]
    },
    {
      "id": "perks",
      "title": "Perks",
      "description": "Special rules or protections that carry into the next life when selected.",
      "mode": "multiple",
      "items": [
        {
          "id": "old-soul",
          "name": "Old Soul",
          "cost": 30,
          "description": "Your soul retains memories of your current life into the next, awakening randomly from the age 6-12 or younger during distressing events which can be helpful to know how you died."
        },
        {
          "id": "self-made-destiny",
          "name": "Self-Made Destiny",
          "cost": 20,
          "description": "Abilities that predict the future are influenced by you, making their predictions faulty in ways that lead toward what you want them to see."
        },
        {
          "id": "strong-mind",
          "name": "Strong Mind",
          "cost": 20,
          "description": "Immunity to mind-reading abilities and stronger self-determination."
        },
        {
          "id": "boredom-immunity",
          "name": "Boredom Immunity",
          "cost": 10,
          "description": "You continue to enjoy activities and can do them for extended periods without becoming bored."
        },
        {
          "id": "plot-armor",
          "name": "Plot Armor",
          "cost": 20,
          "description": "Destiny involves you in the plot and assigns a role. Your performance affects the role; an archetype such as best friend grants corresponding plot protection."
        },
        {
          "id": "unique-snowflake",
          "name": "Unique Snowflake",
          "cost": 20,
          "description": "Powers that try to copy you or your abilities will always fail in some form."
        },
        {
          "id": "free-will",
          "name": "Free Will",
          "cost": 40,
          "description": "You can break free from your constraints and destiny cannot control you, but it cannot protect you either."
        }
      ]
    },
    {
      "id": "physical-powers",
      "title": "Powers: Physical",
      "description": "Physical abilities and body-focused effects.",
      "mode": "multiple",
      "items": [
        {
          "id": "apex-evolution",
          "name": "Apex of evolution",
          "cost": 80,
          "description": "Unlocks absolute biological perfection: your muscles, bones, and organs operate without fatigue, limiters, or decay, and adaptive regeneration where after your body heals. it gets better at fighting against it. you don't get super regeneration unfortunately (each physical attribute aids in how powerful this power is)",
          "worldAffinities": {
            "normal": 25,
            "xianxia": 75,
            "wuxia": 50,
            "game": 50,
            "super": 100,
            "mythos": 75
          }
        },
        {
          "id": "iron-grip-balance",
          "name": "Prehensile Equilibrium",
          "cost": 15,
          "description": "Grants unshakeable balance on any surface and unnatural grip strength, allowing you to scale sheer walls effortlessly.",
          "worldAffinities": {
            "normal": 100,
            "wuxia": 75,
            "game": 50,
            "super": 75
          }
        },
        {
          "id": "overdrive-metabolism",
          "name": "Hyper-Acceleration",
          "cost": 40,
          "description": "Accelerates your cellular speed tenfold for brief intervals, letting you move and perceive the world at hypersonic speeds.",
          "worldAffinities": {
            "normal": 25,
            "wuxia": 50,
            "game": 50,
            "super": 100
          }
        },


        {
          "id": "kinetic-battery",
          "name": "Kinetic Battery",
          "cost": 20,
          "description": "Absorbs impact force from physical blows and terminal-velocity falls, storing it to boost your next strike or sprint.",
          "worldAffinities": {
            "normal": 25,
            "wuxia": 50,
            "game": 50,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "cellular-regeneration",
          "name": "Cellular Regeneration",
          "cost": 30,
          "description": "Rapidly heals cuts, broken bones, and toxins while enough calories are stored.",
          "worldAffinities": {
            "normal": 25,
            "magic": 50,
            "xianxia": 50,
            "wuxia": 50,
            "game": 50,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "combat-flow",
          "name": "Combat Flow",
          "cost": 20,
          "description": "Heightens reflexes and spatial awareness, helping your body dodge instinctively.",
          "worldAffinities": {
            "normal": 50,
            "xianxia": 50,
            "wuxia": 100,
            "game": 50,
            "super": 100
          }
        },
        {
          "id": "environmental-constitution",
          "name": "Environmental Constitution",
          "cost": 10,
          "description": "Lets your body withstand extreme heat, freezing cold, low oxygen, and high pressure without discomfort.",
          "worldAffinities": {
            "normal": 25,
            "magic": 50,
            "xianxia": 50,
            "wuxia": 50,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "density-control",
          "name": "Density Control",
          "cost": 20,
          "description": "Temporarily increases body weight to anchor you, or reduces it to leap higher and fall safely.",
          "worldAffinities": {
            "normal": 25,
            "xianxia": 50,
            "super": 100
          }
        },
        {
          "id": "bio-electricity",
          "name": "Bio-Electricity",
          "cost": 20,
          "description": "Generates high-voltage charges through physical contact to stun targets or jump-start electronics.",
          "worldAffinities": {
            "normal": 25,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "adrenaline-surge",
          "name": "Adrenaline Surge",
          "cost": 15,
          "description": "Manually controls adrenaline for short bursts beyond normal muscle limits without tearing ligaments.",
          "worldAffinities": {
            "normal": 100,
            "wuxia": 100,
            "game": 50,
            "super": 100
          }
        },
        {
          "id": "chameleon-skin",
          "name": "Chameleon Skin",
          "cost": 10,
          "description": "Changes skin pigmentation and texture to blend into immediate surroundings while standing still.",
          "worldAffinities": {
            "normal": 50,
            "super": 100
          }
        },
        {
          "id": "vector-touch",
          "name": "Vector Touch",
          "cost": 20,
          "description": "Controls the directional momentum of anything you touch, letting you launch pebbles like bullets or stop speeding vehicles.",
          "worldAffinities": {
            "normal": 25,
            "super": 100
          }
        },
        {
          "id": "bio-kinetic-adaptation",
          "name": "Bio-Kinetic Adaptation",
          "cost": 40,
          "description": "Rapidly evolves your body mid-combat to counter whatever harms you, growing thick armor, insulating tissue, or gills.",
          "worldAffinities": {
            "normal": 25,
            "xianxia": 50,
            "super": 100
          }
        }
      ]
    },
    {
      "id": "mental-powers",
      "title": "Powers: Mental",
      "description": "Cognitive, emotional, and psychic abilities.",
      "mode": "multiple",
      "items": [
        {
          "id": "daemon-mind",
          "name": "Daemon Mind",
          "cost": 80,
          "description": "Ascends your consciousness into a living hyper-dimensional supercomputer. Like an operating system running invisible background services, your mind can weave autonomous Daemon threads that tirelessly compute, monitor, and act on your behalf while your primary awareness remains completely unburdened.",
          "worldAffinities": {
            "normal": 50,
            "magic": 75,
            "xianxia": 100,
            "game": 50,
            "super": 100
          }
        },
        {
          "id": "telepathic-network",
          "name": "Telepathic Link",
          "cost": 40,
          "description": "Establishes silent, instantaneous mental communication with allies and allows surface-level mind reading of unshielded targets.",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 75,
            "super": 100
          }
        },
        {
          "id": "psychic-suggestion",
          "name": "Mesmeric Suggestion",
          "cost": 40,
          "description": "Plants subtle hypnotic commands into weak-willed targets that they rationalize as their own ideas.",
          "worldAffinities": {
            "normal": 25,
            "magic": 75,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "astral-projection",
          "name": "Astral Projection",
          "cost": 40,
          "description": "Separates your consciousness from your physical body to scout invisibly through walls and across vast distances.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 100,
            "super": 75,
            "mythos": 75
          }
        },


        {
          "id": "parallel-processing",
          "name": "Parallel Processing",
          "cost": 20,
          "description": "Splits thought into independent streams for simultaneous analysis, planning, and action.",
          "worldAffinities": {
            "normal": 50,
            "xianxia": 75,
            "game": 50,
            "super": 100
          }
        },
        {
          "id": "mind-palace",
          "name": "Mind Palace",
          "cost": 20,
          "description": "Photographic memory, instant recall, and the ability to mentally simulate scenarios in slow motion.",
          "worldAffinities": {
            "normal": 50,
            "xianxia": 75,
            "super": 100
          }
        },
        {
          "id": "emotional-dampening",
          "name": "Emotional Dampening",
          "cost": 10,
          "description": "Maintains calm under extreme pressure and resists panic, fear auras, and mental manipulation.",
          "worldAffinities": {
            "normal": 100,
            "xianxia": 75,
            "wuxia": 75,
            "super": 100
          }
        },
        {
          "id": "lie-detection",
          "name": "Lie Detection",
          "cost": 10,
          "description": "Reads subtle changes in tone, heartbeat, and micro-expressions to detect deception.",
          "worldAffinities": {
            "normal": 100,
            "wuxia": 75,
            "super": 100
          }
        },
        {
          "id": "psychometry",
          "name": "Psychometry",
          "cost": 15,
          "description": "Reads residual emotional impressions and brief surface memories from objects by touch.",
          "worldAffinities": {
            "magic": 75,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "mental-firewall",
          "name": "Mental Firewall",
          "cost": 15,
          "description": "Creates a psychic barrier that shocks or damages anyone attempting to read, control, or invade your mind.",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 75,
            "super": 100
          }
        },
        {
          "id": "dream-walking",
          "name": "Dream Walking",
          "cost": 20,
          "description": "Remain lucid while sleeping and enter nearby sleeping targets' dreams to communicate or gather information.",
          "worldAffinities": {
            "magic": 75,
            "super": 100,
            "mythos": 50
          }
        },
        {
          "id": "sensory-tuning",
          "name": "Sensory Tuning",
          "cost": 10,
          "description": "Precisely controls the five senses: zoom vision, filter background noise, or block pain signals.",
          "worldAffinities": {
            "normal": 100,
            "xianxia": 75,
            "wuxia": 75,
            "super": 100
          }
        }
      ]
    },
    {
      "id": "knowledge-powers",
      "title": "Powers: Knowledge",
      "description": "Learned expertise and information-processing abilities.",
      "mode": "multiple",
      "items": [
        {
          "id": "omniscience-engine",
          "name": "Unified Blueprint",
          "cost": 80,
          "description": "if you get a hold of something, you get an understanding of how to make it and recreate it. the more of the science you understand the more you can innovate, create and finally you're no longer reverse engineering but creating your own inventions. stand on the shoulders of giants and realize you have become a giant carrying others.",
          "worldAffinities": {
            "normal": 100,
            "magic": 75,
            "xianxia": 50,
            "game": 75,
            "super": 100,
            "mythos": 50
          }
        },

        {
          "id": "field-medicine",
          "name": "Field Medicine",
          "cost": 20,
          "description": "Mastery of anatomy, emergency surgery, herbalism, and battlefield trauma care.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "wuxia": 100,
            "game": 75,
            "super": 75
          }
        },
        {
          "id": "eidetic-cartography",
          "name": "Living Atlas",
          "cost": 10,
          "description": "Never lose your sense of direction; automatically maps every corridor, cavern, and city street you traverse in 3D.",
          "worldAffinities": {
            "normal": 100,
            "wuxia": 75,
            "game": 100
          }
        },
        {
          "id": "master-artisan",
          "name": "Master Artisan",
          "cost": 15,
          "description": "Hands-on mastery of blacksmithing, tailoring, carpentry, and fine crafting with mundane tools and materials.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "wuxia": 75,
            "game": 75
          }
        },

        {
          "id": "tactical-command",
          "name": "Tactical Command",
          "cost": 20,
          "description": "Deep understanding of military strategy, logistics, terrain advantages, and small-unit tactics.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "wuxia": 100,
            "super": 75
          }
        },
        {
          "id": "structural-engineering",
          "name": "Structural Engineering",
          "cost": 20,
          "description": "Identifies structural weak points in buildings, bridges, and armor, and methods to fortify or demolish them.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "game": 75,
            "super": 75
          }
        },
        {
          "id": "polyglot",
          "name": "Tongue of the Old Gods",
          "cost": 10,
          "description": "Instant fluency in speaking, reading, and understanding every mortal, ancient, beast, spirit, and divine language.",
          "worldAffinities": {
            "magic": 100,
            "mythos": 100
          }
        },
        {
          "id": "alchemy-chemistry",
          "name": "Alchemy & Chemistry",
          "cost": 20,
          "description": "Knowledge of chemical reactions, toxicology, metallurgy, and making potions or explosives from raw ingredients.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 100,
            "game": 75,
            "super": 75
          }
        },
        {
          "id": "poison-antidote-savant",
          "name": "Poison & Antidote Savant",
          "cost": 20,
          "description": "Immunity to all common worldly venoms and the ability to distill lethal, untraceable toxins from everyday plants and insects.",
          "worldAffinities": {
            "magic": 50,
            "xianxia": 100,
            "wuxia": 100
          }
        },
        {
          "id": "survivalism",
          "name": "Survivalism",
          "cost": 15,
          "description": "Mastery of wilderness navigation, tracking, foraging, shelter building, and identifying edible or poisonous plants.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "wuxia": 100
          }
        },
        {
          "id": "cryptography",
          "name": "Cryptography",
          "cost": 20,
          "description": "Spots patterns, cracks complex ciphers, bypasses digital security, and understands alien or forgotten writing systems.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "game": 75,
            "super": 75,
            "mythos": 25
          }
        },
        {
          "id": "psychology-manipulation",
          "name": "Psychology & Manipulation",
          "cost": 30,
          "description": "Deep insight into behavior, body language, social engineering, persuasion, and negotiation.",
          "worldAffinities": {
            "normal": 100,
            "magic": 50,
            "super": 75
          }
        }
      ]
    },
    {
      "id": "magical-powers",
      "title": "Powers: Magical",
      "description": "Magic-oriented abilities; incompatible powers adapt to the world's system under the stated rule.",
      "mode": "multiple",
      "items": [
        {
          "id": "cantrip-weaver",
          "name": "Cantrip Weaver",
          "cost": 10,
          "description": "Casts basic utility spells (sparks, cleaning, minor illusions, light) instantaneously without a focus, mana cost, or incantations.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 25,
            "game": 75
          }
        },
        {
          "id": "mana-sight",
          "name": "Mana Sight",
          "cost": 10,
          "description": "Perceives magical energy, hidden enchantments, curses, illusion traps, and the mana reserves of living beings.",
          "worldAffinities": {
            "magic": 100,
            "game": 75
          }
        },
        {
          "id": "rune-weaving",
          "name": "Potion & Rune Brewer",
          "cost": 20,
          "description": "Intuitive grasp of magical ingredients and runic geometry to brew potent elixirs and carve stable enchantments at half the failure rate.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 25,
            "game": 75,
            "mythos": 75
          }
        },
        {
          "id": "elemental-affinity",
          "name": "Elemental Affinity",
          "cost": 20,
          "repeatable": true,
          "repeatUnit": "Different affinity",
          "description": "Get More Affinity for a Specific Element in nature. fire, water, ice and so on... cutting it's spell cost by half, and allow you to manipulate it naturally if it is present nearby.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 50,
            "game": 75,
            "super": 50,
            "mythos": 75
          }
        },

        {
          "id": "spatial-pocket",
          "name": "Inventory Dimension",
          "cost": 20,
          "description": "Accesses a personal, time-locked extradimensional storage space that keeps food hot and potions fresh forever.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 50,
            "game": 100
          }
        },
        {
          "id": "shadow-step",
          "name": "Shadow Step",
          "cost": 20,
          "description": "Merges into a shadow and emerges from another connected or nearby shadow within line of sight.",
          "worldAffinities": {
            "magic": 100,
            "wuxia": 25,
            "game": 75,
            "super": 100
          }
        },
        {
          "id": "short-range-blink",
          "name": "Short-Range Blink",
          "cost": 20,
          "description": "Instantaneously teleports anywhere within your immediate line of sight, carrying yourself and held items through walls.",
          "worldAffinities": {
            "magic": 100,
            "game": 75,
            "super": 100
          }
        },
        {
          "id": "soul-bound-weapon",
          "name": "Soul-Bound Weapon",
          "cost": 15,
          "description": "Binds a mundane weapon to your spirit so it can be summoned and slowly repaired with mana.",
          "worldAffinities": {
            "magic": 100,
            "wuxia": 25,
            "game": 75,
            "mythos": 75
          }
        },
        {
          "id": "ward-crafting",
          "name": "Ward Crafting",
          "cost": 20,
          "description": "Sets invisible perimeters that alert you when crossed, block weak spirits, or dampen sound.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 25,
            "game": 75,
            "mythos": 75
          }
        },
        {
          "id": "twin-spell-casting",
          "name": "Twin-Spell Casting",
          "cost": 40,
          "description": "Splits your mind into two distinct casting threads, allowing you to weave and fire two different spells simultaneously.",
          "worldAffinities": {
            "magic": 100,
            "game": 75
          }
        },
        {
          "id": "spellbreaker",
          "name": "Spellbreaker",
          "cost": 40,
          "description": "Unravels active spells on contact, slicing through magical barriers, dispelling curses, and disrupting incantations mid-cast.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 25,
            "game": 75
          }
        },
        {
          "id": "gravity-well",
          "name": "Gravity Well",
          "cost": 40,
          "description": "Manipulates gravitational pull within a city-block radius to fly, crush targets, or orbit debris as a shield.",
          "worldAffinities": {
            "magic": 100,
            "super": 100
          }
        },
        {
          "id": "leyline-sovereign",
          "name": "Leyline Sovereign",
          "cost": 80,
          "description": "Taps directly into the planet's raw magical currents, granting functionally limitless mana.",
          "worldAffinities": {
            "magic": 100,
            "game": 25,
            "mythos": 75
          }
        },
        {
          "id": "matter-reconstruction",
          "name": "Matter Reconstruction",
          "cost": 80,
          "description": "Disassembles and reassembles the atomic structure of non-living matter at a touch into any shape, element, or machine.",
          "worldAffinities": {
            "magic": 100,
            "game": 25,
            "super": 100,
            "mythos": 75
          }
        },
        {
          "id": "elemental-transmutation",
          "name": "Elemental Transmutation",
          "cost": 20,
          "description": "Converts raw mana into basic elements such as sparks, water, gusts of wind, or stone.",
          "worldAffinities": {
            "magic": 100,
            "xianxia": 50,
            "super": 50
          }
        },
        {
          "id": "gravity-nudge",
          "name": "Gravity Nudge",
          "cost": 15,
          "description": "Alters local gravity on small objects or yourself for a few seconds, enabling wall-running or projectile deflection.",
          "worldAffinities": {
            "magic": 100,
            "super": 100
          }
        }
      ]
    },
    {
      "id": "chi-powers",
      "title": "Powers: Chi & Martial",
      "description": "Internal energy cultivation, meridian manipulation, and transcendent martial arts.",
      "mode": "multiple",
      "items": [
        {
          "id": "idle-master",
          "name": "Idle Master",
          "cost": 20,
          "description": "When completely motionless and doing nothing at all, you generate 3 seconds of pure lifespan for every 1 second spent idle (a net gain of 2 seconds per second), while subtly passively cultivating your body.",
          "worldAffinities": {
            "normal": 50,
            "xianxia": 100,
            "wuxia": 75,
            "game": 100
          }
        },
        {
          "id": "life-burning-passion",
          "name": "Life Burning Passion",
          "cost": 40,
          "description": "Converts your stored lifespan into explosive physical, mental, and energy amplification. Safely burns up to 1 year of lifespan at once for army-shattering power before triggering burnout; pushing past 1 year grants catastrophic strength at the risk of instant death.",
          "worldAffinities": {
            "normal": 50,
            "xianxia": 100,
            "wuxia": 100,
            "super": 75,
            "mythos": 75
          }
        },

        {
          "id": "acupoint-mastery",
          "name": "Acupoint Mastery",
          "cost": 10,
          "description": "Knows every meridian node on the human body to paralyze foes, stop bleeding, or trigger adrenaline bursts with a finger tap.",
          "worldAffinities": {
            "normal": 25,
            "xianxia": 100,
            "wuxia": 100,
            "super": 50
          }
        },
        {
          "id": "feather-step-qinggong",
          "name": "Feather-Step Qinggong",
          "cost": 10,
          "description": "Distributes internal energy into your soles to sprint across water, scale vertical walls, and glide over treetops.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 100
          }
        },
        {
          "id": "spiritual-sense",
          "name": "Spiritual Sense",
          "cost": 10,
          "description": "Projects consciousness outward in a wide radius to see through walls, track hidden enemies, and inspect items in 360 degrees.",
          "worldAffinities": {
            "magic": 25,
            "xianxia": 100,
            "wuxia": 75
          }
        },
        {
          "id": "iron-stomach-alchemy",
          "name": "Iron Stomach Alchemy",
          "cost": 10,
          "description": "Automatically purifies pill toxins and medicinal backlash, letting you consume raw spirit herbs and pills without side effects.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 50
          }
        },
        {
          "id": "iron-shirt-conditioning",
          "name": "Iron Shirt Conditioning",
          "cost": 20,
          "description": "Circulates internal energy beneath your skin to make your body as hard as tempered steel against ordinary blades and arrows.",
          "worldAffinities": {
            "normal": 25,
            "xianxia": 100,
            "wuxia": 100
          }
        },
        {
          "id": "soul-fire-forge",
          "name": "Soul-Fire Forge",
          "cost": 20,
          "description": "Manifests a unique internal flame ideal for refining high-grade alchemical pills or tempering sentient spirit weapons.",
          "worldAffinities": {
            "magic": 25,
            "xianxia": 100,
            "wuxia": 50
          }
        },
        {
          "id": "formation-eye",
          "name": "Formation Eye",
          "cost": 20,
          "description": "Instantly sees the nodes and Qi flow within killing arrays and defensive formations to walk through or dismantle them.",
          "worldAffinities": {
            "magic": 25,
            "xianxia": 100,
            "wuxia": 50
          }
        },
        {
          "id": "meridian-reversal",
          "name": "Meridian Reversal",
          "cost": 40,
          "description": "Temporarily inverts internal energy flow to double explosive strength and speed, or reflect enemy strikes with twice the force.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 100
          }
        },
        {
          "id": "heart-of-the-blade",
          "name": "Heart of the Blade",
          "cost": 40,
          "description": "Achieves total unity with your weapon, letting you anticipate strikes before they happen and slice solid stone with standard steel.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 100,
            "super": 50,
            "mythos": 75
          }
        },
        {
          "id": "sword-intent-manifestation",
          "name": "Sword Intent Manifestation",
          "cost": 40,
          "description": "Reaches conceptual blade mastery, projecting invisible, armor-piercing sword energy from any object or your bare fingers.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 75,
            "mythos": 75
          }
        },
        {
          "id": "nirvana-rebirth-body",
          "name": "Nirvana Rebirth Body",
          "cost": 40,
          "description": "Permanently evolves your flesh, bones, and Qi density to become exponentially stronger every time you survive near-death injuries.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 25,
            "mythos": 75
          }
        },
        {
          "id": "return-to-uncarved-block",
          "name": "Return to Uncarved Block",
          "cost": 80,
          "description": "Transcends rigid martial forms; every casual breath and step carries the full weight of your internal energy.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 100
          }
        },
        {
          "id": "chaos-dao-physique",
          "name": "Chaos Dao Physique",
          "cost": 80,
          "description": "Comprehends cosmic laws simply by observing nature and seamlessly merges conflicting elemental energies into devastating attacks.",
          "worldAffinities": {
            "xianxia": 100,
            "wuxia": 25,
            "game": 25,
            "super": 25,
            "mythos": 75
          }
        }
      ]
    },
    {
      "id": "divine-powers",
      "title": "Powers: Divine & Mythic",
      "description": "Sacred blessings, mythic authorities, fate manipulation, and legendary prowess.",
      "mode": "multiple",
      "items": [
        {
          "id": "omen-sight",
          "name": "Omen Sight",
          "cost": 10,
          "description": "Reads the threads of fate in stars, flames, or water for cryptic but accurate glimpses of imminent danger or opportunity.",
          "worldAffinities": {
            "magic": 50,
            "xianxia": 75,
            "mythos": 100
          }
        },
        {
          "id": "sacred-sanctuary",
          "name": "Hallowed Presence",
          "cost": 10,
          "description": "Exudes a subtle aura of sanctity that repels minor undead, dispels trivial curses, and keeps your clothing clean.",
          "worldAffinities": {
            "magic": 75,
            "mythos": 100
          }
        },
        {
          "id": "oath-binder",
          "name": "Oath-Binder",
          "cost": 15,
          "description": "Seals spoken promises with divine weight; breaking a sworn oath inflicts immediate karmic misfortune on the betrayer.",
          "worldAffinities": {
            "magic": 50,
            "xianxia": 75,
            "mythos": 100
          }
        },
        {
          "id": "divine-guise",
          "name": "Mortal Glamour",
          "cost": 15,
          "description": "Cloaks your true aura and divine pressure, allowing you to walk among kings or beggars completely unnoticed.",
          "worldAffinities": {
            "magic": 50,
            "xianxia": 50,
            "mythos": 100
          }
        },
        {
          "id": "ambrosia-miracle",
          "name": "Miracle of Sustenance",
          "cost": 25,
          "description": "Blesses ordinary food and water into divine ambrosia that cures exhaustion, purges minor afflictions, and feeds dozens from a single loaf.",
          "worldAffinities": {
            "magic": 50,
            "mythos": 100
          }
        },
        {
          "id": "fate-weaver",
          "name": "Red Thread of Fate",
          "cost": 30,
          "description": "Perceives the invisible bonds of destiny connecting people and subtly nudges coincidences to orchestrate fateful meetings.",
          "worldAffinities": {
            "xianxia": 75,
            "mythos": 100
          }
        },
        {
          "id": "divine-smite",
          "name": "Heavenly Judgment",
          "cost": 40,
          "description": "Calls down a pillar of purifying celestial fire that annihilates corruption, fiends, and defilers while leaving allies unharmed.",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 75,
            "mythos": 100
          }
        },

        {
          "id": "relic-bearer",
          "name": "Relic Bearer",
          "cost": 20,
          "description": "Cursed artifacts, divine weapons, and sentient treasures recognize you as worthy, waiving lethal drawbacks and unlocking true abilities.",
          "worldAffinities": {
            "magic": 50,
            "xianxia": 75,
            "wuxia": 25,
            "mythos": 100
          }
        },
        {
          "id": "silver-tongued-bard",
          "name": "Silver-Tongued Bard",
          "cost": 20,
          "description": "Infuses your voice with mythic enchantment to soothe raging monsters, bargain with trickster spirits, and inspire allies.",
          "worldAffinities": {
            "mythos": 100
          }
        },
        {
          "id": "monster-slayers-bane",
          "name": "Monster Slayer's Bane",
          "cost": 40,
          "description": "Allows your attacks to bypass the mythic invulnerabilities, regeneration, and immortality clauses of legendary beasts and titans.",
          "worldAffinities": {
            "mythos": 100
          }
        },
        {
          "id": "heroic-labors",
          "name": "Heroic Labors",
          "cost": 40,
          "description": "Scales up your physical might, speed, and endurance to match the legend whenever facing overwhelming armies or giants.",
          "worldAffinities": {
            "mythos": 100
          }
        },
        {
          "id": "apotheosis-spark",
          "name": "Apotheosis Spark",
          "cost": 80,
          "description": "Grants a nascent divine domain of your choice, letting you draw power from mortal belief, grant blessings, and wield god-like authority.",
          "worldAffinities": {
            "xianxia": 75,
            "game": 25,
            "super": 25,
            "mythos": 100
          }
        }
      ]
    },
    {
      "id": "other-powers",
      "title": "Powers: Other",
      "description": "System, meta, and utility abilities that do not fit the other categories.",
      "mode": "multiple",
      "items": [
        {
          "id": "divergent-destiny",
          "name": "Divergent Destiny",
          "cost": 30,
          "description": "you Summon a you, or did she/he summon you. they are an inverted counterpart of yourself—opposite in sex, personality, and strengths, yet sharing your exact core ideals. you could say they are you and you are them but in different hardware. If you are shy and brawny, they are bold and brilliant; your weaknesses are their mastery, and their weaknesses are your mastery, supplementing each others flaws. Reality bends so others perceive you both as the exact same person even if you stand side-by-side. others only see you as 2 of the same people. treating you like you've always been like that.(build a character opposite in perspective of your own but with teh same goal. for example if you're going for a brilliant strategist, your counterpart will go for the perfect executor. they also must purchase this power.)",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 50,
            "game": 100,
            "super": 100,
            "mythos": 75
          }
        },
        {
          "id": "other-life",
          "name": "Other Life",
          "cost": 40,
          "description": "Every night while asleep, your consciousness hijacks the body of another person in a vivid dream-world with specific missions to complete. The longer you linger, the more the world actively turns hostile to kill you and force you awake; completing tasks before waking lets you bring back a skill, attribute boost, or trait.",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 75,
            "game": 100,
            "mythos": 75
          }
        },
        {
          "id": "daily-reincarnation",
          "name": "Daily Reincarnation",
          "cost": 80,
          "description": "Once per day, you experience a text based simulation that plays out your entire future from the present moment until your death. Upon finishing the simulation, you can choose one to inherit a skill, an item, or trait your simulation developed.",
          "worldAffinities": {
            "xianxia": 100,
            "game": 100,
            "mythos": 75
          }
        },

        {
          "id": "item-appraisal",
          "name": "Inspect / Appraisal",
          "cost": 10,
          "description": "Displays status screens, skill lists, hidden properties, history, and weak points of any inspected item, monster, or person.",
          "worldAffinities": {
            "magic": 75,
            "xianxia": 25,
            "game": 100
          }
        },
        {
          "id": "familiar-bond",
          "name": "Familiar Bond",
          "cost": 15,
          "description": "Forms a telepathic link with a normal animal or small magical creature, sharing senses and helping it grow stronger.",
          "worldAffinities": {
            "magic": 75,
            "game": 100,
            "mythos": 100
          }
        },
        {
          "id": "danger-sense",
          "name": "Danger Sense",
          "cost": 20,
          "description": "Triggers a sharp psychic warning a split second before any threat occurs, granting near-immunity to ambushes and traps.",
          "worldAffinities": {
            "normal": 50,
            "wuxia": 75,
            "game": 50,
            "super": 100
          }
        },
        {
          "id": "synergy-link",
          "name": "Synergy Link",
          "cost": 20,
          "description": "Physical, mental, and magical abilities passively strengthen one another as you train.",
          "worldAffinities": {
            "xianxia": 25,
            "game": 100
          }
        },
        {
          "id": "karma-ledger",
          "name": "Karma Ledger",
          "cost": 20,
          "description": "You can perceive what your actions do to others. specifically their thoughts about it. steal their bread, you might see if they didn't think fondly of it.",
          "worldAffinities": {
            "xianxia": 100,
            "game": 100,
            "mythos": 100
          }
        },
        {
          "id": "loot-magnet",
          "name": "Loot Magnet",
          "cost": 20,
          "description": "Dramatically increases drop rates for rare items, gold, and hidden quest triggers from random npcs, dungeons and bosses. what they drop is dependent on the world. in xianxia it might just mean the boss monster you killed was carrying all his family wealth, or your in a detective story and defeating the enemy gives clues.",
          "worldAffinities": {
            "game": 100,
            "super": 25
          }
        },
        {
          "id": "skill-synth",
          "name": "Skill Synth",
          "cost": 20,
          "description": "Fuses two or more maxed-out active or passive skills together to create unique, higher-tier hybrid abilities. as a side grade you have a skill panel to see your progress.",
          "worldAffinities": {
            "game": 100,
            "mythos": 25
          }
        },
        {
          "id": "skill-copy",
          "name": "Skill Copy",
          "cost": 25,
          "description": "Learns the basics of a mundane skill or fighting style after watching someone perform it for a few minutes. Mundane skill is the skill mundane to that specific world.",
          "worldAffinities": {
            "normal": 50,
            "wuxia": 100,
            "game": 100,
            "super": 50
          }
        },
        {
          "id": "luck-manipulation",
          "name": "Luck Manipulation",
          "cost": 30,
          "description": "Subtly tilts everyday probabilities in your favor.",
          "worldAffinities": {
            "xianxia": 25,
            "game": 100,
            "mythos": 100
          }
        },
        {
          "id": "save-state",
          "name": "Save & Load Anchor",
          "cost": 35,
          "description": "Places one mental bookmark per day and reverts you back to that exact state and location if things go wrong.",
          "worldAffinities": {
            "game": 100,
            "super": 25,
            "mythos": 25
          }
        },
        {
          "id": "classless-versatility",
          "name": "Classless Versatility",
          "cost": 40,
          "description": "Ignores all class, alignment, and stat prerequisites, allowing you to equip forbidden gear and learn mutually exclusive skills.",
          "worldAffinities": {
            "game": 100,
            "mythos": 25
          }
        },
        {
          "id": "quest-compass",
          "name": "Objective Wayfinder",
          "cost": 10,
          "description": "Manifests a subtle HUD marker pointing toward your current goal, lost items, or hidden entrances.",
          "worldAffinities": {
            "game": 100,
            "super": 25
          }
        },
        {
          "id": "hud-minimap",
          "name": "Tactical Minimap",
          "cost": 15,
          "description": "Projects a corner radar in your vision displaying nearby terrain, neutral NPCs, and hostiles within 50 meters.",
          "worldAffinities": {
            "game": 100,
            "super": 50
          }
        },

        {
          "id": "admin-console",
          "name": "Admin Console",
          "cost": 80,
          "description": "Directly edits minor system parameters in your surroundings, such as altering gravity values, toggling collision, or rewriting status buffs.",
          "worldAffinities": {
            "game": 100,
            "super": 25,
            "mythos": 25
          }
        }
      ]
    },
    {
      "id": "local-power-talent",
      "title": "Powers: Local Power Talent",
      "description": "Choose your aptitude for powers native to the world you selected.",
      "mode": "single",
      "items": [
        {
          "id": "local-power-talent-minor",
          "name": "Minor",
          "cost": 10,
          "description": "You have a minor natural aptitude for learning and using powers native to this world."
        },
        {
          "id": "local-power-talent-moderate",
          "name": "Moderate",
          "cost": 20,
          "description": "You have a moderate natural aptitude for learning and using powers native to this world."
        },
        {
          "id": "local-power-talent-high",
          "name": "High",
          "cost": 40,
          "description": "You have a high natural aptitude for learning and using powers native to this world."
        },
        {
          "id": "local-power-talent-genius",
          "name": "Genius",
          "cost": 80,
          "description": "You have genius-level natural aptitude for learning and using powers native to this world."
        }
      ]
    },
    {
      "id": "drawbacks",
      "title": "Drawbacks",
      "description": "Optional complications.",
      "mode": "multiple",
      "items": [
        {
          "id": "honesty-compulsion",
          "name": "Honesty Compulsion",
          "cost": -10,
          "description": "You cannot tell a direct lie. You may omit details or phrase things cleverly, but false statements cause sharp headaches."
        },
        {
          "id": "cant-hide-a-secret",
          "name": "Can't Hide a Secret",
          "cost": -30,
          "requires": [
            "honesty-compulsion"
          ],
          "description": "You cannot keep a secret. Your face gives away what you are trying to hide."
        },
        {
          "id": "aura-that-attracts-flies",
          "name": "Aura That Attracts Flies",
          "cost": -40,
          "description": "Enemies keep flocking to you even when you are doing nothing. You could be walking down the sidewalk and a goon will still come over to try to take your wallet; they just keep coming."
        },
        {
          "id": "hit-me-aura",
          "name": "Hit Me Aura",
          "cost": -20,
          "description": "Your actions or words attract hate and annoyance, even when you do not mean to provoke anyone."
        },
        {
          "id": "golden-apple-of-my-eye",
          "name": "Golden Apple of My Eye",
          "cost": -20,
          "description": "Someone is infatuated with you. They can become irrationally protective, insisting they know what is best for you."
        },
        {
          "id": "apple-of-discord",
          "name": "Apple of Discord",
          "cost": -30,
          "requires": [
            "golden-apple-of-my-eye"
          ],
          "description": "Multiple people want you for themselves, and they are all too happy to make sure everyone knows it."
        },
        {
          "id": "garbage-truck",
          "name": "Garbage Truck",
          "cost": -10,
          "costWhenSelected": {
            "choiceId": "golden-apple-of-my-eye",
            "cost": -30
          },
          "description": "You have a distinct smell that drives away people you like; no cologne can cover it. People who cannot smell are immune. If you also have Golden Apple of My Eye, those affected by it can find you by smell, increasing this drawback's reward to 30 points."
        },
        {
          "id": "strange",
          "name": "Strange",
          "cost": -10,
          "description": "People look at you and think you are strange."
        },
        {
          "id": "dangerously-handsome",
          "name": "Dangerously Handsome",
          "cost": -10,
          "description": "You attract the attention of a handsome man, even if you are not handsome yourself. People who hate handsome men still want to see you explode."
        },
        {
          "id": "funny-man",
          "name": "Funny Man",
          "cost": -40,
          "description": "The world conspires to make you the butt of the joke in some way."
        },
        {
          "id": "main-character",
          "name": "Main Character",
          "cost": -40,
          "description": "You are the hero of the play, the main character, and the target. Adventure is more likely to find you."
        },
        {
          "id": "inherited-karma",
          "name": "Inherited Karma",
          "cost": -10,
          "requires": [
            "main-character"
          ],
          "requiresKnownWorld": true,
          "costMultipliers": {
            "world-type": {
              "magic": 2,
              "wuxia": 2,
              "game": 2,
              "super": 2,
              "mythos": 2,
              "xianxia": 3
            },
            "genre": {
              "adventure": 2,
              "dangerous": 3,
              "dystopian": 4,
              "collapse": 4
            }
          },
          "description": "You are the Maincharater of your selected world. all their headaches, karma, and fate are yours to carry. this act similarly to borrowing a patrons karma. event's that happen to the Maincharacter are yours to experience. if this drawback is taken with the older than 16 drawback. you wake up at the beginning of the story, no matter what age. side note, your karma also Influences them. so it's not a 100% accurate beginning. more like it's a you that doesn't have your memories if you have old soul so no this isn't body snatching."
        },
        {
          "id": "world-mix-and-match",
          "name": "World Mix and Match",
          "cost": -10,
          "repeatable": true,
          "repeatUnit": "extra world",
          "repeatLabel": "+10 pts each (Permanent: 3×)",
          "description": "Multiple Worlds Conjoined into a monstrosity to form a Mix of Multiple Worlds. some restrictions get stronger, while some gets lighter. the story remains the same in some form but some parts may change."
        },
        {
          "id": "hero-syndrome",
          "name": "Hero Syndrome",
          "cost": -30,
          "description": "You are infected with the urge to save everyone. Just remember: people die when they are killed."
        },
        {
          "id": "number-one",
          "name": "Number 1",
          "cost": -40,
          "description": "You have a rival who grows at the same rate as you. If they surpass you, you lose your power. If they die, another rival will take their place."
        },
        {
          "id": "sensory-overload",
          "name": "Sensory Overload",
          "cost": -10,
          "description": "Heightened senses cannot be turned down, making crowds, bright lights, and strong smells painful without protection."
        },
        {
          "id": "bounty-target",
          "name": "Bounty Target",
          "cost": -20,
          "description": "A powerful local guild, faction, or monster hunter starts with your description and actively tracks you."
        },
        {
          "id": "code-of-honor",
          "name": "Code of Honor",
          "cost": -20,
          "description": "You are bound by a strict personal code."
        },
        {
          "id": "technological-bane",
          "name": "Technological Bane",
          "cost": -20,
          "description": "Technology fails when you try to work with it."
        },
        {
          "id": "lazy",
          "name": "Lazy",
          "cost": -10,
          "description": "You feel persistently lazy."
        },
        {
          "id": "depressed",
          "name": "Depressed",
          "cost": -20,
          "description": "You experience a persistent feeling of sadness."
        },
        {
          "id": "yuri-power",
          "name": "yuri power",
          "cost": -10,
          "description": "the world you enter has an absurd male to female ratio, remember that guy? well his a girl now. that said most girls are now lesbians. how about the next generation? uh don't ask me."
        },
        {
          "id": "happy",
          "name": "Happy",
          "cost": -10,
          "description": "in your eyes the world is sunshine and rainbows. see that gruesome scene. well actually that blood and guts are sugar and marshmalows. give it a try. it'll taste metalic but isn't that normal?."
        }
        ,
        {
          "id": "older-than-16",
          "name": "older than 16",
          "cost": -20,
          "requires": [
            "old-soul"
          ],
          "description": "Your Previous Memories is harder to remember. so much so that at the age of 16 younger you feel a form of déjà vu on things you've done in you're previous life. you wake your memories randomly from age 16-30 and much more likely during emotional highs."
        }
      ]
    },
    {
      "id": "appearance-ethnicity",
      "title": "Appearance: Ethnicity",
      "description": "Describe your ethnicity, ancestry, and any real-world or fictional details you want.",
      "mode": "single",
      "items": []
    },
    {
      "id": "appearance-face",
      "title": "Appearance: Face",
      "description": "Your facial appearance. Higher tiers require the listed allocated Constitution.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-face-mother",
          "name": "A Face Only a Mother Could Love",
          "cost": -5,
          "description": "An unusually unattractive face; gain 5 points."
        },
        {
          "id": "appearance-face-plain",
          "name": "Plain",
          "cost": 0,
          "description": "An unremarkable, ordinary appearance."
        },
        {
          "id": "appearance-face-pleasant",
          "name": "Pleasant",
          "cost": 0,
          "requiresStats": {
            "constitution": 6
          },
          "description": "A pleasant, appealing face. Requires an effective Constitution of 6 or more, including physique modifiers."
        },
        {
          "id": "appearance-face-striking",
          "name": "Striking",
          "cost": 0,
          "requiresStats": {
            "constitution": 8
          },
          "description": "Distinctive features that draw attention. Requires an effective Constitution of 8 or more, including physique modifiers."
        },
        {
          "id": "appearance-face-stunning",
          "name": "Stunning",
          "cost": 0,
          "requiresStats": {
            "constitution": 10
          },
          "description": "Exceptionally beautiful or handsome features. Requires an effective Constitution of 10 or more, including physique modifiers."
        },
        {
          "id": "appearance-face-godly",
          "name": "Godly",
          "cost": 0,
          "requiresStats": {
            "constitution": 11
          },
          "description": "An almost impossibly beautiful or handsome face. Requires an effective Constitution of 11 or more, including physique modifiers."
        }
      ]
    },
    {
      "id": "appearance-body-type",
      "title": "Appearance: Body Type",
      "description": "Your natural build. Athletic and muscular options require the listed allocated Strength.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-body-big-boned",
          "name": "Big-Boned",
          "cost": -10,
          "description": "A larger frame and hitbox that uses more energy; gain 10 points."
        },
        {
          "id": "appearance-body-chubby",
          "name": "Chubby",
          "cost": -5,
          "description": "A softer build that uses more energy; gain 5 points."
        },
        {
          "id": "appearance-body-thin",
          "name": "Thin",
          "cost": -5,
          "description": "A lean build that loses more fat than it should; gain 5 points."
        },
        {
          "id": "appearance-body-average",
          "name": "Average",
          "cost": 0,
          "description": "An ordinary build with no notable extremes."
        },
        {
          "id": "appearance-body-toned",
          "name": "Toned",
          "cost": 0,
          "requiresStats": {
            "strength": 6
          },
          "description": "A visibly fit, defined build. Requires an effective Strength of 6 or more, including physique modifiers."
        },
        {
          "id": "appearance-body-athletic",
          "name": "Athletic",
          "cost": 0,
          "requiresStats": {
            "strength": 8
          },
          "description": "A strong, athletic physique. Requires an effective Strength of 8 or more, including physique modifiers."
        },
        {
          "id": "appearance-body-muscular",
          "name": "Muscular",
          "cost": 0,
          "requiresStats": {
            "strength": 10
          },
          "description": "A heavily developed muscular build. Requires an effective Strength of 10 or more, including physique modifiers."
        },
        {
          "id": "appearance-body-adonis",
          "name": "Adonis",
          "cost": 0,
          "requiresStats": {
            "strength": 11
          },
          "description": "An exceptionally sculpted physique. Requires an effective Strength of 11 or more, including physique modifiers."
        }
      ]
    },
    {
      "id": "appearance-height",
      "title": "Appearance: Height",
      "description": "Choose your stature, or randomize it.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-height-diminutive",
          "name": "Diminutive",
          "cost": 0,
          "description": "Noticeably tiny stature, well under five feet tall with compact proportions."
        },
        {
          "id": "appearance-height-short",
          "name": "Short",
          "cost": 0,
          "description": "Below average height, roughly between 5'0\" and 5'4\"."
        },
        {
          "id": "appearance-height-average",
          "name": "Average",
          "cost": 0,
          "description": "Standard, middle-of-the-road height, roughly between 5'5\" and 5'10\"."
        },
        {
          "id": "appearance-height-tall",
          "name": "Tall",
          "cost": 0,
          "description": "Above average stature with longer limbs, roughly between 5'11\" and 6'3\"."
        },
        {
          "id": "appearance-height-towering",
          "name": "Towering",
          "cost": 0,
          "description": "Imposing, head-and-shoulders taller than most people, around 6'4\" to 6'10\"."
        },
        {
          "id": "appearance-height-gigantic",
          "name": "Gigantic",
          "cost": 0,
          "description": "Massive, near-superhuman height exceeding seven feet tall."
        }
      ]
    },
    {
      "id": "appearance-hair-color",
      "title": "Appearance: Hair Color",
      "description": "Choose your hair color.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-hair-jet-black",
          "name": "Jet Black",
          "cost": 0,
          "description": "Deep, pure black that absorbs light with a subtle dark sheen."
        },
        {
          "id": "appearance-hair-dark-brown",
          "name": "Dark Brown",
          "cost": 0,
          "description": "Rich, earthy espresso or chocolate tones."
        },
        {
          "id": "appearance-hair-light-brown",
          "name": "Light Brown",
          "cost": 0,
          "description": "Warm chestnut, hazel, or soft caramel shades."
        },
        {
          "id": "appearance-hair-dirty-blonde",
          "name": "Dirty Blonde",
          "cost": 0,
          "description": "Muted, sandy mix of light brown and dull gold."
        },
        {
          "id": "appearance-hair-golden-blonde",
          "name": "Golden Blonde",
          "cost": 0,
          "description": "Bright, warm yellow-gold strands that catch the sunlight."
        },
        {
          "id": "appearance-hair-platinum-blonde",
          "name": "Platinum Blonde",
          "cost": 0,
          "description": "Pale, icy near-white blonde with a cool silver tint."
        },
        {
          "id": "appearance-hair-auburn",
          "name": "Auburn",
          "cost": 0,
          "description": "Deep reddish-brown with warm copper undertones."
        },
        {
          "id": "appearance-hair-ginger",
          "name": "Ginger",
          "cost": 0,
          "description": "Vibrant, fiery orange-red tones."
        },
        {
          "id": "appearance-hair-silver",
          "name": "Silver",
          "cost": 0,
          "description": "Sleek, metallic gray-white with a cool sheen."
        },
        {
          "id": "appearance-hair-snow-white",
          "name": "Snow White",
          "cost": 0,
          "description": "Pure, stark white completely devoid of pigment."
        },
        {
          "id": "appearance-hair-pastel",
          "name": "Pastel",
          "cost": 0,
          "description": "Soft, muted shades like baby pink, lavender, or mint."
        },
        {
          "id": "appearance-hair-neon",
          "name": "Neon",
          "cost": 0,
          "description": "Bright, hyper-saturated colors like electric blue, crimson, or lime."
        },
        {
          "id": "appearance-hair-ombre",
          "name": "Ombre",
          "cost": 0,
          "description": "Gradually fades from a darker shade at the roots to a lighter or contrasting color at the tips."
        },
        {
          "id": "appearance-hair-streaked",
          "name": "Streaked",
          "cost": 0,
          "description": "Base hair color accented with bold, contrasting highlights or strands."
        }
      ]
    },
    {
      "id": "appearance-hair-type",
      "title": "Appearance: Hair Type",
      "description": "Choose your hairstyle or hair texture.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-hair-type-bald",
          "name": "Bald",
          "cost": 0,
          "description": "Completely smooth and hairless scalp."
        },
        {
          "id": "appearance-hair-type-buzzed",
          "name": "Buzzed",
          "cost": 0,
          "description": "Very closely cropped, uniform stubble covering the head."
        },
        {
          "id": "appearance-hair-type-short",
          "name": "Short",
          "cost": 0,
          "description": "Trimmed neat and close, stopping above the ears and collar."
        },
        {
          "id": "appearance-hair-type-styled",
          "name": "Styled",
          "cost": 0,
          "description": "Carefully shaped, parted, or sculpted into a deliberate cut."
        },
        {
          "id": "appearance-hair-type-long",
          "name": "Long",
          "cost": 0,
          "description": "Flowing strands that reach down past the shoulders or back."
        },
        {
          "id": "appearance-hair-type-spiky",
          "name": "Spiky",
          "cost": 0,
          "description": "Sharp, pointed tufts standing upright or outward in jagged angles."
        },
        {
          "id": "appearance-hair-type-curly",
          "name": "Curly",
          "cost": 0,
          "description": "Dense, springy ringlets and tight spirals with plenty of volume."
        },
        {
          "id": "appearance-hair-type-wavy",
          "name": "Wavy",
          "cost": 0,
          "description": "Soft, loose S-shaped bends that fall naturally around the face."
        },
        {
          "id": "appearance-hair-type-braided",
          "name": "Braided",
          "cost": 0,
          "description": "Woven neatly into tight plaits, cornrows, or intricate locks."
        },
        {
          "id": "appearance-hair-type-messy",
          "name": "Messy",
          "cost": 0,
          "description": "Tousled, uneven strands falling in loose, untamed layers."
        }
      ]
    },
    {
      "id": "appearance-eye-color",
      "title": "Appearance: Eye Color",
      "description": "Choose your eye color.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-eyes-obsidian",
          "name": "Obsidian",
          "cost": 0,
          "description": "Deep, near-black irises where the pupil barely stands out."
        },
        {
          "id": "appearance-eyes-dark-brown",
          "name": "Dark Brown",
          "cost": 0,
          "description": "Rich, warm chocolate or coffee tones."
        },
        {
          "id": "appearance-eyes-amber",
          "name": "Amber",
          "cost": 0,
          "description": "Glowing, golden-brown or copper irises with warm depth."
        },
        {
          "id": "appearance-eyes-hazel",
          "name": "Hazel",
          "cost": 0,
          "description": "Blended mix of green, gold, and light brown flecks."
        },
        {
          "id": "appearance-eyes-emerald",
          "name": "Emerald",
          "cost": 0,
          "description": "Vivid, jewel-toned green irises."
        },
        {
          "id": "appearance-eyes-ice-blue",
          "name": "Ice Blue",
          "cost": 0,
          "description": "Pale, crystalline blue with a cool, translucent look."
        },
        {
          "id": "appearance-eyes-sapphire",
          "name": "Sapphire",
          "cost": 0,
          "description": "Deep, saturated ocean blue."
        },
        {
          "id": "appearance-eyes-slate-gray",
          "name": "Slate Gray",
          "cost": 0,
          "description": "Cool, smoky silver-gray irises."
        },
        {
          "id": "appearance-eyes-violet",
          "name": "Violet",
          "cost": 0,
          "description": "Rare, soft purple or lavender-tinted irises."
        },
        {
          "id": "appearance-eyes-crimson",
          "name": "Crimson",
          "cost": 0,
          "description": "Striking, vivid red irises."
        },
        {
          "id": "appearance-eyes-heterochromia",
          "name": "Heterochromia",
          "cost": 0,
          "description": "Two distinctly different colored irises, or a ring of contrasting color around the pupil."
        },
        {
          "id": "appearance-eyes-rainbow",
          "name": "Rainbow",
          "cost": 0,
          "description": "Eyes that sparkle in different shades of color; they are sure to attract attention."
        }
      ]
    },
    {
      "id": "appearance-eye-shape",
      "title": "Appearance: Eye Shape",
      "description": "Choose your eye shape.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-eye-shape-almond",
          "name": "Almond",
          "cost": 0,
          "description": "Balanced, oval shape that tapers neatly at both corners."
        },
        {
          "id": "appearance-eye-shape-round",
          "name": "Round",
          "cost": 0,
          "description": "Large, open, and circular with visible white above or below the iris."
        },
        {
          "id": "appearance-eye-shape-hooded",
          "name": "Hooded",
          "cost": 0,
          "description": "Heavy upper brow bone that partially folds over the eyelid crease."
        },
        {
          "id": "appearance-eye-shape-monolid",
          "name": "Monolid",
          "cost": 0,
          "description": "Smooth upper lid surface without a defined crease."
        },
        {
          "id": "appearance-eye-shape-upturned",
          "name": "Upturned",
          "cost": 0,
          "description": "Outer corners lift slightly upward, creating a subtle cat-eye tilt."
        },
        {
          "id": "appearance-eye-shape-downturned",
          "name": "Downturned",
          "cost": 0,
          "description": "Outer corners angle gently downward for a softer, sloped line."
        },
        {
          "id": "appearance-eye-shape-deep-set",
          "name": "Deep-Set",
          "cost": 0,
          "description": "Positioned further back under a prominent brow ridge."
        },
        {
          "id": "appearance-eye-shape-narrow",
          "name": "Narrow",
          "cost": 0,
          "description": "Sleek, sharp, and horizontally elongated with a focused look."
        }
      ]
    },
    {
      "id": "appearance-teeth",
      "title": "Appearance: Teeth",
      "description": "Choose your teeth.",
      "mode": "single",
      "items": [
        {
          "id": "appearance-teeth-straight",
          "name": "Straight",
          "cost": 0,
          "description": "Evenly aligned, smooth, and uniform rows of flat-edged teeth."
        },
        {
          "id": "appearance-teeth-slightly-crooked",
          "name": "Slightly Crooked",
          "cost": 0,
          "description": "Natural, minor overlaps or subtle tilts that break up uniform symmetry."
        },
        {
          "id": "appearance-teeth-gapped",
          "name": "Gapped",
          "cost": 0,
          "description": "Distinct, small spaces between the front or side teeth."
        },
        {
          "id": "appearance-teeth-buck",
          "name": "Buck",
          "cost": 0,
          "description": "Prominent, slightly oversized upper front teeth that rest noticeably forward."
        },
        {
          "id": "appearance-teeth-snaggletooth",
          "name": "Snaggletooth",
          "cost": 0,
          "description": "A single crooked or overlapping canine that juts out slightly when smiling."
        },
        {
          "id": "appearance-teeth-single-fang",
          "name": "Single Fang",
          "cost": 0,
          "description": "One subtly pointed canine tooth that peeks out even when the mouth is closed."
        },
        {
          "id": "appearance-teeth-vampire",
          "name": "Vampire",
          "cost": 0,
          "description": "Two sleek, elongated, and razor-pointed upper canines among otherwise normal teeth."
        },
        {
          "id": "appearance-teeth-sharp",
          "name": "Sharp",
          "cost": 0,
          "description": "Every tooth tapers to a fine, jagged, triangular point like a shark or predator."
        },
        {
          "id": "appearance-teeth-tusks",
          "name": "Tusks",
          "cost": 0,
          "description": "Thick, curved lower canines that jut upward past the bottom lip."
        }
      ]
    },
    {
      "id": "previous-life-companions",
      "title": "Companions: Previous Life Companion",
      "description": "Spend Karma to form karmic bonds that last more than 1 life. they can reincarnate as someone in the world with similar karma, or reincarnates as their own person.",
      "mode": "multiple",
      "items": [
        {
          "id": "tie-fated-family",
          "name": "Fated Family",
          "cost": 10,
          "description": "Your previous family reincarnates alongside you, developing similarly and holding the exact same souls in your next life."
        },
        {
          "id": "tie-soul-mate",
          "name": "Soul Mate",
          "cost": 15,
          "description": "Your True Love('s) reincarnates with you. You might trigger their memory back with as simple as eye contact or as difficult as a kiss on the lips."
        },
        {
          "id": "tie-comrades",
          "name": "Comrades",
          "cost": 10,
          "description": "Your Close friends, allies, or sworn brothers-in-arms return in your next life."
        }
      ]
    }
  ],
  "stats": {
    "starting": 0,
    "description": "Allocate points. One karma point buys one stat point. average stat is 5 and 10 is a super-genius level, above 10 is beyond genius. these Attributes represents your potential and what you can achieve by doing nothing special but doing something special like training allows you to reach it faster.",
    "attributes": [
      {
        "id": "constitution",
        "name": "Constitution",
        "description": "The body's limit and training ceiling. The hard limit for allocated points is twice Constitution."
      },
      {
        "id": "strength",
        "name": "Strength",
        "description": "The ability to lift."
      },
      {
        "id": "endurance",
        "name": "Endurance",
        "description": "The ability to keep moving."
      },
      {
        "id": "agility",
        "name": "Agility",
        "description": "The ability to move quickly."
      },
      {
        "id": "perception",
        "name": "Perception",
        "description": "The body's senses: noticing social cues, seeing farther, smelling better, and more."
      },
      {
        "id": "intelligence",
        "name": "Intelligence",
        "description": "A stat referenced by the physique modifiers; no further definition is supplied in the source."
      }
    ],
  }
};
