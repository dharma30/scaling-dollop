const startDate = localDate(2026, 5, 19);
const herName = "Ummu Habeeba Fathima";

const dailyLetters = [
  {
    title: "I Am Right Here",
    quote: "You do not have to be strong every minute to be loved every second.",
    letter: "Whatever there or not, I am there. Today you do not need to solve your whole heart. Breathe slowly, eat a little, rest a little, and let my love sit beside your low mood without judging it."
  },
  {
    title: "My First Thought",
    quote: "My love comes in small ordinary ways too.",
    letter: "Habeeba, my mind comes to you in the smallest moments. I think about your tiredness, your smile, your body, your Amma journey, and the little life with you. My love is not only big words; it stays in every normal second too."
  },
  {
    title: "HD Mode",
    quote: "Habeeba and Dharma, two names, one small world.",
    letter: "HD is our soft mode. When the world feels too loud, come here and remember that one person is choosing you fully. I see your smile, your tiredness, your anger, your cute fight, and still I choose you."
  },
  {
    title: "One Step Behind You",
    quote: "29 to 30, 6 to 7, 2000 to 2001 - our own little logic.",
    letter: "Your day is 29, mine is 30. Your month is 6, mine is 7. Your year is 2000, mine is 2001. I like being one step behind you like that, ready to catch you, ready to follow you, ready to call you mine with respect."
  },
  {
    title: "Soft Fight, Soft Heart",
    quote: "Even when we fight, my care does not leave the room.",
    letter: "Some days we may talk loudly, some days we may go silent, but my heart stays in the same place. I do not want a perfect love. I want our love, with care after anger and a smile after stubbornness."
  },
  {
    title: "Four Months Brave Amma",
    quote: "Slow is still strong when your body is carrying love.",
    letter: "You are four months brave, my Amma. Even when your body feels heavy and your heart feels full, I see a woman doing something beautiful. I am proud of you in the quiet moments too."
  },
  {
    title: "Same Sky Star",
    quote: "Long distance can separate places, not promises.",
    letter: "\u0b89\u0ba9\u0bcd\u0ba9\u0bc8 \u0b85\u0bb3\u0bcd\u0bb3\u0bbf\u0baf\u0bc6\u0b9f\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1 \u0b8e\u0ba9\u0bcd \u0b95\u0bb0\u0bc1\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bc8\u0b95\u0bcd\u0b95 \u0ba8\u0bbf\u0ba9\u0bc8\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bc7\u0ba9\u0bcd. That is how close I want to keep you in my heart. Even from distance, my love stays near your tiredness, near your body, near you and the little life with you."
  },
  {
    title: "Luv U, Love You, I Love You",
    quote: "Three lines, one truth.",
    letter: "Luv u when we are playful. Love you when we are soft. I love you when I want you to feel the full weight of it. Every version is real, and every version is yours."
  },
  {
    title: "My Person",
    quote: "Mine means home, not holding too tight.",
    letter: "When I say you are mine, I mean you are my person, my home feeling, my safest name. Not pressure, not control, only a promise that I will treat your heart like something precious."
  },
  {
    title: "One Tiny Smile",
    quote: "A small smile can be a full victory.",
    letter: "If today gives you only one tiny smile, keep it for me. I will keep ten prayers, ten jokes, and ten careful reminders ready for you. Your little smile can make my whole day move."
  },
  {
    title: "I See You As Me",
    quote: "Your pain is not yours alone when I love you like this.",
    letter: "I see you as me. So if you feel down, I do not look from far away. I feel pulled close. Let me be gentle with the parts of you that are tired."
  },
  {
    title: "No Pressure Today",
    quote: "Rest is also a way of moving forward.",
    letter: "Today, no pressure to be cheerful. No pressure to talk perfectly. No pressure to carry everyone. Just be my Habeeba, exactly as you are, and let the day be smaller than your heart."
  },
  {
    title: "Playful Little Smile",
    quote: "Our love can be soft and a little mischievous too.",
    letter: "I miss your naughty little smile, the way one look can start a whole private story between us. Keep that spark safe. Even on low days, it belongs to you."
  },
  {
    title: "My Quiet Promise",
    quote: "The strongest love often sounds like, I am still here.",
    letter: "I am not here only for happy days. I am here when you are tired, moody, silent, hungry, sleepy, overthinking, or needing comfort without explaining why. I am still here."
  },
  {
    title: "Little Life, Big Love",
    quote: "Two hearts in one body deserve double gentleness.",
    letter: "There is a tiny life growing with you, and there is a huge love standing for you. Today I want you to feel protected from both sides: by your strength inside and by my care outside."
  },
  {
    title: "Your Name Feels Like Dua",
    quote: "Some names do not just sound pretty; they calm the room.",
    letter: "Ummu Habeeba Fathima. Your name itself feels soft to me. When I say it, I remember that love can be respectful, playful, emotional, and deeply safe all at once."
  },
  {
    title: "Cute Fight, Soft Heart",
    quote: "Care can be funny and serious at the same time.",
    letter: "Even when you fight with me, I still see my cute Habeeba under that anger. I will listen, I will come closer, and I will try to make your face change from serious to smiling."
  },
  {
    title: "Down Days Are Allowed",
    quote: "Being loved means you do not have to hide the heavy parts.",
    letter: "If you are down today, do not punish yourself for it. Feelings come and go. My care does not come and go like that. It stays, even when your mood cannot."
  },
  {
    title: "Close To My Heart",
    quote: "Distance can touch the body, not the promise.",
    letter: "Wherever I am, my care is close. If I cannot hold your hand in the exact second you need it, look at the sky and let this page hold the message: Dharma is thinking about you."
  },
  {
    title: "The Softest Win",
    quote: "Some days the win is simply not giving up on yourself.",
    letter: "Today does not need to be perfect. I love the quiet effort nobody else sees. Even your smallest try feels big to me because I know how much you are carrying."
  },
  {
    title: "My Favorite Habit",
    quote: "Loving you became the easiest routine in my life.",
    letter: "Checking on you, thinking of you, missing you, praying for you, teasing you a little - these things became my favorite habit. You are everywhere in my normal day."
  },
  {
    title: "Gentle Amma",
    quote: "A mother is allowed to need mothering too.",
    letter: "You are becoming amma, but you are still my Habeeba. You also deserve care, softness, jokes, rest, attention, and someone asking how your heart is doing. I am asking."
  },
  {
    title: "Love Me In Your Way",
    quote: "I do not need perfect words when your heart is real.",
    letter: "Love me in your way. With a message, a look, a scolding, a silence that still trusts me, or one small smile. I will learn your language and keep loving you in mine."
  },
  {
    title: "My Home Feeling",
    quote: "Home is sometimes a person saying, come as you are.",
    letter: "Come as you are today. Messy hair, low mood, sleepy face, overthinking brain, naughty smile, stubborn heart - all accepted. You are my home feeling."
  },
  {
    title: "Before Your Birthday",
    quote: "The days before a birthday can hold love too.",
    letter: "Your birthday is coming, but I do not want to wait until June 29 to celebrate you. I want every day before it to say: you matter now, not only on special days."
  },
  {
    title: "Twenty Six Soon",
    quote: "You are growing, carrying, feeling, becoming.",
    letter: "Soon you turn 26. I hope this next age brings you calmer mornings, safer love, stronger health, deeper smiles, and many moments where you feel chosen without asking."
  },
  {
    title: "My Love Is Stubborn",
    quote: "Good stubbornness says, I will not stop caring.",
    letter: "My care is stubborn in the best way. Even if you say you are fine, I will still notice your voice. Even if you smile, I will still ask if your heart needs rest."
  },
  {
    title: "A Small Prayer",
    quote: "May your heart feel lighter than it did yesterday.",
    letter: "Today I pray for ease in your body, peace in your thoughts, comfort in your heart, and a safe smile on your face. You deserve gentleness that reaches you before sadness does."
  },
  {
    title: "Her Birthday Number",
    quote: "Twenty nine is not just a date; it is the day my favorite person arrived.",
    letter: "Your birthday number is 29, so today I am giving that number extra love. I am grateful for the day that brought you into the world and into my story."
  },
  {
    title: "My Day Follows",
    quote: "Your 29, my 30 - the logic keeps smiling.",
    letter: "After your 29 comes my 30. Even our little number logic says my heart follows yours. I do not need to lead every time. Sometimes I just want to walk with you."
  },
  {
    title: "When You Feel Heavy",
    quote: "Heavy feelings are not failures; they are visitors.",
    letter: "If your mind feels heavy today, let it be heavy for a while. You do not have to explain everything. I can love you gently even when you have no energy to perform happiness."
  },
  {
    title: "The Cute Fight Rule",
    quote: "No fight is bigger than the care after it.",
    letter: "Our rule: even after a cute fight, care should come back quickly. I may act tough, you may act tough, but both of us know the soft part is waiting underneath."
  },
  {
    title: "Safe With Me",
    quote: "Love should feel like a place where your shoulders can drop.",
    letter: "I want you to feel safe with me. Safe to be emotional, safe to be quiet, safe to laugh badly, safe to need comfort, safe to say you are not okay today."
  },
  {
    title: "My Habeeba",
    quote: "Some people become a sentence your heart repeats.",
    letter: "My Habeeba. I like saying it slowly because it reminds me that you are not just someone I love. You are someone I want to care for in ordinary ways every day."
  },
  {
    title: "Baby And You",
    quote: "The little one is lucky to grow near your heart.",
    letter: "The baby is growing close to the heart I love most. That thought makes me softer. Please be gentle with yourself, because you are carrying something precious and you are precious too."
  },
  {
    title: "My Favorite Future",
    quote: "A future with you feels like a promise I want to keep carefully.",
    letter: "When I think about the future, I do not only imagine big moments. I imagine normal days: your face, your body close to me, small jokes, tired evenings, Amma smiles, and peace between us."
  },
  {
    title: "Almost Birthday Month Magic",
    quote: "The closer June 29 comes, the louder my gratitude gets.",
    letter: "We are getting close now. I hope each day has been giving you a small lift. Even if one message only helps for one minute, that minute matters to me."
  },
  {
    title: "Still Choosing You",
    quote: "Love is a daily yes, not only one big sentence.",
    letter: "Today again, I choose you. Not only the easy you. The tired you, the funny you, the moody you, the brave you, the soft you, the woman carrying so much."
  },
  {
    title: "The Last Few Steps",
    quote: "Almost there, my love. Slowly is fine.",
    letter: "Only a few steps until your birthday. Do not rush your heart. Let each day come softly. I am walking with you in my way, one message, one promise, one heartbeat at a time."
  },
  {
    title: "Birthday Is Near",
    quote: "Before the candles, I want you to feel held.",
    letter: "Your birthday is near, but today is still important. I want you to sleep tonight knowing you are loved deeply, missed honestly, and cared for in ways I am still learning to show better."
  },
  {
    title: "One Sleep More",
    quote: "Tomorrow celebrates your birth; today celebrates your journey.",
    letter: "One more day, my Habeeba. Thank you for existing, for feeling, for trying, for carrying life, for being my person. Tomorrow is your day, but my love is already standing ready."
  },
  {
    title: "Birthday: My Habeeba Turns 26",
    quote: "Happy birthday, Ummu Habeeba Fathima. My love, my star, my HD.",
    letter: "Happy birthday, my Habeeba. On 29.6.2026 you turn 26, and I want this day to hold you gently. Luv u, love you, I love you. I am here for every season of you. You are my favorite logic, my brightest star, and the smile I want to protect."
  }
];

