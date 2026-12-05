// ===================================================
// HOMEPAGE GAME ROWS
// 1. Say What Now?!: deal a practice round and build a word
// 2. InSheepnia: sheep counter and Pick a card
// Load AFTER script.js. Only used on index.html.
// ===================================================
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1. Say What Now?! practice round ----------
  // Each card: [sound, points, "as in" word, image file]. Round cards: [type, prompt, image file].
  // To change the cards, edit these lists; the images live in assets/say-what-now/cards/.
  var VOWELS = [["AH", 1, "Apple", "v-ah"], ["EYE", 1, "Ice Cream", "v-eye"], ["EH", 1, "Egg", "v-eh"], ["IH", 1, "Insect", "v-ih"], ["AY", 1, "Ape", "v-ay"], ["O", 1, "Orange", "v-o"], ["UH", 1, "Umpire", "v-uh"], ["EE", 2, "Bean", "v-ee"], ["OH", 2, "Oat", "v-oh"], ["EW", 2, "Shrew", "v-ew"], ["OR", 2, "Orc", "v-or"], ["AR", 2, "Car", "v-ar"], ["EAR", 2, "Gear", "v-ear"], ["OW", 3, "Owl", "v-ow"], ["UR", 3, "Burger", "v-ur"], ["OY", 4, "Coin", "v-oy"], ["AIR", 4, "Chair", "v-air"], ["OOR", 4, "Door", "v-oor"]];
  var CONSONANTS = [["B", 1, "Bee", "c-b"], ["D", 1, "Dog", "c-d"], ["K", 1, "Cat", "c-k"], ["L", 1, "Lion", "c-l"], ["M", 1, "Mammoth", "c-m"], ["N", 1, "Nose", "c-n"], ["P", 1, "Pan", "c-p"], ["R", 1, "Rabbit", "c-r"], ["S", 1, "Snake", "c-s"], ["T", 1, "Turtle", "c-t"], ["F", 2, "Fan", "c-f"], ["G", 2, "Gorilla", "c-g"], ["H", 2, "House", "c-h"], ["J", 2, "Juggle", "c-j"], ["ND", 2, "Sand", "c-nd"], ["NG", 2, "Wing", "c-ng"], ["SH", 2, "Shoe", "c-sh"], ["V", 2, "Vase", "c-v"], ["W", 2, "Whale", "c-w"], ["Z", 2, "Xylophone", "c-z"], ["CH", 3, "Cheese", "c-ch"], ["GR", 3, "Grin", "c-gr"], ["KR", 3, "Crow", "c-kr"], ["KS", 3, "Box", "c-ks"], ["TH", 3, "The Three Musketeers", "c-th"], ["Y", 3, "Yak", "c-y"], ["KW", 4, "Queen", "c-kw"], ["ZH", 4, "Illusion", "c-zh"]];
  var ROUNDS = [["Category", "Body Part", "r-050"], ["Category", "Food", "r-051"], ["Category", "Pet Name", "r-052"], ["Category", "Name for a partner", "r-053"], ["Category", "Weather", "r-054"], ["Category", "Nature", "r-055"], ["Category", "Animal", "r-056"], ["Category", "Holiday Destination", "r-057"], ["Category", "Emotion", "r-058"], ["Category", "Dance Move", "r-059"], ["Category", "Something you shout when you stub your toe", "r-060"], ["Category", "Non-fictional character", "r-061"], ["Category", "Fictional character", "r-062"], ["Category", "A gift you would buy", "r-063"], ["Category", "Music", "r-064"], ["Category", "Superpower", "r-065"], ["Category", "Brand", "r-066"], ["Category", "Onomatopoeia", "r-067"], ["Category", "Pun or double meaning", "r-068"], ["Category", "Foreign Language", "r-069"], ["Question", "What’s your favourite thing to eat?", "r-070"], ["Question", "What’s your favourite thing to drink?", "r-071"], ["Question", "How would you describe the person to your left?", "r-072"], ["Question", "What do you spend your money on?", "r-073"], ["Question", "What is your favourite thing to watch?", "r-074"], ["Question", "What is your favourite hobby?", "r-075"], ["Question", "What is your favourite game?", "r-076"], ["Question", "What’s your most useless talent?", "r-077"], ["Question", "If you could take one thing to a desert island, what would it be?", "r-078"], ["Question", "If animals could talk, which would be the rudest?", "r-079"], ["Question", "If aliens landed, what would be the first thing you’d show them?", "r-080"], ["Question", "What’s something that instantly makes you smile?", "r-081"], ["Question", "Which fictional world would you most like to live in?", "r-082"], ["Construction", "Create a word in reverse", "r-083"], ["Construction", "Create a palindrome EG. RADAR backwards is RADAR", "r-084"], ["Construction", "Create a word that starts with a vowel", "r-085"], ["Construction", "Create a word only using one consonant", "r-086"], ["Construction", "Create a word using only one vowel", "r-087"], ["Construction", "Create a word using three consonants", "r-088"], ["Construction", "Create a word using two vowels and three consonants", "r-089"], ["Construction", "Create the funniest word", "r-090"], ["Construction", "Create a word with a silent letter", "r-091"]];
  var CARD_PATH = "assets/say-what-now/cards/";

  var demo = document.getElementById("swnDemo");
  if (demo) {
    var roundImg = document.getElementById("swnRound");
    var vowelBox = document.getElementById("swnVowels");
    var handBox = document.getElementById("swnHand");
    var wordEl = document.getElementById("swnWord");
    var scoreEl = document.getElementById("swnScore");
    var lockBtn = document.getElementById("swnLock");
    var clearBtn = document.getElementById("swnClear");
    var lockedMsg = document.getElementById("swnLocked");

    var state = { vowels: [], hand: [], word: [], locked: false };

    var pick = function (list, n) {
      var pool = list.slice();
      var out = [];
      for (var i = 0; i < n && pool.length; i++) {
        out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      }
      return out;
    };

    var cardButton = function (card, key) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "swn-card";
      b.setAttribute("data-key", key);
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", card[0] + ", as in " + card[2] + ", worth " + card[1]);
      var img = document.createElement("img");
      img.src = CARD_PATH + card[3] + ".webp";
      img.alt = "";
      img.width = 320;
      img.height = 446;
      img.decoding = "async";
      b.appendChild(img);
      return b;
    };

    var cardFor = function (key) {
      var p = key.split(":");
      return (p[0] === "v" ? state.vowels : state.hand)[Number(p[1])];
    };

    var update = function () {
      var parts = state.word.map(cardFor);
      var score = parts.reduce(function (sum, c) { return sum + c[1]; }, 0);
      wordEl.textContent = parts.length
        ? parts.map(function (c) { return c[0]; }).join(" · ")
        : "Tap cards to build a word";
      scoreEl.textContent = parts.length ? score + (score === 1 ? " point" : " points") : "";
      lockBtn.disabled = state.locked || !parts.length;
      clearBtn.disabled = state.locked || !parts.length;
      lockedMsg.hidden = !state.locked;
      Array.prototype.forEach.call(demo.querySelectorAll(".swn-card"), function (b) {
        b.setAttribute("aria-pressed", state.word.indexOf(b.getAttribute("data-key")) !== -1 ? "true" : "false");
        b.disabled = state.locked;
      });
    };

    var deal = function () {
      var round = ROUNDS[Math.floor(Math.random() * ROUNDS.length)];
      state = { vowels: pick(VOWELS, 3), hand: pick(CONSONANTS, 5), word: [], locked: false };
      roundImg.src = CARD_PATH + round[2] + ".webp";
      roundImg.alt = round[0] + " round card: " + round[1];
      vowelBox.textContent = "";
      handBox.textContent = "";
      state.vowels.forEach(function (c, i) { vowelBox.appendChild(cardButton(c, "v:" + i)); });
      state.hand.forEach(function (c, i) { handBox.appendChild(cardButton(c, "c:" + i)); });
      update();
    };

    demo.addEventListener("click", function (e) {
      var b = e.target.closest(".swn-card");
      if (!b || state.locked) return;
      var key = b.getAttribute("data-key");
      var at = state.word.indexOf(key);
      if (at === -1) state.word.push(key);
      else state.word.splice(at, 1);
      update();
    });
    lockBtn.addEventListener("click", function () {
      if (!state.word.length) return;
      state.locked = true;
      update();
    });
    clearBtn.addEventListener("click", function () {
      state.word = [];
      update();
    });
    document.getElementById("swnDeal").addEventListener("click", deal);

    deal();
    demo.hidden = false;
  }

  // ---------- 3. Sheep counter ----------
  // Counts one sheep per jump, only while it's on screen. Says something
  // daft at certain numbers, then falls asleep at MAX_SHEEP.
  var countEl = document.getElementById("sheepCount");
  var lineEl = document.getElementById("sheepLine");
  var doneEl = document.getElementById("sheepDone");
  var counterEl = countEl ? countEl.closest(".sheep-counter") : null;
  var MAX_SHEEP = 50;
  var SHEEP_LINES = {
    5: "Feeling sleepy yet?",
    10: "Still awake? Classic.",
    15: "Try counting in a whisper.",
    20: "This is exactly why we made a game about it.",
    25: "Halfway there. Larry's already snoring.",
    30: "Okay, you're just watching a sheep now.",
    35: "The sheep is getting tired. Are you?",
    40: "Someone make this person a warm milk.",
    45: "Nearly... nearly..."
  };
  if (countEl && !reduceMotion) {
    var sheep = 1;
    var timer = null;
    var asleep = false;
    var start = function () {
      if (timer || asleep) return;
      timer = setInterval(function () {
        sheep += 1;
        countEl.textContent = sheep + "\u2026";
        if (SHEEP_LINES[sheep] && lineEl) lineEl.textContent = SHEEP_LINES[sheep];
        if (sheep >= MAX_SHEEP) fallAsleep();
      }, 2400);
    };
    var stop = function () {
      clearInterval(timer);
      timer = null;
    };
    var fallAsleep = function () {
      stop();
      asleep = true;
      countEl.textContent = MAX_SHEEP + "!";
      if (lineEl) lineEl.textContent = "50 sheep and still awake? You need a quicker way to fall asleep.";
      if (counterEl) counterEl.classList.add("is-asleep");
      if (doneEl) doneEl.hidden = false;
    };
    var recount = document.getElementById("sheepRecount");
    if (recount) {
      recount.addEventListener("click", function () {
        asleep = false;
        sheep = 1;
        countEl.textContent = "1\u2026";
        if (lineEl) lineEl.textContent = "Can't sleep? Count along.";
        if (counterEl) counterEl.classList.remove("is-asleep");
        if (doneEl) doneEl.hidden = true;
        start();
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) start(); else stop(); });
      }).observe(countEl);
    } else {
      start();
    }
  }
  // ---------- 4. InSheepnia: pick a card ----------
  // [name, image file in assets/insheepnia/cards/, flavour text, what it does]
  var SHEEP_CARDS = [
    ["Wolf", "wolf.png", "Nothing personal. Just peckish.", "Take a card at random from another player's hand."],
    ["Warm Milk", "warm-milk.png", "Or wine. We don't judge.", "Play any time to block a card that affects you."],
    ["Shear", "shear.png", "A little off the top.", "Discard one card of your choice from your hand."],
    ["Lullaby", "lullaby.png", "Baa baa la baa fa laa baa", "Draw 2 cards."],
    ["Snore", "snore.png", "I don't snore. But ewe do!", "Choose a player. They miss their next turn."],
    ["Night Owl", "night-owl.png", "Still scrolling at 2am.", "Look at another player's bed card."],
    ["Sleepwalker", "sleepwalker.png", "Woke up in the kitchen. Again!", "Swap your whole hand with another player."],
    ["Nightmare", "nightmare.png", "The one where your teeth fall out.", "Every player takes a random card from the player on their left."],
    ["Fire Alarm", "fire-alarm.png", "Beep! Battery's low. At 2am.", "Every other player discards down to 3 cards."],
    ["Duvet Hog", "duvet-hog.png", "Pigs in blankets anyone?", "Take two random cards from another player's hand."],
    ["Midnight Snack", "midnight-snack.png", "Just a little bit of cheese.", "Take any one card from the discard pile."],
    ["Double Espresso", "double-espresso.png", "Seemed like a good idea at 3pm.", "Put it in another player's bed. Their target goes up by 1."],
    ["Insomnia", "insomnia.png", "3am. Wide awake. Thinking about that thing you said in 2009.", "Put it in another player's bed. Their target goes up by 2."],
    ["Neighbour's Dog", "neighbours-dog.png", "Bark. Bork. Bark.", "Put it in your bed. Everyone else's target goes up by 1."],
    ["Ear Plugs", "earplugs.png", "Blissful silence.", "Clear a card from your bed, or keep them in to block the Neighbour's Dog."]
  ];

  var pickPanel = document.getElementById("sheepPick");
  if (pickPanel) {
    var pickImg = document.getElementById("sheepPickImg");
    var pickQuote = document.getElementById("sheepPickQuote");
    var pickDoes = document.getElementById("sheepPickDoes");
    var pickBtn = document.getElementById("sheepPickBtn");
    var pickNudge = document.getElementById("sheepPickNudge");
    var lastPick = -1;
    var picks = 0;

    pickBtn.addEventListener("click", function () {
      var n;
      do { n = Math.floor(Math.random() * SHEEP_CARDS.length); } while (n === lastPick);
      lastPick = n;
      picks += 1;
      var c = SHEEP_CARDS[n];
      pickImg.src = "assets/insheepnia/cards/" + c[1];
      pickImg.alt = c[0] + " card: " + c[3];
      pickImg.classList.toggle("is-flipped");
      pickQuote.textContent = "\u201c" + c[2] + "\u201d";
      pickDoes.innerHTML = "";
      var name = document.createElement("strong");
      name.textContent = c[0] + ": ";
      pickDoes.appendChild(name);
      pickDoes.appendChild(document.createTextNode(c[3]));
      pickBtn.textContent = "Pick another";
      if (picks >= 3) pickNudge.hidden = false;
    });

    pickPanel.hidden = false;
  }
})();

