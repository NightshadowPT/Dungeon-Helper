/**
 * NightShadow's Dungeon Helper — Rise of the Dread Moon Expansion Module
 * Official Hasbro / Avalon Hill HeroQuest Quest Pack (F6646)
 *
 * Includes:
 *  - 7 new enemies (Dread Cultist, Elven Archer, Elven Warrior, Assassin, Magus Guard, Specter, Dread Wraith)
 *  - 4 unlockable Elven Mercenaries (Elven Striker, Elven Glaive, Elven Arbalist, Elven Scout)
 *  - Custom dark-fantasy 640x480 WebP portraits matching Base Game style
 *  - Underground Market items, Alchemy Deck potions, 6 Artifacts, 2 Spell Scrolls, 4 Mercenary hires
 *  - 6 Dread Moon Treasure / Reagent Cards + Dread Moon Spells + Expansion Rules
 *  - All 10 official quests (dm1–dm10) with exact 26x19 board coordinates for every room,
 *    waterway, hideout, plaza, Mirror Gate, Trap Door, Stranger, Statue, trap, door, and monster.
 */
(function (global) {
  'use strict';

  if (!global.HQ_EXPANSIONS) return;

  function mon(id, type, x, y, extra) {
    return Object.assign({ id, type, x, y }, extra || {});
  }

  const DREAD_MOON_MONSTERS = {
    'Dread Cultist': {
      code: 'DC', bp: 1, atk: 2, def: 2, move: 7, mp: 2,
      sfx: 'magic_spell', color: '#6b1d3a',
      spells: 'Dreadlights, Channel Dread (1× each/quest)',
      desc: 'Devoted cultist of Dread. Each Dread Cultist may cast Dreadlights and Channel Dread once per quest.'
    },
    'Elven Archer': {
      code: 'EA', bp: 3, atk: 4, atkLabel: '4(1)', def: 2, move: 6, mp: 2,
      sfx: 'bow_arrow', color: '#42523a',
      desc: 'Corrupted Elethorn marksman. Rolls 4 Attack Dice against any non-adjacent target in line of sight, but only 1 Attack Die if the target is adjacent!'
    },
    'Elven Warrior': {
      code: 'EW', bp: 3, atk: 4, def: 3, move: 6, mp: 2,
      sfx: 'sword_clash', color: '#6e3232',
      desc: 'Elite Elethorn swordsman corrupted by Zargon. Relentless blade master rolling 4 Attack Dice and 3 Defend Dice.'
    },
    'Assassin': {
      code: 'As', bp: 2, atk: 5, def: 3, move: 10, mp: 3,
      sfx: 'sword_clash', color: '#2b2436',
      desc: 'Corrupted Raven\'s Veil operative! Lightning-fast (Move 10, 5 Attack Dice) and can attack diagonally.'
    },
    'Magus Guard': {
      code: 'MG', bp: 3, atk: 4, def: 4, move: 8, mp: 3,
      sfx: 'dread_warrior', color: '#4b285c',
      spells: 'Ball of Flame, Tempest (1× each/quest)',
      desc: 'Elite arcane knight of Elethorn corrupted by Dread. Each Magus Guard may cast Ball of Flame and Tempest once per quest.'
    },
    'Specter': {
      code: 'Sp', bp: 1, atk: 3, def: 3, move: 8, mp: 0,
      sfx: 'magic_spell', color: '#20586e',
      spells: 'Channel Dread (At Will)',
      desc: 'Undead ETHEREAL apparition! Passes through walls, heroes & traps. Non-spell/non-artifact attacks only hit on BLACK SHIELDS! Casts Channel Dread at will. Destroyed instantly by Holy Water.'
    },
    'Dread Wraith': {
      code: 'Wr', bp: 5, atk: 6, def: 4, move: 9, mp: 5,
      sfx: 'zargon_laugh', color: '#3b1558', isBoss: true, large: true,
      spells: 'Dreadlights, Channel Dread, Fear, Summon Specters (1× each/quest)',
      desc: 'Large ETHEREAL Dread elemental boss (occupies 2 squares, attacks orthogonally & diagonally)! Passes through walls & traps; hit only on BLACK SHIELDS unless using spells or artifacts.'
    },
    'Elven Striker': {
      code: 'ES', bp: 2, atk: 4, def: 5, move: 5, mp: 2,
      sfx: 'sword_clash', color: '#2c5c46', isMercenary: true, hireCost: 100,
      desc: 'Loyal Elethorn heavy swordsman mercenary (100g/quest, 50g retain, or 1 Reputation Token). Always disguised! 4 Atk, 5 Def.'
    },
    'Elven Glaive': {
      code: 'EG', bp: 2, atk: 3, def: 3, move: 6, mp: 2,
      sfx: 'sword_clash', color: '#2f5e4d', isMercenary: true, hireCost: 75,
      desc: 'Loyal Elethorn polearm mercenary (75g/quest, 37g retain, or 1 Reputation Token). Wields a glaive allowing diagonal 3-die attacks. Always disguised!'
    },
    'Elven Arbalist': {
      code: 'EB', bp: 2, atk: 3, def: 3, move: 6, mp: 2,
      sfx: 'bow_arrow', color: '#345e45', isMercenary: true, hireCost: 75,
      desc: 'Loyal Elethorn marksman mercenary (75g/quest, 37g retain, or 1 Reputation Token). Fires Crossbow (3 Atk) at range or Broadsword (3 Atk) adjacent. Always disguised!'
    },
    'Elven Scout': {
      code: 'EC', bp: 2, atk: 2, def: 3, move: 9, mp: 2,
      sfx: 'footsteps', color: '#24523b', isMercenary: true, hireCost: 50,
      desc: 'Loyal Elethorn pathfinder mercenary (50g/quest, 25g retain, or 1 Reputation Token). Fast Move 9; detects & disarms traps like the Dwarf. Always disguised!'
    }
  };

  const DREAD_MOON_ART = {
    'Dread Cultist':  'expansions/assets/dread-moon/dread_cultist.webp',
    'Elven Archer':   'expansions/assets/dread-moon/elven_archer.webp',
    'Elven Warrior':  'expansions/assets/dread-moon/elven_warrior.webp',
    'Assassin':       'expansions/assets/dread-moon/assassin.webp',
    'Magus Guard':    'expansions/assets/dread-moon/magus_guard.webp',
    'Specter':        'expansions/assets/dread-moon/specter.webp',
    'Dread Wraith':   'expansions/assets/dread-moon/dread_wraith.webp',
    'Elven Striker':  'expansions/assets/dread-moon/elven_striker.webp',
    'Elven Glaive':   'expansions/assets/dread-moon/elven_glaive.webp',
    'Elven Arbalist': 'expansions/assets/dread-moon/elven_arbalist.webp',
    'Elven Scout':    'expansions/assets/dread-moon/elven_scout.webp'
  };

  const DREAD_MOON_ITEMS = [
    // Underground Market Equipment (Page 2)
    {
      id: 'caltrops', name: 'Caltrops', icon: '✦',
      category: 'potion', source: 'Underground Market', cost: 100, consumable: true,
      effect: 'utility',
      modSummary: 'Use (Free): Drop Caltrops Trap on Square',
      desc: 'Use anytime on your turn (no action). Place caltrops on any square you move through; stepping triggers 1 combat die (White Shield = continue, else movement ends). Lost once used.'
    },
    {
      id: 'smoke_bomb', name: 'Smoke Bomb', icon: '💨',
      category: 'potion', source: 'Underground Market', cost: 100, consumable: true,
      effect: 'utility',
      modSummary: 'Use (Move): Heroes Pass Adjacent Monster Unseen',
      desc: 'Use anytime during movement. Colored smoke envelops 1 adjacent monster; until that monster\'s next turn, all Heroes may move unseen through its space. Lost once used.'
    },
    {
      id: 'reagent_kit', name: 'Reagent Kit', icon: '⚗️',
      category: 'artifact', source: 'Underground Market', cost: 400,
      modSummary: '5 Uses • Craft Potions at Alchemist\'s Bench',
      desc: 'Use as an action while adjacent to an Alchemist\'s Bench to craft a reagent card into Alchemy Deck potion(s). Wizard does not need a Reagent Kit. Lost after 5 uses.'
    },
    // Alchemy Deck Potions (Pages 2, 9–10)
    {
      id: 'potion_unforeseeable_fate', name: 'Potion of Unforeseeable Fate', icon: '🎲',
      category: 'potion', source: 'Alchemy Deck', cost: 0, consumable: true,
      effect: 'utility',
      modSummary: 'Use (Even at 0 BP): Draw & Drink Random Alchemy Card',
      desc: 'Draw and immediately activate 1 random card from the Alchemy Deck! May even be drunk when reduced to 0 BP in a desperate bid to draw healing.'
    },
    {
      id: 'potion_lesser_healing', name: 'Potion of Lesser Healing', icon: '🧪',
      category: 'potion', source: 'Underground Market', cost: 200, consumable: true,
      effect: 'heal', healBp: 2,
      modSummary: 'Use: Restore +2 Lost BP',
      desc: 'Standard Elethorn alchemical draught from the Underground Market. Drink anytime to restore up to 2 lost Body Points.'
    },
    {
      id: 'potion_restoration', name: 'Potion of Restoration', icon: '💜',
      category: 'potion', source: 'Underground Market', cost: 300, consumable: true,
      effect: 'heal_bp_mp', healBp: 1, healMp: 1,
      modSummary: 'Use: Restore +1 BP & +1 MP',
      desc: 'Balanced amber-violet elixir restoring 1 lost Body Point and 1 lost Mind Point (immediately curing Shock if at 0 MP!).'
    },
    {
      id: 'potion_superior_restoration', name: 'Potion of Superior Restoration', icon: '🌟',
      category: 'potion', source: 'Underground Market', cost: 800, consumable: true,
      effect: 'heal_bp_mp', healBp: 2, healMp: 2,
      modSummary: 'Use: Restore +2 BP & +2 MP',
      desc: 'Masterwork Elethorn restorative elixir restoring up to 2 lost Body Points and 2 lost Mind Points!'
    },
    {
      id: 'potion_recall', name: 'Potion of Recall', icon: '🔮',
      category: 'potion', source: 'Underground Market', cost: 400, consumable: true,
      effect: 'utility',
      modSummary: 'Use: Recover 1 Cast Spell',
      desc: 'Clarifying violet tincture allowing a spellcaster to immediately regain 1 spell they have already cast during this Quest.'
    },
    {
      id: 'ogre_grog', name: 'Ogre Grog', icon: '🍺',
      category: 'potion', source: 'Underground Market', cost: 20, consumable: true,
      effect: 'utility',
      modSummary: '20g • Foul Underground Brew',
      desc: 'Notoriously vile swill sold in Elethorn\'s Underground Market. Cheap liquid courage — or an unfortunate alchemy mishap!'
    },
    // New Rise of the Dread Moon Artifacts (Page 8 & Quests 6–8)
    {
      id: 'ravens_talon', name: "Raven's Talon", icon: '🗡️',
      category: 'artifact', isWeapon: true, source: 'Artifact', cost: 0,
      atk: 2, twoHanded: false, noWizard: false, wizardOnly: false,
      modSummary: '2 Atk • Diagonal • Artifact Dagger (Wizard & Disguise OK)',
      desc: 'Enchanted obsidian-and-silver blade of the Raven\'s Veil (Quest 6). Grants 2 Attack Dice, diagonal strikes, hits Ethereal foes on Skulls, and may be used by any Hero even while disguised!'
    },
    {
      id: 'cloak_of_shadows', name: 'The Cloak of Shadows', icon: '🧥',
      category: 'artifact', slot: 'body', source: 'Artifact', cost: 0,
      defBonus: 1, noWizard: false, wizardOnly: false,
      modSummary: '+1 Defend Die • Stealth Cloak (Wizard & Disguise OK)',
      desc: 'Shadow-woven cloak of Elethorn (Quest 6). Adds +1 Defend Die, may be worn by any Hero (including the Wizard), and counts as a cloak rather than armor so it can be worn while disguised!'
    },
    {
      id: 'scales_of_elethorn', name: 'The Scales of Elethorn', icon: '🛡️',
      category: 'artifact', slot: 'body', source: 'Artifact', cost: 0,
      defBonus: 1, noWizard: true, wizardOnly: false,
      modSummary: '+1 Defend Die • Resist Dread Spells (No Wizard)',
      desc: 'Gleaming lunar-forged elven scale armor (Quest 7). Grants +1 extra Defend Die with full movement and bolsters resistance against Dread spells. May not be worn by the Wizard.'
    },
    {
      id: 'dawnshield', name: 'Dawnshield', icon: '☀️',
      category: 'artifact', slot: 'offhand', source: 'Artifact', cost: 0,
      defBonus: 1, noWizard: true, wizardOnly: false,
      modSummary: '+1 Defend Die (+2 vs. Undead) • 1-Handed',
      desc: 'Radiant elven shield gifted by the ghostly stranger (Quest 8). Grants +1 Defend Die (or +2 Defend Dice against Undead & Specters!). Cannot be used with a 2-handed weapon or by the Wizard.'
    },
    {
      id: 'phoenix_ash', name: 'Phoenix Ash', icon: '🔥',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'full_heal',
      modSummary: '1-Use Artifact • Revive to Full BP at 0 BP',
      desc: 'Rare radiant ash from the lesser Realm of Reflection (Quest 7). Single-use: when reduced to 0 Body Points, immediately restores the Hero to full Body Points!'
    },
    {
      id: 'lunar_charm', name: 'Lunar Charm', icon: '🌙',
      category: 'artifact', source: 'Artifact', cost: 0,
      modSummary: 'Elethorn Relic • Mirror Gates / Temple Ward / Lunarium',
      desc: 'Sacred moon relic of Elethorn. Grants +1 BP & +1 MP when searching a Sorcerer\'s Table, wards off Temple traps (Quest 7), opens Mirror Gates, and converts into Lunarium at an Alchemist\'s Bench (Quest 9).'
    },
    // Spell Scrolls mentioned in Quest Notes (Quests 1 & 6)
    {
      id: 'scroll_swift_wind', name: 'Spell Scroll: Swift Wind', icon: '💨',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'buff_move', buffAmt: 2,
      modSummary: '1-Use Scroll • Roll Double Red Movement Dice',
      desc: 'Usable once by any Hero (found in Quest 1). Roll twice as many red dice as normal on your next movement!'
    },
    {
      id: 'scroll_pass_through_rock', name: 'Spell Scroll: Pass Through Rock', icon: '🪨',
      category: 'potion', source: 'Artifact', cost: 0, consumable: true,
      effect: 'scroll',
      modSummary: '1-Use Scroll • Move Through Solid Walls',
      desc: 'Usable once by any Hero (found in Quest 6). Move through solid stone walls on your next turn (required to enter Quest 6 Room D!).'
    },
    // Unlockable Elven Mercenaries (Page 11)
    {
      id: 'merc_elven_scout', name: 'Hire Elven Scout', icon: '🌿',
      category: 'mercenary', source: 'Elethorn Mercenary', cost: 50,
      modSummary: '50g (25g retain / 1 Rep) • Move 9 • 2 Atk • 3 Def • Traps • Disguised',
      desc: 'Loyal Elethorn Scout (unlock via Quest Notes). Always disguised! Detects & disarms traps like the Dwarf. Hire for 50g (retain for 25g/quest) or 1 Reputation Token (stays until slain).'
    },
    {
      id: 'merc_elven_arbalist', name: 'Hire Elven Arbalist', icon: '🏹',
      category: 'mercenary', source: 'Elethorn Mercenary', cost: 75,
      modSummary: '75g (37g retain / 1 Rep) • Move 6 • 3 Atk Ranged • 3 Def • Disguised',
      desc: 'Loyal Elethorn Arbalist (unlock via Quest Notes). Always disguised! Crossbow (3 Atk) at range, Broadsword (3 Atk) adjacent. Retain for 37g/quest or hire permanently with 1 Reputation Token.'
    },
    {
      id: 'merc_elven_glaive', name: 'Hire Elven Glaive', icon: '🔱',
      category: 'mercenary', source: 'Elethorn Mercenary', cost: 75,
      modSummary: '75g (37g retain / 1 Rep) • Move 6 • 3 Atk Diagonal • 3 Def • Disguised',
      desc: 'Loyal Elethorn Glaive warrior (unlock via Quest Notes). Always disguised! Polearm allows diagonal 3-die attacks. Retain for 37g/quest or hire permanently with 1 Reputation Token.'
    },
    {
      id: 'merc_elven_striker', name: 'Hire Elven Striker', icon: '⚔️',
      category: 'mercenary', source: 'Elethorn Mercenary', cost: 100,
      modSummary: '100g (50g retain / 1 Rep) • Move 5 • 4 Atk • 5 Def • Disguised',
      desc: 'Elite loyal Elethorn Striker (unlock via Quest Notes). Always disguised! Heavy armor & blade (4 Atk, 5 Def). Retain for 50g/quest or hire permanently with 1 Reputation Token.'
    }
  ];

  const DREAD_MOON_TREASURE_CARDS = [
    { id: 'dm_tr_reagent_1', outcome: 'found', title: 'Reagent: Sacred Plant!', icon: '🌿', gold: 0, itemId: '', desc: 'You gather a glowing moonlit Sacred Plant reagent! Transform it at an Alchemist\'s Bench (Wizard or Reagent Kit) into Holy Water or a healing draught.' },
    { id: 'dm_tr_reagent_2', outcome: 'found', title: 'Reagent: Unidentified Ingredient!', icon: '⚗️', gold: 0, itemId: 'potion_unforeseeable_fate', desc: 'You recover a mysterious Elethorn alchemical reagent! Craft it at an Alchemist\'s Bench to draw a random Alchemy Deck potion.' },
    { id: 'dm_tr_reagent_3', outcome: 'found', title: 'Reagent: Moonpetal Dust!', icon: '🌙', gold: 0, itemId: 'potion_restoration', desc: 'Luminous silver pollen drifts from an ancient urn! Craft at an Alchemist\'s Bench into a Potion of Restoration (+1 BP & +1 MP).' },
    { id: 'dm_tr_gold_100',  outcome: 'found', title: 'Elethorn Coin Purse!', icon: '🪙', gold: 100, itemId: '', desc: 'Hidden beneath a loose elven flagstone lies a silk purse holding 100 Gold Coins!' },
    { id: 'dm_tr_smoke',     outcome: 'found', title: 'Raven\'s Veil Stash!', icon: '💨', gold: 0, itemId: 'smoke_bomb', desc: 'You uncover a hidden cache left by the Cadre of the Raven\'s Veil containing 1 Smoke Bomb!' },
    { id: 'dm_tr_hazard',    outcome: 'hazard', title: 'Dread Moon Whisper!', icon: '👁️', gold: 0, itemId: '', desc: 'A chilling phantom whisper echoes from the Realm of Reflection! The searching Hero loses 1 Mind Point (check Shock at 0 MP) and their turn ends.' }
  ];

  const DREAD_MOON_SPELLS = [
    { name: 'Dreadlights',     desc: 'Curses a visible Hero with disorienting spectral orbs: target rolls 1 fewer Attack Die and 1 fewer Defend Die until breaking free on a future turn.' },
    { name: 'Channel Dread',   desc: 'Roll 1 red die and add +1 for each monster adjacent to the caster. High rolls inflict unblockable Dread damage to a target Hero in line of sight! (Specters cast At Will!)' },
    { name: 'Summon Specters', desc: 'The Dread Wraith tears open a rift to the Realm of Reflection, placing up to 3 Ethereal Specters in unoccupied spaces around itself.' },
    { name: 'Magrian: Terror (1×)',        desc: 'Quest 10 Second Encounter (Free): Use at start of a Hero\'s turn — Magrian cannot be targeted by spells or attacks for the rest of that Hero\'s turn.' },
    { name: 'Magrian: Consume Magic (1×)', desc: 'Quest 10 Second Encounter (Free): Use right after a Hero casts a spell — cancel the spell and Magrian heals +2 Body Points.' },
    { name: 'Magrian: Reflection (1×)',    desc: 'Quest 10 Second Encounter (Free): Use right after Magrian takes damage — redirect that damage to a Hero in Magrian\'s line of sight instead!' },
    { name: 'Magrian: Shift Reality (1×)', desc: 'Quest 10 Second Encounter (Free): Use at start of Zargon\'s turn — Magrian immediately casts one Dread spell it knows.' }
  ];

  const DREAD_MOON_RULES = [
    { title: '👻 Ethereal Monsters (Specters & Dread Wraith)', text: 'Pass freely through walls, heroes, and traps (must end on an unoccupied revealed square). Non-spell, non-artifact physical attacks ONLY hit Ethereal foes on BLACK SHIELDS instead of Skulls! Holy Water destroys Specters instantly.' },
    { title: '🎭 Disguises & City Plazas', text: 'In Disguise quests (Q2, Q3, Q5), Heroes may start with a Disguise Token. While disguised: NO spells, NO armor except Bracers & Helmet, and ONLY unarmed, Dagger, Shortsword, Handaxe, or Staff (Elven Mercenaries are always disguised!). Plaza enemies ignore disguised Heroes until attacked.' },
    { title: '🏅 Reputation Tokens & Elven Mercenaries', text: 'Award the party +1 shared Reputation Token after each quest. Spend tokens for Quest Note favors, to unlock/permanently hire an Elven Mercenary (no upkeep!), or sell between quests for 250g (must spend immediately at the Underground Market).' },
    { title: '⚗️ Underground Market, Hideouts & Alchemy', text: 'Underground Market sells Armory gear, Caltrops (100g), Smoke Bombs (100g), Reagent Kit (400g, 5 uses), and priced Alchemy potions (sell back at 50% gold). Hideouts are safe from Wandering Monsters/Hazards and grant 1×/quest 1d6 healing split between BP & MP.' },
    { title: '🌙 Lunar Charms & Sorcerer\'s Tables', text: 'Searching a room with a Sorcerer\'s Table as the Elf (or while holding a Lunar Charm) restores +1 BP and +1 MP in addition to normal treasure! Lunar Charms also protect from Temple traps (Q7), open Mirror Gates, and refine into Lunarium (Q9).' }
  ];

  // =========================================================================
  // ALL 10 OFFICIAL RISE OF THE DREAD MOON QUESTS (F6646, Pages 14–33)
  // =========================================================================
  const DREAD_MOON_QUESTS = [
    // -----------------------------------------------------------------------
    // QUEST 1: ANCIENT WATERWAYS WITHIN (Pages 14–15)
    // -----------------------------------------------------------------------
    {
      id: 'dm1',
      name: 'DM Quest 1: Ancient Waterways Within',
      questType: 'group',
      wanderingMonster: 'Abomination',
      noShopsAfter: true,
      intro: '"When Elethorn\'s sentries coldly turned you away from the city gates, I feared our quest was already at an end! Thank the stars for the mysterious stranger who appeared in our time of need to whisper a tale of twisting tunnels beneath our feet—a forgotten entrance into the elven kingdom. Once in the city, the stranger advised you to seek out the aid of the Cadre of the Raven\'s Veil. You must go forth and find the stairway exit hidden in this dark labyrinth of underground waterways."',
      notes: 'WATERWAYS (Blue Tiles): Heroes CANNOT search for traps in waterways. Rolling DOUBLES on red movement dice while in a waterway drags the Hero toward the nearest Pit Trap Drain by the number on 1 die (passing through figures, stopping 1 square before an occupied square; landing on the pit triggers a normal Pit Trap!). Waterway pits are visible without searching and cannot be disarmed.\nWandering Monster: Abomination.\n\n• A. Great battle site with shattered statue. First Hero to search for treasure finds a golden-imitation Battle Axe (real 4-Atk Battle Axe!).\n• B. Chest contains 1 Potion of Unforeseeable Fate and 1 Swift Wind Spell Scroll.\n• C. Dry clean room. First Hero to search for traps finds a plaque on the statue: "The winds of Elethorn are sweet bygones." Opening the adjacent door animates the statue into a Gargoyle that attacks immediately UNLESS a Hero previously cast an Air spell in this room!\n• D. Chest contains 500 gold coins, 2 Smoke Bombs, and 1 set of fine Bracers.\n• E. Spiral Stairway — Quest Exit!\n• NO SHOPS: Heroes may not visit any shops after this quest.',
      blockedRooms: ['R1', 'R2', 'R7', 'R8', 'R14', 'R16', 'R17', 'R19', 'R20', 'R21', 'R10', 'R13'],
      rockBlocks: [
        { x: 14, y: 0, w: 1, h: 1 }, { x: 25, y: 1, w: 1, h: 1 },
        { x: 12, y: 2, w: 2, h: 1 }, { x: 11, y: 6, w: 1, h: 1 }, { x: 14, y: 6, w: 1, h: 1 },
        { x: 1, y: 9, w: 1, h: 1 }, { x: 8, y: 9, w: 1, h: 1 }, { x: 17, y: 9, w: 1, h: 1 }, { x: 23, y: 9, w: 1, h: 1 },
        { x: 16, y: 11, w: 1, h: 1 }, { x: 12, y: 13, w: 2, h: 1 }
      ],
      initialRevealed: ['C:25,0', 'C:24,0', 'C:23,0', 'C:22,0', 'C:21,0', 'C:20,0', 'C:19,0', 'C:18,0', 'C:17,0', 'C:16,0', 'C:15,0'],
      startHero: { x: 25, y: 0 },
      stairs: { x: 7, y: 11, w: 2, h: 2, corner: 'SW' },
      specialTiles: [
        // Waterways (blue flooded passages & central reservoir)
        { kind: 'waterway', x: 15, y: 0, w: 11, h: 1, note: 'Northern Waterway Canal: Cannot search for traps; doubles on red movement drag toward Pit Drain at (15,0).' },
        { kind: 'waterway', x: 5, y: 4, w: 4, h: 5, note: 'Flooded Inner Chamber (R5): Waterway rules apply! Pit Trap Drain at (6,6).' },
        { kind: 'waterway', x: 9, y: 6, w: 2, h: 1, note: 'Flooded Connector: Pit Trap Drain at (9,6).' },
        { kind: 'waterway', x: 9, y: 7, w: 7, h: 5, note: 'Central Flooded Reservoir (R11 + west channel): Waterway rules apply! Pit Trap Drain at (13,8).' },
        { kind: 'waterway', x: 2, y: 9, w: 6, h: 1, note: 'Western Waterway: Pit Trap Drain at (2,9).' },
        { kind: 'waterway', x: 18, y: 9, w: 5, h: 1, note: 'Eastern Waterway: Pit Trap Drain at (22,9).' },
        { kind: 'waterway', x: 9, y: 12, w: 8, h: 1, note: 'Southern Waterway Channel.' },
        // Statues
        { kind: 'statue', x: 4, y: 8, w: 1, h: 1, noteLetter: 'C', note: 'Note C Statue: Plaque reads "The winds of Elethorn are sweet bygones." Animates as a Gargoyle if adjacent door opens unless an Air spell was cast!' },
        { kind: 'statue', x: 18, y: 13, w: 1, h: 1, noteLetter: 'A', note: 'Note A Shattered Statue: First treasure search finds a golden-imitation Battle Axe (4 Atk)!' }
      ],
      furniture: [
        { kind: 'Alchemist', x: 9, y: 1, w: 3, h: 2 },
        { kind: 'Sorcerer', x: 1, y: 4, w: 2, h: 3 },
        { kind: 'Chest', x: 11, y: 5, w: 1, h: 1, noteLetter: 'B', note: 'Note B: Contains 1 Potion of Unforeseeable Fate and 1 Swift Wind Spell Scroll!' },
        { kind: 'Table', x: 19, y: 5, w: 2, h: 3 },
        { kind: 'Tomb', x: 13, y: 10, w: 3, h: 2 },
        { kind: 'Weapons Rack', x: 1, y: 11, w: 1, h: 3 },
        { kind: 'Bookcase', x: 5, y: 15, w: 1, h: 3 },
        { kind: 'Fireplace', x: 7, y: 17, w: 1, h: 1 },
        { kind: 'Chest', x: 8, y: 17, w: 1, h: 1, noteLetter: 'D', note: 'Note D: Contains 500 gold coins, 2 Smoke Bombs, and 1 set of fine Bracers!' }
      ],
      doors: [
        { x: 25, y: 0, side: 'E', ironEntrance: true, note: 'Iron Entrance Door: Heroes line up outside and enter the Ancient Waterways.' },
        { x: 16, y: 0, side: 'S' },
        { x: 11, y: 3, side: 'E' },
        { x: 4, y: 5, side: 'E' },
        { x: 8, y: 5, side: 'E' },
        { x: 16, y: 5, side: 'E' },
        { x: 13, y: 6, side: 'S' },
        { x: 9, y: 8, side: 'E' },
        { x: 3, y: 8, side: 'S' },
        { x: 18, y: 8, side: 'S' },
        { x: 7, y: 9, side: 'S' },
        { x: 20, y: 9, side: 'S' },
        { x: 4, y: 10, side: 'N', secret: true },
        { x: 16, y: 12, side: 'E' },
        { x: 4, y: 13, side: 'E' }
      ],
      traps: [
        { x: 15, y: 0, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 6, y: 6, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 9, y: 6, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 13, y: 8, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 2, y: 9, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 22, y: 9, kind: 'Pit Trap', note: 'Visible Waterway Pit Drain (cannot disarm).' },
        { x: 4, y: 11, kind: 'Caltrops', note: 'Hidden Caltrops Trap: Roll 1 combat die; White Shield = continue, else movement ends.' }
      ],
      monsters: [
        mon('dm1_m1',  'Abomination',   6, 4),
        mon('dm1_m2',  'Skeleton',     14, 4),
        mon('dm1_m3',  'Skeleton',     16, 4),
        mon('dm1_m4',  'Skeleton',     15, 5),
        mon('dm1_m5',  'Zombie',       18, 5),
        mon('dm1_m6',  'Skeleton',     18, 6),
        mon('dm1_m7',  'Skeleton',     18, 7),
        mon('dm1_m8',  'Abomination',   9, 7),
        mon('dm1_m9',  'Abomination',   5, 8),
        mon('dm1_m10', 'Specter',      14, 8),
        mon('dm1_m11', 'Dread Cultist', 1, 10),
        mon('dm1_m12', 'Specter',      11, 10),
        mon('dm1_m13', 'Skeleton',      3, 12),
        mon('dm1_m14', 'Abomination',  11, 12),
        mon('dm1_m15', 'Skeleton',     18, 12),
        mon('dm1_m16', 'Zombie',       19, 12),
        mon('dm1_m17', 'Dread Cultist', 4, 13),
        mon('dm1_m18', 'Skeleton',     19, 13),
        mon('dm1_m19', 'Dread Cultist', 7, 15),
        mon('dm1_m20', 'Dread Cultist', 6, 16),
        mon('dm1_m21', 'Assassin',      7, 16),
        mon('dm1_m22', 'Dread Cultist', 8, 16)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 2: A SMUGGLER'S RUN (Pages 16–17)
    // -----------------------------------------------------------------------
    {
      id: 'dm2',
      name: "DM Quest 2: A Smuggler's Run",
      questType: 'group',
      disguisesAllowed: true,
      wanderingMonster: 'Thief (steals 25g unless disguised)',
      intro: '"Heroes, you have discovered Elethorn\'s rumored underground city. These ancient subterranean ruins are now a hive of outlaw traders and recent refugees, supplying the weakened citizens above as stringent rationing and curfews grip Elethorn\'s capital. You must rest, resupply, and gather information while searching for a way into the city above. There is a hideout within this sunken city where you may recover your strength. Find it, swiftly!"',
      notes: 'DISGUISES ALLOWED: Each Hero may take a Disguise Token in Room A!\nWandering Monster: Thief — steals 25 gold coins from the searching Hero UNLESS disguised (if disguised, nothing happens).\n\n• A. Starting room! A sympathetic citizen encourages Heroes to take Disguise Tokens (no action).\n• B. Inactive Elven Warrior ignores disguised Heroes; remove immediately (silent strike!) if a disguised Hero moves adjacent. First treasure search finds 100g, 2 Smoke Bombs, 1 Potion of Healing, and 1 bear-shaped Helmet (+1 Def).\n• C. Goblin ignores disguised Heroes (triggers Falling Block if undisguised Hero enters LOS). Remove immediately if a disguised Hero moves adjacent.\n• D. Magus Guard growls "Leave" to disguised Heroes (may retreat & close door); attacks if they stay or are undisguised!\n• E. Chest contains 200 gold coins and the KEY TO THE HIDEOUT (Room H).\n• F. Refugees & old elven minstrel: pay 200g to receive +1 Reputation Token and unlock 1 Elven Mercenary for future quests!\n• G. Zerese\'s Underground Market! Immediate access to buy/sell Underground Market items. (Nothing found if searched for treasure.)\n• H. The Hideout! Locked until Heroes get the key from Room E. Quest ends when ALL Heroes enter the Hideout!',
      blockedRooms: ['R5', 'R6', 'R7', 'R8', 'R9', 'R10', 'R15', 'R18'],
      rockBlocks: [
        { x: 0, y: 0, w: 1, h: 1 }, { x: 11, y: 0, w: 1, h: 1 },
        { x: 12, y: 1, w: 2, h: 1 }, { x: 9, y: 6, w: 1, h: 1 },
        { x: 1, y: 9, w: 1, h: 1 }, { x: 17, y: 9, w: 1, h: 1 },
        { x: 9, y: 12, w: 1, h: 1 }, { x: 15, y: 12, w: 1, h: 1 },
        { x: 8, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['R14'],
      startHero: { x: 2, y: 15 },
      stairs: { x: 1, y: 16, w: 2, h: 2, corner: 'SW' },
      specialTiles: [
        { kind: 'hideout', x: 20, y: 8, w: 5, h: 6, noteLetter: 'H', note: 'Note H: Elethorn Hideout (requires key from Room E)! Quest ends when all Heroes enter.' },
        { kind: 'stranger', x: 22, y: 16, w: 1, h: 1, label: 'G', noteLetter: 'G', note: 'Note G: Zerese — Underground Market merchant! Buy/sell equipment & Alchemy potions here.' }
      ],
      furniture: [
        { kind: 'Weapons Rack', x: 5, y: 1, w: 1, h: 3 },
        { kind: 'Tomb', x: 9, y: 1, w: 3, h: 2 },
        { kind: 'Bookcase', x: 1, y: 4, w: 1, h: 3 },
        { kind: 'Cupboard', x: 13, y: 7, w: 3, h: 1 },
        { kind: 'Chest', x: 1, y: 10, w: 1, h: 1, noteLetter: 'B', note: 'Note B: 100g, 2 Smoke Bombs, 1 Potion of Healing, and 1 Helmet.' },
        { kind: 'Cupboard', x: 13, y: 11, w: 3, h: 1 },
        { kind: 'Cupboard', x: 9, y: 13, w: 3, h: 1 },
        { kind: 'Chest', x: 14, y: 13, w: 1, h: 1, noteLetter: 'E', note: 'Note E: 200 gold coins + KEY TO THE HIDEOUT (Room H)!' },
        { kind: 'Sorcerer', x: 18, y: 14, w: 3, h: 2 },
        { kind: 'Alchemist', x: 23, y: 14, w: 2, h: 3 },
        { kind: 'Fireplace', x: 11, y: 15, w: 1, h: 1, noteLetter: 'F', note: 'Note F: Refugees & minstrel — pay 200g for +1 Reputation Token & unlock 1 Elven Mercenary!' }
      ],
      doors: [
        { x: 7, y: 0, side: 'S' },
        { x: 3, y: 3, side: 'S' },
        { x: 11, y: 5, side: 'E' },
        { x: 2, y: 8, side: 'S' },
        { x: 5, y: 10, side: 'N', secret: true },
        { x: 4, y: 11, side: 'E' },
        { x: 10, y: 11, side: 'S' },
        { x: 25, y: 11, side: 'E', locked: 'hideout_key', note: 'Hideout Door (Note H): Unlocks with the key from Room E.' },
        { x: 3, y: 13, side: 'S' },
        { x: 16, y: 13, side: 'N', secret: true },
        { x: 10, y: 17, side: 'S' },
        { x: 16, y: 17, side: 'S' },
        { x: 23, y: 17, side: 'S' }
      ],
      traps: [
        { x: 3, y: 0, kind: 'Caltrops' },
        { x: 7, y: 0, kind: 'Caltrops' },
        { x: 12, y: 8, kind: 'Caltrops' },
        { x: 7, y: 9, kind: 'Falling Block', note: 'Note C: Triggers immediately if undisguised Hero enters Goblin\'s LOS!' },
        { x: 11, y: 10, kind: 'Caltrops' },
        { x: 12, y: 13, kind: 'Spear Trap' },
        { x: 13, y: 15, kind: 'Spear Trap' },
        { x: 16, y: 15, kind: 'Pit Trap' },
        { x: 12, y: 17, kind: 'Spear Trap' }
      ],
      monsters: [
        mon('dm2_m1',  'Elven Warrior', 1, 0),
        mon('dm2_m2',  'Dread Cultist', 9, 0),
        mon('dm2_m3',  'Dread Cultist',10, 0),
        mon('dm2_m4',  'Dread Cultist', 1, 1),
        mon('dm2_m5',  'Assassin',      6, 1),
        mon('dm2_m6',  'Assassin',      8, 1),
        mon('dm2_m7',  'Skeleton',      2, 2),
        mon('dm2_m8',  'Elven Warrior', 4, 2),
        mon('dm2_m9',  'Elven Archer',  7, 3),
        mon('dm2_m10', 'Skeleton',      9, 3),
        mon('dm2_m11', 'Specter',      10, 3),
        mon('dm2_m12', 'Dread Cultist',11, 3),
        mon('dm2_m13', 'Dread Cultist', 2, 4),
        mon('dm2_m14', 'Dread Cultist', 4, 4),
        mon('dm2_m15', 'Specter',      10, 4),
        mon('dm2_m16', 'Dread Cultist',11, 4),
        mon('dm2_m17', 'Specter',       3, 5),
        mon('dm2_m18', 'Magus Guard',   2, 6, { specialNote: 'Note D: Growls "Leave" to disguised Heroes; attacks if they remain or are undisguised.' }),
        mon('dm2_m19', 'Goblin',        9, 9, { specialNote: 'Note C: Ignores disguised Heroes; triggers Falling Block at (7,9) on undisguised LOS!' }),
        mon('dm2_m20', 'Skeleton',     12, 9),
        mon('dm2_m21', 'Dread Cultist',14, 8),
        mon('dm2_m22', 'Dread Cultist',14, 9),
        mon('dm2_m23', 'Dread Cultist',14, 10),
        mon('dm2_m24', 'Elven Warrior', 2, 10, { specialNote: 'Note B: Inactive to disguised Heroes; silent-strike takedown if adjacent!' }),
        mon('dm2_m25', 'Goblin',        9, 10),
        mon('dm2_m26', 'Abomination',  17, 13),
        mon('dm2_m27', 'Goblin',       14, 14),
        mon('dm2_m28', 'Skeleton',     18, 16),
        mon('dm2_m29', 'Dread Cultist',19, 16),
        mon('dm2_m30', 'Abomination',  15, 17),
        mon('dm2_m31', 'Skeleton',     19, 17),
        mon('dm2_m32', 'Assassin',     20, 17)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 3: DREAD IN THE DOWNPOUR (Pages 18–19)
    // -----------------------------------------------------------------------
    {
      id: 'dm3',
      name: 'DM Quest 3: Dread in the Downpour',
      questType: 'group',
      disguisesAllowed: true,
      noShopsAfter: true,
      wanderingMonster: 'Disguised: Specter / Undisguised: Magus Guard',
      intro: '"Rain falls around you as you emerge from the depths of the underground city. The dark streets of Elethorn are eerily silent. You must find loyal citizens to guide you to the Cadre of the Raven\'s Veil, as our mysterious benefactor suggested. But heroes, take care! The Queen\'s enemies are aware of your presence. Too many questions will land you in prison or at the mercy of Elethorn\'s corrupted Magus Guards."',
      notes: 'DISGUISES ALLOWED: Heroes start on the stairway in Room A with optional Disguise Tokens (Room A doors are ALREADY OPEN!).\nX-DOORS INVESTIGATION: Knock on locked X doors (no action) and roll 1 combat die — Skull = 1 success (remove door). After 3 successes (or on the final remaining X door), the next X door opens and ENDS THE QUEST!\nWandering Monster: Specter (if disguised) or Magus Guard (if undisguised).\n\n• A. Starting stairway (doors already open). Heroes may take Disguise Tokens.\n• B. Retired elven veteran: spend 1 Reputation Token to unlock 1 Elven Mercenary for future quests!\n• C. Unnerved enemies! Spend 1 Reputation Token to intimidate them into fleeing (remove from board) so door C can be questioned; otherwise door C opens revealing more foes. First treasure search finds 200g, 1 Smoke Bomb, 1 Longsword, 1 Crossbow, and 2 random Alchemy potions.\n• D. City Plaza! Inactive plaza enemies are silently eliminated (no action) if a disguised Hero moves adjacent!\n• NO SHOPS: Heroes may not visit any shops after this quest.',
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R8', 'R14', 'R16', 'R19', 'R20'],
      rockBlocks: [
        { x: 12, y: 0, w: 2, h: 1 }, { x: 12, y: 3, w: 1, h: 1 }, { x: 13, y: 5, w: 1, h: 1 },
        { x: 25, y: 8, w: 1, h: 1 }, { x: 0, y: 9, w: 2, h: 1 },
        { x: 13, y: 13, w: 1, h: 1 }, { x: 12, y: 15, w: 1, h: 1 }, { x: 13, y: 17, w: 1, h: 1 }
      ],
      initialRevealed: ['R21'],
      startHero: { x: 22, y: 15 },
      stairs: { x: 23, y: 16, w: 2, h: 2, corner: 'SE' },
      specialTiles: [
        { kind: 'plaza', x: 10, y: 7, w: 6, h: 5, noteLetter: 'D', note: 'Note D: Open-Air Elethorn Plaza! Inactive enemies can be silently taken down by an adjacent disguised Hero.' },
        { kind: 'statue', x: 11, y: 9, w: 1, h: 1 },
        { kind: 'statue', x: 14, y: 9, w: 1, h: 1 },
        { kind: 'stranger', x: 5, y: 11, w: 1, h: 1, label: 'B', noteLetter: 'B', note: 'Note B: Retired elven veteran — spend 1 Reputation Token to unlock 1 Elven Mercenary!' }
      ],
      furniture: [
        { kind: 'Cupboard', x: 17, y: 1, w: 3, h: 1 },
        { kind: 'Fireplace', x: 20, y: 1, w: 1, h: 1 },
        { kind: 'Chest', x: 17, y: 5, w: 1, h: 1, noteLetter: 'C', note: 'Note C: 200g, 1 Smoke Bomb, 1 Longsword, 1 Crossbow, and 2 random potions.' },
        { kind: 'Alchemist', x: 22, y: 5, w: 3, h: 2 },
        { kind: 'Weapons Rack', x: 6, y: 10, w: 1, h: 3 },
        { kind: 'Tomb', x: 2, y: 12, w: 3, h: 2 },
        { kind: 'Cupboard', x: 6, y: 13, w: 3, h: 1 },
        { kind: 'Cupboard', x: 15, y: 13, w: 3, h: 1 }
      ],
      doors: [
        { x: 10, y: 5, side: 'S', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die (Skull = success; 3 successes finds the Cadre!).' },
        { x: 15, y: 5, side: 'S' },
        { x: 19, y: 4, side: 'S', note: 'Door C (Note C): Opens if Heroes refuse to spend 1 Reputation Token.' },
        { x: 3, y: 8, side: 'S', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 6, y: 8, side: 'S', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 19, y: 8, side: 'S' },
        { x: 23, y: 8, side: 'S' },
        { x: 3, y: 9, side: 'S' },
        { x: 5, y: 9, side: 'S' },
        { x: 8, y: 9, side: 'S', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 19, y: 9, side: 'S' },
        { x: 24, y: 11, side: 'E', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 1, y: 12, side: 'W' },
        { x: 11, y: 14, side: 'E', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 24, y: 14, side: 'E', open: true },
        { x: 1, y: 16, side: 'W', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 7, y: 17, side: 'S' },
        { x: 16, y: 17, side: 'S' },
        { x: 19, y: 17, side: 'S', locked: 'x_door', note: 'X-Door: Knock & roll 1 combat die.' },
        { x: 21, y: 17, side: 'S', open: true }
      ],
      traps: [
        { x: 19, y: 10, kind: 'Caltrops' },
        { x: 1, y: 12, kind: 'Caltrops' }
      ],
      monsters: [
        mon('dm3_m1',  'Assassin',      12, 2),
        mon('dm3_m2',  'Dread Cultist', 15, 2),
        mon('dm3_m3',  'Specter',       16, 2),
        mon('dm3_m4',  'Dread Cultist', 19, 2),
        mon('dm3_m5',  'Skeleton',      14, 3),
        mon('dm3_m6',  'Dread Warrior', 15, 3),
        mon('dm3_m7',  'Assassin',      18, 3),
        mon('dm3_m8',  'Dread Cultist', 19, 3),
        mon('dm3_m9',  'Elven Archer',  18, 5, { specialNote: 'Note C: Flees if Heroes spend 1 Reputation Token!' }),
        mon('dm3_m10', 'Elven Warrior', 20, 5, { specialNote: 'Note C: Flees if Heroes spend 1 Reputation Token!' }),
        mon('dm3_m11', 'Dread Cultist', 21, 6),
        mon('dm3_m12', 'Dread Cultist', 24, 7),
        mon('dm3_m13', 'Zombie',        23, 8),
        mon('dm3_m14', 'Skeleton',      24, 8),
        mon('dm3_m15', 'Magus Guard',   10, 9, { specialNote: 'Note D Plaza: Inactive to disguised Heroes; silent takedown if adjacent!' }),
        mon('dm3_m16', 'Magus Guard',   15, 9, { specialNote: 'Note D Plaza: Inactive to disguised Heroes; silent takedown if adjacent!' }),
        mon('dm3_m17', 'Skeleton',       4, 10),
        mon('dm3_m18', 'Goblin',        17, 10),
        mon('dm3_m19', 'Orc',           20, 10),
        mon('dm3_m20', 'Dread Cultist',  3, 11),
        mon('dm3_m21', 'Specter',        4, 11),
        mon('dm3_m22', 'Zombie',        19, 11),
        mon('dm3_m23', 'Zombie',         0, 12),
        mon('dm3_m24', 'Dread Cultist', 19, 12),
        mon('dm3_m25', 'Elven Warrior',  8, 14),
        mon('dm3_m26', 'Dread Cultist', 15, 14),
        mon('dm3_m27', 'Dread Cultist', 16, 14),
        mon('dm3_m28', 'Dread Cultist', 17, 14),
        mon('dm3_m29', 'Skeleton',      16, 16),
        mon('dm3_m30', 'Assassin',       8, 17)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 4: NEW FRIENDS IN LOW PLACES (Pages 20–21)
    // -----------------------------------------------------------------------
    {
      id: 'dm4',
      name: 'DM Quest 4: New Friends in Low Places',
      questType: 'group',
      noShopsAfter: true,
      wanderingMonster: 'Magus Guard',
      intro: '"At last, you\'ve located a haunt of the Cadre of the Raven\'s Veil. As you weave your way through a labyrinth of narrow alleys, you come upon the harrowing scene of a Magus Guard patrol harassing an older elven citizen you recognize as one who gave you information. You step forward, sacrificing yourselves to protect this innocent. The heavy iron shackles chafe against your wrists as you\'re taken to Elethorn\'s dungeon. As you await your fate, you catch a glimpse of the stranger who helped you into the city. They toss a key into your cell before vanishing into the shadows. Be swift. Liberate as many of the wrongfully imprisoned as possible and escape."',
      notes: 'PRISON ESCAPE: Heroes start unarmed/unarmored in the room marked "CELL" (secret door is OPEN!). All equipment & valuables were confiscated (stored in Room A!).\nLOCKED X-DOORS: Each defeated Magus Guard or Dread Cultist drops a single-use Key Ring that unlocks 1 X-Door!\nWandering Monster: Magus Guard.\n\n• A. Jailer & Confiscated Gear! Door is already open. Spend 1 Reputation Token to make the jailer leave; otherwise they sound an alarm and Door C opens! Each Hero may search Room A to reclaim ALL confiscated equipment & valuables.\n• B. Locked cell doors. Searching for secret doors finds a LEVER — pulling it frees the unjustly imprisoned captives and awards +1 Reputation Token!\n• C. Tattered Guardian Knight cloak hangs on the rack.\n• D. Prisoner with a grudge against Sir Ragnar! Unlock 1 Elven Mercenary for future quests.\n• E. Storeroom: First treasure search finds 800g, 2 random Alchemy potions, 1 Holy Water, and 1 Caltrops.\n• F. Gravely wounded elf: spend 1 Reputation Token to receive a STAR-SHAPED AMULET (unlocks Door D in Quest 5 — do not reveal its use yet!).\n• EXIT: Wooden Exit Door at (25,9). NO SHOPS after this quest.',
      blockedRooms: ['R1', 'R2', 'R5', 'R8', 'R10', 'R18', 'R19', 'R20', 'R21'],
      rockBlocks: [
        { x: 12, y: 1, w: 2, h: 1 }, { x: 11, y: 6, w: 1, h: 1 },
        { x: 0, y: 8, w: 1, h: 1 }, { x: 25, y: 8, w: 1, h: 1 },
        { x: 7, y: 9, w: 1, h: 1 }, { x: 17, y: 9, w: 1, h: 1 },
        { x: 25, y: 10, w: 1, h: 1 }, { x: 11, y: 12, w: 1, h: 1 },
        { x: 14, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['R13', 'R22'],
      startHero: { x: 6, y: 11 },
      specialTiles: [
        { kind: 'stranger', x: 10, y: 2, w: 1, h: 1, label: 'F', noteLetter: 'F', note: 'Note F: Wounded elf — spend 1 Reputation Token to receive the Star-Shaped Amulet (used in Quest 5!).' },
        { kind: 'stranger', x: 18, y: 2, w: 1, h: 1, label: 'D', noteLetter: 'D', note: 'Note D: Prisoner — unlock 1 Elven Mercenary for future quests!' }
      ],
      furniture: [
        { kind: 'Chest', x: 1, y: 4, w: 1, h: 1, noteLetter: 'A', note: 'Note A: Confiscated Hero equipment & valuables!' },
        { kind: 'Table', x: 2, y: 4, w: 3, h: 2 },
        { kind: 'Alchemist', x: 18, y: 5, w: 3, h: 2 },
        { kind: 'Cupboard', x: 10, y: 7, w: 3, h: 1 },
        { kind: 'Rack', x: 1, y: 10, w: 3, h: 2, noteLetter: 'C', note: 'Note C: Tattered Guardian Knight cloak hangs here.' },
        { kind: 'Bookcase', x: 10, y: 9, w: 1, h: 3 },
        { kind: 'Fireplace', x: 11, y: 11, w: 1, h: 1 },
        { kind: 'Bookcase', x: 9, y: 13, w: 1, h: 3 },
        { kind: 'Table', x: 2, y: 15, w: 2, h: 3 },
        { kind: 'Chest', x: 14, y: 17, w: 1, h: 1, noteLetter: 'E', note: 'Note E: 800g, 2 random potions, 1 Holy Water, 1 Caltrops!' },
        { kind: 'Cupboard', x: 15, y: 17, w: 3, h: 1 }
      ],
      doors: [
        { x: 11, y: 3, side: 'E' },
        { x: 13, y: 3, side: 'E', locked: 'x_door', note: 'Locked X-Door: Requires a Key Ring from a defeated Magus Guard or Dread Cultist.' },
        { x: 16, y: 3, side: 'E' },
        { x: 16, y: 7, side: 'E' },
        { x: 19, y: 8, side: 'S' },
        { x: 3, y: 8, side: 'S', open: true, note: 'Door A (Already Open): Jailer stands inside!' },
        { x: 5, y: 9, side: 'S', secret: true, open: true, note: 'Cell Secret Door (Already Open!): Escape route from starting Cell.' },
        { x: 15, y: 10, side: 'E' },
        { x: 25, y: 9, side: 'E', woodenExit: true, note: 'Wooden Exit Door: Escape Elethorn\'s dungeon!' },
        { x: 1, y: 12, side: 'W', note: 'Door C: Opens if Jailer in Room A sounds the alarm!' },
        { x: 8, y: 12, side: 'S' },
        { x: 15, y: 12, side: 'S', locked: 'x_door', note: 'Locked X-Door (Room E): Requires Key Ring.' },
        { x: 12, y: 13, side: 'W', secret: true },
        { x: 1, y: 15, side: 'W' },
        { x: 5, y: 17, side: 'S', locked: 'x_door', note: 'Locked X-Door: Requires Key Ring.' },
        { x: 10, y: 17, side: 'S' }
      ],
      traps: [
        { x: 11, y: 13, kind: 'Spear Trap' },
        { x: 14, y: 14, kind: 'Spear Trap' },
        { x: 16, y: 14, kind: 'Caltrops' },
        { x: 17, y: 14, kind: 'Caltrops' },
        { x: 10, y: 16, kind: 'Caltrops' }
      ],
      monsters: [
        mon('dm4_m1',  'Zombie',       12, 2),
        mon('dm4_m2',  'Zombie',       13, 2),
        mon('dm4_m3',  'Skeleton',     16, 2),
        mon('dm4_m4',  'Dread Warrior',16, 3),
        mon('dm4_m5',  'Skeleton',     16, 4),
        mon('dm4_m6',  'Mummy',        17, 5),
        mon('dm4_m7',  'Assassin',      3, 7, { label: 'Jailer (Assassin)', specialNote: 'Note A: Spend 1 Reputation Token so Jailer leaves; else sounds alarm & opens Door C!' }),
        mon('dm4_m8',  'Dread Cultist',19, 7),
        mon('dm4_m9',  'Dread Cultist',11, 8),
        mon('dm4_m10', 'Magus Guard',  19, 8),
        mon('dm4_m11', 'Dread Cultist', 4, 10),
        mon('dm4_m12', 'Magus Guard',  11, 10),
        mon('dm4_m13', 'Dread Warrior',12, 10),
        mon('dm4_m14', 'Skeleton',      4, 12),
        mon('dm4_m15', 'Goblin',        3, 13),
        mon('dm4_m16', 'Orc',           6, 13),
        mon('dm4_m17', 'Orc',           8, 13),
        mon('dm4_m18', 'Elven Warrior', 1, 14),
        mon('dm4_m19', 'Assassin',      2, 14),
        mon('dm4_m20', 'Assassin',     10, 14),
        mon('dm4_m21', 'Elven Warrior',15, 14),
        mon('dm4_m22', 'Dread Cultist', 4, 16),
        mon('dm4_m23', 'Elven Archer', 11, 16),
        mon('dm4_m24', 'Assassin',     15, 16),
        mon('dm4_m25', 'Elven Archer', 17, 16),
        mon('dm4_m26', 'Goblin',        7, 17),
        mon('dm4_m27', 'Abomination',   8, 17)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 5: PANDEMONIUM IN THE STREETS (Pages 22–23)
    // -----------------------------------------------------------------------
    {
      id: 'dm5',
      name: 'DM Quest 5: Pandemonium in the Streets',
      questType: 'group',
      disguisesAllowed: true,
      wanderingMonster: 'Disguised: Specter / Undisguised: Magus Guard',
      intro: '"After escaping the dungeon, you continue your way to the Cadre of the Raven\'s Veil. Whispers follow in your wake as Zargon\'s agents twist tales of your heroism into rumors of insurrection! Have we been duped into turning this civil war\'s bloody tide? You hear the barking of the Magus Guards, doubtless trying to find you and send you back to your cold prison cells. One of these doors must conceal allies who can hide you from their patrols. Find them, quickly!"',
      notes: 'DISGUISES ALLOWED: Heroes may take Disguise Tokens at the start of this quest!\nWandering Monster: Specter (if disguised) or Magus Guard (if undisguised).\n\n• A. Quest Start (Iron Entrance Door at 25,18)! Passing over square A (17,18) UNDISGUISED triggers the Falling Stone Block marked X (9,10) blocking the western path!\n• B. Elves want proof of allegiance: spend 1 Reputation Token → they reveal Door C (friend in trouble) AND distract plaza patrols (remove Room B elves, AND do NOT place the Dread Warrior or Magus Guard in the Plaza!). Otherwise Room B elves attack.\n• C. Merchant\'s Home (only active if entered via Door C — if entered from Room E, room is empty shambles!). Protect the Merchant (2 BP, 2 Def) to earn 400g AND reveal the Trap Door (5,4) ↔ (24,1)!\n• D. Locked Star-Amulet Door! Only the Star-Shaped Amulet from Quest 4 Note F opens it. Chest contains 700g and 2 Potions of Healing!\n• E. Barricaded Door: Heroes may break the barricade to open it.\n• F. First treasure search finds 2 random Alchemy potions on the Alchemist\'s Bench.\n• G. Trapped Chest (Poison Needle = 3 BP if not disarmed!). Contains 400g and 1 Potion of Unforeseeable Fate.\n• EXIT: Wooden Exit Door at (25,8).',
      blockedRooms: ['R1', 'R2', 'R4', 'R9', 'R12', 'R14', 'R15', 'R18', 'R19'],
      rockBlocks: [
        { x: 11, y: 0, w: 1, h: 1 }, { x: 17, y: 0, w: 1, h: 1 },
        { x: 9, y: 6, w: 1, h: 1 }, { x: 5, y: 9, w: 1, h: 1 },
        { x: 17, y: 9, w: 1, h: 1 }, { x: 24, y: 9, w: 1, h: 1 },
        { x: 16, y: 11, w: 1, h: 1 }, { x: 24, y: 17, w: 1, h: 1 },
        { x: 11, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['C:25,18', 'C:24,18', 'C:23,18', 'C:22,18', 'C:21,18', 'C:20,18', 'C:19,18', 'C:18,18', 'C:17,18', 'C:16,18', 'C:15,18', 'C:14,18', 'C:13,18', 'C:12,18'],
      startHero: { x: 24, y: 18 },
      specialTiles: [
        { kind: 'plaza', x: 12, y: 13, w: 6, h: 5, note: 'Elethorn City Plaza! If Heroes spent 1 Rep in Room B, remove Dread Warrior & Magus Guard from Plaza!' },
        { kind: 'statue', x: 15, y: 15, w: 1, h: 1 },
        { kind: 'trap_door', x: 5, y: 4, w: 1, h: 1, pairId: 'C', note: 'Note C Secret Trap Door: Only revealed if Heroes rescue the Merchant in Room C! Connects to (24,1).' },
        { kind: 'trap_door', x: 24, y: 1, w: 1, h: 1, pairId: 'C', note: 'Note C Secret Trap Door Exit: Connects to Room C at (5,4).' },
        { kind: 'stranger', x: 5, y: 8, w: 1, h: 1, label: 'C', noteLetter: 'C', note: 'Note C: Merchant (2 BP, 2 Def)! Protect from monsters to earn 400g & reveal the Trap Door!' }
      ],
      furniture: [
        { kind: 'Bookcase', x: 9, y: 1, w: 1, h: 3 },
        { kind: 'Chest', x: 15, y: 1, w: 1, h: 1, noteLetter: 'G', note: 'Note G: Poison Needle Trap (3 BP)! Contains 400g and 1 Potion of Unforeseeable Fate.' },
        { kind: 'Sorcerer', x: 21, y: 1, w: 3, h: 2 },
        { kind: 'Cupboard', x: 14, y: 5, w: 3, h: 1 },
        { kind: 'Weapons Rack', x: 5, y: 5, w: 1, h: 3 },
        { kind: 'Alchemist', x: 20, y: 7, w: 3, h: 2, noteLetter: 'F', note: 'Note F: 2 random Alchemy potions on the bench!' },
        { kind: 'Table', x: 12, y: 8, w: 3, h: 2 },
        { kind: 'Chest', x: 7, y: 11, w: 1, h: 1, noteLetter: 'D', note: 'Note D: Contains 700 gold coins and 2 Potions of Healing!' },
        { kind: 'Cupboard', x: 21, y: 14, w: 3, h: 1 },
        { kind: 'Tomb', x: 9, y: 16, w: 3, h: 2 }
      ],
      doors: [
        { x: 11, y: 3, side: 'E' },
        { x: 16, y: 3, side: 'E' },
        { x: 20, y: 3, side: 'E' },
        { x: 19, y: 1, side: 'S', secret: true },
        { x: 8, y: 4, side: 'E', barricaded: true, note: 'Door E (Note E): Barricaded! Heroes may break the barricade to open.' },
        { x: 22, y: 4, side: 'S' },
        { x: 23, y: 6, side: 'E' },
        { x: 7, y: 8, side: 'S', note: 'Door C: Revealed if Heroes spend 1 Reputation Token in Room B.' },
        { x: 25, y: 8, side: 'E', woodenExit: true, note: 'Wooden Exit Door: Escape Elethorn\'s streets!' },
        { x: 15, y: 9, side: 'E' },
        { x: 8, y: 9, side: 'S', locked: 'amulet', note: 'Door D (Note D): Requires the Star-Shaped Amulet from Quest 4 Note F!' },
        { x: 12, y: 11, side: 'S' },
        { x: 22, y: 17, side: 'S' },
        { x: 25, y: 18, side: 'E', ironEntrance: true, note: 'Iron Entrance Door: Heroes start here (watch square A at 17,18!).' }
      ],
      traps: [
        { x: 12, y: 2, kind: 'Caltrops' },
        { x: 13, y: 2, kind: 'Caltrops' },
        { x: 16, y: 2, kind: 'Pit Trap' },
        { x: 19, y: 2, kind: 'Caltrops' },
        { x: 24, y: 6, kind: 'Caltrops' },
        { x: 9, y: 10, kind: 'Falling Block', note: 'Note A (X): Triggers & blocks path if an UNDISGUISED Hero passes over square A (17,18)!' },
        { x: 12, y: 10, kind: 'Caltrops' },
        { x: 23, y: 15, kind: 'Caltrops' },
        { x: 21, y: 17, kind: 'Caltrops' }
      ],
      monsters: [
        mon('dm5_m1',  'Elven Warrior', 12, 0),
        mon('dm5_m2',  'Elven Warrior', 13, 0),
        mon('dm5_m3',  'Elven Warrior', 18, 2),
        mon('dm5_m4',  'Magus Guard',   13, 3),
        mon('dm5_m5',  'Assassin',      18, 3),
        mon('dm5_m6',  'Mummy',         21, 3),
        mon('dm5_m7',  'Specter',       22, 3),
        mon('dm5_m8',  'Assassin',      24, 3),
        mon('dm5_m9',  'Dread Warrior', 10, 4),
        mon('dm5_m10', 'Elven Archer',  19, 4),
        mon('dm5_m11', 'Skeleton',      21, 4),
        mon('dm5_m12', 'Dread Cultist', 22, 4),
        mon('dm5_m13', 'Dread Warrior',  9, 5),
        mon('dm5_m14', 'Dread Cultist',  6, 6, { specialNote: 'Note C: Only placed if entered via Door C (not Room E).' }),
        mon('dm5_m15', 'Skeleton',       6, 7, { specialNote: 'Note C: Only placed if entered via Door C.' }),
        mon('dm5_m16', 'Zombie',         7, 7, { specialNote: 'Note C: Only placed if entered via Door C.' }),
        mon('dm5_m17', 'Dread Cultist', 11, 7),
        mon('dm5_m18', 'Specter',       12, 7),
        mon('dm5_m19', 'Magus Guard',   12, 11),
        mon('dm5_m20', 'Specter',       13, 11),
        mon('dm5_m21', 'Dread Cultist', 14, 11),
        mon('dm5_m22', 'Magus Guard',   13, 13, { specialNote: 'Plaza Patrol: Do NOT place if Heroes spent 1 Rep in Room B!' }),
        mon('dm5_m23', 'Dread Cultist', 15, 13),
        mon('dm5_m24', 'Dread Cultist', 16, 13),
        mon('dm5_m25', 'Specter',        9, 14),
        mon('dm5_m26', 'Skeleton',      11, 14),
        mon('dm5_m27', 'Specter',       16, 14),
        mon('dm5_m28', 'Elven Warrior', 20, 14, { specialNote: 'Note B: Spend 1 Rep to make elves allies & distract Plaza!' }),
        mon('dm5_m29', 'Dread Cultist',  9, 15),
        mon('dm5_m30', 'Specter',       10, 15),
        mon('dm5_m31', 'Dread Warrior', 17, 15, { specialNote: 'Plaza Patrol: Do NOT place if Heroes spent 1 Rep in Room B!' }),
        mon('dm5_m32', 'Zombie',        16, 16),
        mon('dm5_m33', 'Assassin',      20, 16, { specialNote: 'Note B: Spend 1 Rep to make elves allies!' }),
        mon('dm5_m34', 'Elven Warrior', 22, 16, { specialNote: 'Note B: Spend 1 Rep to make elves allies!' })
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 6: THE TUNNELS OF A SECRET CADRE (Pages 24–25)
    // -----------------------------------------------------------------------
    {
      id: 'dm6',
      name: 'DM Quest 6: The Tunnels of a Secret Cadre',
      questType: 'group',
      wanderingMonster: 'Specter',
      intro: '"The mysterious stranger who has been aiding you on these perilous undertakings reveals himself to be Ithraeon, an advisor to Queen Terrellia and member of the Cadre of the Raven\'s Veil, a secret order dedicated to protecting the royal family of Elethorn. Ithraeon informs you that the Temple of the Moon holds many of Elethorn\'s historical relics, including the sacred Lunar Charms which I foresee will be of great importance in our coming trials. Zargon\'s agents have barricaded the temple in anticipation of the impending Dread Moon. You must find another entrance to the temple, located amidst these ancient halls."',
      notes: 'ITHRAEON\'S GIFT: Ithraeon entrusts the Heroes with 1 LUNAR CHARM at the start! (Add +1 to the Lunar Charms counter!)\nSpend 1 Reputation Token for Ithraeon\'s clue: "The gaze of the Queen can pass through stone to see what she wants to find, but only with the blessings of the moon."\nWandering Monster: Specter. Reach the Spiral Stairway (R1) to end the quest!\n\n• A. Dread Cultist Summoning Circle! At the start of Zargon\'s turn, if ≥2 Dread Cultists remain here, spawn 2 Specters in the room!\n• B. Statue Arrow Trap (3 BP if not searched & disarmed before opening chest!). Chest holds 1 Shield and 1 Lunar Charm!\n• C. Searching for secret doors reads: "The portrait of the Queen on the mantle looks to the wall next to the bookcase." (Clue for Pass Through Rock at arrow → Room D!)\n• D. ONLY accessible via Pass Through Rock at arrow (4,14 → 5,14)! Mummy crumbles to dust if entering Hero holds a Lunar Charm! First search finds THE CLOAK OF SHADOWS on the statue! Searching for secret doors revolves the statue to reveal Trap Door ↔ Room B (20,17)!\n• E. Chest holds 500 gold coins and 1 Pass Through Rock Spell Scroll!\n• F. First treasure search finds 2 random Alchemy potions.\n• G. Elven Skeletons (each may cast Fire of Wrath once!). First treasure search finds RAVEN\'S TALON on the tomb — taking it spawns 2 Specters that attack immediately!',
      blockedRooms: ['R2', 'R6', 'R7', 'R8', 'R9', 'R10', 'R13', 'R22', 'R18', 'R19', 'R21'],
      rockBlocks: [
        { x: 12, y: 6, w: 1, h: 1 }, { x: 1, y: 9, w: 1, h: 1 },
        { x: 9, y: 11, w: 1, h: 1 }, { x: 16, y: 11, w: 1, h: 1 },
        { x: 4, y: 18, w: 1, h: 1 }, { x: 14, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['C:6,18', 'C:7,18', 'C:8,18', 'C:9,18', 'C:10,18', 'C:11,18', 'C:12,18', 'C:13,18', 'C:5,18'],
      startHero: { x: 6, y: 18 },
      stairs: { x: 3, y: 1, w: 2, h: 2, corner: 'NE' },
      specialTiles: [
        { kind: 'statue', x: 5, y: 16, w: 1, h: 1, noteLetter: 'D', note: 'Note D Statue: Holds The Cloak of Shadows! Secret door search revolves it into a Trap Door ↔ (20,17).' },
        { kind: 'statue', x: 20, y: 16, w: 1, h: 1, noteLetter: 'B', note: 'Note B Statue: Fires 3-BP arrow if chest opened without disarming!' },
        { kind: 'trap_door', x: 20, y: 17, w: 1, h: 1, pairId: 'D', note: 'Note D Trap Door Exit: Connects from Room D statue (5,16) once discovered!' }
      ],
      furniture: [
        { kind: 'Alchemist', x: 9, y: 1, w: 3, h: 2 },
        { kind: 'Chest', x: 1, y: 4, w: 1, h: 1, noteLetter: 'E', note: 'Note E: 500 gold coins + 1 Pass Through Rock Spell Scroll!' },
        { kind: 'Sorcerer', x: 1, y: 5, w: 2, h: 3 },
        { kind: 'Tomb', x: 7, y: 5, w: 2, h: 3, noteLetter: 'G', note: 'Note G: Raven\'s Talon lies here — taking it spawns 2 Specters!' },
        { kind: 'Table', x: 11, y: 8, w: 3, h: 2 },
        { kind: 'Table', x: 7, y: 13, w: 2, h: 3 },
        { kind: 'Cupboard', x: 1, y: 15, w: 1, h: 3 },
        { kind: 'Fireplace', x: 3, y: 16, w: 1, h: 1, noteLetter: 'C', note: 'Note C: Queen\'s portrait gazes east at the wall next to the bookcase (Pass Through Rock arrow at 4,14!).' },
        { kind: 'Bookcase', x: 4, y: 15, w: 1, h: 3 },
        { kind: 'Chest', x: 20, y: 15, w: 1, h: 1, noteLetter: 'B', note: 'Note B: Statue arrow trap (3 BP)! Contains 1 Shield + 1 Lunar Charm.' }
      ],
      doors: [
        { x: 10, y: 5, side: 'S' },
        { x: 5, y: 6, side: 'W', secret: true },
        { x: 3, y: 8, side: 'S' },
        { x: 9, y: 9, side: 'E' },
        { x: 3, y: 9, side: 'S', secret: true },
        { x: 13, y: 11, side: 'S' },
        { x: 2, y: 13, side: 'S' },
        { x: 13, y: 15, side: 'E' },
        { x: 17, y: 15, side: 'E' },
        { x: 10, y: 17, side: 'S' },
        { x: 6, y: 18, side: 'S', ironEntrance: true, note: 'Iron Entrance Door: Heroes enter the Cadre\'s tunnels here!' }
      ],
      traps: [
        { x: 15, y: 14, kind: 'Spear Trap' },
        { x: 15, y: 15, kind: 'Spear Trap' },
        { x: 12, y: 17, kind: 'Caltrops' },
        { x: 13, y: 17, kind: 'Caltrops' }
      ],
      monsters: [
        mon('dm6_m1',  'Dread Cultist',  9, 3),
        mon('dm6_m2',  'Dread Cultist', 11, 3),
        mon('dm6_m3',  'Specter',        3, 4),
        mon('dm6_m4',  'Skeleton',       5, 4, { specialNote: 'Note G Elven Skeleton: May cast Fire of Wrath once!' }),
        mon('dm6_m5',  'Skeleton',       7, 4, { specialNote: 'Note G Elven Skeleton: May cast Fire of Wrath once!' }),
        mon('dm6_m6',  'Dread Warrior',  9, 4),
        mon('dm6_m7',  'Specter',       11, 4),
        mon('dm6_m8',  'Dread Cultist',  3, 6),
        mon('dm6_m9',  'Dread Cultist',  3, 7),
        mon('dm6_m10', 'Elven Warrior', 11, 7),
        mon('dm6_m11', 'Dread Cultist', 14, 7),
        mon('dm6_m12', 'Specter',        3, 8),
        mon('dm6_m13', 'Skeleton',       5, 8, { specialNote: 'Note G Elven Skeleton: May cast Fire of Wrath once!' }),
        mon('dm6_m14', 'Skeleton',       7, 8, { specialNote: 'Note G Elven Skeleton: May cast Fire of Wrath once!' }),
        mon('dm6_m15', 'Elven Warrior', 10, 10),
        mon('dm6_m16', 'Elven Warrior', 14, 10),
        mon('dm6_m17', 'Zombie',        15, 11),
        mon('dm6_m18', 'Elven Warrior', 12, 12),
        mon('dm6_m19', 'Dread Cultist', 10, 13, { specialNote: 'Note A Summoning Circle: While ≥2 Cultists remain here, spawn 2 Specters each Zargon turn!' }),
        mon('dm6_m20', 'Assassin',      13, 13),
        mon('dm6_m21', 'Elven Warrior', 16, 13),
        mon('dm6_m22', 'Dread Cultist',  9, 14, { specialNote: 'Note A Summoning Circle!' }),
        mon('dm6_m23', 'Dread Cultist', 11, 14, { specialNote: 'Note A Summoning Circle!' }),
        mon('dm6_m24', 'Elven Warrior', 14, 14),
        mon('dm6_m25', 'Mummy',          6, 15, { specialNote: 'Note D: Crumbles to dust if entering Hero carries a Lunar Charm!' }),
        mon('dm6_m26', 'Dread Cultist', 10, 15, { specialNote: 'Note A Summoning Circle!' }),
        mon('dm6_m27', 'Magus Guard',   12, 16),
        mon('dm6_m28', 'Elven Warrior', 15, 16)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 7: ELVEN TEMPLE OF THE MOON (Pages 26–27)
    // -----------------------------------------------------------------------
    {
      id: 'dm7',
      name: 'DM Quest 7: Elven Temple of the Moon',
      questType: 'group',
      dreadMoonEmpowered: true,
      wanderingMonster: 'Assassin',
      intro: '"The Temple of the Moon is in shambles. It is unclear who—or what—caused this desecration. Myriad ransacked shrines and crumbling statues reek of arsonist\'s smoke. The structures that once proudly represented elven culture and knowledge are in ruins and foul Dread magic yet lingers within the temple. Heroes, you must collect as many Lunar Charms as you are able and abscond before Zargon\'s horde arrives!"',
      notes: 'DREAD MOON EMPOWERMENT: ALL monsters in this quest roll +1 additional Attack Die!\nWandering Monster: Assassin. Collect Lunar Charms and reach the Spiral Stairway (R21) to end the quest!\n\n• A. Broken statues chamber: First treasure search finds 1 Lunar Charm on the kneeling elven statue.\n• B. Three Temple Shrines (R6, R9, R18): First treasure search draws a Treasure Card — Hazard still resolves then grants 1 Lunar Charm; Wandering Monster spawns an Assassin (defeat for 1 Lunar Charm); Treasure keeps treasure AND grants 1 Lunar Charm!\n• C. Moon-Sigil Chest: Holds THE SCALES OF ELETHORN! Opening WITHOUT wearing a Lunar Charm deals 2 BP (undetectable/undisarmable!).\n• D. Statue casts Dread spell FEAR on the first entry of any Hero without a Lunar Charm!\n• E. First treasure search finds 1 Lunar Charm + 1 random Alchemy potion.\n• F. Dark room: First entry by any Hero without a Lunar Charm rolls 1 red die (1–4 = −1 BP; 5–6 = safe). First treasure search finds 1 Lunar Charm + 1 random potion.\n• G. Mirror Gates → Lesser Realm of Reflection (H)! Hero MUST wear a Lunar Charm to pass through (once a Hero enters, Specters can move freely through Mirror Gates!). Chest is empty.\n• H. Lesser Realm of Reflection (only via Mirror Gates G): Bookcase holds 1 random potion + PHOENIX ASH artifact!',
      blockedRooms: ['R1', 'R2', 'R4', 'R5', 'R12', 'R13', 'R22', 'R14', 'R15', 'R17'],
      rockBlocks: [
        { x: 12, y: 3, w: 2, h: 1 }, { x: 9, y: 7, w: 1, h: 1 },
        { x: 17, y: 9, w: 1, h: 1 }, { x: 24, y: 9, w: 1, h: 1 },
        { x: 10, y: 12, w: 1, h: 1 }, { x: 16, y: 12, w: 1, h: 1 },
        { x: 11, y: 18, w: 1, h: 1 }, { x: 21, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['C:13,18', 'C:12,18', 'C:14,18', 'C:15,18', 'C:16,18', 'C:17,18', 'C:18,18', 'C:19,18', 'C:20,18'],
      startHero: { x: 13, y: 18 },
      stairs: { x: 23, y: 16, w: 2, h: 2, corner: 'SE' },
      specialTiles: [
        { kind: 'mirror_gate', x: 10, y: 1, w: 1, h: 1, label: 'MIR', noteLetter: 'G', note: 'Note G Mirror Gate: Requires a Lunar Charm to enter Lesser Realm of Reflection (H)!' },
        { kind: 'mirror_gate', x: 10, y: 17, w: 1, h: 1, label: 'MIR', noteLetter: 'H', note: 'Note H Mirror Gate: Exit back to Room G!' },
        { kind: 'statue', x: 13, y: 9, w: 1, h: 1, noteLetter: 'D', note: 'Note D Statue: Casts Dread spell Fear on any Hero without a Lunar Charm on first entry!' },
        { kind: 'statue', x: 19, y: 14, w: 1, h: 1, noteLetter: 'A', note: 'Note A Kneeling Statue: First treasure search finds 1 Lunar Charm!' },
        { kind: 'trap_door', x: 24, y: 1, w: 1, h: 1, note: 'Moon-Sigil Chest Room C.' }
      ],
      furniture: [
        { kind: 'Chest', x: 9, y: 1, w: 1, h: 1, noteLetter: 'G', note: 'Note G: Chest is empty.' },
        { kind: 'Weapons Rack', x: 14, y: 1, w: 3, h: 1 },
        { kind: 'Alchemist', x: 18, y: 1, w: 3, h: 2, noteLetter: 'E', note: 'Note E: 1 Lunar Charm + 1 random Alchemy potion.' },
        { kind: 'Sorcerer', x: 21, y: 1, w: 3, h: 2 },
        { kind: 'Bookcase', x: 11, y: 3, w: 1, h: 3 },
        { kind: 'Tomb', x: 21, y: 5, w: 2, h: 3 },
        { kind: 'Bookcase', x: 24, y: 10, w: 1, h: 3 },
        { kind: 'Chest', x: 16, y: 11, w: 1, h: 1 },
        { kind: 'Bookcase', x: 9, y: 13, w: 1, h: 3, noteLetter: 'H', note: 'Note H: Holds 1 random potion + PHOENIX ASH artifact!' },
        { kind: 'Cupboard', x: 18, y: 13, w: 3, h: 1 },
        { kind: 'Fireplace', x: 24, y: 13, w: 1, h: 1 },
        { kind: 'Chest', x: 20, y: 14, w: 1, h: 1 },
        { kind: 'Chest', x: 11, y: 17, w: 1, h: 1 }
      ],
      doors: [
        { x: 16, y: 2, side: 'E' },
        { x: 19, y: 4, side: 'S' },
        { x: 24, y: 4, side: 'S' },
        { x: 9, y: 5, side: 'S' },
        { x: 12, y: 6, side: 'S' },
        { x: 20, y: 8, side: 'S' },
        { x: 23, y: 9, side: 'N', secret: true },
        { x: 19, y: 9, side: 'S' },
        { x: 20, y: 11, side: 'E' },
        { x: 13, y: 11, side: 'S' },
        { x: 19, y: 17, side: 'S' },
        { x: 13, y: 18, side: 'S', ironEntrance: true, note: 'Iron Entrance Door: Enter the desecrated Temple of the Moon!' }
      ],
      traps: [
        { x: 14, y: 4, kind: 'Caltrops' },
        { x: 16, y: 5, kind: 'Spear Trap' },
        { x: 14, y: 10, kind: 'Caltrops' },
        { x: 22, y: 10, kind: 'Caltrops' },
        { x: 11, y: 11, kind: 'Spear Trap' },
        { x: 12, y: 11, kind: 'Caltrops' },
        { x: 22, y: 12, kind: 'Caltrops' },
        { x: 13, y: 13, kind: 'Falling Block' },
        { x: 12, y: 15, kind: 'Falling Block' }
      ],
      monsters: [
        mon('dm7_m1',  'Dread Cultist',  9, 2),
        mon('dm7_m2',  'Dread Cultist', 11, 2),
        mon('dm7_m3',  'Elven Archer',  14, 2),
        mon('dm7_m4',  'Assassin',      16, 2),
        mon('dm7_m5',  'Dread Cultist', 10, 3),
        mon('dm7_m6',  'Gargoyle',      22, 3),
        mon('dm7_m7',  'Elven Warrior', 15, 4),
        mon('dm7_m8',  'Dread Warrior', 18, 6),
        mon('dm7_m9',  'Dread Warrior', 19, 6),
        mon('dm7_m10', 'Elven Warrior', 10, 7),
        mon('dm7_m11', 'Magus Guard',   18, 7),
        mon('dm7_m12', 'Dread Cultist', 14, 8),
        mon('dm7_m13', 'Dread Cultist', 15, 8),
        mon('dm7_m14', 'Assassin',      10, 10),
        mon('dm7_m15', 'Elven Warrior', 12, 10),
        mon('dm7_m16', 'Skeleton',      13, 10),
        mon('dm7_m17', 'Skeleton',      19, 10),
        mon('dm7_m18', 'Skeleton',      15, 11),
        mon('dm7_m19', 'Specter',       17, 11),
        mon('dm7_m20', 'Magus Guard',   22, 11),
        mon('dm7_m21', 'Assassin',      23, 11),
        mon('dm7_m22', 'Dread Cultist', 18, 12),
        mon('dm7_m23', 'Dread Cultist', 19, 12),
        mon('dm7_m24', 'Elven Archer',  23, 13),
        mon('dm7_m25', 'Specter',       10, 15, { specialNote: 'Note H: Moves freely through Mirror Gates once a Hero enters!' }),
        mon('dm7_m26', 'Dread Warrior', 18, 15),
        mon('dm7_m27', 'Magus Guard',   19, 15),
        mon('dm7_m28', 'Dread Warrior', 20, 15),
        mon('dm7_m29', 'Specter',        9, 16, { specialNote: 'Note H: Lesser Realm of Reflection.' }),
        mon('dm7_m30', 'Specter',       11, 16, { specialNote: 'Note H: Lesser Realm of Reflection.' })
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 8: VOICES FROM BEYOND (Pages 28–29)
    // -----------------------------------------------------------------------
    {
      id: 'dm8',
      name: 'DM Quest 8: Voices From Beyond',
      questType: 'group',
      noShopsAfter: true,
      wanderingMonster: 'Dread Warrior',
      intro: '"With Lunar Charms in hand, you return to the underground city. Elethorn\'s civil war rages through the streets above and below, worsened by the Dread magic that emanates from the Mirror Gates and animates the bodies of fallen Dread enemies. Ithraeon informs you that the Dread magic is being pulled from the Realm of Reflection into the Mirror Gates of the royal palace, creating unstable portals between our two realms. This insidious ritual must be stopped. Defeat Zargon\'s forces, save the refugees of the underground city, and find a path to the royal palace before all is lost!"',
      notes: 'REANIMATING DEAD: The first time each non-Zombie monster is killed, roll 1 combat die — on a BLACK SHIELD, replace it immediately with a Zombie!\nWandering Monster: Dread Warrior. Escape via the Wooden Exit Door (25,18)!\n\n• A. Ghostly Hooded Stranger: buys Reputation Tokens for 200g each (disappears after purchase or if attacked).\n• B. Loyal Elethorn Soldier! Choose 1 Elven Mercenary to unlock and place them on the board right away (monsters attack them first if possible). If all room monsters are defeated while they live, they join the Heroes for the rest of this quest!\n• C. After defeating all monsters in the Central Sanctum, the ghostly stranger emerges behind the tomb and gifts the DAWNSHIELD artifact!\n• D. Screaming Rift into Realm of Reflection! Hero opening Door D rolls 1 red die + current MP: 1–4 = 3 Specters emerge & attack; 5–6 = Hero loses 1 MP; 7+ = unharmed! Rift closes.\n• E. Zerese\'s Underground Market — FINAL chance to visit shops before the finale!\n• F. Besieged Escape Door (2 BP, 3 Defend Dice): Monsters are trying to smash through! Defeat all nearby monsters before the door is destroyed to earn +1 Reputation Token!\n• NO SHOPS: Heroes may not visit shops after this quest.',
      blockedRooms: ['R1', 'R4', 'R7', 'R8', 'R10', 'R13', 'R16', 'R18', 'R20', 'R21'],
      rockBlocks: [
        { x: 9, y: 0, w: 1, h: 1 }, { x: 16, y: 0, w: 1, h: 1 },
        { x: 12, y: 1, w: 1, h: 1 }, { x: 13, y: 3, w: 1, h: 1 },
        { x: 0, y: 4, w: 1, h: 1 }, { x: 25, y: 5, w: 1, h: 1 },
        { x: 8, y: 9, w: 1, h: 1 }, { x: 13, y: 15, w: 1, h: 1 },
        { x: 0, y: 17, w: 1, h: 1 }, { x: 12, y: 17, w: 2, h: 1 },
        { x: 24, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['C:0,9', 'C:1,9', 'C:2,9', 'C:3,9', 'C:4,9', 'C:5,9', 'C:6,9', 'C:7,9'],
      startHero: { x: 0, y: 9 },
      specialTiles: [
        { kind: 'hideout', x: 14, y: 13, w: 5, h: 6, note: 'Underground City Hideout: Safe refuge (1×/quest 1d6 split BP/MP heal, Alchemist\'s Bench, safe from hazards).' },
        { kind: 'mirror_gate', x: 15, y: 2, w: 1, h: 1, label: 'MIR', noteLetter: 'D', note: 'Note D Screaming Rift: Opening Hero rolls 1d6 + MP (1–4: 3 Specters; 5–6: −1 MP; 7+: safe).' },
        { kind: 'statue', x: 12, y: 5, w: 1, h: 1 },
        { kind: 'statue', x: 12, y: 13, w: 1, h: 1 },
        { kind: 'stranger', x: 2, y: 12, w: 1, h: 1, label: 'A', noteLetter: 'A', note: 'Note A: Ghostly Hooded Stranger — buys Reputation Tokens for 200g each!' },
        { kind: 'stranger', x: 8, y: 15, w: 1, h: 1, label: 'B', noteLetter: 'B', note: 'Note B: Loyal Elethorn Soldier — unlock 1 Elven Mercenary who fights alongside you!' },
        { kind: 'stranger', x: 23, y: 12, w: 1, h: 1, label: 'E', noteLetter: 'E', note: 'Note E: Zerese — final chance to visit the Underground Market!' }
      ],
      furniture: [
        { kind: 'Sorcerer', x: 18, y: 5, w: 3, h: 2 },
        { kind: 'Bookcase', x: 8, y: 5, w: 1, h: 3 },
        { kind: 'Tomb', x: 10, y: 8, w: 2, h: 3, noteLetter: 'C', note: 'Note C: After clearing the room, the ghostly stranger gifts DAWNSHIELD!' },
        { kind: 'Cupboard', x: 1, y: 10, w: 3, h: 1 },
        { kind: 'Weapons Rack', x: 21, y: 10, w: 3, h: 1 },
        { kind: 'Alchemist', x: 21, y: 11, w: 2, h: 3 },
        { kind: 'Cupboard', x: 1, y: 13, w: 3, h: 1 },
        { kind: 'Table', x: 6, y: 14, w: 2, h: 3 }
      ],
      doors: [
        { x: 8, y: 2, side: 'E' },
        { x: 6, y: 3, side: 'S' },
        { x: 15, y: 5, side: 'S', note: 'Door D (Note D): Triggers Screaming Rift check (1d6 + MP)!' },
        { x: 6, y: 8, side: 'S' },
        { x: 19, y: 8, side: 'S' },
        { x: 0, y: 9, side: 'W', ironEntrance: true, note: 'Iron Entrance Door: Return to Elethorn\'s underground city!' },
        { x: 15, y: 9, side: 'E' },
        { x: 24, y: 11, side: 'E' },
        { x: 7, y: 12, side: 'S' },
        { x: 14, y: 14, side: 'W', secret: true },
        { x: 1, y: 15, side: 'W' },
        { x: 4, y: 16, side: 'E' },
        { x: 24, y: 15, side: 'E', note: 'Door F (Note F): Besieged refugee door (2 BP, 3 Def)! Save it for +1 Reputation Token!' },
        { x: 25, y: 18, side: 'E', woodenExit: true, note: 'Wooden Exit Door: Path to the Royal Palace!' }
      ],
      traps: [
        { x: 9, y: 1, kind: 'Caltrops' },
        { x: 10, y: 2, kind: 'Pit Trap' },
        { x: 9, y: 4, kind: 'Caltrops' },
        { x: 13, y: 8, kind: 'Pit Trap' },
        { x: 25, y: 8, kind: 'Caltrops' },
        { x: 13, y: 10, kind: 'Pit Trap' },
        { x: 7, y: 11, kind: 'Pit Trap' },
        { x: 8, y: 11, kind: 'Caltrops' },
        { x: 3, y: 15, kind: 'Spear Trap' },
        { x: 12, y: 15, kind: 'Pit Trap' },
        { x: 2, y: 16, kind: 'Spear Trap' }
      ],
      monsters: [
        mon('dm8_m1',  'Abomination',  10, 0),
        mon('dm8_m2',  'Abomination',  15, 0),
        mon('dm8_m3',  'Goblin',        6, 1),
        mon('dm8_m4',  'Assassin',     11, 1),
        mon('dm8_m5',  'Abomination',   5, 2),
        mon('dm8_m6',  'Abomination',   7, 2),
        mon('dm8_m7',  'Abomination',   6, 3),
        mon('dm8_m8',  'Elven Archer',  5, 5),
        mon('dm8_m9',  'Assassin',     10, 5),
        mon('dm8_m10', 'Dread Warrior', 6, 6),
        mon('dm8_m11', 'Dread Cultist',17, 6),
        mon('dm8_m12', 'Assassin',     25, 6),
        mon('dm8_m13', 'Magus Guard',   6, 7),
        mon('dm8_m14', 'Dread Cultist',12, 7),
        mon('dm8_m15', 'Goblin',       13, 7),
        mon('dm8_m16', 'Orc',          14, 7),
        mon('dm8_m17', 'Dread Cultist',18, 7),
        mon('dm8_m18', 'Dread Cultist',20, 7),
        mon('dm8_m19', 'Elven Warrior', 7, 8),
        mon('dm8_m20', 'Abomination',  15, 8),
        mon('dm8_m21', 'Abomination',  19, 8),
        mon('dm8_m22', 'Assassin',      7, 10),
        mon('dm8_m23', 'Elven Warrior', 8, 10),
        mon('dm8_m24', 'Abomination',  15, 10),
        mon('dm8_m25', 'Dread Cultist',12, 11),
        mon('dm8_m26', 'Goblin',       13, 11),
        mon('dm8_m27', 'Orc',          14, 11),
        mon('dm8_m28', 'Goblin',        1, 14),
        mon('dm8_m29', 'Orc',           8, 14),
        mon('dm8_m30', 'Magus Guard',  25, 14, { specialNote: 'Note F: Attacking Door F!' }),
        mon('dm8_m31', 'Goblin',        2, 15),
        mon('dm8_m32', 'Orc',          25, 15, { specialNote: 'Note F: Attacking Door F!' }),
        mon('dm8_m33', 'Dread Warrior', 3, 16),
        mon('dm8_m34', 'Orc',           8, 16),
        mon('dm8_m35', 'Assassin',     13, 16),
        mon('dm8_m36', 'Goblin',       25, 16, { specialNote: 'Note F: Attacking Door F!' }),
        mon('dm8_m37', 'Orc',           2, 17),
        mon('dm8_m38', 'Orc',           3, 17),
        mon('dm8_m39', 'Magus Guard',   5, 17),
        mon('dm8_m40', 'Dread Cultist', 8, 17),
        mon('dm8_m41', 'Goblin',       25, 17, { specialNote: 'Note F: Attacking Door F!' }),
        mon('dm8_m42', 'Goblin',       25, 18)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 9: THE ROYAL PALACE AWAITS (Pages 30–31)
    // -----------------------------------------------------------------------
    {
      id: 'dm9',
      name: 'DM Quest 9: The Royal Palace Awaits',
      questType: 'group',
      dreadMoonEmpowered: true,
      noShopsAfter: true,
      noHealAfter: true,
      wanderingMonster: 'Assassin',
      intro: '"The gleaming marble sculptures and manicured gardens of the royal palace starkly contrast with the kingdom ravaged by discord. The Dread Moon rises in the night sky, casting an eerie light over the brutal scenes of civil unrest. Brave Queen Terrellia has attempted to seal off the Mirror Gates to the arcane tower to prevent more Dread magic from pouring into Elethorn, effectively trapping herself in the tower. Heroes, you have precious little time. The treacherous Sir Ragnar patrols the palace grounds with his lieutenants. You must defeat Sir Ragnar and find a way into the tower to save the Queen!"',
      notes: 'DREAD MOON EMPOWERMENT: ALL monsters roll +1 additional Attack Die!\nNO SHOPS & NO AUTO-HEAL AFTER QUEST: Body & Mind Points are NOT automatically restored before Quest 10!\nWandering Monster: Assassin. Heroes start on the Spiral Stairway (R22).\n\n• A. Assassin\'s Stash Chest (14,18): Moving adjacent rewards 250g, 2 Daggers, 1 Caltrops, 1 Smoke Bomb, and 2 Potions of Healing!\n• B. SIR RAGNAR (TRAITOR) — Move 5, Atk 5 (+1 Dread Moon!), Def 5, BP 4*, MP 4 (*First time reduced to 0 BP, stays alive at 1 BP!). Defeating all monsters in Room B brings Ithraeon to arrest Sir Ragnar — he reveals you need LUNARIUM (crafted from Lunar Charms at an Alchemist\'s Bench) to pass through the Mirror Gates!\n• C. Alchemist\'s Bench: As an action, any adjacent Hero transforms 1 Lunar Charm into Lunarium. Each Hero must coat themselves in 1 Lunar Charm\'s worth of Lunarium to pass through the Mirror Gates (10,9)! Quest ends when ALL Heroes pass through!\n• D. Searching for treasure animates the Statue (15,1) into a Gargoyle that attacks immediately!\n• E. Four Palace Rooms (R3, R10, R16, R18): First treasure search in each finds 1 Lunar Charm!',
      blockedRooms: ['R1', 'R2', 'R4', 'R5', 'R7', 'R8', 'R12', 'R13', 'R14', 'R15'],
      rockBlocks: [
        { x: 7, y: 0, w: 1, h: 1 }, { x: 18, y: 0, w: 1, h: 1 },
        { x: 12, y: 2, w: 1, h: 2 }, { x: 13, y: 5, w: 1, h: 1 },
        { x: 6, y: 9, w: 1, h: 1 }, { x: 22, y: 9, w: 1, h: 1 },
        { x: 12, y: 13, w: 1, h: 1 }, { x: 13, y: 15, w: 1, h: 1 },
        { x: 12, y: 17, w: 1, h: 2 }, { x: 15, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['R22'],
      startHero: { x: 7, y: 10 },
      stairs: { x: 7, y: 11, w: 2, h: 2, corner: 'SW' },
      specialTiles: [
        { kind: 'hideout', x: 4, y: 1, w: 5, h: 6, note: 'Palace Courtyard Hideout (blocked unless accessed via secret door at 8,0!).' },
        { kind: 'mirror_gate', x: 10, y: 9, w: 1, h: 1, label: 'MIR', noteLetter: 'B', note: 'Mirror Gates to the Arcane Tower! Each Hero requires 1 Lunar Charm converted to Lunarium at Bench C!' },
        { kind: 'statue', x: 10, y: 8, w: 1, h: 1 },
        { kind: 'statue', x: 15, y: 1, w: 1, h: 1, noteLetter: 'D', note: 'Note D Statue: Animates into a Gargoyle if Room D is searched for treasure!' }
      ],
      furniture: [
        { kind: 'Weapons Rack', x: 17, y: 5, w: 1, h: 3 },
        { kind: 'Fireplace', x: 18, y: 5, w: 1, h: 1 },
        { kind: 'Bookcase', x: 20, y: 5, w: 1, h: 3 },
        { kind: 'Tomb', x: 22, y: 6, w: 3, h: 2 },
        { kind: 'Bookcase', x: 20, y: 10, w: 1, h: 3 },
        { kind: 'Alchemist', x: 23, y: 14, w: 2, h: 3, noteLetter: 'C', note: 'Note C: Convert 1 Lunar Charm → Lunarium (1 action per Hero) to pass through Mirror Gates!' },
        { kind: 'Sorcerer', x: 9, y: 16, w: 3, h: 2 },
        { kind: 'Rack', x: 14, y: 16, w: 3, h: 2 },
        { kind: 'Cupboard', x: 18, y: 17, w: 3, h: 1 },
        { kind: 'Chest', x: 14, y: 18, w: 1, h: 1, noteLetter: 'A', note: 'Note A Assassin\'s Stash: 250g, 2 Daggers, 1 Caltrops, 1 Smoke Bomb, 2 Potions of Healing!' }
      ],
      doors: [
        { x: 8, y: 0, side: 'S', secret: true },
        { x: 10, y: 5, side: 'S' },
        { x: 15, y: 5, side: 'S' },
        { x: 21, y: 8, side: 'S', secret: true },
        { x: 18, y: 8, side: 'S' },
        { x: 8, y: 9, side: 'S' },
        { x: 15, y: 9, side: 'E' },
        { x: 16, y: 12, side: 'E' },
        { x: 14, y: 12, side: 'S' },
        { x: 19, y: 14, side: 'N', secret: true },
        { x: 17, y: 15, side: 'E' },
        { x: 20, y: 15, side: 'E' }
      ],
      traps: [
        { x: 12, y: 0, kind: 'Spear Trap' },
        { x: 14, y: 0, kind: 'Spear Trap' },
        { x: 10, y: 3, kind: 'Pit Trap' },
        { x: 15, y: 4, kind: 'Caltrops' },
        { x: 16, y: 4, kind: 'Spear Trap' },
        { x: 13, y: 7, kind: 'Spear Trap' },
        { x: 20, y: 9, kind: 'Spear Trap' },
        { x: 13, y: 11, kind: 'Spear Trap' }
      ],
      monsters: [
        mon('dm9_m1',  'Assassin',      10, 0),
        mon('dm9_m2',  'Assassin',      16, 0),
        mon('dm9_m3',  'Abomination',   10, 1),
        mon('dm9_m4',  'Abomination',   11, 2),
        mon('dm9_m5',  'Elven Warrior', 16, 2),
        mon('dm9_m6',  'Abomination',    9, 3),
        mon('dm9_m7',  'Assassin',      14, 3),
        mon('dm9_m8',  'Magus Guard',   14, 4),
        mon('dm9_m9',  'Specter',       21, 5),
        mon('dm9_m10', 'Specter',       24, 5),
        mon('dm9_m11', 'Elven Warrior', 18, 6),
        mon('dm9_m12', 'Elven Warrior', 19, 6),
        mon('dm9_m13', 'Magus Guard',   12, 7),
        mon('dm9_m14', 'Dread Warrior', 11, 8, { label: 'Sir Ragnar (Traitor)', isBoss: true, move: 5, atk: 5, def: 5, bp: 4, mp: 4, specialNote: 'Note B BOSS: First time Sir Ragnar hits 0 BP, he survives at 1 BP! (+1 Dread Moon Atk Die = 6 Atk!)' }),
        mon('dm9_m15', 'Orc',           13, 8),
        mon('dm9_m16', 'Specter',       24, 8),
        mon('dm9_m17', 'Assassin',      11, 9),
        mon('dm9_m18', 'Elven Warrior', 13, 9),
        mon('dm9_m19', 'Dread Cultist', 12, 10),
        mon('dm9_m20', 'Goblin',        13, 10),
        mon('dm9_m21', 'Elven Warrior', 18, 10),
        mon('dm9_m22', 'Specter',       12, 11),
        mon('dm9_m23', 'Magus Guard',   18, 12),
        mon('dm9_m24', 'Zombie',        10, 13),
        mon('dm9_m25', 'Skeleton',      16, 13),
        mon('dm9_m26', 'Elven Archer',  19, 13),
        mon('dm9_m27', 'Specter',        9, 14),
        mon('dm9_m28', 'Specter',       11, 14),
        mon('dm9_m29', 'Goblin',        15, 14),
        mon('dm9_m30', 'Specter',       22, 14),
        mon('dm9_m31', 'Dread Cultist',  9, 15),
        mon('dm9_m32', 'Dread Cultist', 10, 15),
        mon('dm9_m33', 'Dread Cultist', 11, 15),
        mon('dm9_m34', 'Orc',           14, 15),
        mon('dm9_m35', 'Dread Cultist', 15, 15),
        mon('dm9_m36', 'Mummy',         21, 15),
        mon('dm9_m37', 'Dread Cultist', 22, 15),
        mon('dm9_m38', 'Dread Cultist', 23, 17)
      ]
    },

    // -----------------------------------------------------------------------
    // QUEST 10: UNDER THE DREAD MOON (Pages 32–33 — GRAND FINALE!)
    // -----------------------------------------------------------------------
    {
      id: 'dm10',
      name: 'DM Quest 10: Under the Dread Moon',
      questType: 'group',
      dreadMoonEmpowered: true,
      wanderingMonster: '2 Specters',
      intro: '"You exit the Mirror Gates and find yourselves at the top of the arcane tower, surrounded by a swirling network of esoteric energies. Dread incantations have been etched into the stone floor, designed to funnel Dread magic into Elethorn from the Realm of Reflection. The foundation of the tower shudders as the barrier between worlds strains against the onslaught of Dread magic. The Queen is somewhere in this dark place, and the runes of Loretome inform me she is in grave danger. Time is running out to stop the ritual that threatens to destroy not only Elethorn and its people, but all of reality!"',
      notes: 'GRAND FINALE — DREAD MOON EMPOWERMENT: ALL monsters roll +1 additional Attack Die!\nHeroes start in the Mirror Gates room (R16). Defeat the real MAGRIAN, THE DREAD WRAITH to rescue Queen Terrellia and WIN THE CAMPAIGN!\nWandering Monsters: 2 Specters.\n\n• A. Flickering projection of Mentor cries "Rescue the Queen!" before vanishing.\n• B. First treasure search finds 2 random Alchemy potions on the Alchemist\'s Bench.\n• C. Queen Terrellia is trapped in the ARCANE PRISON! While in Room C, Magrian heals +1 BP each turn by draining the Queen (free action!).\n• D. First treasure search finds 1,989 gold coins (a nod to 1989 HeroQuest!) and 3 random Alchemy potions!\n• MAGRIAN, THE DREAD WRAITH (Move 9, Atk 6 [+1 Dread Moon = 7!], Def 4, BP 5, MP 5, ETHEREAL, Large 2-sq): Casts Dreadlights, Channel Dread, Fear, and Summon Specters (1× each).\n  - FIRST ENCOUNTER (Room C or D): Mirror Image — shatters into shards when defeated!\n  - SECOND ENCOUNTER (remaining room): True Magrian! Zargon gains 4 one-use free reactions: TERROR (untargetable for 1 Hero\'s turn), CONSUME MAGIC (cancel Hero spell & heal +2 BP), REFLECTION (redirect damage to visible Hero), SHIFT REALITY (cast an extra Dread spell at start of Zargon\'s turn)!',
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R6', 'R7', 'R8', 'R10', 'R14', 'R17', 'R19'],
      rockBlocks: [
        { x: 12, y: 1, w: 2, h: 1 }, { x: 9, y: 8, w: 1, h: 1 },
        { x: 16, y: 8, w: 1, h: 1 }, { x: 17, y: 9, w: 1, h: 1 },
        { x: 1, y: 9, w: 1, h: 1 }, { x: 23, y: 9, w: 1, h: 1 },
        { x: 12, y: 13, w: 2, h: 1 }, { x: 8, y: 18, w: 1, h: 1 }
      ],
      initialRevealed: ['R16'],
      startHero: { x: 10, y: 15 },
      specialTiles: [
        { kind: 'mirror_gate', x: 10, y: 13, w: 1, h: 1, label: 'MIR', note: 'Mirror Gates Arrival: Heroes emerge here at the top of the Arcane Tower!' },
        { kind: 'statue', x: 9, y: 13, w: 1, h: 1 },
        { kind: 'statue', x: 11, y: 13, w: 1, h: 1 },
        { kind: 'arcane_prison', x: 14, y: 7, w: 2, h: 3, noteLetter: 'C', note: 'Note C Arcane Prison: Holds Queen Terrellia! Magrian heals +1 BP/turn while in Room C.' }
      ],
      furniture: [
        { kind: 'Alchemist', x: 5, y: 4, w: 2, h: 3, noteLetter: 'B', note: 'Note B: 2 random Alchemy potions on the bench!' },
        { kind: 'Cupboard', x: 18, y: 5, w: 3, h: 1 },
        { kind: 'Bookcase', x: 17, y: 10, w: 1, h: 3 },
        { kind: 'Table', x: 22, y: 14, w: 3, h: 2 },
        { kind: 'Bookcase', x: 8, y: 15, w: 1, h: 3 },
        { kind: 'Chest', x: 5, y: 17, w: 1, h: 1, noteLetter: 'D', note: 'Note D: 1,989 gold coins and 3 random Alchemy potions!' }
      ],
      doors: [
        { x: 8, y: 6, side: 'E' },
        { x: 16, y: 6, side: 'E' },
        { x: 7, y: 8, side: 'S' },
        { x: 19, y: 8, side: 'S' },
        { x: 3, y: 10, side: 'N', secret: true },
        { x: 4, y: 11, side: 'E' },
        { x: 13, y: 11, side: 'S' },
        { x: 6, y: 12, side: 'S' },
        { x: 20, y: 16, side: 'E' },
        { x: 10, y: 17, side: 'S' }
      ],
      traps: [
        { x: 12, y: 5, kind: 'Falling Block' },
        { x: 8, y: 5, kind: 'Spear Trap' },
        { x: 8, y: 6, kind: 'Caltrops' },
        { x: 1, y: 11, kind: 'Falling Block' },
        { x: 3, y: 12, kind: 'Falling Block' },
        { x: 20, y: 12, kind: 'Caltrops' },
        { x: 12, y: 17, kind: 'Falling Block' }
      ],
      monsters: [
        mon('dm10_m1',    'Specter',      13, 2),
        mon('dm10_m2',    'Specter',      12, 3),
        mon('dm10_m3',    'Specter',      13, 4),
        mon('dm10_m4',    'Assassin',      7, 4),
        mon('dm10_m5',    'Dread Warrior', 7, 6),
        mon('dm10_m6',    'Specter',      20, 6),
        mon('dm10_m7',    'Specter',       7, 7),
        mon('dm10_m8',    'Dread Warrior',18, 7),
        mon('dm10_m9',    'Magus Guard',  19, 7),
        mon('dm10_m10',   'Dread Cultist', 6, 8),
        mon('dm10_m11',   'Specter',       7, 8),
        mon('dm10_boss1', 'Dread Wraith', 12, 8, { label: 'Magrian (Room C)', isBoss: true, w: 2, h: 1, specialNote: 'FINAL BOSS (Note C): First encountered Magrian (C or D) is a Mirror Image! Second is True Magrian (+4 free reactions!). Heals +1 BP/turn in Room C.' }),
        mon('dm10_m12',   'Specter',      17, 8),
        mon('dm10_m13',   'Dread Cultist',19, 10),
        mon('dm10_m14',   'Specter',      18, 11),
        mon('dm10_m15',   'Assassin',     19, 11),
        mon('dm10_m16',   'Specter',      20, 11),
        mon('dm10_m17',   'Skeleton',     19, 12),
        mon('dm10_m18',   'Gargoyle',      2, 13),
        mon('dm10_m19',   'Specter',      13, 14),
        mon('dm10_m20',   'Specter',      18, 14),
        mon('dm10_m21',   'Dread Cultist',20, 14),
        mon('dm10_m22',   'Specter',      21, 14),
        mon('dm10_m23',   'Specter',      12, 15),
        mon('dm10_m24',   'Elven Warrior',19, 16),
        mon('dm10_m25',   'Specter',      24, 16),
        mon('dm10_boss2', 'Dread Wraith',  6, 17, { label: 'Magrian (Room D)', isBoss: true, w: 2, h: 1, specialNote: 'FINAL BOSS (Note D): First encountered Magrian (C or D) is a Mirror Image! Second is True Magrian (+4 free reactions: Terror, Consume Magic, Reflection, Shift Reality)!' }),
        mon('dm10_m26',   'Specter',      18, 17),
        mon('dm10_m27',   'Specter',      21, 17),
        mon('dm10_m28',   'Zombie',       22, 17),
        mon('dm10_m29',   'Dread Cultist',24, 17)
      ]
    }
  ];

  // Register Rise of the Dread Moon with the modular expansion registry
  global.HQ_EXPANSIONS.register({
    id: 'dread_moon',
    name: 'Rise of the Dread Moon',
    shortName: 'Dread Moon',
    icon: '🌙',
    subtitle: '10 Official Quests • Ready',
    description: '10 official quests in the besieged Elven kingdom of Elethorn! Features Disguises, City Plazas, Underground Market & Alchemy, Ethereal Specters, Reputation Tokens, Lunar Charms, Elven Mercenaries, and Magrian the Dread Wraith.',
    theme: { accent: '#c086ff', bg: '#160f20' },
    mentorIntro: 'The Night of the Dread Moon approaches—an astrological event occurring once every thousand years that empowers Dread magic across Elethorn! Infiltrate the besieged elven kingdom, ally with the Cadre of the Raven\'s Veil, apprehend the traitor Sir Ragnar, and shatter Magrian\'s ritual before Queen Terrellia and all of reality fall into the Realm of Reflection!',
    conclusion: 'Rejoice, Heroes! You have rescued Queen Terrellia, exiled Magrian to the Realm of Reflection, and sealed the corrupted Mirror Gates forever. Sir Ragnar has been apprehended by the Order of the Guardian Knights to answer for his treachery, and the bloated Dread Moon wanes as dawn breaks over Elethorn!',
    rules: DREAD_MOON_RULES,
    dreadSpells: DREAD_MOON_SPELLS,
    monsters: DREAD_MOON_MONSTERS,
    monsterArt: DREAD_MOON_ART,
    items: DREAD_MOON_ITEMS,
    treasureCards: DREAD_MOON_TREASURE_CARDS,
    quests: DREAD_MOON_QUESTS
  });
})(window);