const keepNotes = {
  love: [
    "I love the real you: soft, moody, brave, tired, smiling, and still my favorite person.",
    "You do not need to earn my love today. It already knows your name.",
    "Even from distance, I want my words to feel like my hand finding yours.",
    "My heart chooses your ordinary moments, not only your perfect ones.",
    "You are not a chapter in my life. You are the line my heart keeps returning to.",
    "I love you quietly in the background too, when there is no big moment to show it.",
    "Your smile is precious, but your tired face is loved with the same full heart.",
    "I want your day to remember this: you are wanted, respected, missed, and held in my heart."
  ],
  strength: [
    "Small steps still count. A slow day can still be a brave day.",
    "You are allowed to pause without feeling like you failed.",
    "A heavy mood is not your whole story; it is one cloud passing through.",
    "Do the next gentle thing, not the whole day at once.",
    "Your body and heart are doing quiet work. I see it, even when nobody else notices.",
    "Confidence does not mean never feeling low. It means letting love hold you while you rise again.",
    "You can be soft and still be strong. You can rest and still be growing.",
    "Today only needs one honest effort. I will be proud of that one too."
  ],
  care: [
    "Sip water slowly, eat a small bite if you can, and let your body move at a kind pace.",
    "Rest before your body has to beg for it. My brave Amma deserves softness early.",
    "If food feels difficult, try something small and gentle instead of forcing a big meal.",
    "Take one quiet minute: breathe slowly, relax your shoulders, and let the day become smaller.",
    "Keep a little water near you. I like imagining small care reaching you when I cannot.",
    "If something feels unusual or worrying, I want you to tell someone near you and get help quickly.",
    "Let comfort be practical today: shade, water, a calm seat, and no unnecessary pressure.",
    "Your body is carrying love. Please treat it like something precious, because it is."
  ]
};