// ---------- 5. Reserve a copy (Netlify form, sent in the background) ----------
(function () {
  var form = document.getElementById("reserveForm");
  var done = document.getElementById("reserveDone");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = form.querySelector(".reserve-error");
    var btn = form.querySelector("button[type=submit]");
    if (err) err.textContent = "";
    if (btn) { btn.disabled = true; btn.textContent = "Reserving…"; }
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.hidden = true;
        if (done) { done.hidden = false; done.focus && done.focus(); }
      })
      .catch(function () {
        if (err) err.textContent = "Sorry, that didn't go through. Please try again, or email hello@casateagames.co.uk.";
        if (btn) { btn.disabled = false; btn.textContent = "Reserve mine"; }
      });
  });
})();

// ---------- 6. Phones: bring things to life as they scroll into view ----------
(function () {
  // The styles only apply at phone width, so this is safe to run on any screen
  // (and still works if the window is resized to phone size later).
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (calm.matches || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("anim-on");
  var targets = document.querySelectorAll(
    ".quick-stats, .brewing-grid, .story-top, .story-v2 .polaroid, .perk"
  );
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          // The receipt starts clipped away, so we watch its block instead
          var el = e.target;
          if (el.classList.contains("story-top")) el = el.querySelector(".receipt");
          if (el && el.classList.contains("brewing-grid")) {
            // the whole swipe row comes in together, so the peeking card shows too
            Array.prototype.forEach.call(el.children, function (c) { c.classList.add("in-view"); });
          } else if (el) {
            el.classList.add("in-view");
          }
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  targets.forEach(function (t) { io.observe(t); });
  // Tap a polaroid to give it a wobble
  document.querySelectorAll(".story-v2 .polaroid").forEach(function (p) {
    p.addEventListener("click", function () {
      p.classList.remove("in-view", "wobble");
      void p.offsetWidth;
      p.classList.add("wobble");
    });
    p.addEventListener("animationend", function () { p.classList.remove("wobble"); });
  });
})();

// ---------- 7. Still brewing swipe row: dots follow the swipe ----------
(function () {
  var row = document.querySelector(".brewing-grid");
  var dots = document.querySelectorAll(".swipe-dots i");
  if (!row || !dots.length) return;
  row.addEventListener("scroll", function () {
    var cards = row.children, mid = row.scrollLeft + row.clientWidth / 2, best = 0, bestD = 1e9;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i], d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    dots.forEach(function (d, i) { d.classList.toggle("on", i === best); });
  }, { passive: true });
})();