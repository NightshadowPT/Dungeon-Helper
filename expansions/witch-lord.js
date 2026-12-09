/**
 * HeroQuest Expansion: Return of the Witch Lord (F4193)
 * Modular expansion pack for NightShadow's Dungeon Helper.
 *
 * Registers:
 *  - 7 named Witch Lord bosses & elite enemies with bespoke dark-fantasy WebP artwork
 *  - 14 official cards (Alchemist's Shop potions, 5 Artifacts, 5 Spell Scrolls)
 *  - Witch Lord expansion rules, Dread spells, Mentor Intro & Conclusion
 *  - All 10 official Return of the Witch Lord Quests (Quests 1–10)
 */
(function (global) {
  'use strict';
  if (!global.HQ_EXPANSIONS) return;

  const ART = {
    'Spirit Rider': 'expansions/assets/witch-lord/spirit_rider.webp',
    'Death Mist':   'expansions/assets/witch-lord/death_mist.webp',
    'Bellthor':     'expansions/assets/witch-lord/bellthor.webp',
    'Skulmar':      'expansions/assets/witch-lord/skulmar.webp',
    'Doomguard':    'expansions/assets/witch-lord/doomguard.webp',
    'Kessandria':   'expansions/assets/witch-lord/kessandria.webp',
    'Witch Lord':   'expansions/assets/witch-lord/witch_lord.webp'
  };

  const MONSTERS = {
    'Spirit Rider': {
      code: 'SR', bp: 3, atk: 4, def: 4, move: 8, mp: 3,
      color: '#4a6e82', sfx: 'sfx_skeleton', isBoss: false,
      desc: 'Elite skeletal cavalry captain of the Cold Halls. Relentless undead riders waiting to answer the Black Banner (Move 8, 4 Atk, 4 Def, 3 BP).'
    },
    'Death Mist': {
      code: 'DM', bp: 1, atk: 1, atkLabel: '1*', def: 9, defLabel: '∞', move: 6, mp: 0,
      color: '#2d7a5e', sfx: 'sfx_mummy', isBoss: false,
      desc: 'Deadly creeping cloud of Dread drifting up to 6 squares/turn within shaded corridors. Inflicts 1 BP to any Hero it passes through; unaffected by normal weapons!'
    },
    'Bellthor': {
      code: 'Be', bp: 3, atk: 4, def: 6, move: 6, mp: 3,
      color: '#5a4e32', sfx: 'sfx_gargoyle', isBoss: true,
      desc: 'Foul Gargoyle guardian of the Witch Lord\'s gate! Cannot be harmed until after it attacks; breathes poisonous gas (6 dice, 1 MP/skull -> unconscious at 0 MP) and explodes in poison gas when slain.'
    },
    'Skulmar': {
      code: 'Sl', bp: 3, atk: 5, def: 6, move: 8, mp: 4,
      color: '#6b273c', sfx: 'sfx_dread_warrior', isBoss: true,
      desc: 'Captain of the Forgotten Legion! Fearsome undead commander (Move 8, 5 Atk, 6 Def, 3 BP). Carries the Rabbit Boots & Pass Through Rock scroll; flees toward the spiral stairway if his legion falls.'
    },
    'Doomguard': {
      code: 'Dg', bp: 3, atk: 4, def: 6, move: 8, mp: 3,
      color: '#542a2a', sfx: 'sfx_dread_warrior', isBoss: false,
      desc: 'Elite Doomguard Dread Warrior of Kalos. Faster and far more heavily armored than standard Dread Warriors (Move 8, 4 Atk, 6 Def, 3 BP).'
    },
    'Kessandria': {
      code: 'Ks', bp: 3, atk: 4, def: 6, move: 6, mp: 4,
      color: '#68246e', sfx: 'sfx_mummy', isBoss: true,
      desc: 'The Witch Queen! Immune to all spells except Fire spells. Knows Lightning Bolt, Tempest, Fear, Sleep, & Cloud of Dread, and carries a Potion of Speed (Move 12).'
    },
    'Witch Lord': {
      code: 'WL', bp: 4, atk: 5, def: 6, move: 10, mp: 5,
      color: '#4e1966', sfx: 'sfx_mummy', isBoss: true,
      desc: 'Risen arch-lich upon the High Throne of Kalos! Harmed ONLY by the Spirit Blade, Fire of Wrath, Ball of Flame, or Magical Throwing Dagger. Casts Summon Undead, Firestorm, Tempest, Lightning Bolt, Fear & Command.'
    }
  };

  const ITEMS = [
    // ── Alchemist's Shop Potions (purchasable between quests) ──
    {
      id: 'potion_restoration_wl', name: 'Potion of Restoration (Alchemist)', icon: '🤎',
      category: 'potion', source: "Alchemist's Shop", cost: 500, consumable: true,
      effect: 'heal_bp_mp', healBp: 1, healMp: 1,
      modSummary: 'Restores +1 BP & +1 MP',
      desc: 'Brown, frothy Alchemist\'s Shop brew (500g) that restores 1 lost Body Point and 1 lost Mind Point.'
    },
    {
      id: 'potion_dexterity', name: 'Potion of Dexterity', icon: '✨',
      category: 'potion', source: "Alchemist's Shop", cost: 100, consumable: true,
      effect: 'buff',
      modSummary: '+5 Move Squares OR Auto-Jump Pit',
      desc: 'Sparkling liquid adding 5 movement squares to your next dice roll OR guaranteeing one successful pit jump (max 1 per turn).'
    },
    {
      id: 'venom_antidote', name: 'Venom Antidote', icon: '💚',
      category: 'potion', source: "Alchemist's Shop", cost: 300, consumable: true,
      effect: 'heal', healBp: 2,
      modSummary: 'Heals up to 2 BP (Poison Dmg)',
      desc: 'Bubbling foul brew that heals up to 2 Body Points of damage caused by poison needles or poison darts.'
    },
    {
      id: 'potion_battle', name: 'Potion of Battle', icon: '🩸',
      category: 'potion', source: "Alchemist's Shop", cost: 200, consumable: true,
      effect: 'buff',
      modSummary: 'Reroll Attack Dice Once',
      desc: 'Blood-red potion that allows you 1 full reroll of your Attack dice after a weak roll.'
    },

    // ── 5 Official Witch Lord Artifacts ──
    {
      id: 'magical_throwing_dagger', name: 'Magical Throwing Dagger', icon: '🗡️',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'buff',
      modSummary: '1 Auto-Hit BP (No Defend • Harms Witch Lord)',
      desc: 'When thrown at any visible monster, always hits for 1 BP (no defense). Can harm the Witch Lord! Crossed off after 1 use.'
    },
    {
      id: 'dust_of_disappearance', name: 'Dust of Disappearance', icon: '🌫️',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'buff',
      modSummary: 'Move Past Any Monsters Next Turn',
      desc: 'Toss a handful on any Hero so they may move freely past any monsters encountered on their next turn. Single use.'
    },
    {
      id: 'anti_poison_quill', name: 'Anti-Poison Quill', icon: '🪶',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'heal', healBp: 3,
      modSummary: 'Restores All BP Lost to Poison',
      desc: 'Hollow quill containing a potent antidote that immediately restores all Body Points lost from any poison. Single use.'
    },
    {
      id: 'rabbit_boots', name: 'Rabbit Boots', icon: '🥾',
      category: 'artifact', source: 'Artifact', cost: 0,
      modSummary: 'Jump 1 Trap/Turn (Fail Only on Black Shield)',
      desc: 'Magical boots allowing the wearer to jump over one discovered trap per turn on anything except a black shield (1 combat die).'
    },
    {
      id: 'arm_band_of_healing', name: 'Arm Band of Healing', icon: '💛',
      category: 'artifact', source: 'Artifact', cost: 0, slot: 'wrist',
      modSummary: 'Restore +2 BP Once/Quest (Auto at 0 BP)',
      desc: 'Magical wrist band restoring 2 lost Body Points once per quest. Automatically triggers if the wearer drops to 0 BP while unused!'
    },

    // ── 5 Official Spell Scrolls (usable by ANY Hero, single use) ──
    {
      id: 'scroll_heal_body', name: 'Spell Scroll: Heal Body', icon: '📜',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'heal', healBp: 4,
      modSummary: 'Single-Use Scroll • Restore up to 4 BP',
      desc: 'Usable by ANY Hero! Immediately restores up to 4 lost Body Points on any Hero (cannot exceed starting BP). Crumbles after use.'
    },
    {
      id: 'scroll_pass_through_rock', name: 'Spell Scroll: Pass Through Rock', icon: '🪨',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • Move Through Walls',
      desc: 'Usable by ANY Hero! Target Hero may move through walls on their next move (do not end inside shaded Solid Rock!). Crumbles after use.'
    },
    {
      id: 'scroll_ball_of_flame', name: 'Spell Scroll: Ball of Flame', icon: '🔥',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • 2 Fire Dmg (Harms Witch Lord)',
      desc: 'Usable by ANY Hero! Inflicts 2 BP fire damage to one monster (target rolls 2 red dice; each 5–6 reduces damage by 1). Can harm the Witch Lord!'
    },
    {
      id: 'scroll_courage', name: 'Spell Scroll: Courage', icon: '⚔️',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'buff',
      modSummary: 'Single-Use Scroll • +2 Attack Dice',
      desc: 'Usable by ANY Hero! Target Hero rolls +2 extra Attack Dice until they can no longer see a monster. Crumbles after use.'
    },
    {
      id: 'scroll_fire_of_wrath', name: 'Spell Scroll: Fire of Wrath', icon: '☄️',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: 'Single-Use Scroll • 1 Fire Dmg (Harms Witch Lord)',
      desc: 'Usable by ANY Hero! Blasts any visible monster for 1 BP fire damage unless it rolls 5 or 6 on 1 red die. Can harm the Witch Lord!'
    }
  ];

  const TREASURE_CARDS = [
    { id: 'wl_tr_gold_100', outcome: 'found', title: 'Kalos Burial Offering!', icon: '🪙', gold: 100, itemId: '', desc: 'Beneath a cracked stone flagstone of Kalos lies a funerary pouch holding 100 Gold Coins.' },
    { id: 'wl_tr_holy',     outcome: 'found', title: 'Vial of Holy Water!', icon: '✨', gold: 0, itemId: 'holy_water', desc: 'A blessed crystal vial left by King Agrain\'s clerics — destroys 1 regular Skeleton, Zombie, or Mummy instantly!' },
    { id: 'wl_tr_dex',      outcome: 'found', title: 'Potion of Dexterity!', icon: '✨', gold: 0, itemId: 'potion_dexterity', desc: 'You recover a sparkling Potion of Dexterity (+5 movement squares or guaranteed pit jump)!' },
    { id: 'wl_tr_battle',   outcome: 'found', title: 'Potion of Battle!', icon: '🩸', gold: 0, itemId: 'potion_battle', desc: 'A blood-red vial from a fallen champion\'s pack — allows 1 reroll of your Attack dice!' }
  ];

  const DREAD_SPELLS = [
    { name: 'Summon Undead', desc: 'Witch Lord (Q10): Summon 2 Skeletons, 1 Zombie, or 1 Mummy into adjacent empty squares.' },
    { name: 'Firestorm', desc: 'Witch Lord (Q10): Fills the room with roaring fire — every Hero rolls 3 combat dice (loses 1 BP per skull; defend with 2 red dice, 5–6 blocks 1).' },
    { name: 'Tempest', desc: 'Kessandria (Q9) & Witch Lord (Q10): A whirlwind surrounds one Hero, causing them to miss their next turn.' },
    { name: 'Lightning Bolt', desc: 'Kessandria (Q9) & Witch Lord (Q10): Fires a bolt down a straight line dealing 2 BP to every figure in its path.' },
    { name: 'Fear', desc: 'Kessandria (Q9) & Witch Lord (Q10): Target Hero attacks with only 1 Attack Die until they roll a 6 on 1 red die per Mind Point.' },
    { name: 'Sleep', desc: 'Kessandria (Q9): Puts a Hero into a magical slumber (no defense/action) until they roll a 6 (1 red die per MP) or take damage.' },
    { name: 'Cloud of Dread', desc: 'Kessandria (Q9): Causes all Heroes in the room to skip their next turn unless they roll a 6 on 1 red die per Mind Point.' },
    { name: 'Command', desc: 'Witch Lord (Q10): Takes control of one Hero for a turn unless they resist by rolling a 6 on 1 red die per Mind Point.' }
  ];

  const RULES = [
    { title: 'Iron Entrance & Wooden Exit Doors', body: 'In many quests, Heroes line up outside an Iron Entrance Door (IN) on the board edge rather than starting on the Spiral Stairway, and escape via a Wooden Exit Door (EX) on the board edge.' },
    { title: 'Play Quests in Strict Order', body: 'Return of the Witch Lord tells a continuous siege beneath the ruins of Kalos (including the Heroes\' capture at the end of Quest 5 and prison escape in Quest 6). Heroes heal to full BP & MP between quests.' },
    { title: 'Alchemist\'s Shop Between Quests', body: 'Between quests Heroes may buy Potion of Restoration (500g), Venom Antidote (300g), Potion of Battle (200g), and Potion of Dexterity (100g).' },
    { title: 'Spell Scrolls & Consumable Artifacts', body: 'Spell Scrolls may be used by ANY Hero and crumble to dust after 1 use. Magical Throwing Dagger, Dust of Disappearance, and Anti-Poison Quill are also single-use artifacts.' },
    { title: 'Defeating the Witch Lord (Quest 10)', body: 'Upon the High Throne of Kalos, the Witch Lord can ONLY be harmed by four things: the Spirit Blade, Fire of Wrath, Ball of Flame, or Magical Throwing Dagger!' }
  ];

  const MENTOR_INTRO = "Worthy companions, we must act fast. The Witch Lord is not dead! He managed to escape to the fallen city of Kalos. Beneath the ruins, he built a great stronghold where he gathers his army of the undead. If he is not stopped soon, Skulmar, captain of the Forgotten Legion, and Kessandria, the Witch Queen, will join him under the Black Banner. Across the parched Plains of Death you have reached Kalos—destroy the Witch Lord once and for all!";

  const CONCLUSION = "My friends, we have much to be thankful for. The Witch Lord has been defeated and his army of undead remains asleep under the earth. Yet Loretome has shown me that Skulmar has escaped from the ruins of Kalos with many of the Witch Lord's most powerful spell books. For now, however, you have earned yourselves a rest—the King awaits you in the Grand Palace!";

  const QUESTS = [
    // =========================================================================
    // QUEST 1: THE GATE OF DOOM
    // =========================================================================
    {
      id: 'wl1',
      questNumber: 1,
      questType: 'group',
      name: 'WL Quest 1: The Gate of Doom',
      wanderingMonster: 'Dread Warrior',
      intro: "The entrance to the Witch Lord's stronghold is not hard to find, for no attempt has been made to disguise it. The outer gate lies open and you see evidence that many creatures have passed through in the last few days. You must work your way through treacherous tunnels to find the Gate of Doom. Your destiny lies beyond. Tread carefully, my friends. The enemy has had many days to prepare your welcome.",
      notes: "Wandering Monster: Dread Warrior.\n\n• ENTRY / EXIT: Heroes enter through the Iron Entrance Door on the west edge (0,9) and escape through the Wooden Exit Door on the east edge (25,9).\n• A. FALSE DOORS: The two doors marked A — (2,0) and (2,18) — are false doors and cannot be opened.\n• B. CHEST: The first hero to search for treasure in this room (SE War Room) finds 200 gold coins in the chest.\n• C. FOUR-ROOM AMBUSH: The monsters in these four rooms (R4, R5, R12, R22/R15) have been warned of the heroes' arrival and prepared an ambush! When a hero first enters ANY of these rooms, all monsters in all four rooms activate and all doors in the four rooms open immediately.\n• D. FIREPLACE MANTLE: The first player to search for treasure in this room (SE Treasury) finds two pouches of Dust of Disappearance on the mantle (may be divided between two heroes).",
      startPos: { x: 0, y: 9 },
      blockedRooms: ['R1', 'R2', 'R3', 'R7', 'R8', 'R9', 'R10', 'R11', 'R13', 'R14', 'R17', 'R19'],
      blockedCorridors: [[0,8],[0,10],[8,9],[14,0],[17,9],[21,18],[25,8]],
      doors: [
        { x: 0, y: 9, side: 'W', ironEntrance: true, note: 'Iron Entrance Door: Heroes line up outside and enter here.' },
        { x: 25, y: 9, side: 'E', woodenExit: true, note: 'Wooden Exit Door (The Gate of Doom): Reach this exit to complete Quest 1.' },
        { x: 2, y: 0, side: 'S', falseDoor: true, note: 'Note A: False door! Cannot be opened.' },
        { x: 2, y: 18, side: 'N', falseDoor: true, note: 'Note A: False door! Cannot be opened.' },
        { x: 3, y: 8, side: 'S', note: 'Note C ambush room door.' },
        { x: 3, y: 10, side: 'N', note: 'Note C ambush room door.' },
        { x: 8, y: 6, side: 'E', note: 'Note C ambush room door.' },
        { x: 8, y: 11, side: 'E', note: 'Note C ambush room door (spear trap on threshold!).' },
        { x: 4, y: 13, side: 'E', note: 'Note C ambush room door.' },
        { x: 10, y: 13, side: 'N' },
        { x: 14, y: 3, side: 'W', note: 'Spear trap just inside threshold!' },
        { x: 15, y: 5, side: 'S' },
        { x: 20, y: 16, side: 'E' },
        { x: 20, y: 17, side: 'S' },
        { x: 24, y: 14, side: 'E' },
        { x: 17, y: 11, side: 'W', secret: true },
        { x: 20, y: 13, side: 'S', secret: true }
      ],
      traps: [
        { type: 'Spear', x: 0, y: 1 },
        { type: 'Spear', x: 11, y: 0 },
        { type: 'Spear', x: 14, y: 3 },
        { type: 'Spear', x: 8, y: 11 },
        { type: 'Spear', x: 12, y: 14 },
        { type: 'Spear', x: 12, y: 15 },
        { type: 'Pit', x: 4, y: 6 },
        { type: 'Pit', x: 2, y: 9 },
        { type: 'Pit', x: 15, y: 18 }
      ],
      furniture: [
        { kind: 'Cupboard', x: 2, y: 4, w: 3, h: 1 },
        { kind: 'Bookcase', x: 16, y: 1, w: 1, h: 3 },
        { kind: 'Chest', x: 18, y: 10, w: 1, h: 1, noteLetter: 'B', gold: 200, note: 'Note B: Contains 200 gold coins!' },
        { kind: 'Table', x: 5, y: 16, w: 3, h: 2 },
        { kind: 'Fireplace', x: 24, y: 15, w: 1, h: 3, noteLetter: 'D', itemId: 'dust_of_disappearance', note: 'Note D: Two pouches of Dust of Disappearance rest on the mantle!' }
      ],
      specialTiles: [],
      monsters: [
        // West outer corridor skeletons
        { id: 'wl1_m1',  type: 'Skeleton', x: 0, y: 4 },
        { id: 'wl1_m2',  type: 'Skeleton', x: 0, y: 5 },
        { id: 'wl1_m3',  type: 'Skeleton', x: 0, y: 6 },
        { id: 'wl1_m4',  type: 'Skeleton', x: 0, y: 7 },
        { id: 'wl1_m5',  type: 'Skeleton', x: 0, y: 13 },
        { id: 'wl1_m6',  type: 'Skeleton', x: 0, y: 14 },
        { id: 'wl1_m7',  type: 'Skeleton', x: 0, y: 15 },
        { id: 'wl1_m8',  type: 'Skeleton', x: 0, y: 16 },
        // Note C Ambush rooms (R4, R5, R12, R22, R15)
        { id: 'wl1_m9',  type: 'Skeleton', x: 1, y: 7 },
        { id: 'wl1_m10', type: 'Skeleton', x: 2, y: 6 },
        { id: 'wl1_m11', type: 'Dread Warrior', x: 2, y: 7 },
        { id: 'wl1_m12', type: 'Skeleton', x: 2, y: 8 },
        { id: 'wl1_m13', type: 'Skeleton', x: 4, y: 5 },
        { id: 'wl1_m14', type: 'Skeleton', x: 4, y: 7 },
        { id: 'wl1_m15', type: 'Skeleton', x: 4, y: 8 },
        { id: 'wl1_m16', type: 'Zombie', x: 5, y: 5 },
        { id: 'wl1_m17', type: 'Zombie', x: 5, y: 7 },
        { id: 'wl1_m18', type: 'Zombie', x: 7, y: 6 },
        { id: 'wl1_m19', type: 'Skeleton', x: 7, y: 9 },
        { id: 'wl1_m20', type: 'Skeleton', x: 2, y: 10 },
        { id: 'wl1_m21', type: 'Skeleton', x: 2, y: 11 },
        { id: 'wl1_m22', type: 'Skeleton', x: 2, y: 12 },
        { id: 'wl1_m23', type: 'Skeleton', x: 3, y: 13 },
        { id: 'wl1_m24', type: 'Skeleton', x: 4, y: 10 },
        { id: 'wl1_m25', type: 'Skeleton', x: 4, y: 11 },
        { id: 'wl1_m26', type: 'Dread Warrior', x: 4, y: 12 },
        { id: 'wl1_m27', type: 'Zombie', x: 7, y: 10 },
        { id: 'wl1_m28', type: 'Mummy', x: 6, y: 14 },
        { id: 'wl1_m29', type: 'Mummy', x: 7, y: 13 },
        // South Shrine & SE chambers
        { id: 'wl1_m30', type: 'Zombie', x: 9, y: 14 },
        { id: 'wl1_m31', type: 'Zombie', x: 10, y: 15 },
        { id: 'wl1_m32', type: 'Mummy', x: 19, y: 15 },
        { id: 'wl1_m33', type: 'Mummy', x: 19, y: 16 },
        { id: 'wl1_m34', type: 'Mummy', x: 20, y: 15 },
        { id: 'wl1_m35', type: 'Dread Warrior', x: 23, y: 15 },
        { id: 'wl1_m36', type: 'Mummy', x: 23, y: 16 },
        { id: 'wl1_m37', type: 'Dread Warrior', x: 23, y: 17 }
      ],
      roomDescriptions: {
        R4: 'Ambush! Undead warriors crouch behind a splintered cupboard — Note C triggers all four western chambers simultaneously!',
        R18: 'A stark chamber hiding a heavy iron-bound chest (Note B: 200 gold coins) and twin secret passages.',
        R21: 'A cold hearth guards two pouches of Dust of Disappearance on the stone mantle (Note D).'
      }
    },

    // =========================================================================
    // QUEST 2: THE COLD HALLS
    // =========================================================================
    {
      id: 'wl2',
      questNumber: 2,
      questType: 'group',
      name: 'WL Quest 2: The Cold Halls',
      wanderingMonster: 'Zombie',
      intro: "These icy passages are the resting place of the dread Spirit Riders who once led the Witch Lord's skeletal cavalry into battle. They now lie dreaming of past glories, waiting to be summoned to the Black Banner once more. You must find your way to the spiral staircase to reach safety and continue on your quests.",
      notes: "Wandering Monster: Zombie.\n\n• ENTRY / EXIT: Enter via the Iron Entrance Door at (0,11). Reach the Spiral Stairway in Central Sanctum (11,7) to escape.\n• A. REVOLVING ROOM: Placed as soon as any door 1–4 is opened (covers R13, R22 & overlaps R15). When leaving, roll 1 red die: 1–2 = Door 1 (West), 3 = Door 2 (North), 4–5 = Door 3 (South), 6 = Door 4 (East). Click the Revolving Room tile on the map to roll!\n• B. CUPBOARD: First Hero to search for treasure in R15 finds a Vial of Holy Water behind a large book (destroys 1 regular Skeleton, Zombie, or Mummy).\n• C. TRAPPED CHEST (5,18): Contains 300 gold coins, guarded by a Poison Needle trap (3 BP damage if not disarmed before searching!).\n• D. CURSED TOMB (R5): Ask a searching Hero if they pry open the tomb. If yes, sparkling mist fills the room — any Hero inside (or who later enters) carrying Borin's Armor or Orc's Bane watches those artifacts crumble to dust! (No treasure inside.)\n• E. SPIRIT RIDERS: The four eastern crypts hold the Spirit Riders (Move 8, Atk 4, Def 4, BP 3, MP 3) resting beside their stone coffins.",
      startPos: { x: 0, y: 11 },
      blockedRooms: ['R1', 'R3', 'R4', 'R6', 'R7', 'R9', 'R14', 'R16', 'R17', 'R20'],
      blockedCorridors: [[0,10],[0,12],[4,9],[4,18],[9,9],[9,11],[9,18],[12,13],[13,13],[16,8],[17,9],[25,0],[25,18]],
      doors: [
        { x: 0, y: 11, side: 'W', ironEntrance: true, note: 'Iron Entrance Door.' },
        { x: 0, y: 11, side: 'E' },
        { x: 4, y: 11, side: 'E', note: 'Revolving Room Door 1 (roll 1–2).' },
        { x: 7, y: 10, side: 'N', note: 'Revolving Room Door 2 (roll 3).' },
        { x: 6, y: 13, side: 'S', note: 'Revolving Room Door 3 (roll 4–5).' },
        { x: 8, y: 12, side: 'E', note: 'Revolving Room Door 4 (roll 6).' },
        { x: 5, y: 9, side: 'N' },
        { x: 16, y: 12, side: 'E' },
        { x: 20, y: 9, side: 'S' },
        { x: 5, y: 3, side: 'S', secret: true },
        { x: 14, y: 11, side: 'S', secret: true },
        { x: 8, y: 18, side: 'N', secret: true },
        { x: 25, y: 2, side: 'W', secret: true, note: 'Secret crypt door to Spirit Rider #1.' },
        { x: 25, y: 6, side: 'W', secret: true, note: 'Secret crypt door to Spirit Rider #2.' },
        { x: 25, y: 11, side: 'W', secret: true, note: 'Secret crypt door to Spirit Rider #3.' },
        { x: 25, y: 15, side: 'W', secret: true, note: 'Secret crypt door to Spirit Rider #4.' }
      ],
      traps: [
        { type: 'Spear', x: 25, y: 8 },
        { type: 'Poison Needle', x: 5, y: 18, note: 'Note C: Poison needle on chest (3 BP if not disarmed!).' }
      ],
      furniture: [
        { kind: 'Sorcerer Table', x: 5, y: 1, w: 3, h: 2 },
        { kind: 'Tomb', x: 6, y: 5, w: 2, h: 3, noteLetter: 'D', note: 'Note D: Opening releases sparkling mist that turns Borin\'s Armor & Orc\'s Bane to dust! Empty.' },
        { kind: 'Stairs', x: 11, y: 7, w: 2, h: 2, note: 'Exit Spiral Stairway.' },
        { kind: 'Cupboard', x: 5, y: 17, w: 3, h: 1, noteLetter: 'B', itemId: 'holy_water', note: 'Note B: Vial of Holy Water hidden behind a large book!' },
        { kind: 'Chest', x: 5, y: 18, w: 1, h: 1, noteLetter: 'C', gold: 300, trapped: true, note: 'Note C: 300 gold coins + Poison Needle trap (3 BP!).' }
      ],
      specialTiles: [
        { kind: 'revolving_room', x: 5, y: 10, w: 4, h: 4, noteLetter: 'A', label: 'REVOLVING', note: 'Note A: Roll 1 red die on exit: 1–2 = Door 1 (W), 3 = Door 2 (N), 4–5 = Door 3 (S), 6 = Door 4 (E).' },
        { kind: 'coffin', x: 21, y: 1, w: 2, h: 1, note: 'Spirit Rider stone coffin.' },
        { kind: 'coffin', x: 21, y: 5, w: 2, h: 1, note: 'Spirit Rider stone coffin.' },
        { kind: 'coffin', x: 21, y: 10, w: 2, h: 1, note: 'Spirit Rider stone coffin.' },
        { kind: 'coffin', x: 21, y: 14, w: 2, h: 1, note: 'Spirit Rider stone coffin.' }
      ],
      monsters: [
        { id: 'wl2_m1',  type: 'Zombie', x: 1, y: 10 },
        { id: 'wl2_m2',  type: 'Zombie', x: 1, y: 12 },
        { id: 'wl2_m3',  type: 'Zombie', x: 1, y: 13 },
        { id: 'wl2_m4',  type: 'Mummy',  x: 4, y: 10 },
        { id: 'wl2_m5',  type: 'Mummy',  x: 4, y: 12 },
        { id: 'wl2_m6',  type: 'Dread Warrior', x: 6, y: 3 },
        { id: 'wl2_m7',  type: 'Dread Warrior', x: 5, y: 4 },
        { id: 'wl2_m8',  type: 'Dread Warrior', x: 8, y: 4 },
        { id: 'wl2_m9',  type: 'Zombie', x: 10, y: 12 },
        { id: 'wl2_m10', type: 'Zombie', x: 11, y: 12 },
        { id: 'wl2_m11', type: 'Zombie', x: 16, y: 12 },
        { id: 'wl2_m12', type: 'Mummy',  x: 5, y: 14 },
        { id: 'wl2_m13', type: 'Mummy',  x: 5, y: 15 },
        { id: 'wl2_m14', type: 'Mummy',  x: 7, y: 14 },
        { id: 'wl2_m15', type: 'Mummy',  x: 7, y: 15 },
        { id: 'wl2_m16', type: 'Spirit Rider', x: 21, y: 2, label: 'Spirit Rider' },
        { id: 'wl2_m17', type: 'Spirit Rider', x: 21, y: 6, label: 'Spirit Rider' },
        { id: 'wl2_m18', type: 'Spirit Rider', x: 21, y: 11, label: 'Spirit Rider' },
        { id: 'wl2_m19', type: 'Spirit Rider', x: 21, y: 15, label: 'Spirit Rider' }
      ],
      roomDescriptions: {
        R5: 'An ornate warrior tomb stands in the frosty center (Note D: cursed mist destroys Borin\'s Armor & Orc\'s Bane!).',
        R11: 'The Spiral Stairway ascends to the next level of Kalos, concealed behind a secret southern door.'
      }
    },

    // =========================================================================
    // QUEST 3: THE SILENT PASSAGES
    // =========================================================================
    {
      id: 'wl3',
      questNumber: 3,
      questType: 'group',
      name: 'WL Quest 3: The Silent Passages',
      wanderingMonster: 'Skeleton',
      intro: "These passages have been silent for over a thousand years. The last voices that echoed through these hallowed halls were those of King Agrain and his subjects as they rushed to defend the city. It is said that ancient and terrible magic is at work here. Tread carefully, my friends, as you search for the wooden exit door that leads to safety!",
      notes: "Wandering Monster: Skeleton.\n\n• ENTRY / EXIT: Enter via Iron Entrance Door at (20,0). Escape via Wooden Exit Door at (25,0)!\n• A. DEATH MIST (starts at 0,3): Moves up to 6 squares on each of Zargon's turns strictly within the shaded outer corridors (top 0..20, west 0..18, bottom 0..25). Passing over a Hero deals 1 BP (cannot end turn on a Hero square; cannot revisit a square in the same turn; ignores monsters). SECRET WEAKNESS (DO NOT TELL HEROES): Unaffected by normal weapons — destroyed ONLY by a Tempest spell or the Spirit Blade!\n• B. TRAPPED CHEST (R9): Searching before disarming triggers a wall dart (1 BP). Contains TWO Magical Throwing Daggers (may be divided between two heroes).\n• C. CHEST (R8): First Hero to search finds 100 gold coins and a Potion of Healing (+4 BP).\n• D. TOMB (R15): If the Spirit Blade was lost in a prior quest, it is found here! Otherwise the tomb is empty.",
      startPos: { x: 20, y: 0 },
      blockedRooms: ['R3', 'R5', 'R6', 'R7', 'R11', 'R12', 'R16', 'R17'],
      blockedCorridors: [[12,1],[13,1],[21,0],[1,9],[23,9],[12,17],[13,17],[25,14],[25,17]],
      doors: [
        { x: 20, y: 0, side: 'N', ironEntrance: true, note: 'Iron Entrance Door.' },
        { x: 25, y: 0, side: 'E', woodenExit: true, note: 'Wooden Exit Door.' },
        { x: 6, y: 0, side: 'S' },
        { x: 4, y: 2, side: 'E' },
        { x: 3, y: 3, side: 'S' },
        { x: 0, y: 4, side: 'E' },
        { x: 0, y: 15, side: 'E' },
        { x: 6, y: 12, side: 'S' },
        { x: 8, y: 12, side: 'S' },
        { x: 6, y: 17, side: 'S' },
        { x: 24, y: 2, side: 'E' },
        { x: 23, y: 4, side: 'S' },
        { x: 24, y: 6, side: 'E' },
        { x: 24, y: 12, side: 'E' },
        { x: 20, y: 12, side: 'E' },
        { x: 19, y: 13, side: 'S' },
        { x: 20, y: 6, side: 'E', secret: true },
        { x: 19, y: 17, side: 'S', secret: true }
      ],
      traps: [
        { type: 'Pit', x: 0, y: 14 },
        { type: 'Pit', x: 21, y: 12 },
        { type: 'Spear', x: 6, y: 13 },
        { type: 'Spear', x: 1, y: 15 },
        { type: 'Spear', x: 1, y: 18 },
        { type: 'Spear', x: 21, y: 11 },
        { type: 'Spear', x: 22, y: 12 },
        { type: 'Spear', x: 17, y: 5, note: 'Note B: Wall dart trap (1 BP) guarding the chest!' }
      ],
      furniture: [
        { kind: 'Table', x: 2, y: 6, w: 2, h: 3 },
        { kind: 'Tomb', x: 6, y: 14, w: 2, h: 3, noteLetter: 'D', itemId: 'spirit_blade', note: 'Note D: Holds the Spirit Blade if it was lost earlier (otherwise empty).' },
        { kind: 'Chest', x: 21, y: 4, w: 1, h: 1, noteLetter: 'C', gold: 100, itemId: 'potion_healing', note: 'Note C: 100 gold coins + Potion of Healing (+4 BP).' },
        { kind: 'Chest', x: 17, y: 5, w: 1, h: 1, noteLetter: 'B', trapped: true, itemId: 'magical_throwing_dagger', note: 'Note B: Wall dart trap (1 BP) + TWO Magical Throwing Daggers!' },
        { kind: 'Fireplace', x: 17, y: 10, w: 1, h: 3 }
      ],
      specialTiles: [
        { kind: 'death_mist_zone', x: 0, y: 0, w: 21, h: 1, note: 'Shaded corridor: Death Mist patrol zone (Move 6/turn).' },
        { kind: 'death_mist_zone', x: 0, y: 1, w: 1, h: 17, note: 'Shaded corridor: Death Mist patrol zone (Move 6/turn).' },
        { kind: 'death_mist_zone', x: 0, y: 18, w: 26, h: 1, note: 'Shaded corridor: Death Mist patrol zone (Move 6/turn).' },
        { kind: 'coffin', x: 5, y: 10, w: 1, h: 2, note: 'Stone coffin.' },
        { kind: 'coffin', x: 7, y: 10, w: 1, h: 2, note: 'Stone coffin.' }
      ],
      monsters: [
        { id: 'wl3_mist', type: 'Death Mist', x: 0, y: 3, label: 'Death Mist', specialNote: 'Note A: Drag up to 6 squares/turn in shaded corridors! 1 BP pass-through; destroyed ONLY by Tempest or Spirit Blade.' },
        { id: 'wl3_m1',  type: 'Zombie', x: 1, y: 1 },
        { id: 'wl3_m2',  type: 'Zombie', x: 1, y: 2 },
        { id: 'wl3_m3',  type: 'Zombie', x: 1, y: 3 },
        { id: 'wl3_m4',  type: 'Skeleton', x: 5, y: 3 },
        { id: 'wl3_m5',  type: 'Skeleton', x: 6, y: 2 },
        { id: 'wl3_m6',  type: 'Skeleton', x: 7, y: 1 },
        { id: 'wl3_m7',  type: 'Skeleton', x: 7, y: 2 },
        { id: 'wl3_m8',  type: 'Skeleton', x: 8, y: 3 },
        { id: 'wl3_m9',  type: 'Mummy', x: 1, y: 8 },
        { id: 'wl3_m10', type: 'Mummy', x: 4, y: 8 },
        { id: 'wl3_m11', type: 'Mummy', x: 6, y: 10 },
        { id: 'wl3_m12', type: 'Skeleton', x: 5, y: 12 },
        { id: 'wl3_m13', type: 'Mummy', x: 8, y: 10 },
        { id: 'wl3_m14', type: 'Skeleton', x: 7, y: 12 },
        { id: 'wl3_m15', type: 'Skeleton', x: 5, y: 17 },
        { id: 'wl3_m16', type: 'Skeleton', x: 8, y: 17 },
        { id: 'wl3_m17', type: 'Skeleton', x: 21, y: 5 },
        { id: 'wl3_m18', type: 'Skeleton', x: 21, y: 6 },
        { id: 'wl3_m19', type: 'Skeleton', x: 21, y: 7 },
        { id: 'wl3_m20', type: 'Zombie', x: 23, y: 8 },
        { id: 'wl3_m21', type: 'Zombie', x: 24, y: 5 },
        { id: 'wl3_m22', type: 'Zombie', x: 24, y: 7 },
        { id: 'wl3_m23', type: 'Mummy', x: 18, y: 14 },
        { id: 'wl3_m24', type: 'Mummy', x: 20, y: 14 }
      ],
      roomDescriptions: {
        R9: 'A dart-trapped chest guards two Magical Throwing Daggers (Note B).',
        R15: 'A silent stone sarcophagus stands vigil in the checkered southern hall (Note D).'
      }
    },

    // =========================================================================
    // QUEST 4: THE HALLS OF VISION
    // =========================================================================
    {
      id: 'wl4',
      questNumber: 4,
      questType: 'group',
      name: 'WL Quest 4: The Halls of Vision',
      wanderingMonster: 'Mummy',
      intro: "King Agrain was one of the greatest of all rulers in a time before Dread. Although he was a powerful and feared warrior, he was also known for his fairness. Agrain dabbled in magic and created the Halls of Vision, a maze of magical rooms. The secret of the halls lies in the Keys of Agrain. You must find these valuable keys and reach the safety of the wooden exit door.",
      notes: "Wandering Monster: Mummy.\n\n• ENTRY / EXIT: Enter via Iron Entrance Door at (6,0). Escape with the Keys of Agrain via Wooden Exit Door at (0,18)!\n• A. MAGICAL VANISHING DOORS (R5, R6, R7, R9): Each of these four rooms is guarded by a Mummy. Whenever one of these Mummies is killed, IMMEDIATELY remove the magical arrow-marked door (✦) in that room!\n• B. KING AGRAIN'S LABORATORY (R10): First Hero to search for treasure finds TWO Spell Scrolls — Fire of Wrath and Ball of Flame — PLUS the four golden Keys of Agrain on the bench (200g EACH = 800g total, divisible among Heroes!). As soon as the Keys are found, Zargon IMMEDIATELY replaces all vanished doors! Mummies in this quest will NOT attack anyone holding a Key of Agrain (Skeletons & Zombies still attack).",
      startPos: { x: 6, y: 0 },
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R8', 'R11', 'R16', 'R17', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [[11,0],[12,5],[13,5],[16,7],[0,10],[5,9],[7,9],[9,9],[18,9],[12,15],[13,15],[1,18]],
      doors: [
        { x: 6, y: 0, side: 'N', ironEntrance: true, note: 'Iron Entrance Door.' },
        { x: 0, y: 18, side: 'S', woodenExit: true, note: 'Wooden Exit Door.' },
        // 4 Magical Arrow-Marked Vanishing Doors (Note A)
        { x: 8, y: 8, side: 'S', magical: true, note: 'Note A (R5): Vanishes when R5 Mummy dies; returns when Keys of Agrain are found!' },
        { x: 15, y: 5, side: 'S', magical: true, note: 'Note A (R6): Vanishes when R6 Mummy dies; returns when Keys of Agrain are found!' },
        { x: 16, y: 2, side: 'E', magical: true, note: 'Note A (R7): Vanishes when R7 Mummy dies; returns when Keys of Agrain are found!' },
        { x: 20, y: 6, side: 'E', magical: true, note: 'Note A (R9): Vanishes when R9 Mummy dies; returns when Keys of Agrain are found!' },
        // Standard doors
        { x: 8, y: 6, side: 'E' },
        { x: 6, y: 8, side: 'S' },
        { x: 6, y: 10, side: 'N' },
        { x: 8, y: 10, side: 'N' },
        { x: 2, y: 9, side: 'S' },
        { x: 4, y: 11, side: 'E' },
        { x: 7, y: 12, side: 'S' },
        { x: 0, y: 17, side: 'E' },
        { x: 4, y: 17, side: 'E' },
        { x: 19, y: 4, side: 'S' },
        // Secret doors
        { x: 16, y: 6, side: 'N', secret: true },
        { x: 17, y: 8, side: 'W', secret: true },
        { x: 8, y: 12, side: 'E', secret: true }
      ],
      traps: [
        { type: 'Spear', x: 7, y: 11 }
      ],
      furniture: [
        { kind: 'Chest', x: 21, y: 5, w: 1, h: 1, noteLetter: 'B', gold: 800, note: 'Note B: Four golden Keys of Agrain (200g each) + Fire of Wrath & Ball of Flame spell scrolls!' },
        { kind: 'Alchemist Bench', x: 23, y: 6, w: 2, h: 3, noteLetter: 'B', note: 'King Agrain\'s secret alchemical laboratory.' }
      ],
      specialTiles: [],
      monsters: [
        { id: 'wl4_m1',  type: 'Mummy', x: 7, y: 7, specialNote: 'Note A: Killing this Mummy removes R5 south magical door (8,8)!' },
        { id: 'wl4_m2',  type: 'Mummy', x: 14, y: 3, specialNote: 'Note A: Killing this Mummy removes R6 south magical door (15,5)!' },
        { id: 'wl4_m3',  type: 'Mummy', x: 19, y: 1, specialNote: 'Note A: Killing this Mummy removes R7 west magical door (16,2)!' },
        { id: 'wl4_m4',  type: 'Mummy', x: 18, y: 6, specialNote: 'Note A: Killing this Mummy removes R9 east magical door (20,6)!' },
        { id: 'wl4_m5',  type: 'Skeleton', x: 7, y: 10 },
        { id: 'wl4_m6',  type: 'Skeleton', x: 10, y: 12 },
        { id: 'wl4_m7',  type: 'Skeleton', x: 11, y: 12 },
        { id: 'wl4_m8',  type: 'Skeleton', x: 12, y: 13 },
        { id: 'wl4_m9',  type: 'Skeleton', x: 13, y: 13 },
        { id: 'wl4_m10', type: 'Zombie', x: 12, y: 14 },
        { id: 'wl4_m11', type: 'Zombie', x: 13, y: 14 },
        { id: 'wl4_m12', type: 'Zombie', x: 14, y: 12 },
        { id: 'wl4_m13', type: 'Skeleton', x: 16, y: 11 },
        { id: 'wl4_m14', type: 'Zombie', x: 16, y: 12 },
        { id: 'wl4_m15', type: 'Skeleton', x: 17, y: 9 },
        { id: 'wl4_m16', type: 'Mummy', x: 2, y: 17 },
        { id: 'wl4_m17', type: 'Mummy', x: 6, y: 14 },
        { id: 'wl4_m18', type: 'Mummy', x: 8, y: 14 }
      ],
      roomDescriptions: {
        R10: "King Agrain's secret arcane laboratory! Glittering golden Keys of Agrain and twin fire Spell Scrolls rest on the bench (Note B)."
      }
    },

    // =========================================================================
    // QUEST 5: THE GATE OF BELLTHOR
    // =========================================================================
    {
      id: 'wl5',
      questNumber: 5,
      questType: 'group',
      noExitCapture: true,
      name: 'WL Quest 5: The Gate of Bellthor',
      wanderingMonster: 'Skeleton',
      intro: "Here begins the true domain of the Witch Lord. In these deep caverns, he has created his own subterranean fortress from which he plans the destruction of the Realm. Loretome has told me of a terrible guardian, Bellthor, who watches over the gate. If Bellthor is to be defeated, you must confront the creature together.",
      notes: "Wandering Monster: Skeleton.\n\n• ENTRY: Iron Entrance Door on the west edge (0,9).\n• A. TREASURE VAULT (R2): First Hero to search for treasure finds 500 gold coins in EACH chest (1,000g total!).\n• B. BELLTHOR & CAPTURE (Central Sanctum R11): Once ALL Heroes enter this room, the door disappears and traps them inside with Bellthor (Move 6, Atk 4, Def 6, BP 3, MP 3). Bellthor does not move/attack until ALL Heroes are inside, and CANNOT BE HARMED until after it attacks! Once per turn after attacking, Bellthor breathes poisonous gas on one Hero (roll 6 combat dice -> lose 1 MP per skull; at 0 MP the Hero falls unconscious and is removed until Quest 6). When Bellthor is killed, it EXPLODES in poisonous gas knocking everyone unconscious! All Heroes are captured by the Witch Lord — there is NO exit and Ring of Return does NOT work! Proceed directly to Quest 6.",
      startPos: { x: 0, y: 9 },
      blockedRooms: ['R1', 'R4', 'R7', 'R8', 'R10', 'R13', 'R14', 'R19', 'R21', 'R22'],
      blockedCorridors: [[1,9],[11,6],[12,1],[13,1],[11,12],[14,12],[12,17],[13,17],[12,18]],
      doors: [
        { x: 0, y: 9, side: 'W', ironEntrance: true, note: 'Iron Entrance Door.' },
        { x: 4, y: 9, side: 'S' },
        { x: 5, y: 8, side: 'S' },
        { x: 8, y: 4, side: 'E' },
        { x: 11, y: 3, side: 'E' },
        { x: 9, y: 9, side: 'E', magical: true, note: 'Note B: Disappears once all Heroes enter Bellthor\'s chamber!' },
        { x: 18, y: 8, side: 'S' },
        { x: 18, y: 10, side: 'N' },
        { x: 17, y: 12, side: 'S' },
        { x: 13, y: 15, side: 'E' },
        { x: 11, y: 15, side: 'E' },
        { x: 8, y: 13, side: 'E' },
        { x: 9, y: 2, side: 'W', secret: true }
      ],
      traps: [
        { type: 'Pit', x: 3, y: 11 },
        { type: 'Spear', x: 4, y: 13 },
        { type: 'Spear', x: 13, y: 5 },
        { type: 'Spear', x: 12, y: 15 },
        { type: 'Spear', x: 18, y: 8 },
        { type: 'Spear', x: 18, y: 10 },
        // Bellthor's 8 Spear Traps in R11
        { type: 'Spear', x: 13, y: 8 },
        { type: 'Spear', x: 14, y: 8 },
        { type: 'Spear', x: 15, y: 7 },
        { type: 'Spear', x: 15, y: 8 },
        { type: 'Spear', x: 13, y: 10 },
        { type: 'Spear', x: 14, y: 10 },
        { type: 'Spear', x: 15, y: 10 },
        { type: 'Spear', x: 15, y: 11 }
      ],
      furniture: [
        { kind: 'Chest', x: 5, y: 2, w: 1, h: 1, noteLetter: 'A', gold: 500, note: 'Note A: Contains 500 gold coins!' },
        { kind: 'Chest', x: 6, y: 3, w: 1, h: 1, noteLetter: 'A', gold: 500, note: 'Note A: Contains 500 gold coins!' },
        { kind: 'Bookcase', x: 1, y: 10, w: 1, h: 3 },
        { kind: 'Table', x: 6, y: 14, w: 2, h: 3 }
      ],
      specialTiles: [],
      monsters: [
        { id: 'wl5_m1',  type: 'Skeleton', x: 5, y: 0 },
        { id: 'wl5_m2',  type: 'Skeleton', x: 6, y: 0 },
        { id: 'wl5_m3',  type: 'Skeleton', x: 5, y: 18 },
        { id: 'wl5_m4',  type: 'Skeleton', x: 6, y: 18 },
        { id: 'wl5_m5',  type: 'Skeleton', x: 12, y: 3 },
        { id: 'wl5_m6',  type: 'Skeleton', x: 13, y: 3 },
        { id: 'wl5_m7',  type: 'Mummy', x: 9, y: 3 },
        { id: 'wl5_m8',  type: 'Mummy', x: 9, y: 5 },
        { id: 'wl5_m9',  type: 'Zombie', x: 5, y: 4 },
        { id: 'wl5_m10', type: 'Zombie', x: 5, y: 5 },
        { id: 'wl5_m11', type: 'Zombie', x: 5, y: 6 },
        { id: 'wl5_m12', type: 'Zombie', x: 5, y: 7 },
        { id: 'wl5_m13', type: 'Zombie', x: 5, y: 8 },
        { id: 'wl5_m14', type: 'Zombie', x: 6, y: 8 },
        { id: 'wl5_m15', type: 'Skeleton', x: 9, y: 8 },
        { id: 'wl5_m16', type: 'Skeleton', x: 9, y: 10 },
        { id: 'wl5_m17', type: 'Skeleton', x: 16, y: 8 },
        { id: 'wl5_m18', type: 'Skeleton', x: 16, y: 10 },
        { id: 'wl5_boss', type: 'Bellthor', x: 15, y: 9, label: 'Bellthor', specialNote: 'Note B: Invulnerable until it attacks; 6-die Poison Breath (-MP); explodes in poison gas when slain -> party captured!' },
        { id: 'wl5_m19', type: 'Dread Warrior', x: 5, y: 14 },
        { id: 'wl5_m20', type: 'Dread Warrior', x: 5, y: 15 },
        { id: 'wl5_m21', type: 'Dread Warrior', x: 6, y: 17 },
        { id: 'wl5_m22', type: 'Mummy', x: 10, y: 13 },
        { id: 'wl5_m23', type: 'Skeleton', x: 9, y: 14 },
        { id: 'wl5_m24', type: 'Skeleton', x: 10, y: 15 },
        { id: 'wl5_m25', type: 'Mummy', x: 14, y: 14 },
        { id: 'wl5_m26', type: 'Mummy', x: 14, y: 16 }
      ],
      roomDescriptions: {
        R11: 'The massive stone guardian Bellthor looms amid hidden spear traps. As the last Hero steps inside, the doorway vanishes in emerald smoke!'
      }
    },

    // =========================================================================
    // QUEST 6: HALLS OF THE DEAD
    // =========================================================================
    {
      id: 'wl6',
      questNumber: 6,
      questType: 'group',
      splitStart: true,
      name: 'WL Quest 6: Halls of the Dead',
      wanderingMonster: 'Skeleton',
      intro: "The wizard and dwarf wake up in a prison cell. Shaking off the effects of the poisonous gas, they hear Mentor's voice deep within themselves: 'A terrible fate has befallen you! You have become prisoners of the Witch Lord. Your companions, the elf and barbarian, have been taken to a secret place where the Witch Lord plans to feed them to his pets. You must rescue your companions and escape to the spiral stairway!'",
      notes: "Wandering Monster: Skeleton.\n\n• SPLIT START: Only the Wizard and Dwarf move & take turns until the Barbarian and Elf are rescued!\n• A. PRISON CELL (R22): Wizard & Dwarf start here at full BP. Mentor blasts open the north door (7,10)! Their weapons, artifacts, spells, and potions lie on the corridor floor outside — but their GOLD and GEMS are stolen (cross them off!).\n• B. HALL OF THE WITCH LORD (R11): Do not place Barbarian & Elf (chained on spaces X at 11,8 & 11,10) until Wizard or Dwarf opens the door! Both start at full BP (Elf still has spells, but gear is gone). As soon as Wizard or Dwarf enters, the Witch Lord curses them and vanishes in a howling storm — freeing the Barbarian & Elf!\n• C. GEAR CHEST (R11, 10,7): First Hero to search R11 recovers the Barbarian's and Elf's weapons, artifacts, and potions (their gold & gems remain stolen!).\n• D. EXIT SPIRAL STAIRWAY (R14): Do not place on board until a Hero looks into R14!",
      startPos: { x: 7, y: 11 },
      blockedRooms: ['R1', 'R2', 'R4', 'R9', 'R10', 'R15', 'R17', 'R19', 'R21'],
      blockedCorridors: [[11,6],[11,12],[14,12]],
      doors: [
        { x: 7, y: 10, side: 'N', open: true, note: 'Note A: Burst open by Mentor\'s spell! Wizard & Dwarf gear lies outside.' },
        { x: 6, y: 8, side: 'S' },
        { x: 8, y: 4, side: 'E' },
        { x: 9, y: 5, side: 'S' },
        { x: 11, y: 4, side: 'E' },
        { x: 13, y: 1, side: 'E' },
        { x: 16, y: 4, side: 'E' },
        { x: 19, y: 0, side: 'S' },
        { x: 20, y: 2, side: 'E' },
        { x: 24, y: 4, side: 'E' },
        { x: 9, y: 9, side: 'E', note: 'Note B: Door to the Hall of the Witch Lord!' },
        { x: 16, y: 11, side: 'E' },
        { x: 20, y: 9, side: 'S' },
        { x: 10, y: 12, side: 'S' },
        { x: 11, y: 13, side: 'E' },
        { x: 7, y: 12, side: 'W', secret: true },
        { x: 4, y: 12, side: 'E', secret: true },
        { x: 3, y: 13, side: 'S', secret: true },
        { x: 4, y: 17, side: 'S', secret: true }
      ],
      traps: [
        { type: 'Spear', x: 13, y: 5 },
        { type: 'Spear', x: 10, y: 13 },
        { type: 'Spear', x: 10, y: 14 },
        { type: 'Spear', x: 21, y: 18 },
        { type: 'Pit', x: 13, y: 6 },
        { type: 'Pit', x: 14, y: 18 }
      ],
      furniture: [
        { kind: 'Chest', x: 10, y: 7, w: 1, h: 1, noteLetter: 'C', note: 'Note C: Contains the Barbarian\'s & Elf\'s weapons, artifacts, and potions (gold & gems stolen).' },
        { kind: 'Stairs', x: 1, y: 16, w: 2, h: 2, noteLetter: 'D', note: 'Note D: Revealed only when a Hero looks into SW Storeroom.' }
      ],
      specialTiles: [
        { kind: 'chained_hero', x: 11, y: 8, w: 1, h: 1, label: 'X', note: 'Note B: Barbarian/Elf chained here until Wizard or Dwarf enters R11!' },
        { kind: 'chained_hero', x: 11, y: 10, w: 1, h: 1, label: 'X', note: 'Note B: Barbarian/Elf chained here until Wizard or Dwarf enters R11!' }
      ],
      monsters: [
        // Perimeter skeletons & Dread Warrior
        { id: 'wl6_m1',  type: 'Skeleton', x: 0, y: 0 },
        { id: 'wl6_m2',  type: 'Skeleton', x: 12, y: 0 },
        { id: 'wl6_m3',  type: 'Skeleton', x: 13, y: 0 },
        { id: 'wl6_m4',  type: 'Skeleton', x: 12, y: 1 },
        { id: 'wl6_m5',  type: 'Skeleton', x: 25, y: 0 },
        { id: 'wl6_m6',  type: 'Skeleton', x: 0, y: 9 },
        { id: 'wl6_m7',  type: 'Skeleton', x: 0, y: 18 },
        { id: 'wl6_m8',  type: 'Dread Warrior', x: 4, y: 18 },
        { id: 'wl6_m9',  type: 'Skeleton', x: 5, y: 18 },
        { id: 'wl6_m10', type: 'Skeleton', x: 6, y: 18 },
        { id: 'wl6_m11', type: 'Skeleton', x: 7, y: 18 },
        { id: 'wl6_m12', type: 'Skeleton', x: 25, y: 18 },
        // Inner rooms & corridors
        { id: 'wl6_m13', type: 'Mummy', x: 5, y: 4 },
        { id: 'wl6_m14', type: 'Zombie', x: 8, y: 7 },
        { id: 'wl6_m15', type: 'Mummy', x: 14, y: 4 },
        { id: 'wl6_m16', type: 'Skeleton', x: 18, y: 2 },
        { id: 'wl6_m17', type: 'Mummy', x: 19, y: 3 },
        { id: 'wl6_m18', type: 'Mummy', x: 23, y: 1 },
        { id: 'wl6_m19', type: 'Dread Warrior', x: 15, y: 6 },
        { id: 'wl6_m20', type: 'Zombie', x: 12, y: 12 },
        { id: 'wl6_m21', type: 'Zombie', x: 13, y: 12 },
        { id: 'wl6_m22', type: 'Zombie', x: 1, y: 11 },
        { id: 'wl6_m23', type: 'Zombie', x: 5, y: 11 },
        { id: 'wl6_m24', type: 'Zombie', x: 5, y: 12 },
        { id: 'wl6_m25', type: 'Mummy', x: 19, y: 12 },
        { id: 'wl6_m26', type: 'Mummy', x: 20, y: 12 },
        // Hall of the Witch Lord (R11)
        { id: 'wl6_boss', type: 'Witch Lord', x: 13, y: 9, label: 'Witch Lord (B)', specialNote: 'Note B: Curses the heroes & vanishes in a howling storm the moment Wizard or Dwarf enters!' },
        { id: 'wl6_m27', type: 'Dread Warrior', x: 13, y: 8 },
        { id: 'wl6_m28', type: 'Dread Warrior', x: 13, y: 10 },
        { id: 'wl6_m29', type: 'Skeleton', x: 13, y: 7 },
        { id: 'wl6_m30', type: 'Skeleton', x: 14, y: 7 },
        { id: 'wl6_m31', type: 'Skeleton', x: 15, y: 7 },
        { id: 'wl6_m32', type: 'Skeleton', x: 14, y: 8 },
        { id: 'wl6_m33', type: 'Skeleton', x: 15, y: 8 },
        { id: 'wl6_m34', type: 'Skeleton', x: 14, y: 9 },
        { id: 'wl6_m35', type: 'Skeleton', x: 15, y: 9 },
        { id: 'wl6_m36', type: 'Skeleton', x: 14, y: 10 },
        { id: 'wl6_m37', type: 'Skeleton', x: 15, y: 10 },
        { id: 'wl6_m38', type: 'Skeleton', x: 13, y: 11 },
        { id: 'wl6_m39', type: 'Skeleton', x: 14, y: 11 },
        { id: 'wl6_m40', type: 'Skeleton', x: 15, y: 11 }
      ],
      roomDescriptions: {
        R22: "Prison Cell (Note A): Mentor's spell blows the iron cell door off its hinges! The Wizard & Dwarf's gear lies just outside, though all gold and gems are gone.",
        R11: "Hall of the Witch Lord (Note B): The Barbarian and Elf hang chained before a phalanx of skeletons. As their rescuers burst in, the Witch Lord curses them and vanishes in a howling storm!"
      }
    },

    // =========================================================================
    // QUEST 7: THE FORGOTTEN LEGION
    // =========================================================================
    {
      id: 'wl7',
      questNumber: 7,
      questType: 'group',
      name: 'WL Quest 7: The Forgotten Legion',
      wanderingMonster: 'Dread Warrior',
      intro: "You have escaped from the Witch Lord, but it will not be long before he pursues you. The halls through which you now pass are guarded by the Forgotten Legion, the elite of the Witch Lord's army. They are led by Skulmar. In combat they are to be feared for they bear the scars of a thousand battles, each one a victory for Dread. You are safe only when you find the wooden exit door.",
      notes: "Wandering Monster: Dread Warrior.\n\n• ENTRY / EXIT: Heroes enter on the Spiral Stairway in R5 (5,4). Escape through the Wooden Exit Door on the west edge (0,9)!\n• A. WEST DOOR OF CENTRAL SANCTUM (9,9): When opened, place all monsters of the Forgotten Legion — explain that they are encased in unbreakable magical ice!\n• B. EAST DOOR OF CENTRAL SANCTUM (15,9): When opened, the magical ice SHATTERS and the entire Forgotten Legion + Skulmar awaken and attack on Zargon's turn! (Do not warn the Heroes beforehand!)\n• C. SKULMAR (12,7): Captain of the Forgotten Legion (Move 8, Atk 5, Def 6, BP 3, MP 4). If many of his monsters fall, Skulmar tries to escape up the Spiral Stairway (removed from board). If killed, Heroes claim his Rabbit Boots (artifact) and Pass Through Rock spell scroll!",
      startPos: { x: 5, y: 4 },
      blockedRooms: ['R1', 'R2', 'R3', 'R6', 'R8', 'R10', 'R12', 'R15', 'R17', 'R18'],
      blockedCorridors: [[15,0],[25,2],[0,7],[7,9],[9,8],[9,10],[14,12],[1,18]],
      doors: [
        { x: 0, y: 9, side: 'W', woodenExit: true, note: 'Wooden Exit Door.' },
        { x: 8, y: 8, side: 'S' },
        { x: 6, y: 9, side: 'S' },
        { x: 8, y: 12, side: 'E' },
        { x: 9, y: 9, side: 'E', note: 'Note A: Reveals the Forgotten Legion frozen in unbreakable magical ice.' },
        { x: 15, y: 9, side: 'E', magical: true, note: 'Note B: Opening this door SHATTERS the magical ice and unleashes the Forgotten Legion & Skulmar!' },
        { x: 19, y: 0, side: 'S' },
        { x: 19, y: 4, side: 'S' },
        { x: 18, y: 8, side: 'S' },
        { x: 22, y: 9, side: 'S' },
        { x: 24, y: 12, side: 'E' },
        { x: 21, y: 13, side: 'S' },
        { x: 21, y: 17, side: 'S' },
        { x: 10, y: 12, side: 'S' },
        { x: 10, y: 17, side: 'S' },
        { x: 2, y: 17, side: 'S' },
        { x: 0, y: 15, side: 'E' },
        { x: 1, y: 6, side: 'W', secret: true },
        { x: 2, y: 8, side: 'S', secret: true },
        { x: 6, y: 12, side: 'E', secret: true }
      ],
      traps: [
        { type: 'Spear', x: 16, y: 0 },
        { type: 'Spear', x: 25, y: 0 },
        { type: 'Spear', x: 19, y: 4 },
        { type: 'Spear', x: 22, y: 9 },
        { type: 'Spear', x: 0, y: 15 },
        { type: 'Spear', x: 12, y: 15 },
        { type: 'Spear', x: 22, y: 18 },
        { type: 'Pit', x: 16, y: 7 },
        { type: 'Pit', x: 25, y: 10 },
        { type: 'Pit', x: 2, y: 17 },
        { type: 'Pit', x: 13, y: 17 }
      ],
      furniture: [
        { kind: 'Stairs', x: 5, y: 4, w: 2, h: 2, note: 'Starting Spiral Stairway (Skulmar\'s escape target!).' }
      ],
      specialTiles: [],
      monsters: [
        { id: 'wl7_m1',  type: 'Zombie', x: 7, y: 12 },
        { id: 'wl7_m2',  type: 'Zombie', x: 25, y: 9 },
        // Forgotten Legion + Skulmar in R11
        { id: 'wl7_m3',  type: 'Mummy', x: 10, y: 7 },
        { id: 'wl7_m4',  type: 'Zombie', x: 11, y: 7 },
        { id: 'wl7_boss', type: 'Skulmar', x: 12, y: 7, label: 'Skulmar', specialNote: 'Note C: Carries Rabbit Boots & Pass Through Rock scroll; flees toward Spiral Stairway if legion falls!' },
        { id: 'wl7_m5',  type: 'Dread Warrior', x: 13, y: 7 },
        { id: 'wl7_m6',  type: 'Zombie', x: 14, y: 7 },
        { id: 'wl7_m7',  type: 'Mummy', x: 15, y: 7 },
        { id: 'wl7_m8',  type: 'Skeleton', x: 10, y: 8 },
        { id: 'wl7_m9',  type: 'Skeleton', x: 11, y: 8 },
        { id: 'wl7_m10', type: 'Skeleton', x: 12, y: 8 },
        { id: 'wl7_m11', type: 'Skeleton', x: 13, y: 8 },
        { id: 'wl7_m12', type: 'Skeleton', x: 14, y: 8 },
        { id: 'wl7_m13', type: 'Skeleton', x: 15, y: 8 },
        { id: 'wl7_m14', type: 'Skeleton', x: 10, y: 10 },
        { id: 'wl7_m15', type: 'Skeleton', x: 11, y: 10 },
        { id: 'wl7_m16', type: 'Skeleton', x: 12, y: 10 },
        { id: 'wl7_m17', type: 'Skeleton', x: 13, y: 10 },
        { id: 'wl7_m18', type: 'Skeleton', x: 14, y: 10 },
        { id: 'wl7_m19', type: 'Skeleton', x: 15, y: 10 },
        { id: 'wl7_m20', type: 'Mummy', x: 10, y: 11 },
        { id: 'wl7_m21', type: 'Zombie', x: 11, y: 11 },
        { id: 'wl7_m22', type: 'Dread Warrior', x: 12, y: 11 },
        { id: 'wl7_m23', type: 'Dread Warrior', x: 13, y: 11 },
        { id: 'wl7_m24', type: 'Zombie', x: 14, y: 11 },
        { id: 'wl7_m25', type: 'Mummy', x: 15, y: 11 }
      ],
      roomDescriptions: {
        R11: "Rows of scarred undead warriors stand encased in shimmering, unbreakable magical ice — with Skulmar, Captain of the Forgotten Legion, glaring silently from their ranks!"
      }
    },

    // =========================================================================
    // QUEST 8: THE FORBIDDEN CAVES
    // =========================================================================
    {
      id: 'wl8',
      questNumber: 8,
      questType: 'group',
      undeadSpawnsPerTurn: 2,
      name: 'WL Quest 8: The Forbidden Caves',
      wanderingMonster: 'Dread Warrior',
      intro: "No one has ever entered the Forbidden Caves before. Even Loretome can tell little of what lies before you. It is said that the passages are filled with the walking dead, mindless servants of Zargon. You must also be wary of the caverns themselves, for they are ready to collapse at any time. You must find the wooden exit door to continue your quests.",
      notes: "Wandering Monster: Dread Warrior.\n\n• ENTRY / EXIT: Enter on the Spiral Stairway in R11 (10,10). Escape via the Wooden Exit Door on the east edge (25,13)!\n• ENDLESS UNDEAD REINFORCEMENTS (X): At the beginning of EACH of Zargon's turns, pick 2 available Skeletons, Zombies, or Mummies and place them on any two of the four X spaces: (0,0), (25,9), (0,18), (25,18)!\n• A. CHEST (R2): First Hero to search finds 360 gold coins and TWO Anti-Poison Quills (may be divided between two Heroes).\n• B. CHEST (R18): Empty.\n• C. SORCERER'S TABLE (R16): First Hero to search finds the Heal Body and Courage Spell Scrolls (may be divided between two Heroes).\n• D. TRAPPED CHEST (R14): Poison Needle trap (3 BP if not disarmed!). Contains TWO Shortswords and TWO Longswords.",
      startPos: { x: 10, y: 10 },
      blockedRooms: ['R6', 'R7', 'R8', 'R9', 'R10', 'R13', 'R22'],
      blockedCorridors: [[14,0],[14,6],[9,8],[9,10],[25,8]],
      doors: [
        { x: 25, y: 13, side: 'E', woodenExit: true, note: 'Wooden Exit Door.' },
        { x: 3, y: 3, side: 'S' },
        { x: 7, y: 3, side: 'S' },
        { x: 0, y: 5, side: 'E' },
        { x: 3, y: 8, side: 'S' },
        { x: 6, y: 8, side: 'S' },
        { x: 3, y: 10, side: 'N' },
        { x: 10, y: 5, side: 'S' },
        { x: 12, y: 7, side: 'N' },
        { x: 4, y: 17, side: 'S' },
        { x: 7, y: 17, side: 'S' },
        { x: 8, y: 15, side: 'E' },
        { x: 13, y: 15, side: 'E' },
        { x: 17, y: 15, side: 'E' },
        { x: 19, y: 13, side: 'S' },
        { x: 22, y: 9, side: 'S' },
        { x: 22, y: 17, side: 'S' }
      ],
      traps: [
        { type: 'Falling Block', x: 12, y: 5 },
        { type: 'Falling Block', x: 6, y: 7 },
        { type: 'Falling Block', x: 3, y: 8 },
        { type: 'Falling Block', x: 3, y: 11 },
        { type: 'Falling Block', x: 19, y: 10 },
        { type: 'Falling Block', x: 18, y: 13 },
        { type: 'Falling Block', x: 15, y: 15 },
        { type: 'Falling Block', x: 19, y: 15 },
        { type: 'Falling Block', x: 3, y: 16 },
        { type: 'Falling Block', x: 8, y: 16 },
        { type: 'Falling Block', x: 12, y: 17 },
        { type: 'Spear', x: 9, y: 15 },
        { type: 'Pit', x: 4, y: 17 },
        { type: 'Pit', x: 13, y: 18 },
        { type: 'Pit', x: 22, y: 17 },
        { type: 'Poison Needle', x: 2, y: 14, note: 'Note D: Poison needle on chest (3 BP if not disarmed!).' }
      ],
      furniture: [
        { kind: 'Chest', x: 6, y: 1, w: 1, h: 1, noteLetter: 'A', gold: 360, itemId: 'anti_poison_quill', note: 'Note A: 360 gold coins + TWO Anti-Poison Quills!' },
        { kind: 'Stairs', x: 10, y: 10, w: 2, h: 2, note: 'Starting Spiral Stairway.' },
        { kind: 'Chest', x: 18, y: 10, w: 1, h: 1, noteLetter: 'B', note: 'Note B: This chest is empty.' },
        { kind: 'Sorcerer Table', x: 9, y: 13, w: 3, h: 2, noteLetter: 'C', itemId: 'scroll_heal_body', note: 'Note C: Heal Body & Courage Spell Scrolls rest on the table!' },
        { kind: 'Chest', x: 2, y: 14, w: 1, h: 1, noteLetter: 'D', trapped: true, note: 'Note D: Poison Needle trap (3 BP) + TWO Shortswords & TWO Longswords!' }
      ],
      specialTiles: [
        { kind: 'spawn_x', x: 0, y: 0, w: 1, h: 1, label: 'X', note: 'Zargon Turn: May spawn 1 of 2 undead reinforcements here!' },
        { kind: 'spawn_x', x: 25, y: 9, w: 1, h: 1, label: 'X', note: 'Zargon Turn: May spawn 1 of 2 undead reinforcements here!' },
        { kind: 'spawn_x', x: 0, y: 18, w: 1, h: 1, label: 'X', note: 'Zargon Turn: May spawn 1 of 2 undead reinforcements here!' },
        { kind: 'spawn_x', x: 25, y: 18, w: 1, h: 1, label: 'X', note: 'Zargon Turn: May spawn 1 of 2 undead reinforcements here!' }
      ],
      monsters: [
        { id: 'wl8_m1',  type: 'Skeleton', x: 12, y: 0 },
        { id: 'wl8_m2',  type: 'Mummy', x: 2, y: 5 },
        { id: 'wl8_m3',  type: 'Zombie', x: 1, y: 6 },
        { id: 'wl8_m4',  type: 'Zombie', x: 2, y: 6 },
        { id: 'wl8_m5',  type: 'Zombie', x: 2, y: 7 },
        { id: 'wl8_m6',  type: 'Zombie', x: 3, y: 5 },
        { id: 'wl8_m7',  type: 'Zombie', x: 3, y: 6 },
        { id: 'wl8_m8',  type: 'Dread Warrior', x: 6, y: 14 },
        { id: 'wl8_m9',  type: 'Mummy', x: 7, y: 14 },
        { id: 'wl8_m10', type: 'Skeleton', x: 5, y: 16 },
        { id: 'wl8_m11', type: 'Skeleton', x: 6, y: 15 },
        { id: 'wl8_m12', type: 'Skeleton', x: 6, y: 16 },
        { id: 'wl8_m13', type: 'Skeleton', x: 7, y: 15 },
        { id: 'wl8_m14', type: 'Skeleton', x: 21, y: 11 },
        { id: 'wl8_m15', type: 'Dread Warrior', x: 22, y: 11 },
        { id: 'wl8_m16', type: 'Mummy', x: 23, y: 11 },
        { id: 'wl8_m17', type: 'Skeleton', x: 22, y: 12 },
        { id: 'wl8_m18', type: 'Skeleton', x: 23, y: 12 },
        { id: 'wl8_m19', type: 'Skeleton', x: 24, y: 12 }
      ],
      roomDescriptions: {
        R11: 'Unstable stone groans overhead in the Forbidden Caves. At the start of every Zargon turn, 2 undead emerge from the X passages!'
      }
    },

    // =========================================================================
    // QUEST 9: THE LAST GATE
    // =========================================================================
    {
      id: 'wl9',
      questNumber: 9,
      questType: 'group',
      name: 'WL Quest 9: The Last Gate',
      wanderingMonster: 'Dread Warrior',
      intro: "This, my friends, is the last gate before you reach the court of the Witch Lord. The passages beyond the gate are guarded by Dread warriors from the Doomguard. Beware! They are more powerful than other Dread warriors that you have already defeated. They stand guard here in the chambers of Kessandria, the Witch Queen. You must find the spiral stairway that leads directly to the Witch Lord.",
      notes: "Wandering Monster: Dread Warrior.\n\n• ENTRY / EXIT: Enter via Iron Entrance Door on the east edge (25,9). Reach the Spiral Stairway in R12 (1,12) to advance to the Court of the Witch Lord!\n• A. DOOMGUARD ABODE (R8): Guarded by three Doomguard Dread Warriors (Move 8, Atk 4, Def 6, BP 3, MP 3). First Hero to search finds 240 gold coins AND the Arm Band of Healing (artifact) in the chest!\n• B. WEAPONS RACK (R10): Guarded by a Doomguard Dread Warrior. First Hero to search finds TWO Magical Throwing Daggers on the weapons rack!\n• C. KESSANDRIA, THE WITCH QUEEN (R17, 16,17): Move 6, Atk 4, Def 6, BP 3, MP 4. IMMUNE to all spells EXCEPT Fire spells! Knows Lightning Bolt, Tempest, Fear, Sleep, and Cloud of Dread, and carries a Potion of Speed (Move 12). If badly wounded, she flees through the secret door (16,18) toward the Spiral Stairway (opening doors as needed; removed if she reaches the stairs).",
      startPos: { x: 25, y: 9 },
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R13', 'R14', 'R15', 'R16', 'R22'],
      blockedCorridors: [[11,0],[24,0],[11,6],[14,6],[1,9],[24,9],[11,12],[14,12],[11,18],[24,18]],
      doors: [
        { x: 25, y: 9, side: 'E', ironEntrance: true, note: 'Iron Entrance Door.' },
        { x: 3, y: 9, side: 'S' },
        { x: 9, y: 9, side: 'E' },
        { x: 15, y: 9, side: 'E' },
        { x: 13, y: 6, side: 'S' },
        { x: 13, y: 11, side: 'S' },
        { x: 20, y: 3, side: 'E' },
        { x: 19, y: 4, side: 'S' },
        { x: 20, y: 7, side: 'E' },
        { x: 24, y: 7, side: 'E' },
        { x: 24, y: 11, side: 'E' },
        { x: 19, y: 13, side: 'S' },
        { x: 22, y: 13, side: 'S' },
        { x: 17, y: 15, side: 'E' },
        { x: 20, y: 15, side: 'E' },
        { x: 22, y: 0, side: 'S', secret: true },
        { x: 16, y: 18, side: 'N', secret: true, note: 'Note C: Kessandria\'s secret escape door!' }
      ],
      traps: [
        { type: 'Spear', x: 10, y: 8 },
        { type: 'Spear', x: 12, y: 8 },
        { type: 'Spear', x: 13, y: 8 },
        { type: 'Spear', x: 14, y: 7 },
        { type: 'Spear', x: 12, y: 9 },
        { type: 'Spear', x: 14, y: 9 },
        { type: 'Spear', x: 15, y: 10 },
        { type: 'Spear', x: 11, y: 11 },
        { type: 'Spear', x: 14, y: 11 },
        { type: 'Pit', x: 13, y: 9 },
        { type: 'Pit', x: 12, y: 11 }
      ],
      furniture: [
        { kind: 'Cupboard', x: 17, y: 1, w: 3, h: 1 },
        { kind: 'Bookcase', x: 24, y: 1, w: 1, h: 3 },
        { kind: 'Chest', x: 21, y: 4, w: 1, h: 1, noteLetter: 'A', gold: 240, itemId: 'arm_band_of_healing', note: 'Note A: 240 gold coins + Arm Band of Healing (artifact)!' },
        { kind: 'Table', x: 17, y: 5, w: 2, h: 3 },
        { kind: 'Weapons Rack', x: 21, y: 5, w: 3, h: 1, noteLetter: 'B', itemId: 'magical_throwing_dagger', note: 'Note B: TWO Magical Throwing Daggers rest on the rack!' },
        { kind: 'Sorcerer Table', x: 17, y: 10, w: 3, h: 2 },
        { kind: 'Fireplace', x: 14, y: 14, w: 1, h: 3 },
        { kind: 'Table', x: 21, y: 16, w: 3, h: 2 },
        { kind: 'Stairs', x: 1, y: 12, w: 2, h: 2, note: 'Exit Spiral Stairway leading directly to the Court of the Witch Lord!' }
      ],
      specialTiles: [],
      monsters: [
        { id: 'wl9_m1',  type: 'Doomguard', x: 21, y: 1, label: 'Doomguard' },
        { id: 'wl9_m2',  type: 'Doomguard', x: 21, y: 2, label: 'Doomguard' },
        { id: 'wl9_m3',  type: 'Doomguard', x: 23, y: 2, label: 'Doomguard' },
        { id: 'wl9_m4',  type: 'Zombie', x: 19, y: 5 },
        { id: 'wl9_m5',  type: 'Zombie', x: 19, y: 6 },
        { id: 'wl9_m6',  type: 'Zombie', x: 19, y: 7 },
        { id: 'wl9_m7',  type: 'Doomguard', x: 21, y: 6, label: 'Doomguard' },
        { id: 'wl9_m8',  type: 'Zombie', x: 24, y: 5 },
        { id: 'wl9_m9',  type: 'Zombie', x: 24, y: 8 },
        { id: 'wl9_m10', type: 'Skeleton', x: 10, y: 7 },
        { id: 'wl9_m11', type: 'Skeleton', x: 15, y: 7 },
        { id: 'wl9_m12', type: 'Mummy', x: 17, y: 12 },
        { id: 'wl9_m13', type: 'Mummy', x: 19, y: 12 },
        { id: 'wl9_m14', type: 'Skeleton', x: 21, y: 11 },
        { id: 'wl9_m15', type: 'Skeleton', x: 21, y: 12 },
        { id: 'wl9_m16', type: 'Skeleton', x: 22, y: 10 },
        { id: 'wl9_m17', type: 'Skeleton', x: 23, y: 12 },
        { id: 'wl9_m18', type: 'Skeleton', x: 23, y: 13 },
        { id: 'wl9_boss', type: 'Kessandria', x: 16, y: 17, label: 'Kessandria', specialNote: 'Note C: Immune to non-Fire spells! Has Potion of Speed (Move 12) + 5 Dread Spells; flees via secret door (16,18) if wounded!' },
        { id: 'wl9_m19', type: 'Skeleton', x: 16, y: 15 },
        { id: 'wl9_m20', type: 'Skeleton', x: 15, y: 16 },
        { id: 'wl9_m21', type: 'Skeleton', x: 16, y: 16 },
        { id: 'wl9_m22', type: 'Skeleton', x: 17, y: 16 },
        { id: 'wl9_m23', type: 'Skeleton', x: 17, y: 17 },
        { id: 'wl9_m24', type: 'Mummy', x: 15, y: 17 },
        { id: 'wl9_m25', type: 'Skeleton', x: 18, y: 17 },
        { id: 'wl9_m26', type: 'Mummy', x: 19, y: 17 },
        { id: 'wl9_m27', type: 'Skeleton', x: 20, y: 17 }
      ],
      roomDescriptions: {
        R17: 'Crackling violet arcs dance around Kessandria, the Witch Queen! She stands flanked by undead guardians before a hidden southern escape door (Note C).'
      }
    },

    // =========================================================================
    // QUEST 10: THE COURT OF THE WITCH LORD
    // =========================================================================
    {
      id: 'wl10',
      questNumber: 10,
      questType: 'group',
      name: 'WL Quest 10: The Court of the Witch Lord',
      wanderingMonster: 'Mummy',
      intro: "The Witch Lord has watched your progress. He has tried repeatedly to destroy you, but you have thwarted him every turn. Now he has fled to his throne room. There you must do battle with him. This time there must be no escape for him.",
      notes: "Wandering Monster: Mummy.\n\n• ENTRY: Heroes enter on the Spiral Stairway in R1 (1,1).\n• A. MAGICAL ORC STATUES — (0,0), (25,0), (0,18), (25,18): Immovable corridor-blocking statues that cannot attack or be harmed. If a Hero attacks any statue, their weapon BREAKS and is permanently lost (even Magical Throwing Dagger or Crossbow!). Only the Spirit Blade does not break (still cannot harm the statue).\n• B. CHEST (R18): First Hero to search finds TWO Potions of Healing (+4 BP each).\n• C. THE WITCH LORD'S THRONE ROOM (R11): Place the large Throne Room tile when the door (15,9) is opened! Guarded by two Doomguard Dread Warriors (Move 8, Atk 4, Def 6, BP 3, MP 3), Mummies, and Skeletons. Secret compartment under the Throne holds 500 gold coins!\n• THE WITCH LORD (13,9): Move 10, Atk 5, Def 6, BP 4, MP 5. Can ONLY be harmed by four things: Spirit Blade, Fire of Wrath, Ball of Flame, or Magical Throwing Dagger! Knows 6 Dread Spells: Summon Undead, Firestorm, Tempest, Lightning Bolt, Fear, and Command. When slain, read the Conclusion!",
      startPos: { x: 1, y: 1 },
      blockedRooms: ['R2', 'R3', 'R4', 'R5', 'R7', 'R8', 'R9', 'R10', 'R14', 'R16', 'R19', 'R21'],
      blockedCorridors: [[12,1],[13,1],[16,8],[16,10],[12,17],[13,17]],
      doors: [
        { x: 3, y: 0, side: 'S' },
        { x: 0, y: 3, side: 'E' },
        { x: 13, y: 4, side: 'E' },
        { x: 4, y: 9, side: 'S' },
        { x: 6, y: 12, side: 'E' },
        { x: 8, y: 12, side: 'E' },
        { x: 6, y: 17, side: 'S' },
        { x: 13, y: 14, side: 'E' },
        { x: 17, y: 14, side: 'E' },
        { x: 15, y: 9, side: 'E', magical: true, note: 'Note C: Double doors to the Witch Lord\'s Throne Room!' },
        { x: 18, y: 9, side: 'S' },
        { x: 5, y: 10, side: 'W', secret: true },
        { x: 5, y: 13, side: 'N', secret: true },
        { x: 18, y: 13, side: 'W', secret: true }
      ],
      traps: [
        { type: 'Spear', x: 2, y: 0 },
        { type: 'Spear', x: 4, y: 0 },
        { type: 'Spear', x: 5, y: 9 },
        { type: 'Spear', x: 9, y: 12 },
        { type: 'Spear', x: 19, y: 14 },
        { type: 'Spear', x: 18, y: 15 },
        { type: 'Pit', x: 0, y: 7 },
        { type: 'Pit', x: 15, y: 0 },
        { type: 'Pit', x: 4, y: 9 },
        { type: 'Pit', x: 12, y: 9 },
        { type: 'Pit', x: 13, y: 13 },
        { type: 'Pit', x: 18, y: 14 },
        { type: 'Pit', x: 11, y: 18 }
      ],
      furniture: [
        { kind: 'Stairs', x: 1, y: 1, w: 2, h: 2, note: 'Starting Spiral Stairway.' },
        { kind: 'Throne', x: 10, y: 9, w: 1, h: 1, noteLetter: 'C', gold: 500, note: 'Note C: Secret compartment beneath the High Throne of Kalos holds 500 gold coins!' },
        { kind: 'Chest', x: 19, y: 13, w: 1, h: 1, noteLetter: 'B', itemId: 'potion_healing', note: 'Note B: Contains TWO Potions of Healing (+4 BP each)!' }
      ],
      specialTiles: [
        { kind: 'throne_room', x: 10, y: 7, w: 6, h: 5, noteLetter: 'C', label: 'THRONE ROOM', note: 'Note C: The High Throne of Kalos! Witch Lord can ONLY be harmed by Spirit Blade, Fire of Wrath, Ball of Flame, or Magical Throwing Dagger.' },
        { kind: 'orc_statue', x: 0, y: 0, w: 1, h: 1, noteLetter: 'A', label: 'ORC-A', note: 'Note A: Immovable Magical Orc Statue! Attacking it SHATTERS any weapon except the Spirit Blade!' },
        { kind: 'orc_statue', x: 25, y: 0, w: 1, h: 1, noteLetter: 'A', label: 'ORC-A', note: 'Note A: Immovable Magical Orc Statue! Attacking it SHATTERS any weapon except the Spirit Blade!' },
        { kind: 'orc_statue', x: 0, y: 18, w: 1, h: 1, noteLetter: 'A', label: 'ORC-A', note: 'Note A: Immovable Magical Orc Statue! Attacking it SHATTERS any weapon except the Spirit Blade!' },
        { kind: 'orc_statue', x: 25, y: 18, w: 1, h: 1, noteLetter: 'A', label: 'ORC-A', note: 'Note A: Immovable Magical Orc Statue! Attacking it SHATTERS any weapon except the Spirit Blade!' }
      ],
      monsters: [
        { id: 'wl10_m1',  type: 'Mummy', x: 1, y: 11 },
        { id: 'wl10_m2',  type: 'Mummy', x: 3, y: 12 },
        { id: 'wl10_m3',  type: 'Zombie', x: 5, y: 12 },
        { id: 'wl10_m4',  type: 'Zombie', x: 6, y: 10 },
        { id: 'wl10_m5',  type: 'Zombie', x: 6, y: 11 },
        { id: 'wl10_m6',  type: 'Zombie', x: 6, y: 12 },
        { id: 'wl10_m7',  type: 'Skeleton', x: 14, y: 13 },
        { id: 'wl10_m8',  type: 'Skeleton', x: 14, y: 16 },
        { id: 'wl10_m9',  type: 'Skeleton', x: 15, y: 16 },
        { id: 'wl10_m10', type: 'Skeleton', x: 16, y: 13 },
        { id: 'wl10_m11', type: 'Skeleton', x: 16, y: 14 },
        { id: 'wl10_m12', type: 'Skeleton', x: 16, y: 15 },
        { id: 'wl10_m13', type: 'Dread Warrior', x: 17, y: 10 },
        { id: 'wl10_m14', type: 'Dread Warrior', x: 19, y: 10 },
        { id: 'wl10_m15', type: 'Mummy', x: 17, y: 12 },
        // Witch Lord's Throne Room (R11)
        { id: 'wl10_boss', type: 'Witch Lord', x: 13, y: 9, label: 'The Witch Lord', specialNote: 'Note C: Final Boss! Harmed ONLY by Spirit Blade, Fire of Wrath, Ball of Flame, or Magical Throwing Dagger! 6 Dread Spells.' },
        { id: 'wl10_m16', type: 'Doomguard', x: 13, y: 7, label: 'Doomguard' },
        { id: 'wl10_m17', type: 'Doomguard', x: 13, y: 11, label: 'Doomguard' },
        { id: 'wl10_m18', type: 'Mummy', x: 15, y: 8 },
        { id: 'wl10_m19', type: 'Mummy', x: 15, y: 10 },
        { id: 'wl10_m20', type: 'Skeleton', x: 10, y: 7 },
        { id: 'wl10_m21', type: 'Skeleton', x: 10, y: 8 },
        { id: 'wl10_m22', type: 'Skeleton', x: 11, y: 8 },
        { id: 'wl10_m23', type: 'Skeleton', x: 10, y: 10 },
        { id: 'wl10_m24', type: 'Skeleton', x: 11, y: 10 },
        { id: 'wl10_m25', type: 'Skeleton', x: 10, y: 11 }
      ],
      roomDescriptions: {
        R11: "A vast mosaic of a grinning skull stretches across the obsidian Throne Room floor! Amid Doomguard champions and skeletal retainers rises the Witch Lord himself — the final reckoning has begun!"
      }
    }
  ];

  global.HQ_EXPANSIONS.register({
    id: 'witch_lord',
    name: 'Return of the Witch Lord',
    shortName: 'Witch Lord',
    icon: '☠️',
    subtitle: '10 Official Quests • Ready',
    description: '10 official undead siege quests beneath the fallen city of Kalos! Features the Revolving Room, Death Mist, Spirit Riders, Bellthor, Skulmar, Kessandria, the Doomguard, and the risen Witch Lord.',
    theme: { accent: '#9b5de5', bg: '#18101c' },
    mentorIntro: MENTOR_INTRO,
    conclusion: CONCLUSION,
    rules: RULES,
    dreadSpells: DREAD_SPELLS,
    monsters: MONSTERS,
    monsterArt: ART,
    items: ITEMS,
    treasureCards: TREASURE_CARDS,
    quests: QUESTS
  });
})(typeof window !== 'undefined' ? window : globalThis);