const comfortMessages = {
  tired: [
    "My love, when you are tired, I want to hold that tiredness close and make the whole world quieter around you.",
    "Your body is carrying so much beauty. I see that, I respect that, and I love you more gently because of it.",
    "I am proud of your body, your heart, and the Amma strength inside you, even on the days you feel slow.",
    "No big performance from my Habeeba. I love the tired version of you with the same full heart.",
    "Your energy can be low and your worth can still be full. I am not disappointed in you, not even a little.",
    "When your eyes look tired, I still see my star. I still see the woman I want near me."
  ],
  low: [
    "Low mood is not the truth about your whole life. It is just today's weather. I am sitting with you until it passes.",
    "You can feel low and still be loved deeply. You do not have to hide the heavy parts from me.",
    "If your heart feels crowded, give me one corner. I will stay there quietly and not rush you.",
    "Do not compare this day with anyone else's happy-looking day. Your journey is yours, and I respect it.",
    "A hard feeling is not a bad woman. It is only a feeling asking for gentleness.",
    "Even when sadness sits near you, my love sits nearer. My care does not leave when the mood gets heavy."
  ],
  missing: [
    "If you miss me, keep this line close: I am thinking about you too. Distance is smaller than our promise.",
    "Look at one star and imagine my hand inside that light. Same sky, same Dharma, same love coming to you.",
    "I miss the normal things with you: your face, your voice, your body near me, small fights, and the way you become my home.",
    "When distance feels loud, remember the quiet truth: I did not leave your side in my heart.",
    "One small thought from you can reach me like a star signal. My heart waits for it.",
    "We are not two separate worlds. We are one love learning how to stay warm across distance."
  ],
  smiling: [
    "There she is. Keep that smile safe, even if it is tiny. I am saving it in my heart like a treasure.",
    "Your smile changes the whole weather of my day. Even a small one reaches me.",
    "If you are smiling now, I want that smile to feel respected, not rushed. Stay in it slowly.",
    "That little playful face of yours can defeat my serious face in two seconds. I know my weakness.",
    "Smile, my star. Not for everyone. Just because your heart deserves one soft moment.",
    "I love the happy you, the low you, the stubborn you, and the smiling you. Same love for every version."
  ]
};

