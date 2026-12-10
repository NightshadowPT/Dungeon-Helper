/**
 * NightShadow's Dungeon Helper — Kellar's Keep Expansion Module (F4543)
 *
 * Official Avalon Hill HeroQuest Expansion — 10 Quests, 6 Bespoke Dark-Fantasy
 * Boss/Special Enemy Profiles & 640x480 WebP Portraits, Fire Ring, Grin's 4-Part
 * Stone Map, 4 Remaining Official Spell Scrolls, 4 Treasure Cards, Expansion Rules,
 * and Mentor Intro & Conclusion.
 */
(function (global) {
  'use strict';
  if (!global.HQ_EXPANSIONS) return;

  const KK_MONSTERS = {
    'Dwarven King Skeleton': {
      code: 'DK', move: 6, atk: 3, def: 4, bp: 2, mp: 0,
      color: '#6b5324',
      note: 'Ancient Dwarven King Skeleton (Quest 5, Hall of the Dwarven Kings). Remains dormant until a Hero attacks one — then all four attack together with 3 Atk, 4 Def, and 2 BP!'
    },
    'Gragor': {
      code: 'Gr', move: 6, atk: 4, def: 4, bp: 3, mp: 3,
      isBoss: true, color: '#6b1d3a',
      note: 'Evil magician commanding the Great Citadel (Quest 6). Dread Warrior stats plus 5 Dread Spells: Summon Orcs, Fear, Rust, Ball of Flame, and Lightning Bolt!'
    },
    'Ograk': {
      code: 'Ok', move: 6, atk: 4, def: 4, bp: 3, mp: 3,
      isBoss: true, color: '#3c5e22',
      note: 'Infamous Orc Captain marauder (Quest 7, The Eastern Passage). Mighty warrior with Dread Warrior stats; Zargon may open his secret door to move him into Room 6 on any turn!'
    },
    'Borokk': {
      code: 'Bk', move: 6, atk: 4, def: 4, bp: 3, mp: 3,
      isBoss: true, color: '#4d1f6e',
      note: 'Evil Dread Sorcerer guarding the East Gate (Quest 9). Each turn, attacks the Mind of any Hero in the same room/corridor & LOS with 2 Combat Dice (1 MP lost per Skull; 0 MP = permanent death unless Elixir of Life)!'
    },
    'Shapechanger': {
      code: 'Sc', move: 6, atk: 3, def: 3, bp: 2, mp: 3,
      isBoss: true, color: '#24665c',
      note: 'Quest 9 Shapechanger (starts as an Abomination). Each time it is killed, draw a random Monster Card and place that new monster in its space — permanently slain ONLY when the drawn card matches its most recent form!'
    },
    "Guardian of Grin's Crag": {
      code: 'GC', move: 6, atk: 4, def: 4, bp: 4, mp: 4,
      isBoss: true, color: '#374c3e',
      note: "Ancient Gargoyle sentinel of Grin's Crag (Quest 10). Spawns on X when a Hero enters square C. Has 4 Body Points, is COMPLETELY IMMUNE TO ALL SPELLS, and must be slain to unlock the Exit Door to Kellar's Keep!"
    }
  };

  const KK_ART = {
    'Dwarven King Skeleton': 'expansions/assets/kellars-keep/dwarven_king_skeleton.webp',
    'Gragor':                'expansions/assets/kellars-keep/gragor.webp',
    'Ograk':                 'expansions/assets/kellars-keep/ograk.webp',
    'Borokk':                'expansions/assets/kellars-keep/borokk.webp',
    'Shapechanger':          'expansions/assets/kellars-keep/shapechanger.webp',
    "Guardian of Grin's Crag": 'expansions/assets/kellars-keep/crag_guardian.webp'
  };

  // Official Kellar's Keep Artifacts, Quest Map Pieces & Spell Scrolls
  // (Alchemist Potions: Potion of Restoration, Potion of Dexterity, Venom Antidote, Potion of Battle
  //  and Scrolls: Heal Body, Ball of Flame, Courage, Fire of Wrath + Magical Throwing Dagger
  //  are already shared in the global catalog via witch-lord.js)
  const KK_ITEMS = [
    {
      id: 'fire_ring', name: 'Fire Ring', icon: '💍',
      category: 'artifact', source: "Kellar's Keep Artifact (Quest 4)", cost: 0,
      modSummary: 'Blocks 2 Dread Fire Spells (2 Uses)',
      desc: 'Protects the wearer from any two Dread fire spells. The Fire Ring disappears after the wearer has been protected from the second spell.'
    },
    {
      id: 'grin_map_1', name: "Grin's Stone Map (Part 1 of 4)", icon: '🗺️',
      category: 'artifact', source: "Kellar's Keep Quest Item (Quest 4)", cost: 0,
      modSummary: 'Map Fragment 1/4 — Dwarven Forge',
      desc: 'First carved stone fragment of Grin\'s secret map to Grin\'s Crag, recovered from the poisoned chest in the Dwarven Forge.'
    },
    {
      id: 'grin_map_2', name: "Grin's Stone Map (Part 2 of 4)", icon: '🗺️',
      category: 'artifact', source: "Kellar's Keep Quest Item (Quest 5)", cost: 0,
      modSummary: 'Map Fragment 2/4 — Hall of the Dwarven Kings',
      desc: 'Second carved stone fragment of Grin\'s secret map, found beyond the burial hall of King Belorn.'
    },
    {
      id: 'grin_map_3', name: "Grin's Stone Map (Part 3 of 4)", icon: '🗺️',
      category: 'artifact', source: "Kellar's Keep Quest Item (Quest 6)", cost: 0,
      modSummary: 'Map Fragment 3/4 — The Great Citadel',
      desc: 'Third carved stone fragment of Grin\'s secret map, recovered from the Orc-held Great Citadel.'
    },
    {
      id: 'grin_map_4', name: "Grin's Stone Map (Part 4 of 4)", icon: '🗺️',
      category: 'artifact', source: "Kellar's Keep Quest Item (Quest 7)", cost: 0,
      modSummary: 'Map Fragment 4/4 — Completes Stone Map!',
      desc: 'Fourth and final fragment of Grin\'s Stone Map! Fitted together, the four pieces reveal the hidden cliff path of Grin\'s Crag into Kellar\'s Keep.'
    },
    // Remaining 4 Official Kellar's Keep Spell Scrolls (usable by ANY Hero, single use)
    {
      id: 'scroll_tempest', name: 'Spell Scroll: Tempest', icon: '🌪️',
      category: 'potion', source: "Kellar's Keep Spell Scroll", cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • Target Monster Misses Next Turn',
      desc: 'Usable by ANY Hero! Creates a small whirlwind enveloping one monster of your choice so it misses its next turn. Crumbles to dust after use.'
    },
    {
      id: 'scroll_sleep', name: 'Spell Scroll: Sleep', icon: '💤',
      category: 'potion', source: "Kellar's Keep Spell Scroll", cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • Puts Living Monster to Sleep',
      desc: 'Usable by ANY Hero! Puts a monster to sleep (cannot move, attack, or defend; breaks on rolling a 6 on 1d6 per Mind Point). Cannot target Undead. Crumbles after use.'
    },
    {
      id: 'scroll_rock_skin', name: 'Spell Scroll: Rock Skin', icon: '🪨',
      category: 'potion', source: "Kellar's Keep Spell Scroll", cost: 0, consumable: true,
      effect: 'buff',
      modSummary: 'Single-Use Scroll • +1 Defend Die Until Hit',
      desc: 'Usable by ANY Hero! Target Hero rolls 1 extra Defend Die until they suffer 1 Body Point of damage. Crumbles to dust after use.'
    },
    {
      id: 'scroll_genie', name: 'Spell Scroll: Genie', icon: '🧞',
      category: 'potion', source: "Kellar's Keep Spell Scroll", cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • Open Any Door OR 5-Die Attack',
      desc: 'Usable by ANY Hero! Conjures a Genie to either open any door on the board OR attack any visible monster with 5 Combat Dice. Crumbles to dust after use.'
    }
  ];

  const KK_TREASURE_CARDS = [
    {
      id: 'kk_tr_gold_100', outcome: 'found', title: 'Dwarven Gold Vein (100g)', icon: '🪙',
      gold: 100, itemId: '',
      desc: 'Glittering dwarven gold coins wedged inside a carved alcove of the Halls of Belorn — worth 100 gold coins!'
    },
    {
      id: 'kk_tr_fire_opal', outcome: 'found', title: 'Dwarven Fire Opal (100g)', icon: '💎',
      gold: 100, itemId: '',
      desc: 'A blazing red gemstone cut by master artisans of Kaba Karn — worth 100 gold coins!'
    },
    {
      id: 'kk_tr_venom_antidote', outcome: 'found', title: 'Venom Antidote Vial', icon: '💚',
      gold: 0, itemId: 'venom_antidote',
      desc: 'A bubbling green dwarven remedy tucked in a stone niche — heals up to 2 BP caused by poison needles or poison darts!'
    },
    {
      id: 'kk_tr_scroll', outcome: 'found', title: 'Ancient Dwarven Spell Scroll', icon: '📜',
      gold: 0, itemId: 'scroll_genie',
      desc: 'A waxed parchment scroll preserved in a lead tube! Any Hero may cast it once before it crumbles to dust.'
    }
  ];

  const KK_SPELLS = [
    { name: 'Rust (Quest 4 Abomination / Gragor)', desc: 'Destroys a Hero\'s non-magical metal helmet or sword immediately (Abomination in Q4 casts 3 times; Gragor casts in Q6).' },
    { name: 'Summon Orcs (Gragor — Q6)', desc: 'Summons Orc reinforcements into adjacent empty squares around Gragor!' },
    { name: 'Fear (Gragor — Q6)', desc: 'Target Hero rolls only 1 Attack Die until rolling a 6 on 1 red die per Mind Point.' },
    { name: 'Ball of Flame (Gragor — Q6)', desc: 'Inflicts 2 BP fire damage to a Hero (reduced by 1 per 5–6 rolled on 2 red dice; blocked by Fire Ring!).' },
    { name: 'Lightning Bolt (Gragor — Q6)', desc: 'Straight-line bolt dealing 2 BP damage to every figure in its path (Heroes roll 1 red die per BP or standard Dread card save).' },
    { name: 'Mind Attack (Borokk — Q9)', desc: 'Borokk rolls 2 Combat Dice against any Hero in his room/corridor & LOS — each Skull removes 1 Mind Point (0 MP = permanent death unless Elixir of Life!).' }
  ];

  const KK_RULES = [
    {
      title: 'Iron Entrance & Wooden Exit Doors',
      text: 'Heroes begin every quest lined up outside the Iron Entrance Door (inward arrow) instead of the Spiral Stairway, and escape via the Wooden Exit Door (outward arrow) — except Quest 3 which exits via the Spiral Stairway!'
    },
    {
      title: "Grin's Four-Part Stone Map",
      text: 'Collect all 4 stone map fragments across Quests 4, 5, 6, and 7 to unlock the secret mountain path through Grin\'s Crag to rescue the King in Kellar\'s Keep.'
    },
    {
      title: 'Dwarven Alchemist\'s Shop (Between Quests)',
      text: 'Between quests, Heroes restore full BP/MP and may buy Potion of Dexterity (100g), Potion of Battle (200g), Venom Antidote (300g), and Potion of Restoration (500g).'
    },
    {
      title: 'Spell Scrolls & Single-Use Artifacts',
      text: 'The 8 Spell Scrolls (Heal Body, Tempest, Ball of Flame, Courage, Fire of Wrath, Sleep, Rock Skin, Genie) can be used by ANY Hero once before crumbling. Magical Throwing Daggers & Fire Ring (2 uses) are also crossed off after use.'
    },
    {
      title: 'Giant Stone Boulder (Quest 3)',
      text: 'Drops onto square A after the last Hero passes, rolling 2d6 squares East each Zargon turn until smashing into the starburst wall. Heroes hit roll 5 Combat Dice (no defense; 1 BP per Skull).'
    },
    {
      title: 'Dwarven Forge (Q4) & Cloud of Dread (Q10)',
      text: 'Forge embers strike non-Dwarf Heroes ending their move in R4 (1 Combat Die; Skull = -1 BP). The Cloud of Dread blinds Heroes (roll 1d6: 1–2 back out, 3–5 random door, 6 Cloud attacks all in room!).'
    }
  ];

  const KK_QUESTS = [
    // =========================================================================
    // QUEST 1: The Great Gate
    // =========================================================================
    {
      id: 'kk1',
      name: 'KK Quest 1: The Great Gate',
      questType: 'group',
      wanderingMonster: 'Orc',
      briefing: '“I shall guide you as far as the Great Gate. Beyond, fearsome foes await you. I shall watch over your progress and aid you when I can. Your first task is to find the wooden exit door that leads into the Warrior Halls.”',
      objective: 'Fight past the Orc & Goblin garrison, survive Zargon\'s magically controlled secret doors, and escape through the Wooden Exit Door at the southeast stairs.',
      blockedRooms: ['R1', 'R2', 'R8', 'R10', 'R12', 'R13', 'R22', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],
        [12,1],[13,1],[0,7],[8,9],[11,6],[15,6],[17,9],[11,12],[14,12],[11,18],[25,15],
        [9,6],[10,6],[9,7],[9,8],[9,9],[9,10],[9,11],[9,12],[10,12],
        [16,6],[16,7],[16,8],[16,9],[16,10],[16,11],[16,12],[15,12]
      ],
      heroSpawns: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }],
      doors: [
        { x: 0, y: 0, side: 'W', ironEntrance: true, note: 'Iron Entrance Door: Heroes line up outside the Great Gate to begin.' },
        { x: 1, y: 6, side: 'W' },
        { x: 5, y: 6, side: 'W' },
        { x: 5, y: 8, side: 'S' },
        { x: 9, y: 4, side: 'W' },
        { x: 12, y: 4, side: 'W' },
        { x: 13, y: 3, side: 'E', secret: true, note: 'Note B: Magically controlled secret door! Cannot be found by searching; Zargon may place & open at start of any Zargon turn.' },
        { x: 16, y: 2, side: 'E', secret: true, note: 'Note B: Magically controlled secret door! Cannot be searched; Zargon opens at will on Zargon\'s turn.' },
        { x: 18, y: 4, side: 'S', secret: true, note: 'Note B: Magically controlled secret door! Zargon opens at will on Zargon\'s turn.' },
        { x: 14, y: 7, side: 'N', secret: true },
        { x: 12, y: 11, side: 'S' },
        { x: 25, y: 18, side: 'E', woodenExit: true, note: 'Wooden Exit Door leading into the Warrior Halls (Quest 2)!' }
      ],
      specialTiles: [
        { kind: 'long_stairs', x: 19, y: 18, w: 5, h: 1, dir: 'E', label: 'LONG STAIRWAY (5)', note: 'Five-square dwarven stone staircase leading up to the Wooden Exit Door.' }
      ],
      props: [
        { kind: 'Chest', x: 11, y: 1, w: 1, h: 1, noteLetter: 'A', note: 'Note A: The treasure chest is empty.' },
        { kind: 'Table', x: 5, y: 4, w: 3, h: 2, note: 'Heavy dwarven table.' },
        { kind: 'Table', x: 6, y: 7, w: 3, h: 2, note: 'Scratched oak table.' },
        { kind: 'Rack', x: 19, y: 1, w: 2, h: 3, note: 'Grim iron torture rack.' },
        { kind: 'Bookcase', x: 17, y: 6, w: 1, h: 3, note: 'Dusty dwarven bookcase.' },
        { kind: 'Chest', x: 20, y: 8, w: 1, h: 1, noteLetter: 'C', gold: 200, trapped: true, note: 'Note C: Contains 200 gold coins, but trapped! Searching before disarming wakes the Stone Gargoyle immediately!' },
        { kind: 'Fireplace', x: 10, y: 8, w: 1, h: 3, note: 'Cold dwarven hearth.' }
      ],
      traps: [
        { kind: 'Pit Trap', x: 10, y: 1 },
        { kind: 'Pit Trap', x: 11, y: 2 },
        { kind: 'Spear Trap', x: 7, y: 9 },
        { kind: 'Pit Trap', x: 12, y: 13 }
      ],
      monsters: [
        { id: 'kk1_m1', type: 'Goblin', x: 1, y: 4 },
        { id: 'kk1_m2', type: 'Goblin', x: 2, y: 5 },
        { id: 'kk1_m3', type: 'Goblin', x: 2, y: 6 },
        { id: 'kk1_m4', type: 'Orc', x: 3, y: 6 },
        { id: 'kk1_m5', type: 'Goblin', x: 2, y: 7 },
        { id: 'kk1_m6', type: 'Goblin', x: 1, y: 8 },
        { id: 'kk1_m7', type: 'Goblin', x: 5, y: 7 },
        { id: 'kk1_m8', type: 'Orc', x: 6, y: 6 },
        { id: 'kk1_m9', type: 'Orc', x: 8, y: 5 },
        { id: 'kk1_m10', type: 'Abomination', x: 9, y: 1 },
        { id: 'kk1_m11', type: 'Orc', x: 10, y: 4 },
        { id: 'kk1_m12', type: 'Orc', x: 12, y: 4 },
        { id: 'kk1_m13', type: 'Goblin', x: 13, y: 2 },
        { id: 'kk1_m14', type: 'Goblin', x: 12, y: 6 },
        { id: 'kk1_m15', type: 'Orc', x: 14, y: 6 },
        { id: 'kk1_m16', type: 'Goblin', x: 14, y: 4 },
        { id: 'kk1_m17', type: 'Goblin', x: 15, y: 2 },
        { id: 'kk1_m18', type: 'Goblin', x: 15, y: 3 },
        { id: 'kk1_m19', type: 'Goblin', x: 15, y: 4 },
        { id: 'kk1_m20', type: 'Goblin', x: 16, y: 3 },
        { id: 'kk1_m21', type: 'Goblin', x: 17, y: 3 },
        { id: 'kk1_m22', type: 'Goblin', x: 18, y: 2 },
        { id: 'kk1_m23', type: 'Abomination', x: 18, y: 3 },
        { id: 'kk1_m24', type: 'Gargoyle', x: 19, y: 7, note: 'Note C: Appears to be a stone statue! Cannot be harmed until it moves or attacks (wakes if Chest C is searched before disarming).' },
        { id: 'kk1_m25', type: 'Goblin', x: 11, y: 8 },
        { id: 'kk1_m26', type: 'Goblin', x: 13, y: 8 },
        { id: 'kk1_m27', type: 'Goblin', x: 15, y: 8 },
        { id: 'kk1_m28', type: 'Goblin', x: 14, y: 9 },
        { id: 'kk1_m29', type: 'Orc', x: 11, y: 10 },
        { id: 'kk1_m30', type: 'Orc', x: 12, y: 10 },
        { id: 'kk1_m31', type: 'Orc', x: 13, y: 10 },
        { id: 'kk1_m32', type: 'Abomination', x: 12, y: 11 },
        { id: 'kk1_m33', type: 'Abomination', x: 25, y: 16 }
      ],
      notes: [
        'A: The treasure chest in the North Armory (11,1) is empty.',
        'B: Three magically controlled secret doors cannot be searched! Zargon may open one or more at the start of any Zargon turn and immediately deploy & move the monsters behind them.',
        'C: The Gargoyle appears as a stone statue and cannot be harmed until it moves/attacks. Chest holds 200g, trapped — searching before disarming wakes the Gargoyle immediately!'
      ]
    },

    // =========================================================================
    // QUEST 2: The Warrior Halls
    // =========================================================================
    {
      id: 'kk2',
      name: 'KK Quest 2: The Warrior Halls',
      questType: 'group',
      wanderingMonster: 'Abomination',
      briefing: '“Another great iron door lies before you. Beyond are the Warrior Halls, ancient passageways where all of the great dwarven warriors were honored. Tread carefully, for these halls were also designed to test the bravest and most skillful of the dwarves. Beware of traps and deadly opponents as you search for the wooden exit door that leads to safety.”',
      objective: 'Survive the dwarven testing halls, defeat the four enchanted suits of armor, discover the Secret Dwarven Armory, and reach the Southern Wooden Exit Door.',
      blockedRooms: ['R1', 'R2', 'R4', 'R5', 'R7', 'R8', 'R9', 'R10', 'R22', 'R15', 'R16', 'R17', 'R18', 'R20'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],
        [16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [12,1],[13,1],[12,2],[13,2],[12,3],[13,3],[12,4],[13,4],[12,5],[13,5],
        [1,9],[24,9],[9,11],[16,11],[2,18],[23,18]
      ],
      heroSpawns: [{ x: 13, y: 0 }, { x: 12, y: 0 }, { x: 14, y: 0 }, { x: 11, y: 0 }],
      doors: [
        { x: 13, y: 0, side: 'N', ironEntrance: true, note: 'Iron Entrance Door to the Warrior Halls.' },
        { x: 10, y: 1, side: 'N' },
        { x: 15, y: 1, side: 'N' },
        { x: 10, y: 6, side: 'N' },
        { x: 15, y: 6, side: 'N' },
        { x: 10, y: 9, side: 'W' },
        { x: 15, y: 9, side: 'E' },
        { x: 2, y: 10, side: 'N' },
        { x: 4, y: 11, side: 'E', secret: true, note: 'Secret Door into the Secret Dwarven Armory (Note B)!' },
        { x: 2, y: 14, side: 'N' },
        { x: 3, y: 17, side: 'S' },
        { x: 22, y: 10, side: 'N' },
        { x: 22, y: 14, side: 'N' },
        { x: 22, y: 17, side: 'S' },
        { x: 13, y: 18, side: 'S', woodenExit: true, note: 'Wooden Exit Door leading to the Spiral Passage (Quest 3)!' }
      ],
      specialTiles: [],
      props: [
        { kind: 'Weapons Rack', x: 6, y: 10, w: 1, h: 3, noteLetter: 'B', itemId: 'magical_throwing_dagger', note: 'Note B: Secret Dwarven Armory! First Hero to search finds TWO Magical Throwing Daggers (may be divided between two Heroes).' }
      ],
      traps: [
        { kind: 'Falling Block', x: 9, y: 3 },
        { kind: 'Falling Block', x: 11, y: 3 },
        { kind: 'Falling Block', x: 10, y: 4 },
        { kind: 'Pit Trap', x: 14, y: 3 },
        { kind: 'Pit Trap', x: 15, y: 3 },
        { kind: 'Pit Trap', x: 16, y: 3 },
        { kind: 'Pit Trap', x: 10, y: 8 },
        { kind: 'Spear Trap', x: 11, y: 8 },
        { kind: 'Spear Trap', x: 13, y: 8 },
        { kind: 'Spear Trap', x: 14, y: 9 },
        { kind: 'Spear Trap', x: 11, y: 10 },
        { kind: 'Pit Trap', x: 15, y: 10 },
        { kind: 'Spear Trap', x: 21, y: 9 },
        { kind: 'Falling Block', x: 23, y: 10 },
        { kind: 'Spear Trap', x: 4, y: 18 },
        { kind: 'Spear Trap', x: 21, y: 18 }
      ],
      monsters: [
        { id: 'kk2_m1', type: 'Goblin', x: 10, y: 5 },
        { id: 'kk2_m2', type: 'Goblin', x: 15, y: 5 },
        { id: 'kk2_m3', type: 'Dread Warrior', x: 10, y: 7, note: 'Note A: Enchanted dwarven suit of armor (same stats as a Dread Warrior).' },
        { id: 'kk2_m4', type: 'Dread Warrior', x: 15, y: 7, note: 'Note A: Enchanted dwarven suit of armor.' },
        { id: 'kk2_m5', type: 'Dread Warrior', x: 10, y: 11, note: 'Note A: Enchanted dwarven suit of armor.' },
        { id: 'kk2_m6', type: 'Dread Warrior', x: 15, y: 11, note: 'Note A: Enchanted dwarven suit of armor.' },
        { id: 'kk2_m7', type: 'Abomination', x: 9, y: 12 },
        { id: 'kk2_m8', type: 'Abomination', x: 10, y: 12 },
        { id: 'kk2_m9', type: 'Abomination', x: 15, y: 12 },
        { id: 'kk2_m10', type: 'Abomination', x: 16, y: 12 },
        { id: 'kk2_m11', type: 'Skeleton', x: 2, y: 9 },
        { id: 'kk2_m12', type: 'Skeleton', x: 3, y: 9 },
        { id: 'kk2_m13', type: 'Goblin', x: 2, y: 11 },
        { id: 'kk2_m14', type: 'Zombie', x: 1, y: 14 },
        { id: 'kk2_m15', type: 'Zombie', x: 4, y: 14 },
        { id: 'kk2_m16', type: 'Skeleton', x: 2, y: 15 },
        { id: 'kk2_m17', type: 'Skeleton', x: 3, y: 15 },
        { id: 'kk2_m18', type: 'Skeleton', x: 22, y: 9 },
        { id: 'kk2_m19', type: 'Skeleton', x: 23, y: 9 },
        { id: 'kk2_m20', type: 'Goblin', x: 22, y: 13 },
        { id: 'kk2_m21', type: 'Mummy', x: 21, y: 14 },
        { id: 'kk2_m22', type: 'Mummy', x: 24, y: 14 },
        { id: 'kk2_m23', type: 'Skeleton', x: 22, y: 15 },
        { id: 'kk2_m24', type: 'Skeleton', x: 23, y: 15 }
      ],
      notes: [
        'A: The four Dread Warriors in the Central Sanctum are enchanted suits of dwarven testing armor (identical stats to Dread Warriors).',
        'B: Secret Dwarven Armory! First Hero to search finds TWO Magical Throwing Daggers (may be divided between two Heroes).'
      ]
    },

    // =========================================================================
    // QUEST 3: The Spiral Passage
    // =========================================================================
    {
      id: 'kk3',
      name: 'KK Quest 3: The Spiral Passage',
      questType: 'group',
      wanderingMonster: 'Orc',
      hasRollingBoulder: true,
      briefing: '“Another giant iron door stands before you. Beyond, a series of staircases eventually lead to the Great Citadel. Your goal is to find the spiral stairway. It can bring you deeper into the heart of the mountain—and closer to the Great Citadel. Beware! The orcs may have laid traps to guard against attack.”',
      objective: 'Outrun the Giant Stone Boulder, navigate the descending spiral staircases and multi-layered traps, ignore the decoy exit door, and reach the Spiral Stairway (D).',
      stairs: { x: 7, y: 10, w: 2, h: 2, corner: 'SW' },
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R11', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19'],
      blockedCorridors: [
        [0,2],[12,1],[13,1],[12,5],[13,5],[0,8],[17,9],[24,9],[9,10],[12,13],[13,13],[12,17],[13,17]
      ],
      heroSpawns: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 2, y: 0 }],
      doors: [
        { x: 0, y: 0, side: 'W', ironEntrance: true, note: 'Iron Entrance Door to the Spiral Passage.' },
        { x: 18, y: 1, side: 'N' },
        { x: 22, y: 1, side: 'N' },
        { x: 22, y: 5, side: 'N', secret: true },
        { x: 24, y: 6, side: 'E' },
        { x: 17, y: 7, side: 'W', woodenExit: true, note: 'Note C: DECOY Wooden Exit Door placed to fool the Heroes! Real exit is the Spiral Stairway (D).' },
        { x: 21, y: 15, side: 'W' },
        { x: 18, y: 17, side: 'S' },
        { x: 23, y: 17, side: 'S' },
        { x: 9, y: 12, side: 'W' }
      ],
      specialTiles: [
        { kind: 'rolling_boulder', x: 2, y: 0, w: 1, h: 1, label: 'BOULDER (A)', note: 'Note A: Drops onto square A after the LAST Hero passes! On Zargon\'s turns roll 2d6 to move it East toward (25,0). Heroes hit roll 5 Combat Dice (no defense; 1 BP per Skull)! Cannot be searched or disarmed.' },
        { kind: 'boulder_crash', x: 25, y: 0, w: 1, h: 1, label: 'CRASH', note: 'Note A: Starburst impact square — boulder crashes here and permanently blocks (25,0)!' },
        { kind: 'short_stairs', x: 10, y: 0, w: 3, h: 1, dir: 'E', label: 'STAIRS (3)', note: 'Short Stairway descending East (3 movement squares).' },
        { kind: 'short_stairs', x: 25, y: 7, w: 1, h: 3, dir: 'S', label: 'STAIRS (3)', note: 'Short Stairway descending South (3 movement squares).' },
        { kind: 'short_stairs', x: 12, y: 18, w: 3, h: 1, dir: 'W', label: 'STAIRS (3)', note: 'Short Stairway descending West (3 movement squares).' },
        { kind: 'short_stairs', x: 0, y: 12, w: 1, h: 3, dir: 'N', label: 'STAIRS (3)', note: 'Short Stairway descending North (3 movement squares).' },
        { kind: 'long_stairs', x: 11, y: 6, w: 5, h: 1, dir: 'W', label: 'LONG STAIRS (5)', note: 'Long Stairway descending West (5 movement squares).' },
        { kind: 'long_stairs', x: 10, y: 12, w: 5, h: 1, dir: 'E', label: 'LONG STAIRS (5)', note: 'Long Stairway descending East (5 movement squares).' }
      ],
      props: [
        { kind: 'Table', x: 14, y: 4, w: 3, h: 2, note: 'Orc guard table.' },
        { kind: 'Table', x: 3, y: 10, w: 2, h: 3, note: 'Long stone table.' },
        { kind: 'Fireplace', x: 18, y: 14, w: 3, h: 1, note: 'Dwarven hearth.' }
      ],
      traps: [
        { kind: 'Pit Trap', x: 25, y: 3, note: 'Note B: Hidden trap chain — search finds only the closest 1 trap at a time!' },
        { kind: 'Spear Trap', x: 25, y: 4, note: 'Note B: Hidden trap chain (only closest 1 revealed per search).' },
        { kind: 'Spear Trap', x: 25, y: 10, note: 'Note B: Hidden trap chain.' },
        { kind: 'Pit Trap', x: 21, y: 18, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 20, y: 18, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 19, y: 18, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 16, y: 18, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 16, y: 12, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 16, y: 11, note: 'Note B: Hidden trap chain.' },
        { kind: 'Spear Trap', x: 16, y: 10, note: 'Note B: Hidden trap chain.' },
        { kind: 'Pit Trap', x: 0, y: 10 }
      ],
      monsters: [
        { id: 'kk3_m1', type: 'Abomination', x: 14, y: 2 },
        { id: 'kk3_m2', type: 'Abomination', x: 15, y: 3 },
        { id: 'kk3_m3', type: 'Goblin', x: 18, y: 2 },
        { id: 'kk3_m4', type: 'Goblin', x: 19, y: 2 },
        { id: 'kk3_m5', type: 'Goblin', x: 20, y: 2 },
        { id: 'kk3_m6', type: 'Orc', x: 17, y: 3 },
        { id: 'kk3_m7', type: 'Orc', x: 20, y: 3 },
        { id: 'kk3_m8', type: 'Abomination', x: 21, y: 1 },
        { id: 'kk3_m9', type: 'Goblin', x: 23, y: 2 },
        { id: 'kk3_m10', type: 'Goblin', x: 22, y: 3 },
        { id: 'kk3_m11', type: 'Orc', x: 23, y: 3 },
        { id: 'kk3_m12', type: 'Dread Warrior', x: 18, y: 6 },
        { id: 'kk3_m13', type: 'Orc', x: 19, y: 5 },
        { id: 'kk3_m14', type: 'Orc', x: 20, y: 5 },
        { id: 'kk3_m15', type: 'Orc', x: 19, y: 6 },
        { id: 'kk3_m16', type: 'Orc', x: 20, y: 6 },
        { id: 'kk3_m17', type: 'Orc', x: 19, y: 7 },
        { id: 'kk3_m18', type: 'Orc', x: 20, y: 7 },
        { id: 'kk3_m19', type: 'Orc', x: 19, y: 8 },
        { id: 'kk3_m20', type: 'Orc', x: 20, y: 8 },
        { id: 'kk3_m21', type: 'Orc', x: 16, y: 6 },
        { id: 'kk3_m22', type: 'Orc', x: 9, y: 6 },
        { id: 'kk3_m23', type: 'Orc', x: 9, y: 9 },
        { id: 'kk3_m24', type: 'Goblin', x: 1, y: 10 },
        { id: 'kk3_m25', type: 'Goblin', x: 0, y: 11 },
        { id: 'kk3_m26', type: 'Orc', x: 2, y: 11 },
        { id: 'kk3_m27', type: 'Orc', x: 1, y: 12 },
        { id: 'kk3_m28', type: 'Goblin', x: 3, y: 18 },
        { id: 'kk3_m29', type: 'Abomination', x: 19, y: 16 },
        { id: 'kk3_m30', type: 'Abomination', x: 22, y: 15 },
        { id: 'kk3_m31', type: 'Orc', x: 23, y: 15 },
        { id: 'kk3_m32', type: 'Orc', x: 22, y: 16 },
        { id: 'kk3_m33', type: 'Orc', x: 21, y: 17 }
      ],
      notes: [
        'A: Giant Stone Boulder drops at (2,0) when the LAST Hero passes A! Rolls 2d6 squares East each Zargon turn until crashing at (25,0). Heroes hit roll 5 Combat Dice (no defense; 1 BP per Skull)!',
        'B: Corridors marked B have deeply concealed traps — searching reveals ONLY the single closest trap at a time.',
        'C: Decoy Wooden Exit Door (17,7) placed to fool the Heroes!',
        'D: Stepping onto the Spiral Stairway (7,10) completes the Spiral Passage!'
      ]
    },

    // =========================================================================
    // QUEST 4: The Dwarven Forge
    // =========================================================================
    {
      id: 'kk4',
      name: 'KK Quest 4: The Dwarven Forge',
      questType: 'group',
      wanderingMonster: 'Abomination',
      briefing: '“Although evil orcs now dwell in these halls, they have yet to find the magical dwarven forge. The weapons forged by the dwarves at the dawn of time are legendary. You must find the forge, for it is written that part of Grin’s stone map lies somewhere nearby. Once you find part of the map, you must find the wooden exit door to continue on your journey.”',
      objective: 'Locate the blazing Dwarven Forge (D), recover Part 1 of Grin\'s Stone Map (E) and the Fire Ring (C), and escape via the NE Wooden Exit Door.',
      blockedRooms: ['R1', 'R2', 'R5', 'R7', 'R9', 'R11', 'R12', 'R14', 'R15', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [0,1],[11,0],[20,0],[25,2],[0,5],[10,6],[3,9],[6,9],[8,9],[19,9],[23,9],[10,12],
        [12,2],[13,2],[12,4],[13,4],[12,14],[13,14],[12,16],[13,16]
      ],
      heroSpawns: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
      doors: [
        { x: 0, y: 0, side: 'W', ironEntrance: true, note: 'Iron Entrance Door to the Dwarven Forge.' },
        { x: 10, y: 1, side: 'N', note: 'Note A: Guarded by Orc at (9,0) — killing him alerts the room and swings this door open automatically!' },
        { x: 11, y: 3, side: 'E' },
        { x: 14, y: 3, side: 'W' },
        { x: 21, y: 1, side: 'N' },
        { x: 21, y: 5, side: 'N' },
        { x: 22, y: 8, side: 'S' },
        { x: 20, y: 10, side: 'N' },
        { x: 17, y: 13, side: 'N' },
        { x: 14, y: 15, side: 'W' },
        { x: 11, y: 15, side: 'E' },
        { x: 9, y: 6, side: 'N' },
        { x: 9, y: 11, side: 'W' },
        { x: 7, y: 12, side: 'W', secret: true },
        { x: 5, y: 10, side: 'N' },
        { x: 4, y: 8, side: 'S' },
        { x: 1, y: 4, side: 'W', secret: true, note: 'Secret Door from the Dwarven Forge into Hidden Treasury F (300g)!' },
        { x: 25, y: 0, side: 'E', woodenExit: true, note: 'Wooden Exit Door leading to the Hall of the Dwarven Kings (Quest 5)!' }
      ],
      specialTiles: [
        { kind: 'weapons_forge', x: 1, y: 5, w: 1, h: 3, label: 'DWARVEN FORGE (D)', note: 'Note D: Magical blazing Dwarven Forge! Any Hero (EXCEPT the Dwarf) who ends their move in this room rolls 1 Combat Die — on a Skull, lose 1 BP from flying embers!' }
      ],
      props: [
        { kind: 'Chest', x: 0, y: 2, w: 1, h: 1, noteLetter: 'F', gold: 300, note: 'Note F: Hidden dwarven treasury chest holding 300 gold coins!' },
        { kind: 'Chest', x: 1, y: 4, w: 1, h: 1, noteLetter: 'E', trapped: true, itemId: 'grin_map_1', note: 'Note E: Poison dart trap (2 BP if not disarmed)! Contains Part 1 of Grin\'s Stone Map!' },
        { kind: 'Table', x: 3, y: 4, w: 2, h: 3, note: 'Heavy dwarven smithing table.' },
        { kind: 'Weapons Rack', x: 1, y: 8, w: 3, h: 1, note: 'Masterwork dwarven weapons rack.' },
        { kind: 'Bookcase', x: 14, y: 1, w: 3, h: 1, note: 'Dwarven smithing ledgers.' },
        { kind: 'Bookcase', x: 14, y: 5, w: 3, h: 1, note: 'Rune-etched shelves.' },
        { kind: 'Fireplace', x: 24, y: 5, w: 1, h: 3, note: 'Stone hearth.' },
        { kind: 'Bookcase', x: 18, y: 13, w: 3, h: 1, note: 'Ancient archive shelves.' },
        { kind: 'Chest', x: 7, y: 10, w: 1, h: 1, noteLetter: 'C', itemId: 'fire_ring', note: 'Note C: Contains the Fire Ring (protects wearer from 2 Dread fire spells)!' },
        { kind: 'Alchemist', x: 9, y: 15, w: 2, h: 3, note: 'Dwarven alchemist bench.' },
        { kind: 'Table', x: 15, y: 15, w: 3, h: 2, noteLetter: 'B', gold: 100, note: 'Note B: Fire Opal worth 100 gold coins hidden beneath the table!' }
      ],
      traps: [
        { kind: 'Pit Trap', x: 21, y: 9 }
      ],
      monsters: [
        { id: 'kk4_m1', type: 'Orc', x: 9, y: 0, note: 'Note A: Screams when killed, automatically opening the door at (10,1) and alerting R3!' },
        { id: 'kk4_m2', type: 'Goblin', x: 11, y: 1 },
        { id: 'kk4_m3', type: 'Orc', x: 9, y: 2 },
        { id: 'kk4_m4', type: 'Orc', x: 10, y: 2 },
        { id: 'kk4_m5', type: 'Goblin', x: 11, y: 2 },
        { id: 'kk4_m6', type: 'Abomination', x: 10, y: 4 },
        { id: 'kk4_m7', type: 'Abomination', x: 25, y: 1 },
        { id: 'kk4_m8', type: 'Goblin', x: 21, y: 5 },
        { id: 'kk4_m9', type: 'Goblin', x: 23, y: 5 },
        { id: 'kk4_m10', type: 'Goblin', x: 22, y: 6 },
        { id: 'kk4_m11', type: 'Goblin', x: 21, y: 7 },
        { id: 'kk4_m12', type: 'Goblin', x: 23, y: 7 },
        { id: 'kk4_m13', type: 'Abomination', x: 7, y: 11 },
        { id: 'kk4_m14', type: 'Orc', x: 10, y: 13 },
        { id: 'kk4_m15', type: 'Abomination', x: 9, y: 14 },
        { id: 'kk4_m16', type: 'Abomination', x: 10, y: 14 },
        { id: 'kk4_m17', type: 'Goblin', x: 14, y: 16 },
        { id: 'kk4_m18', type: 'Orc', x: 14, y: 17 },
        { id: 'kk4_m19', type: 'Abomination', x: 15, y: 17, note: 'Note B: Knows the Dread spell Rust (may cast on 3 separate turns)!' },
        { id: 'kk4_m20', type: 'Orc', x: 16, y: 17 },
        { id: 'kk4_m21', type: 'Orc', x: 17, y: 17 }
      ],
      notes: [
        'A: Killing the Orc at (9,0) causes him to scream — the door at (10,1) swings open and all monsters in R3 are placed!',
        'B: The Abomination in R17 casts Rust on 3 separate turns! First Hero to search finds a Fire Opal (100g) under the table.',
        'C: Chest in R22 holds the Fire Ring (blocks 2 Dread fire spells).',
        'D: Dwarven Forge — any Hero EXCEPT the Dwarf ending their move in R4 rolls 1 Combat Die (Skull = -1 BP from embers!).',
        'E: Poison dart chest (-2 BP if not disarmed) holds Part 1 of Grin\'s Stone Map!',
        'F: Secret room chest holds 300 gold coins.'
      ]
    },

    // =========================================================================
    // QUEST 5: Hall of the Dwarven Kings
    // =========================================================================
    {
      id: 'kk5',
      name: 'KK Quest 5: Hall of the Dwarven Kings',
      questType: 'group',
      wanderingMonster: 'Abomination',
      warPartyPursuit: true,
      briefing: '“The dwarves had many great kings. King Belorn built the Great Citadel and was honored with a magnificent burial hall. His descendants have all proven themselves and each is buried alongside their forefathers. You must find another part of Grin’s stone map and then escape through the wooden exit door to continue your journey.”',
      objective: 'Outpace the pursuing War Party triggered at square A, pass King Belorn\'s burial hall (B) without waking the Dwarven Kings if possible, claim Part 2 of Grin\'s Stone Map (C), and exit West.',
      blockedRooms: ['R1', 'R2', 'R3', 'R6', 'R7', 'R8', 'R9', 'R10', 'R12', 'R13', 'R22', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [23,0],[24,9],[11,18],[9,6],[9,8],[9,10],[9,12],[11,12],[14,12],[16,12],[16,10],[16,8],[16,6],[17,9],[4,9],[0,7],[0,10]
      ],
      heroSpawns: [{ x: 24, y: 0 }, { x: 25, y: 0 }, { x: 25, y: 1 }, { x: 25, y: 2 }],
      doors: [
        { x: 24, y: 0, side: 'N', ironEntrance: true, note: 'Iron Entrance Door — pursuing War Party spawns here (1d6 monsters/turn) once a Hero passes square A!' },
        { x: 13, y: 11, side: 'S' },
        { x: 10, y: 7, side: 'W', note: 'Note B: Burial alcove door (Zombie). Opening any Skeleton alcove door opens ALL alcove doors simultaneously!' },
        { x: 10, y: 11, side: 'W', note: 'Note B: Dwarven King Skeleton alcove door.' },
        { x: 15, y: 7, side: 'E', note: 'Note B: Dwarven King Skeleton alcove door.' },
        { x: 15, y: 9, side: 'E', note: 'Note B: Dwarven King Skeleton alcove door.' },
        { x: 15, y: 11, side: 'E', note: 'Note B: Dwarven King Skeleton alcove door.' },
        { x: 8, y: 7, side: 'E', secret: true, note: 'Secret door behind the Zombie\'s alcove leading into Inner Barracks (R5)!' },
        { x: 5, y: 6, side: 'W' },
        { x: 3, y: 8, side: 'S' },
        { x: 0, y: 9, side: 'W', woodenExit: true, note: 'Wooden Exit Door leading to the Great Citadel (Quest 6)!' }
      ],
      specialTiles: [
        { kind: 'spawn_x', x: 24, y: 18, w: 1, h: 1, label: 'WAR PARTY (A)', note: 'Note A: First Hero passing square A triggers the War Party! Roll 1d6 every Zargon turn to send that many monsters in through the Iron Entrance Door (24,0)!' }
      ],
      props: [
        { kind: 'Tomb', x: 12, y: 8, w: 2, h: 3, noteLetter: 'B', note: 'Note B: Tomb of King Belorn, founder of the Great Citadel.' },
        { kind: 'Bookcase', x: 5, y: 4, w: 3, h: 1, note: 'Dwarven royal chronicles.' },
        { kind: 'Table', x: 5, y: 7, w: 3, h: 2, note: 'Stone offering table.' },
        { kind: 'Chest', x: 2, y: 4, w: 1, h: 1, noteLetter: 'C', itemId: 'grin_map_2', note: 'Note C: Contains Part 2 of Grin\'s Stone Map!' }
      ],
      traps: [],
      monsters: [
        { id: 'kk5_m1', type: 'Zombie', x: 9, y: 7, note: 'Note B: Attacks normally when alcove doors open.' },
        { id: 'kk5_m2', type: 'Dwarven King Skeleton', x: 9, y: 11, note: 'Note B: Ancient Dwarven King (Move 6, Atk 3, Def 4, BP 2). Dormant until a Hero attacks ANY Skeleton!' },
        { id: 'kk5_m3', type: 'Dwarven King Skeleton', x: 16, y: 7, note: 'Note B: Dormant until a Hero attacks ANY Skeleton.' },
        { id: 'kk5_m4', type: 'Dwarven King Skeleton', x: 16, y: 9, note: 'Note B: Dormant until a Hero attacks ANY Skeleton.' },
        { id: 'kk5_m5', type: 'Dwarven King Skeleton', x: 16, y: 11, note: 'Note B: Dormant until a Hero attacks ANY Skeleton.' },
        { id: 'kk5_m6', type: 'Goblin', x: 2, y: 6 },
        { id: 'kk5_m7', type: 'Goblin', x: 3, y: 7 },
        { id: 'kk5_m8', type: 'Goblin', x: 0, y: 9 }
      ],
      notes: [
        'A: When the first Hero passes square A (24,18), a War Party pursues! Roll 1d6 every Zargon turn and send that many monsters through the Iron Entrance Door (24,0) — excluding Dread Sorcerer, Gargoyle, 1 Zombie, 4 Skeletons, 3 Goblins.',
        'B: Opening any Skeleton alcove door opens ALL alcove doors in the Hall! The Zombie attacks immediately, but the 4 Dwarven King Skeletons (Move 6, Atk 3, Def 4, BP 2) remain motionless UNLESS attacked!',
        'C: Chest in West Study (2,4) holds Part 2 of Grin\'s Stone Map!'
      ]
    },

    // =========================================================================
    // QUEST 6: The Great Citadel
    // =========================================================================
    {
      id: 'kk6',
      name: 'KK Quest 6: The Great Citadel',
      questType: 'group',
      wanderingMonster: 'Abomination',
      hasRandomScrolls: true,
      briefing: '“The Great Citadel lies at the center of the Halls of Belorn. This is where most of the evil orcs now dwell. They are led by Gragor, an evil magician. The third part of Grin’s stone map lies hidden within the Great Citadel. You must find the map piece and then escape through the wooden exit door to continue your quests.”',
      objective: 'Find Part 3 of Grin\'s Stone Map (C), defeat the evil sorcerer Gragor (E), claim Spell Scrolls & the Crossbow (D), and fight out through the Northern Wooden Exit Door.',
      blockedRooms: ['R1', 'R2', 'R3', 'R5', 'R13', 'R22', 'R14', 'R19'],
      blockedCorridors: [[11,0],[14,0],[0,4],[17,9],[23,18]],
      heroSpawns: [{ x: 13, y: 18 }, { x: 12, y: 18 }, { x: 14, y: 18 }, { x: 11, y: 18 }],
      doors: [
        { x: 13, y: 18, side: 'S', ironEntrance: true, note: 'Iron Entrance Door into the Great Citadel.' },
        { x: 22, y: 17, side: 'S' },
        { x: 19, y: 13, side: 'S' },
        { x: 17, y: 14, side: 'E' },
        { x: 14, y: 15, side: 'W' },
        { x: 11, y: 15, side: 'E' },
        { x: 9, y: 15, side: 'W' },
        { x: 1, y: 12, side: 'W' },
        { x: 1, y: 6, side: 'W' },
        { x: 10, y: 9, side: 'W' },
        { x: 15, y: 9, side: 'E' },
        { x: 17, y: 6, side: 'W', locked: 'kk_body_lock', note: 'Note A: Locked for many years! Adjacent Hero rolls 2 red dice — opens if total is LESS than their starting Body Points (else turn ends).' },
        { x: 17, y: 5, side: 'W', secret: true },
        { x: 18, y: 5, side: 'N' },
        { x: 20, y: 2, side: 'E' },
        { x: 20, y: 6, side: 'E' },
        { x: 12, y: 0, side: 'N', woodenExit: true, note: 'Wooden Exit Door leading to the Eastern Passage (Quest 7)!' }
      ],
      specialTiles: [],
      props: [
        { kind: 'Chest', x: 19, y: 17, w: 1, h: 1, noteLetter: 'C', itemId: 'grin_map_3', note: 'Note C: Part 3 of Grin\'s Stone Map + 1 Random Spell Scroll + 1 Magical Throwing Dagger!' },
        { kind: 'Weapons Rack', x: 21, y: 14, w: 3, h: 1, note: 'Orcish arms rack.' },
        { kind: 'Alchemist', x: 17, y: 10, w: 2, h: 3, note: 'Citadel apothecary bench.' },
        { kind: 'Table', x: 15, y: 14, w: 2, h: 3, note: 'Mess table.' },
        { kind: 'Rack', x: 5, y: 14, w: 2, h: 3, note: 'Iron rack.' },
        { kind: 'Bookcase', x: 4, y: 10, w: 1, h: 3, note: 'Tall stone bookcase.' },
        { kind: 'Table', x: 11, y: 8, w: 3, h: 2, note: 'Citadel war table.' },
        { kind: 'Fireplace', x: 10, y: 11, w: 3, h: 1, note: 'Great citadel hearth.' },
        { kind: "Sorcerer's Table", x: 3, y: 5, w: 2, h: 3, noteLetter: 'E', itemId: 'scroll_genie', note: 'Note E: Gragor\'s Table! First Hero to search draws TWO Random Spell Scrolls from the 8-card Scroll Deck!' },
        { kind: 'Bookcase', x: 14, y: 3, w: 1, h: 3, note: 'Citadel library shelves.' },
        { kind: 'Chest', x: 15, y: 1, w: 1, h: 1, noteLetter: 'B', itemId: 'potion_healing', note: 'Note B: TWO Potions of Healing (each restores up to 4 BP)!' },
        { kind: 'Tomb', x: 22, y: 1, w: 2, h: 3, noteLetter: 'D', itemId: 'crossbow', note: 'Note D: Skeletal remains of a great hero — first Hero to search discovers a sturdy Crossbow!' }
      ],
      traps: [],
      monsters: [
        { id: 'kk6_m1', type: 'Orc', x: 21, y: 15 },
        { id: 'kk6_m2', type: 'Goblin', x: 22, y: 16 },
        { id: 'kk6_m3', type: 'Goblin', x: 17, y: 15 },
        { id: 'kk6_m4', type: 'Goblin', x: 19, y: 12 },
        { id: 'kk6_m5', type: 'Orc', x: 20, y: 11 },
        { id: 'kk6_m6', type: 'Goblin', x: 15, y: 13 },
        { id: 'kk6_m7', type: 'Goblin', x: 14, y: 14 },
        { id: 'kk6_m8', type: 'Goblin', x: 16, y: 17 },
        { id: 'kk6_m9', type: 'Goblin', x: 8, y: 14 },
        { id: 'kk6_m10', type: 'Goblin', x: 7, y: 16 },
        { id: 'kk6_m11', type: 'Orc', x: 2, y: 11 },
        { id: 'kk6_m12', type: 'Goblin', x: 3, y: 12 },
        { id: 'kk6_m13', type: 'Orc', x: 0, y: 11 },
        { id: 'kk6_m14', type: 'Orc', x: 0, y: 12 },
        { id: 'kk6_m15', type: 'Orc', x: 0, y: 13 },
        { id: 'kk6_m16', type: 'Orc', x: 0, y: 14 },
        { id: 'kk6_m17', type: 'Orc', x: 0, y: 15 },
        { id: 'kk6_m18', type: 'Abomination', x: 0, y: 16 },
        { id: 'kk6_m19', type: 'Dread Warrior', x: 2, y: 5 },
        { id: 'kk6_m20', type: 'Gragor', x: 2, y: 6, note: 'Note E: Gragor! Dread Warrior stats + 5 Dread Spells: Summon Orcs, Fear, Rust, Ball of Flame, Lightning Bolt!' },
        { id: 'kk6_m21', type: 'Dread Warrior', x: 2, y: 7 },
        { id: 'kk6_m22', type: 'Abomination', x: 11, y: 10 },
        { id: 'kk6_m23', type: 'Orc', x: 14, y: 8 },
        { id: 'kk6_m24', type: 'Orc', x: 14, y: 9 },
        { id: 'kk6_m25', type: 'Orc', x: 13, y: 12 },
        { id: 'kk6_m26', type: 'Skeleton', x: 19, y: 2 },
        { id: 'kk6_m27', type: 'Skeleton', x: 17, y: 3 },
        { id: 'kk6_m28', type: 'Mummy', x: 24, y: 3 },
        { id: 'kk6_m29', type: 'Zombie', x: 22, y: 4 },
        { id: 'kk6_m30', type: 'Skeleton', x: 22, y: 6 },
        { id: 'kk6_m31', type: 'Mummy', x: 23, y: 6 },
        { id: 'kk6_m32', type: 'Skeleton', x: 22, y: 7 },
        { id: 'kk6_m33', type: 'Zombie', x: 23, y: 8 },
        { id: 'kk6_m34', type: 'Orc', x: 12, y: 0 },
        { id: 'kk6_m35', type: 'Abomination', x: 13, y: 0 },
        { id: 'kk6_m36', type: 'Orc', x: 12, y: 1 },
        { id: 'kk6_m37', type: 'Goblin', x: 13, y: 1 },
        { id: 'kk6_m38', type: 'Orc', x: 12, y: 2 },
        { id: 'kk6_m39', type: 'Goblin', x: 13, y: 2 },
        { id: 'kk6_m40', type: 'Orc', x: 12, y: 3 },
        { id: 'kk6_m41', type: 'Orc', x: 13, y: 3 },
        { id: 'kk6_m42', type: 'Orc', x: 12, y: 4 },
        { id: 'kk6_m43', type: 'Orc', x: 13, y: 4 },
        { id: 'kk6_m44', type: 'Orc', x: 12, y: 5 },
        { id: 'kk6_m45', type: 'Abomination', x: 13, y: 5 }
      ],
      notes: [
        'A: Locked Door (17,6) — adjacent Hero rolls 2 red dice; opens if roll < starting Body Points (otherwise turn ends).',
        'B: Chest in R6 holds TWO Potions of Healing (+4 BP each).',
        'C: Chest in R20 holds Part 3 of Grin\'s Stone Map, 1 Random Spell Scroll, and 1 Magical Throwing Dagger!',
        'D: Tomb in R8 holds a sturdy Crossbow among a fallen hero\'s bones.',
        'E: Gragor (Dread Warrior stats + Summon Orcs, Fear, Rust, Ball of Flame, Lightning Bolt). Search Gragor\'s Table for TWO Random Spell Scrolls!'
      ]
    },

    // =========================================================================
    // QUEST 7: The Eastern Passage
    // =========================================================================
    {
      id: 'kk7',
      name: 'KK Quest 7: The Eastern Passage',
      questType: 'group',
      wanderingMonster: 'Dread Warrior',
      briefing: '“The east gate marks the end of the Halls of Belorn. Your first goal is to negotiate the eastern passage. This passage is guarded by many foes, so take care! Along the way, you must locate the last part of Grin’s map and then escape through the wooden exit door.”',
      objective: 'Find the 4th and final piece of Grin\'s Stone Map (E), defeat Orc Captain Ograk (A), claim the Elixir of Life (C), and escape via the NW Wooden Exit Door (F).',
      blockedRooms: ['R1', 'R2', 'R4', 'R5', 'R7', 'R11', 'R13', 'R14', 'R16', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [0,1],[25,0],[12,1],[13,1],[12,4],[13,4],[16,6],[0,8],[5,9],[8,9],[21,9],[11,12],[14,18],[25,17]
      ],
      heroSpawns: [{ x: 13, y: 18 }, { x: 12, y: 18 }, { x: 11, y: 18 }, { x: 10, y: 18 }],
      doors: [
        { x: 13, y: 18, side: 'S', ironEntrance: true, note: 'Iron Entrance Door into the Eastern Passage.' },
        { x: 25, y: 18, side: 'E', falseDoor: true, note: 'Note B: Jammed door — when a Hero tries to open it, tell them it just won\'t budge!' },
        { x: 15, y: 17, side: 'S' },
        { x: 17, y: 13, side: 'E' },
        { x: 19, y: 10, side: 'N' },
        { x: 17, y: 7, side: 'W' },
        { x: 20, y: 7, side: 'E' },
        { x: 17, y: 5, side: 'W', secret: true, note: 'Note A: Ograk\'s escape secret door! Zargon may place & move Ograk through it on any Zargon turn.' },
        { x: 22, y: 5, side: 'N' },
        { x: 14, y: 2, side: 'W' },
        { x: 11, y: 2, side: 'E' },
        { x: 9, y: 1, side: 'N' },
        { x: 6, y: 17, side: 'S' },
        { x: 7, y: 13, side: 'N' },
        { x: 2, y: 10, side: 'N' },
        { x: 0, y: 0, side: 'W', woodenExit: true, note: 'Note F: Wooden Exit Door marked with dwarven danger symbols — leads into Belorn\'s Mine (Quest 8)!' }
      ],
      specialTiles: [],
      props: [
        { kind: 'Table', x: 14, y: 14, w: 2, h: 3, note: 'Heavy stone table.' },
        { kind: 'Table', x: 22, y: 6, w: 2, h: 3, noteLetter: 'C', itemId: 'elixir_of_life', note: 'Note C: Elixir of Life hidden inside the table drawer!' },
        { kind: 'Bookcase', x: 5, y: 14, w: 1, h: 3, note: 'Dusty bookshelves.' },
        { kind: 'Chest', x: 7, y: 10, w: 1, h: 1, noteLetter: 'E', itemId: 'grin_map_4', note: 'Note E: Contains the 4th and FINAL part of Grin\'s Stone Map!' },
        { kind: 'Weapons Rack', x: 1, y: 13, w: 3, h: 1, note: 'Old dwarven weapons rack.' }
      ],
      traps: [
        { kind: 'Pit Trap', x: 17, y: 18 },
        { kind: 'Spear Trap', x: 18, y: 18 },
        { kind: 'Spear Trap', x: 19, y: 18 },
        { kind: 'Spear Trap', x: 20, y: 18 },
        { kind: 'Spear Trap', x: 21, y: 18 },
        { kind: 'Spear Trap', x: 22, y: 18 },
        { kind: 'Spear Trap', x: 23, y: 18 },
        { kind: 'Spear Trap', x: 24, y: 18 },
        { kind: 'Falling Block', x: 16, y: 16 },
        { kind: 'Spear Trap', x: 13, y: 13 },
        { kind: 'Spear Trap', x: 0, y: 17 },
        { kind: 'Pit Trap', x: 13, y: 3 },
        { kind: 'Spear Trap', x: 22, y: 1 },
        { kind: 'Pit Trap', x: 23, y: 1 },
        { kind: 'Spear Trap', x: 24, y: 1 },
        { kind: 'Pit Trap', x: 24, y: 2 },
        { kind: 'Spear Trap', x: 22, y: 3 },
        { kind: 'Spear Trap', x: 24, y: 3 },
        { kind: 'Spear Trap', x: 23, y: 4 }
      ],
      monsters: [
        { id: 'kk7_m1', type: 'Orc', x: 14, y: 17 },
        { id: 'kk7_m2', type: 'Orc', x: 16, y: 17 },
        { id: 'kk7_m3', type: 'Goblin', x: 12, y: 13 },
        { id: 'kk7_m4', type: 'Goblin', x: 16, y: 12 },
        { id: 'kk7_m5', type: 'Goblin', x: 18, y: 9 },
        { id: 'kk7_m6', type: 'Orc', x: 17, y: 6 },
        { id: 'kk7_m7', type: 'Orc', x: 18, y: 6 },
        { id: 'kk7_m8', type: 'Goblin', x: 18, y: 7 },
        { id: 'kk7_m9', type: 'Orc', x: 19, y: 7 },
        { id: 'kk7_m10', type: 'Goblin', x: 18, y: 8 },
        { id: 'kk7_m11', type: 'Ograk', x: 20, y: 6, note: 'Note A: Ograk, infamous Orc Captain (Dread Warrior stats)! May slip through secret door (17,5) on Zargon\'s turn.' },
        { id: 'kk7_m12', type: 'Goblin', x: 22, y: 2 },
        { id: 'kk7_m13', type: 'Gargoyle', x: 23, y: 2, note: 'Note D: Lifeless stone statue! Cannot harm anyone and cannot be harmed (do not reveal right away!).' },
        { id: 'kk7_m14', type: 'Abomination', x: 16, y: 2 },
        { id: 'kk7_m15', type: 'Abomination', x: 15, y: 3 },
        { id: 'kk7_m16', type: 'Orc', x: 16, y: 3 },
        { id: 'kk7_m17', type: 'Orc', x: 15, y: 4 },
        { id: 'kk7_m18', type: 'Orc', x: 15, y: 5 },
        { id: 'kk7_m19', type: 'Goblin', x: 12, y: 3 },
        { id: 'kk7_m20', type: 'Abomination', x: 9, y: 2 },
        { id: 'kk7_m21', type: 'Orc', x: 10, y: 2 },
        { id: 'kk7_m22', type: 'Abomination', x: 10, y: 3 },
        { id: 'kk7_m23', type: 'Dread Warrior', x: 1, y: 0 },
        { id: 'kk7_m24', type: 'Goblin', x: 7, y: 14 },
        { id: 'kk7_m25', type: 'Goblin', x: 6, y: 15 },
        { id: 'kk7_m26', type: 'Goblin', x: 8, y: 15 },
        { id: 'kk7_m27', type: 'Goblin', x: 7, y: 16 },
        { id: 'kk7_m28', type: 'Goblin', x: 2, y: 18 },
        { id: 'kk7_m29', type: 'Abomination', x: 7, y: 11 },
        { id: 'kk7_m30', type: 'Abomination', x: 8, y: 12 },
        { id: 'kk7_m31', type: 'Orc', x: 1, y: 11 },
        { id: 'kk7_m32', type: 'Orc', x: 3, y: 11 },
        { id: 'kk7_m33', type: 'Orc', x: 2, y: 12 },
        { id: 'kk7_m34', type: 'Abomination', x: 4, y: 12 }
      ],
      notes: [
        'A: Ograk (Dread Warrior stats) commands Room 9. On any Zargon turn, Zargon may reveal the secret door (17,5) and move Ograk into R6.',
        'B: SE Door (25,18) is jammed shut and won\'t budge!',
        'C: Table drawer in R10 holds an Elixir of Life!',
        'D: Gargoyle in R8 is a harmless stone statue — cannot harm or be harmed.',
        'E: Chest in R22 holds the 4th and FINAL part of Grin\'s Stone Map!',
        'F: NW Exit Door bears dwarven danger symbols — leads to Belorn\'s Mine!'
      ]
    },

    // =========================================================================
    // QUEST 8: Belorn's Mine
    // =========================================================================
    {
      id: 'kk8',
      name: "KK Quest 8: Belorn's Mine",
      questType: 'group',
      wanderingMonster: 'Dread Warrior',
      briefing: '“Zargon has blocked the main passage to the east gate. It is written in Loretome that another passage leads through Belorn’s mine to the gate. The tunnels have long since been abandoned and are likely to collapse. Monsters often wander through the mine, searching for the gold that was hidden there. You must find the wooden exit door leading out of the mine.”',
      objective: 'Navigate the collapsing mine tunnels and Trap Door shortcut (C), brave the poisoned vault (A) if you dare, and reach the SW Wooden Exit Door (D) to the East Gate.',
      blockedRooms: ['R2', 'R3', 'R4', 'R5', 'R7', 'R9', 'R10', 'R11', 'R12', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R21'],
      blockedCorridors: [[14,6],[15,6],[16,7],[16,8]],
      heroSpawns: [{ x: 25, y: 0 }, { x: 24, y: 0 }, { x: 25, y: 1 }, { x: 23, y: 0 }],
      doors: [
        { x: 25, y: 0, side: 'N', ironEntrance: true, note: "Iron Entrance Door into Belorn's Mine." },
        { x: 24, y: 2, side: 'E' },
        { x: 14, y: 2, side: 'W' },
        { x: 19, y: 17, side: 'S' },
        { x: 8, y: 12, side: 'E' },
        { x: 7, y: 11, side: 'W' },
        { x: 5, y: 10, side: 'N' },
        { x: 1, y: 2, side: 'W' },
        { x: 0, y: 18, side: 'S', woodenExit: true, note: 'Note D: Dwarven symbols show this Wooden Exit Door leads straight to the East Gate (Quest 9)!' }
      ],
      specialTiles: [
        { kind: 'trap_door', x: 15, y: 5, w: 1, h: 1, pairId: 'C', label: 'C', note: 'Note C: Linked to Trap Door C in SE Barracks (19,14)! Heroes crossing tunnel roll 1 Combat Die: Skull = -1 BP, turn ends.' },
        { kind: 'trap_door', x: 19, y: 14, w: 1, h: 1, pairId: 'C', label: 'C', note: 'Note C: Linked to Trap Door C in Alchemist Lab (15,5)! Heroes crossing tunnel roll 1 Combat Die: Skull = -1 BP, turn ends.' }
      ],
      props: [
        { kind: 'Table', x: 21, y: 2, w: 2, h: 3, note: 'Old miner\'s sorting table.' },
        { kind: 'Chest', x: 2, y: 1, w: 1, h: 1, noteLetter: 'A', gold: 200, trapped: true, note: 'Note A: Poisonous gas trap! Searching before ALL THREE chests are disarmed deals 2 BP to every Hero in R1. Holds 200g.' },
        { kind: 'Chest', x: 4, y: 2, w: 1, h: 1, noteLetter: 'A', gold: 200, trapped: true, note: 'Note A: Poisonous gas trap (disarm all 3 chests first!). Holds 200g.' },
        { kind: 'Chest', x: 3, y: 3, w: 1, h: 1, noteLetter: 'A', gold: 200, trapped: true, note: 'Note A: Poisonous gas trap (disarm all 3 chests first!). Holds 200g.' }
      ],
      traps: [
        { kind: 'Falling Block', x: 10, y: 0 },
        { kind: 'Falling Block', x: 8, y: 9 },
        { kind: 'Falling Block', x: 17, y: 9 },
        { kind: 'Falling Block', x: 25, y: 12 },
        { kind: 'Falling Block', x: 11, y: 12 },
        { kind: 'Falling Block', x: 12, y: 13 },
        { kind: 'Falling Block', x: 13, y: 15 },
        { kind: 'Falling Block', x: 12, y: 18 },
        { kind: 'Pit Trap', x: 1, y: 1 },
        { kind: 'Pit Trap', x: 2, y: 2 },
        { kind: 'Pit Trap', x: 1, y: 3 }
      ],
      monsters: [
        { id: 'kk8_m1', type: 'Skeleton', x: 23, y: 2 },
        { id: 'kk8_m2', type: 'Mummy', x: 24, y: 3 },
        { id: 'kk8_m3', type: 'Orc', x: 13, y: 1 },
        { id: 'kk8_m4', type: 'Orc', x: 12, y: 2 },
        { id: 'kk8_m5', type: 'Orc', x: 13, y: 3 },
        { id: 'kk8_m6', type: 'Orc', x: 15, y: 2 },
        { id: 'kk8_m7', type: 'Orc', x: 15, y: 4 },
        { id: 'kk8_m8', type: 'Orc', x: 14, y: 5 },
        { id: 'kk8_m9', type: 'Orc', x: 19, y: 16 },
        { id: 'kk8_m10', type: 'Goblin', x: 16, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m11', type: 'Orc', x: 17, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m12', type: 'Orc', x: 18, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m13', type: 'Orc', x: 19, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m14', type: 'Abomination', x: 20, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m15', type: 'Orc', x: 21, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m16', type: 'Goblin', x: 22, y: 18, note: 'Note B: Gold-hunting mine warband.' },
        { id: 'kk8_m17', type: 'Skeleton', x: 7, y: 10 },
        { id: 'kk8_m18', type: 'Zombie', x: 8, y: 10 },
        { id: 'kk8_m19', type: 'Mummy', x: 7, y: 12 },
        { id: 'kk8_m20', type: 'Zombie', x: 6, y: 10 },
        { id: 'kk8_m21', type: 'Skeleton', x: 5, y: 11 },
        { id: 'kk8_m22', type: 'Zombie', x: 6, y: 12 },
        { id: 'kk8_m23', type: 'Skeleton', x: 0, y: 16 },
        { id: 'kk8_m24', type: 'Abomination', x: 1, y: 2 },
        { id: 'kk8_m25', type: 'Gargoyle', x: 3, y: 2, note: 'Note A: Alive and ready for battle!' },
        { id: 'kk8_m26', type: 'Abomination', x: 2, y: 3 }
      ],
      notes: [
        'A: Gargoyle in R1 is ALIVE! All 3 chests hold 200g each (600g total) and have poisonous gas traps — searching before ALL 3 are disarmed deals 2 BP to every Hero in the room!',
        'B: The south-corridor monsters are a gold-hunting warband.',
        'C: Linked Trap Doors (15,5) ↔ (19,14) — moving through the tunnel forces 1 Combat Die (Skull = -1 BP) and ends the turn.',
        'D: SW Exit Door bears dwarven runes pointing to the East Gate!'
      ]
    },

    // =========================================================================
    // QUEST 9: The East Gate
    // =========================================================================
    {
      id: 'kk9',
      name: 'KK Quest 9: The East Gate',
      questType: 'group',
      wanderingMonster: 'Abomination',
      hasShapechanger: true,
      briefing: '“You have done well and journeyed far to reach this point! Now you must find the east gate if you are to reach Grin’s Crag and the King. Beyond the east gate, you need the stone map, so protect the four pieces with your lives!”',
      objective: 'Survive the Shapechanger (A) and Borokk\'s Mind Attack (B), break through the Central Sanctum guards, and pass the dwarven Mind-locked East Gate (D).',
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R6', 'R7', 'R8', 'R10', 'R14', 'R16', 'R20', 'R21', 'R22'],
      blockedCorridors: [
        [11,0],[14,0],[11,6],[14,6],[0,8],[25,8],[9,8],[16,8],[9,10],[16,10],[12,17],[13,17]
      ],
      heroSpawns: [{ x: 25, y: 18 }, { x: 24, y: 18 }, { x: 23, y: 18 }, { x: 25, y: 17 }],
      doors: [
        { x: 25, y: 18, side: 'S', ironEntrance: true, note: 'Iron Entrance Door to the East Gate chambers.' },
        { x: 16, y: 17, side: 'S' },
        { x: 24, y: 11, side: 'E' },
        { x: 20, y: 11, side: 'E' },
        { x: 19, y: 8, side: 'S' },
        { x: 15, y: 9, side: 'E' },
        { x: 10, y: 9, side: 'W' },
        { x: 13, y: 7, side: 'N' },
        { x: 6, y: 8, side: 'S' },
        { x: 3, y: 10, side: 'N' },
        { x: 5, y: 11, side: 'W' },
        { x: 6, y: 17, side: 'S' },
        { x: 12, y: 0, side: 'N', woodenExit: true, locked: 'kk_east_gate', note: 'Note D: The East Gate! Locked by dwarven magic — non-Dwarf rolls 2 red dice (must be ≤ current MP); Dwarf rolls only 1 red die (≤ current MP)! Failing ends the turn.' }
      ],
      specialTiles: [],
      props: [
        { kind: 'Weapons Rack', x: 17, y: 5, w: 3, h: 1, note: 'Dwarven gatehouse rack.' },
        { kind: "Sorcerer's Table", x: 17, y: 10, w: 2, h: 3, note: "Borokk's arcane altar." },
        { kind: 'Table', x: 6, y: 5, w: 2, h: 3, note: 'Guardhouse table.' },
        { kind: 'Bookcase', x: 1, y: 13, w: 3, h: 1, note: 'Ancient gate records.' },
        { kind: 'Chest', x: 6, y: 11, w: 1, h: 1, noteLetter: 'C', note: 'Note C: This treasure chest is empty (surrounded by traps!).' },
        { kind: 'Fireplace', x: 5, y: 13, w: 1, h: 3, note: 'Stone hearth.' },
        { kind: 'Alchemist', x: 7, y: 13, w: 2, h: 3, note: 'Abandoned alchemist bench.' }
      ],
      traps: [
        { kind: 'Spear Trap', x: 5, y: 10 },
        { kind: 'Pit Trap', x: 5, y: 11 },
        { kind: 'Spear Trap', x: 5, y: 12 }
      ],
      monsters: [
        { id: 'kk9_m1', type: 'Shapechanger', x: 15, y: 14, note: 'Note A: Shapechanger (currently an Abomination)! Each time killed, draw a random Monster Card for its new form — permanently killed ONLY if the card matches its most recent form!' },
        { id: 'kk9_m2', type: 'Orc', x: 25, y: 9 },
        { id: 'kk9_m3', type: 'Orc', x: 19, y: 9 },
        { id: 'kk9_m4', type: 'Dread Warrior', x: 22, y: 10 },
        { id: 'kk9_m5', type: 'Dread Warrior', x: 22, y: 13 },
        { id: 'kk9_m6', type: 'Borokk', x: 19, y: 11, note: 'Note B: Borokk (Dread Warrior stats)! Each turn attacks Mind of a Hero in room/corridor & LOS with 2 Combat Dice (-1 MP per Skull; 0 MP = permanent death unless Elixir of Life!).' },
        { id: 'kk9_m7', type: 'Goblin', x: 17, y: 7 },
        { id: 'kk9_m8', type: 'Goblin', x: 19, y: 6 },
        { id: 'kk9_m9', type: 'Orc', x: 20, y: 6 },
        { id: 'kk9_m10', type: 'Dread Warrior', x: 11, y: 10 },
        { id: 'kk9_m11', type: 'Dread Warrior', x: 14, y: 10 },
        { id: 'kk9_m12', type: 'Abomination', x: 10, y: 11 },
        { id: 'kk9_m13', type: 'Abomination', x: 12, y: 11 },
        { id: 'kk9_m14', type: 'Abomination', x: 13, y: 11 },
        { id: 'kk9_m15', type: 'Abomination', x: 15, y: 11 },
        { id: 'kk9_m16', type: 'Goblin', x: 12, y: 1 },
        { id: 'kk9_m17', type: 'Goblin', x: 13, y: 1 },
        { id: 'kk9_m18', type: 'Orc', x: 6, y: 9 },
        { id: 'kk9_m19', type: 'Goblin', x: 5, y: 5 },
        { id: 'kk9_m20', type: 'Orc', x: 5, y: 6 },
        { id: 'kk9_m21', type: 'Orc', x: 8, y: 5 },
        { id: 'kk9_m22', type: 'Goblin', x: 8, y: 8 },
        { id: 'kk9_m23', type: 'Goblin', x: 2, y: 11 },
        { id: 'kk9_m24', type: 'Goblin', x: 3, y: 12 },
        { id: 'kk9_m25', type: 'Dread Warrior', x: 6, y: 15 },
        { id: 'kk9_m26', type: 'Dread Warrior', x: 7, y: 16 },
        { id: 'kk9_m27', type: 'Orc', x: 0, y: 18 }
      ],
      notes: [
        'A: Shapechanger (starts as Abomination) — every time killed, draw a random Monster Card for its new form; dies permanently only when drawing the SAME form!',
        'B: Borokk (Dread Warrior stats) launches a Mind Attack every turn: 2 Combat Dice against any Hero in his room/corridor & LOS (-1 MP per Skull; 0 MP = permanent death unless Elixir of Life!).',
        'C: Chest in R13 is empty (guarded by 3 traps).',
        'D: The East Gate — non-Dwarf rolls 2 red dice ≤ current MP to pass; Dwarf rolls only 1 red die ≤ current MP!'
      ]
    },

    // =========================================================================
    // QUEST 10: Grin's Crag (Campaign Finale!)
    // =========================================================================
    {
      id: 'kk10',
      name: "KK Quest 10: Grin's Crag",
      questType: 'group',
      wanderingMonster: 'Abomination',
      briefing: '“Now you must find your way to Grin’s Crag. Remember your task. Do not stray from it, for your enemies are too numerous. When you have passed Grin’s Crag, a giant wooden door leads to Kellar’s Keep. Once opened, you may lead the King and his army back to safety. Beware! Grin’s Crag is guarded. You must tread carefully!”',
      objective: "Traverse the dungeon past the Cloud of Dread (A), step onto Grin's Crag (C), slay the spell-immune Guardian of Grin's Crag (4 BP), and open the Wooden Exit Door (D) to rescue the King!",
      blockedRooms: ['R1', 'R3', 'R6', 'R7', 'R8', 'R9', 'R10', 'R11', 'R12', 'R13', 'R22', 'R19'],
      blockedCorridors: [[11,0],[25,2],[14,6],[0,8],[9,10],[12,13],[13,13],[10,18],[21,18]],
      heroSpawns: [{ x: 13, y: 18 }, { x: 12, y: 18 }, { x: 14, y: 18 }, { x: 15, y: 18 }],
      doors: [
        { x: 13, y: 18, side: 'S', ironEntrance: true, note: "Iron Entrance Door to Grin's Crag." },
        { x: 19, y: 17, side: 'S', note: 'Note A (1/2): South entrance to the Cloud of Dread room.' },
        { x: 18, y: 15, side: 'W', note: 'Note A (Exit 3): Hidden inside the Cloud of Dread until rolled!' },
        { x: 19, y: 14, side: 'N', note: 'Note A (Exit 4): Hidden inside the Cloud of Dread until rolled!' },
        { x: 20, y: 15, side: 'E', note: 'Note A (Exit 5): Hidden inside the Cloud of Dread until rolled!' },
        { x: 6, y: 17, side: 'S' },
        { x: 5, y: 16, side: 'W' },
        { x: 11, y: 15, side: 'E' },
        { x: 3, y: 8, side: 'S' },
        { x: 6, y: 8, side: 'S' },
        { x: 6, y: 4, side: 'N' },
        { x: 25, y: 0, side: 'E', woodenExit: true, locked: 'kk_crag_guardian', note: "Note D: Giant Wooden Exit Door into Kellar's Keep! Magically locked until the Guardian of Grin's Crag is slain! Awards 500g to each surviving Hero!" }
      ],
      specialTiles: [
        { kind: 'cloud_of_dread', x: 18, y: 14, w: 3, h: 4, label: 'CLOUD OF DREAD (A)', note: 'Note A: Blinding purple Cloud of Dread (monsters cannot enter)! Entering stops Hero & rolls 1d6: 1–2 = back to corridor (1/2); 3 = W door to R17; 4 = N door to R18; 5 = E door to R21; 6 = Cloud attacks (1 Combat Die; Skull = -1 BP to all Heroes in room)!' },
        { kind: 'cliff_corridor', x: 16, y: 0, w: 8, h: 1, label: "GRIN'S CRAG (C)", note: "Note C: Narrow cliff walkway above a bottomless chasm! First Hero to step on C (16,0) activates the spell-immune Guardian of Grin's Crag (4 BP) on square X (17,0)!" }
      ],
      props: [
        { kind: 'Table', x: 2, y: 14, w: 2, h: 3, note: 'Guardroom table.' },
        { kind: 'Weapons Rack', x: 5, y: 13, w: 3, h: 1, note: 'Dwarven weapons rack.' },
        { kind: 'Alchemist', x: 7, y: 4, w: 2, h: 3, note: 'Alchemist bench.' },
        { kind: 'Bookcase', x: 5, y: 1, w: 3, h: 1, note: 'Ancient stone shelves.' },
        { kind: 'Chest', x: 8, y: 1, w: 1, h: 1, noteLetter: 'B', gold: 250, trapped: true, note: 'Note B: Exploding lock trap (-3 BP if not disarmed first)! Contains 250 gold coins.' }
      ],
      traps: [],
      monsters: [
        { id: 'kk10_m1', type: 'Mummy', x: 23, y: 14 },
        { id: 'kk10_m2', type: 'Zombie', x: 23, y: 16 },
        { id: 'kk10_m3', type: 'Mummy', x: 15, y: 14 },
        { id: 'kk10_m4', type: 'Zombie', x: 15, y: 16 },
        { id: 'kk10_m5', type: 'Skeleton', x: 17, y: 11 },
        { id: 'kk10_m6', type: 'Skeleton', x: 18, y: 11 },
        { id: 'kk10_m7', type: 'Skeleton', x: 19, y: 11 },
        { id: 'kk10_m8', type: 'Skeleton', x: 20, y: 11 },
        { id: 'kk10_m9', type: 'Goblin', x: 9, y: 13 },
        { id: 'kk10_m10', type: 'Orc', x: 9, y: 14 },
        { id: 'kk10_m11', type: 'Goblin', x: 10, y: 14 },
        { id: 'kk10_m12', type: 'Abomination', x: 9, y: 15 },
        { id: 'kk10_m13', type: 'Goblin', x: 10, y: 15 },
        { id: 'kk10_m14', type: 'Orc', x: 9, y: 16 },
        { id: 'kk10_m15', type: 'Goblin', x: 10, y: 16 },
        { id: 'kk10_m16', type: 'Goblin', x: 9, y: 17 },
        { id: 'kk10_m17', type: 'Orc', x: 1, y: 16 },
        { id: 'kk10_m18', type: 'Orc', x: 4, y: 15 },
        { id: 'kk10_m19', type: 'Goblin', x: 2, y: 17 },
        { id: 'kk10_m20', type: 'Goblin', x: 3, y: 17 },
        { id: 'kk10_m21', type: 'Orc', x: 1, y: 4 },
        { id: 'kk10_m22', type: 'Orc', x: 2, y: 4 },
        { id: 'kk10_m23', type: 'Orc', x: 3, y: 4 },
        { id: 'kk10_m24', type: 'Orc', x: 4, y: 4 },
        { id: 'kk10_m25', type: 'Goblin', x: 1, y: 5 },
        { id: 'kk10_m26', type: 'Goblin', x: 2, y: 5 },
        { id: 'kk10_m27', type: 'Goblin', x: 3, y: 5 },
        { id: 'kk10_m28', type: 'Goblin', x: 4, y: 5 },
        { id: 'kk10_m29', type: 'Abomination', x: 1, y: 6 },
        { id: 'kk10_m30', type: 'Dread Warrior', x: 2, y: 6 },
        { id: 'kk10_m31', type: 'Orc', x: 7, y: 2 },
        { id: 'kk10_m32', type: 'Orc', x: 8, y: 3 },
        { id: 'kk10_m33', type: 'Orc', x: 9, y: 9 },
        { id: 'kk10_m34', type: 'Orc', x: 9, y: 6 },
        { id: 'kk10_m35', type: 'Orc', x: 13, y: 6 },
        { id: 'kk10_m36', type: "Guardian of Grin's Crag", x: 17, y: 0, note: "Note C & D: Activates on X when a Hero steps on C (16,0)! 4 BP, COMPLETELY IMMUNE TO ALL SPELLS. Must be slain to unlock the Exit Door D!" }
      ],
      notes: [
        'A: Cloud of Dread blinds Heroes (monsters cannot enter). Entering stops Hero & rolls 1d6: 1–2 = back to corridor; 3/4/5 = emerge through matching door (if occupied, treat as 6); 6 = Cloud attacks (1 Combat Die; Skull = -1 BP to all Heroes in room)!',
        'B: Chest in R2 holds 250g with an exploding lock trap (-3 BP if not disarmed first).',
        "C: First Hero onto Grin's Crag square C (16,0) awakens the Guardian of Grin's Crag (4 BP, spell-immune Gargoyle) on X (17,0)!",
        "D: Exit Door (25,0) stays magically locked until the Guardian is dead. Completing Quest 10 rescues the King & awards 500 gold coins to each Hero!"
      ]
    }
  ];

  global.HQ_EXPANSIONS.register({
    id: 'kellars_keep',
    name: "Kellar's Keep",
    shortName: "Kellar's Keep",
    icon: '⛏️',
    subtitle: '10 Official Quests • Ready',
    description: "Journey through the Halls of Belorn, assemble Grin's four-part Stone Map, cross Grin's Crag, and rescue the trapped King from Kellar's Keep!",
    theme: { accent: '#e0a040', bg: '#1a140e' },
    mentorIntro: "My friends, I have alarming news. The King and his army are trapped in Kellar's Keep, the underground bastion of the great dwarven fortress Kaba Karn deep within the World's End Mountains. Loretome has revealed a hidden passage known as Grin's Crag, whose stone map was broken into four fragments and hidden throughout the Halls of Belorn. Find all four map pieces, traverse Grin's Crag, and lead the Crown to safety!",
    conclusion: "Kenaron, captain of the Guardian Knights, held the Doomguard at the gate until Zargon's storm of flame felled him — too late to stop the escape! The King and his army are safe, and each Hero earns 500 gold coins from a grateful Realm.",
    rules: KK_RULES,
    dreadSpells: KK_SPELLS,
    monsters: KK_MONSTERS,
    monsterArt: KK_ART,
    items: KK_ITEMS,
    treasureCards: KK_TREASURE_CARDS,
    quests: KK_QUESTS
  });
})(window);