const distanceMessages = [
  "Tonight's star says: I am far only in kilometers, not in love.",
  "When you miss me, look up once. Same sky, same promise, same Dharma thinking about you.",
  "If the day feels heavy, give me one minute in your heart. I will stand there quietly with you.",
  "You are not carrying this season alone. My heart is beside you, even from distance.",
  "One star for your smile, one star for your rest, one star for the little life growing safely with you.",
  "Long distance is hard, but my love will not become lazy. I will keep showing up in small ways.",
  "If we cannot share one room tonight, let us share one sky and one honest promise.",
  "I do not want distance to make you guess my heart. I choose you clearly, again and again.",
  "I am learning your schedule, your tired times, your quiet times, and the moments you need extra softness.",
  "A message from me is not just a message. It is my hand reaching from here to your day.",
  "When we meet, it does not need to be perfect. Even a simple quiet day with you is enough for my heart.",
  "When something hurts, I want us on one side, not two sides. You and me, one team.",
  "I will not let distance turn love into only words. I will keep warmth inside the words.",
  "Your night and my night may feel different, but the star between us knows both names: Habeeba and Dharma.",
  "If you feel alone, read this slowly: I am with you, I am for you, I am still choosing you."
];

const confirmationMessages = [
  "\u0bae\u0bc1\u0ba4\u0bb2\u0bc1\u0bae\u0bcd \u0ba8\u0bc0, \u0bae\u0bc1\u0b9f\u0bbf\u0bb5\u0bc1\u0bae\u0bcd \u0ba8\u0bc0. My beginning is you, my ending is you.",
  "You are not too much for me. Your feelings are welcome here.",
  "You do not have to be cheerful to deserve love from me.",
  "Your body changing, your mood changing, your energy changing - none of that makes you less beautiful to me.",
  "I believe you when you say you are tired. I do not need proof.",
  "You can ask for comfort without feeling guilty. I want to be that place for you.",
  "One low day cannot cancel the strong woman I see in you.",
  "I am not loving an idea of you. I am loving the real you, every mood included.",
  "You are safe to be honest with me. I would rather know your heart than guess from far away.",
  "Your softness is not weakness. Your tears are not failure. Your rest is not laziness.",
  "Even when you cannot explain yourself, you are still my Habeeba.",
  "I am proud of you for trying, even on days nobody notices the effort.",
  "You are carrying life and feelings together. That deserves patience, not pressure.",
  "You are my Habeeba, my Amma, my star, my first thought and my final thought.",
  "\u0b89\u0ba9\u0bcd\u0ba9\u0bc8 \u0b85\u0bb3\u0bcd\u0bb3\u0bbf\u0baf\u0bc6\u0b9f\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1 \u0b8e\u0ba9\u0bcd \u0b95\u0bb0\u0bc1\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bc8\u0b95\u0bcd\u0b95 \u0ba8\u0bbf\u0ba9\u0bc8\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bc7\u0ba9\u0bcd - that close, that safe, that mine in my heart."
];

const ammaMessages = [
  "My brave Amma, your body is carrying a little life and my heart respects that deeply.",
  "Amma feeling is different in my heart: it is soft, protective, proud, and full of prayer for you and the baby.",
  "When I say Amma, I see your strength, your tiredness, your glow, and the quiet love growing inside you.",
  "You are becoming Amma, but you are still my Habeeba. I will never forget both sides of you.",
  "Your body doing this beautiful work makes me look at you with more respect, not less desire, not less love.",
  "The little one is close to your heart, and my love is close to both of you.",
  "My Amma Habeeba, even your slow days feel brave to me.",
  "I do not see only pregnancy. I see you carrying life with feelings, fear, hope, tiredness, and beauty.",
  "If the Amma side of you feels heavy, I want my words to become a soft place for you to lean.",
  "You and the baby are not far from my heart, even when distance keeps my hands away.",
  "Your Amma glow is not just outside. It is in the way you keep going, even when the day is hard.",
  "I am proud of the mother growing inside you, and I am tender with the woman carrying her."
];

const bodyMessages = [
  "Paakanum is different: I want to see you as my wife - your face, your body, your touch, our private intimacy, everything that pulls my heart toward you.",
  "When I say unnai paakanum, I mean I miss seeing you near me, close enough to hold, close enough to forget the distance.",
  "I want to look at your body with love, desire, and respect, like a husband looking at his wife with a full heart.",
  "I miss touching you gently, holding you close, and feeling that you are really here with me.",
  "Your body is not a small thing to me. It is my wife, my love, my private world, my place to be soft and honest.",
  "I want your closeness, your warmth, your hand in mine, your body near mine, and your smile after I look at you too much.",
  "Paakanum is not Amma feeling. Paakanum is my wife feeling: the way I miss your body, your touch, your nearness, your private smile.",
  "I see you with desire, but also with care. I want you close, never uncomfortable, always loved.",
  "Even from distance, my heart remembers how much I want to see you, hold you, and keep you near me.",
  "\u0b89\u0ba9\u0bcd\u0ba9\u0bc8 \u0b85\u0bb3\u0bcd\u0bb3\u0bbf\u0baf\u0bc6\u0b9f\u0bc1\u0ba4\u0bcd\u0ba4\u0bc1 \u0b8e\u0ba9\u0bcd \u0b95\u0bb0\u0bc1\u0bb5\u0bbf\u0bb2\u0bcd \u0bb5\u0bc8\u0b95\u0bcd\u0b95 \u0ba8\u0bbf\u0ba9\u0bc8\u0b95\u0bcd\u0b95\u0bbf\u0bb1\u0bc7\u0ba9\u0bcd. That is my closeness feeling: I want you impossibly near.",
  "\u0bae\u0bc1\u0ba4\u0bb2\u0bc1\u0bae\u0bcd \u0ba8\u0bc0, \u0bae\u0bc1\u0b9f\u0bbf\u0bb5\u0bc1\u0bae\u0bcd \u0ba8\u0bc0. Before everything, you. After everything, still you. In between, I want you close.",
  "Everything with you only: your face, your body, your touch, your voice, your wife feeling, your love.",
  "I want the quiet wife moments with you: forehead close, fingers locked, eyes talking before words come.",
  "Your nearness changes me. I become softer, more honest, more yours.",
  "I want to hold you like my favorite place came alive in my hands.",
  "I miss the private way we belong to each other, not for the world, only for us.",
  "When I imagine you close, it is not only desire. It is comfort, safety, warmth, and wife feeling together.",
  "I want to look at you slowly, like I am memorizing the woman I chose.",
  "Your body near mine feels like distance finally losing.",
  "I want your head near my chest, your hand with mine, your breath calm, your heart knowing it is loved.",
  "You are my wife feeling: soft, close, desired, respected, and completely mine in my heart."
];

const onlyMessages = [
  "All of this is about you only. Every star, every word, every promise, every private feeling - my Habeeba.",
  "You are my girl, my wife, my Amma, my star, my beginning, my ending, my in-between.",
  "I did not make this for a perfect woman in my imagination. I made it for the real you - moody, soft, brave, tired, smiling, mine.",
  "All above, all inside, all these words: only you. No one else has this place in me.",
  "You are the one I want to comfort, tease, protect, desire, hold, and come back to.",
  "My love is not split into many directions. It keeps finding your name.",
  "When I say my girl, I mean my safest person, my stubborn heart, my cute fight, my soft home.",
  "When I say my wife, I mean respect, closeness, responsibility, desire, and a lifetime of choosing you.",
  "When I say my Amma, I mean I see the brave mother growing inside you and I want to be gentle with both of you.",
  "When I say HD, I mean our small world: Habeeba and Dharma, distance and stars, fights and coming back, softness and fire.",
  "In every mood and every distance, my heart keeps standing on your side.",
  "\u0bae\u0bc1\u0ba4\u0bb2\u0bc1\u0bae\u0bcd \u0ba8\u0bc0, \u0bae\u0bc1\u0b9f\u0bbf\u0bb5\u0bc1\u0bae\u0bcd \u0ba8\u0bc0. My first thought, my last prayer, my favorite person - you only."
];

const privateWords = {
  love: "Luv u when we are playful. Love you when we are soft. I love you when I want the full truth to reach your heart.",
  hd: "HD means Habeeba and Dharma, our small world with loud love, cute fights, stars, Amma softness, and coming back to each other.",
  star: "Star means look up once and remember me: same sky, same care, same love coming to you.",
  there: "There means my care stays in the room, even when the day is messy and your heart feels tired.",
  amma: "Amma means I see your pregnancy, your strength, your tiredness, your glow, and the little life with respect.",
  body: "Paakanum means my wife feeling: I want to see your face, your body, your touch, our private intimacy, all with love and respect.",
  dharma: "Nee Dharma like means you are not just loved by me; you carry my heart with you wherever you are. Mudhalum nee, mudivum nee."
};

const promises = [
  "I will look at you with love, respect, and desire, never with shame.",
  "I will remember that your quiet mood still deserves patience.",
  "I will try to make you smile without making your feelings feel small.",
  "I will care for the tired version of you as much as the happy version.",
  "I will choose soft words when your heart is already heavy.",
  "I will make distance feel smaller with steady love.",
  "I will send one quiet star whenever you feel alone.",
  "I will keep our +1 logic like a private blessing.",
  "I will love you in small daily ways, not only in big birthday words.",
  "I will stay steady when the day feels uncertain.",
  "I will not make you feel guilty for needing reassurance.",
  "I will check on your heart, not only your smile.",
  "I will remember that long distance needs rituals, not random effort.",
  "I will make room for mixed emotions without calling them drama.",
  "I will respect your rest when your body asks for it.",
  "I will not turn one bad mood into a big story about us.",
  "I will speak clearly when distance makes things easy to misunderstand.",
  "I will bring playfulness without hurting your softness.",
  "I will celebrate tiny wins with you.",
  "I will never make you feel alone for being honest.",
  "I will choose us as one team, especially when the day is not perfect.",
  "I will love you with confidence, closeness, and calm.",
  "\u0bae\u0bc1\u0ba4\u0bb2\u0bc1\u0bae\u0bcd \u0ba8\u0bc0, \u0bae\u0bc1\u0b9f\u0bbf\u0bb5\u0bc1\u0bae\u0bcd \u0ba8\u0bc0.",
  "I will see you as my Habeeba and my Amma, both precious to me.",
  "I will keep my desire respectful, my touch gentle, and my love clear.",
  "I will make you feel wanted as my wife and protected as my person.",
  "I will keep reminding you that all this is for you only.",
  "I will choose my girl, my wife, my Habeeba, again and again."
];

const elements = {
  dayCounter: document.getElementById("dayCounter"),
  dailyTitle: document.getElementById("dailyTitle"),
  dailyMessage: document.getElementById("dailyMessage"),
  dailyQuote: document.getElementById("dailyQuote"),
  openLetter: document.getElementById("openLetter"),
  starButton: document.getElementById("starButton"),
  loveQuoteText: document.getElementById("loveQuoteText"),
  motivationText: document.getElementById("motivationText"),
  healthTipText: document.getElementById("healthTipText"),
  keepButton: document.getElementById("keepButton"),
  distanceText: document.getElementById("distanceText"),
  distanceButton: document.getElementById("distanceButton"),
  comfortButton: document.getElementById("comfortButton"),
  comfortText: document.getElementById("comfortText"),
  memoryOutput: document.getElementById("memoryOutput"),
  promiseText: document.getElementById("promiseText"),
  promiseButton: document.getElementById("promiseButton"),
  confirmationText: document.getElementById("confirmationText"),
  confirmationButton: document.getElementById("confirmationButton"),
  ammaText: document.getElementById("ammaText"),
  ammaButton: document.getElementById("ammaButton"),
  bodyText: document.getElementById("bodyText"),
  bodyButton: document.getElementById("bodyButton"),
  onlyText: document.getElementById("onlyText"),
  onlyButton: document.getElementById("onlyButton"),
  pageShell: document.querySelector(".page-shell"),
  letterModal: document.getElementById("letterModal"),
  closeLetter: document.getElementById("closeLetter"),
  letterDate: document.getElementById("letterDate"),
  letterModalTitle: document.getElementById("letterModalTitle"),
  letterBody: document.getElementById("letterBody"),
  canvas: document.getElementById("skyCanvas")
};

const today = stripTime(new Date());
const todayOffset = daysBetween(startDate, today);
const currentIndex = clamp(todayOffset, 0, dailyLetters.length - 1);
let selectedIndex = currentIndex;
let promiseIndex = Math.max(0, todayOffset) % promises.length;
let distanceIndex = Math.max(0, todayOffset) % distanceMessages.length;
let confirmationIndex = Math.max(0, todayOffset) % confirmationMessages.length;
let ammaIndex = Math.max(0, todayOffset) % ammaMessages.length;
let bodyIndex = Math.max(0, todayOffset) % bodyMessages.length;
let onlyIndex = Math.max(0, todayOffset) % onlyMessages.length;
let keepIndex = Math.max(0, todayOffset) % keepNotes.love.length;
let activeMood = "low";
let previousFocusElement = null;
const modalFocusableSelector = "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";
const comfortIndexes = {
  tired: Math.max(0, todayOffset) % comfortMessages.tired.length,
  low: Math.max(0, todayOffset) % comfortMessages.low.length,
  missing: Math.max(0, todayOffset) % comfortMessages.missing.length,
  smiling: Math.max(0, todayOffset) % comfortMessages.smiling.length
};

function localDate(year, month, day) {
  return new Date(year, month - 1, day);
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function daysBetween(firstDate, secondDate) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((stripTime(secondDate) - stripTime(firstDate)) / msPerDay);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(date);
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date);
}

function renderDaily(index) {
  selectedIndex = clamp(index, 0, dailyLetters.length - 1);
  const entry = dailyLetters[selectedIndex];
  const entryDate = addDays(startDate, selectedIndex);
  elements.dayCounter.textContent = `${formatShortDate(entryDate)} - For you`;
  elements.dailyTitle.textContent = entry.title;
  elements.dailyMessage.textContent = entry.letter;
  elements.dailyQuote.textContent = entry.quote;
}

function renderKeep() {
  const loveIndex = keepIndex % keepNotes.love.length;
  const strengthIndex = keepIndex % keepNotes.strength.length;
  const careIndex = keepIndex % keepNotes.care.length;
  elements.loveQuoteText.textContent = keepNotes.love[loveIndex];
  elements.motivationText.textContent = keepNotes.strength[strengthIndex];
  elements.healthTipText.textContent = keepNotes.care[careIndex];
}

function renderComfort(mood, advance = false) {
  activeMood = mood;
  const messages = comfortMessages[mood];
  if (advance) {
    comfortIndexes[mood] = (comfortIndexes[mood] + 1) % messages.length;
  }
  const activeIndex = comfortIndexes[mood] % messages.length;
  elements.comfortText.textContent = messages[activeIndex];
  document.querySelectorAll("[data-mood]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mood === mood);
  });
}

function renderMemory(key) {
  elements.memoryOutput.textContent = privateWords[key];
  document.querySelectorAll("[data-memory]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.memory === key);
  });
}

function renderPromise() {
  elements.promiseText.textContent = promises[promiseIndex % promises.length];
}

function renderDistance() {
  elements.distanceText.textContent = distanceMessages[distanceIndex % distanceMessages.length];
}

function renderConfirmation() {
  elements.confirmationText.textContent = confirmationMessages[confirmationIndex % confirmationMessages.length];
}

function renderAmma() {
  elements.ammaText.textContent = ammaMessages[ammaIndex % ammaMessages.length];
}

function renderBody() {
  elements.bodyText.textContent = bodyMessages[bodyIndex % bodyMessages.length];
}

function renderOnly() {
  elements.onlyText.textContent = onlyMessages[onlyIndex % onlyMessages.length];
}

function openLetter() {
  const entry = dailyLetters[selectedIndex];
  const entryDate = addDays(startDate, selectedIndex);
  previousFocusElement = elements.openLetter;
  elements.letterDate.textContent = formatLongDate(entryDate);
  elements.letterModalTitle.textContent = entry.title;
  elements.letterBody.textContent = entry.letter;
  elements.letterModal.hidden = false;
  elements.pageShell.inert = true;
  elements.pageShell.setAttribute("aria-hidden", "true");
  popStar(window.innerWidth / 2, Math.min(window.innerHeight * 0.72, 620));
  elements.closeLetter.focus();
}

function closeLetter() {
  elements.letterModal.hidden = true;
  elements.pageShell.inert = false;
  elements.pageShell.removeAttribute("aria-hidden");
  const returnTarget = previousFocusElement && previousFocusElement.isConnected ? previousFocusElement : elements.openLetter;
  returnTarget.focus();
}

function trapModalFocus(event) {
  const focusableElements = Array.from(elements.letterModal.querySelectorAll(modalFocusableSelector))
    .filter((element) => !element.disabled && element.offsetParent !== null);

  if (focusableElements.length === 0) {
    event.preventDefault();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  const activeElement = document.activeElement;

  if (event.shiftKey && (activeElement === firstElement || !elements.letterModal.contains(activeElement))) {
    event.preventDefault();
    lastElement.focus();
    return;
  }

  if (!event.shiftKey && activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

function popStar(x, y) {
  const star = document.createElement("span");
  star.className = "star-pop";
  star.innerHTML = "&#10022;";
  star.style.left = `${x}px`;
  star.style.top = `${y}px`;
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 950);
  burstCanvasStars(x, y);
}

document.querySelectorAll("[data-mood]").forEach((button) => {
  button.addEventListener("click", () => renderComfort(button.dataset.mood, button.dataset.mood === activeMood));
});

document.querySelectorAll("[data-memory]").forEach((button) => {
  button.addEventListener("click", () => {
    renderMemory(button.dataset.memory);
    const rect = button.getBoundingClientRect();
    popStar(rect.left + rect.width / 2, rect.top + 10);
  });
});

elements.openLetter.addEventListener("click", openLetter);
elements.closeLetter.addEventListener("click", closeLetter);
elements.letterModal.addEventListener("click", (event) => {
  if (event.target === elements.letterModal) {
    closeLetter();
  }
});

document.addEventListener("keydown", (event) => {
  if (elements.letterModal.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeLetter();
    return;
  }

  if (event.key === "Tab") {
    trapModalFocus(event);
  }
});

elements.starButton.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

elements.keepButton.addEventListener("click", () => {
  keepIndex += 1;
  renderKeep();
  const rect = elements.keepButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.distanceButton.addEventListener("click", () => {
  distanceIndex += 1;
  renderDistance();
  const rect = elements.distanceButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.comfortButton.addEventListener("click", () => {
  renderComfort(activeMood, true);
  const rect = elements.comfortButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.promiseButton.addEventListener("click", () => {
  promiseIndex += 1;
  renderPromise();
  const rect = elements.promiseButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.confirmationButton.addEventListener("click", () => {
  confirmationIndex += 1;
  renderConfirmation();
  const rect = elements.confirmationButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.ammaButton.addEventListener("click", () => {
  ammaIndex += 1;
  renderAmma();
  const rect = elements.ammaButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.bodyButton.addEventListener("click", () => {
  bodyIndex += 1;
  renderBody();
  const rect = elements.bodyButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

elements.onlyButton.addEventListener("click", () => {
  onlyIndex += 1;
  renderOnly();
  const rect = elements.onlyButton.getBoundingClientRect();
  popStar(rect.left + rect.width / 2, rect.top + 6);
});

function init() {
  renderDaily(currentIndex);
  renderKeep();
  renderComfort("low");
  renderMemory("love");
  renderDistance();
  renderPromise();
  renderConfirmation();
  renderAmma();
  renderBody();
  renderOnly();
  initCanvas();
}

const particles = [];
const canvasState = {
  ctx: null,
  width: 0,
  height: 0,
  dpr: 1,
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
};

function initCanvas() {
  canvasState.ctx = elements.canvas.getContext("2d");
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  seedParticles();
  if (!canvasState.reducedMotion) {
    requestAnimationFrame(animateCanvas);
  } else {
    drawCanvas();
  }
}

function resizeCanvas() {
  canvasState.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasState.width = window.innerWidth;
  canvasState.height = window.innerHeight;
  elements.canvas.width = Math.floor(canvasState.width * canvasState.dpr);
  elements.canvas.height = Math.floor(canvasState.height * canvasState.dpr);
  elements.canvas.style.width = `${canvasState.width}px`;
  elements.canvas.style.height = `${canvasState.height}px`;
  canvasState.ctx.setTransform(canvasState.dpr, 0, 0, canvasState.dpr, 0, 0);
}

function seedParticles() {
  particles.length = 0;
  const amount = Math.min(130, Math.max(58, Math.floor(canvasState.width / 12)));
  for (let index = 0; index < amount; index += 1) {
    particles.push(createParticle(Math.random() * canvasState.width, Math.random() * canvasState.height, false));
  }
}

function createParticle(x, y, burst) {
  const speed = burst ? 2.2 : 0.2;
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * speed,
    vy: burst ? -Math.random() * 1.9 - 0.35 : -Math.random() * 0.18 - 0.02,
    size: burst ? Math.random() * 7 + 6 : Math.random() * 2.8 + 1.6,
    spin: Math.random() * Math.PI,
    alpha: burst ? 0.92 : Math.random() * 0.46 + 0.2,
    life: burst ? 90 : Infinity,
    color: Math.random() > 0.55 ? "247, 213, 143" : Math.random() > 0.5 ? "223, 244, 237" : "217, 79, 103"
  };
}

function burstCanvasStars(x, y) {
  if (!canvasState.ctx) {
    return;
  }
  for (let index = 0; index < 22; index += 1) {
    particles.push(createParticle(x, y, true));
  }
}

function animateCanvas() {
  updateParticles();
  drawCanvas();
  requestAnimationFrame(animateCanvas);
}

function updateParticles() {
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.spin += 0.01;
    if (particle.life !== Infinity) {
      particle.life -= 1;
      particle.alpha *= 0.985;
    }

    if (particle.y < -24) {
      particle.y = canvasState.height + 24;
      particle.x = Math.random() * canvasState.width;
    }
    if (particle.x < -24) particle.x = canvasState.width + 24;
    if (particle.x > canvasState.width + 24) particle.x = -24;
  });

  for (let index = particles.length - 1; index >= 0; index -= 1) {
    if (particles[index].life <= 0 || particles[index].alpha < 0.04) {
      particles.splice(index, 1);
    }
  }
}

function drawCanvas() {
  const ctx = canvasState.ctx;
  ctx.clearRect(0, 0, canvasState.width, canvasState.height);
  particles.forEach((particle) => {
    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(Math.sin(particle.spin) * 0.5);
    ctx.shadowBlur = particle.life === Infinity ? 6 : 14;
    ctx.shadowColor = `rgba(${particle.color}, ${particle.alpha})`;
    drawStar(ctx, particle.size, `rgba(${particle.color}, ${particle.alpha})`);
    ctx.restore();
  });
}

function drawStar(ctx, size, fillStyle) {
  const spikes = 5;
  const outerRadius = size;
  const innerRadius = size * 0.42;
  ctx.beginPath();
  for (let index = 0; index < spikes * 2; index += 1) {
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const angle = -Math.PI / 2 + index * Math.PI / spikes;
    const pointX = Math.cos(angle) * radius;
    const pointY = Math.sin(angle) * radius;
    if (index === 0) {
      ctx.moveTo(pointX, pointY);
    } else {
      ctx.lineTo(pointX, pointY);
    }
  }
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
}

init();
