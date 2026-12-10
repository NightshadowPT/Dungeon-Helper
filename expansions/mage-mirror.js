/**
 * NightShadow's Dungeon Helper — The Mage of the Mirror Expansion Module
 * Official Hasbro / Avalon Hill HeroQuest Elf Quest Pack (F7539)
 *
 * Includes:
 *  - 6 new monster/boss profiles (Ogre, Giant Wolf, Werewolf, Archmage Sinestra,
 *    High Alchemist, Tormuk the Necromancer) + Elven Warrior & Elven Archer stats
 *  - Custom dark-fantasy 640x480 WebP portraits in expansions/assets/mage-mirror/
 *  - All 7 Official Artifacts (Ancient Staff, Bone Wand, Elven Boots, Elven Bow of
 *    Vindication, Elven Bracers, Sky Orb, Treasure Without Doom Scroll), Elven Chain Mail,
 *    Alchemist's Shop Potions, Wolfsbane Potion, Bag of Heroic Brew, Brass Key, Lunarium Flask
 *  - 4 Additional Treasure Cards + 8 Elven Spells & 8 Dread Spells Reference + Expansion Rules
 *  - All 10 official quests (mm1–mm10) transcribed square-by-square from the official manual:
 *      Quests 1–3: Elf Solo Quests
 *      Quests 4–8: Group Quests (including Quest 7 Werewolves & Quest 8 Quicksand)
 *      Quests 9–10: Linked Double Quest (Silvermane's Lair ↔ Realm of Reflection)
 */
(function (global) {
  'use strict';

  if (!global.HQ_EXPANSIONS) return;

  function mon(id, type, x, y, extra) {
    return extra ? { id, type, x, y, ...extra } : { id, type, x, y };
  }

  const MAGE_MIRROR_MONSTERS = {
    'Ogre': {
      code: 'Og', bp: 5, atk: 6, def: 4, move: 4, mp: 2,
      sfx: 'monster_growl', color: '#6b4728',
      desc: 'Hulking Mage of the Mirror dungeon Ogre brute! Strikes with a devastating 6 Attack Dice and shrugs off blows with 4 Defend Dice and 5 Body Points.'
    },
    'Giant Wolf': {
      code: 'GW', bp: 5, atk: 6, def: 3, move: 9, mp: 1,
      sfx: 'monster_growl', color: '#454e59', large: true,
      desc: 'Colossal 2-square lupine hunter! Lightning-fast (Move 9) and attacks with 6 Attack Dice against any adjacent square (including diagonally).'
    },
    'Werewolf': {
      code: 'WW', bp: 5, atk: 6, def: 3, move: 9, mp: 1,
      sfx: 'monster_growl', color: '#5c2334', large: true,
      desc: 'Accursed Quest 7 lycanthrope (2-square large monster, 6 Atk, Move 9)! Any Hero injured by a Werewolf is cursed: roll 2 red dice each turn — on 10–12 they transform into a Wolf under Zargon\'s control (dropping possessions in a Weapon Pack) until cured by Wolfsbane or Superior Restoration!'
    },
    'Archmage Sinestra': {
      code: 'Si', bp: 4, atk: 4, def: 4, move: 8, mp: 9,
      sfx: 'zargon_laugh', color: '#5c1f6e', isBoss: true,
      spells: 'Dispel, Firestorm, Mind Blast, Mirror Magic, Reanimation, Restore Dread, Summon Wolves, Werewolf\'s Curse',
      desc: 'Evil sister of Queen Terrellia and mistress of the Realm of Reflection! Commands 8 Dread Spells and 9 Mind Points from her Inner Sanctum. Vulnerable to the sacred Elven Bow of Vindication!'
    },
    'High Alchemist': {
      code: 'HA', bp: 4, atk: 3, def: 3, move: 8, mp: 4,
      sfx: 'magic_spell', color: '#1f5e56', isBoss: true,
      spells: 'Mind Blast, Restore Dread, Summon Wolves, Werewolf\'s Curse',
      desc: 'Sinestra\'s sinister Master Alchemist guarding the only known supply of silver Lunarium. Commands 4 potent Dread Spells.'
    },
    'Tormuk': {
      code: 'To', bp: 6, atk: 4, def: 4, move: 8, mp: 6,
      sfx: 'zargon_laugh', color: '#6b1824', isBoss: true,
      spells: 'Command, Mirror Magic, Mind Blast, Reanimation, Summon Wolves, Werewolf\'s Curse',
      desc: 'Cruel Dread Necromancer holding two of Queen Terrellia\'s royal Elven Archers under a mind-control spell. Wields 6 Dread Spells and 6 Body Points.'
    }
  };

  const MAGE_MIRROR_ART = {
    'Ogre':              'expansions/assets/mage-mirror/ogre.webp',
    'Giant Wolf':        'expansions/assets/mage-mirror/giant_wolf.webp',
    'Werewolf':          'expansions/assets/mage-mirror/werewolf.webp',
    'Archmage Sinestra': 'expansions/assets/mage-mirror/sinestra.webp',
    'High Alchemist':    'expansions/assets/mage-mirror/high_alchemist.webp',
    'Tormuk':            'expansions/assets/mage-mirror/tormuk.webp'
  };

  const MAGE_MIRROR_ITEMS = [
    // Alchemist's Shop Potions (Page 2)
    {
      id: 'potion_recall_elf', name: 'Potion of Recall', icon: '🧪',
      category: 'potion', source: "Alchemist's Shop (Mage of the Mirror)", cost: 400, consumable: true,
      allowedHeroes: ['elf'], effect: 'utility',
      modSummary: 'Elf Only • Regain 1 Cast Spell',
      desc: 'An Elf who drinks this greenish mixture regains 1 spell that was cast earlier during the current quest.'
    },
    {
      id: 'potion_vision_elf', name: 'Potion of Vision', icon: '👁️',
      category: 'potion', source: "Alchemist's Shop (Mage of the Mirror)", cost: 500, consumable: true,
      allowedHeroes: ['elf'], effect: 'utility',
      modSummary: 'Elf Only • See Secret Doors & Gold Traps',
      desc: 'Enables the Elf to see all secret doors and regular (gold-coded) traps within their line of sight until they suffer at least 1 Body Point of damage.'
    },
    {
      id: 'potion_speed_elf', name: 'Potion of Speed', icon: '⚡',
      category: 'potion', source: "Alchemist's Shop (Mage of the Mirror)", cost: 500, consumable: true,
      allowedHeroes: ['elf'], effect: 'utility',
      modSummary: 'Elf Only • Move 12 + 2 Attacks/Turn',
      desc: 'Allows the Elf to move up to 12 squares per turn instead of rolling red dice AND make 2 attacks per turn until they suffer at least 1 Body Point of damage.'
    },
    {
      id: 'potion_superior_restoration', name: 'Potion of Superior Restoration', icon: '✨',
      category: 'potion', source: "Alchemist's Shop (Mage of the Mirror)", cost: 800, consumable: true,
      effect: 'heal_full',
      modSummary: 'Full BP & MP Restore + Cure Werewolf',
      desc: 'Restores any Hero\'s Body Points and Mind Points back to their starting quest levels. Also cures a Hero who has been cursed into a Werewolf!'
    },
    {
      id: 'wolfsbane_potion', name: 'Wolfsbane Potion', icon: '🌿',
      category: 'potion', source: 'Mage of the Mirror Quest Loot', cost: 0, consumable: true,
      effect: 'utility',
      modSummary: 'Cures Werewolf Transformation Curse',
      desc: 'Bitter herbal draft that permanently cures a Hero afflicted by a Werewolf\'s bite or Werewolf\'s Curse Dread Spell.'
    },
    {
      id: 'bag_of_heroic_brew', name: 'Bag of Heroic Brew', icon: '🍺',
      category: 'potion', source: 'Mage of the Mirror (Quest 8)', cost: 0, consumable: true,
      effect: 'utility',
      modSummary: '2 Attacks on Next Turn',
      desc: 'Found in Quest 8 (The Gathering Storm). Drink before attacking to make two attacks on your turn.'
    },
    // Official Mage of the Mirror Artifacts & Quest Equipment (Page 11 & Page 35)
    {
      id: 'elven_chain_mail', name: 'Elven Chain Mail', icon: '🛡️',
      category: 'armor', slot: 'body', source: 'Mage of the Mirror (Quest 1 Reward)', cost: 0,
      allowedHeroes: ['elf'], defBonus: 2,
      modSummary: 'Elf Only • +2 Defend Dice (Stacks w/ Helmet & Shield)',
      desc: 'Queen Terrellia\'s magical reward for returning the Sovereign Sword. Grants the Elf +2 extra Defend Dice (no movement penalty) and may be combined with a Helmet and Shield.'
    },
    {
      id: 'elven_bracers', name: 'Elven Bracers', icon: '✨',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 1)', cost: 0,
      allowedHeroes: ['elf'], bpBonus: 2, mpBonus: 1,
      modSummary: 'Elf Only • +2 Max BP, +1 Max MP',
      desc: 'Glowing metallic wrist bands that enhance the Elf\'s physical and mental prowess, adding +2 extra Body Points and +1 extra Mind Point to the Elf\'s total.'
    },
    {
      id: 'elven_boots', name: 'Elven Boots', icon: '🥾',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 5)', cost: 0,
      allowedHeroes: ['elf'],
      modSummary: 'Elf Only • Roll 3 Red Dice for Movement',
      desc: 'Grants the Elf an extra red movement die (roll 3 red dice either before or after taking an action). The boots wear out if the Elf rolls identical numbers on all 3 dice.'
    },
    {
      id: 'ancient_staff', name: 'Ancient Staff', icon: '🪄',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 6)', cost: 0,
      allowedHeroes: ['elf'],
      modSummary: 'Elf Only • Reflect Monster Spell (5 Uses)',
      desc: 'Enables the Elf to reflect any monster\'s spell back at the spellcaster. The caster and all other monsters in the same room suffer full effects while Heroes are immune. Works 5 times.'
    },
    {
      id: 'sky_orb', name: 'Sky Orb', icon: '🔮',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 7)', cost: 0,
      modSummary: 'Absorbs up to 4 Mind Points of Damage',
      desc: 'Mystical crystal orb with 4 Sky Orb tokens. Whenever the carrier would lose 1 Mind Point, discard 1 token instead to negate the Mind Point damage. Useless once all 4 tokens are spent.'
    },
    {
      id: 'bone_wand', name: 'Bone Wand', icon: '🦴',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 8)', cost: 0,
      modSummary: '1×/Quest • Control All Skeletons in 1 Room',
      desc: 'Enables any Hero to take control of all Skeletons in one room for one turn, moving them and making them attack each other or other monsters in the room. Works once per quest.'
    },
    {
      id: 'elven_bow_of_vindication', name: 'Elven Bow of Vindication', icon: '🏹',
      category: 'artifact', source: 'Mage of the Mirror Artifact (Quest 10)', cost: 0,
      allowedHeroes: ['elf'], atkDice: 4, ranged: true,
      modSummary: 'Elf Only • 4 Instant-Kill Arrows (Black Shield Saves)',
      desc: 'Sacred elven bow with 4 arrows. Each arrow instantly kills any one monster in line of sight unless the monster rolls a Black Shield on 1 combat die! Returned to Queen Terrellia after Quest 10.'
    },
    {
      id: 'scroll_treasure_without_doom', name: 'Spell Scroll: Treasure Without Doom', icon: '📜',
      category: 'potion', source: 'Mage of the Mirror Artifact Scroll', cost: 0, consumable: true,
      effect: 'utility',
      modSummary: 'Safe Treasure Draw OR Disarm & Open 1 Chest',
      desc: 'Usable by any Hero (1 use). Draw from the Treasure Deck ignoring Wandering Monsters & Hazards until drawing gold/potion/gems/jewels — OR safely disarm and open one trapped chest!'
    },
    {
      id: 'brass_key', name: 'Brass Key', icon: '🔑',
      category: 'artifact', source: 'Mage of the Mirror Quest Item', cost: 0,
      modSummary: 'Unlocks Locked Iron Portcullises',
      desc: 'Heavy ornate brass key used to raise locked iron Portcullises in Quests 4, 5, 7, and 10.'
    },
    {
      id: 'lunarium_flask', name: 'Lunarium Flask', icon: '⚗️',
      category: 'artifact', source: 'Mage of the Mirror Quest Item (Quest 5)', cost: 0,
      modSummary: 'Opens Mirrors to Realm of Reflection',
      desc: 'Glittering silver liquid identified by the Royal Prospector. Rub on Sinestra\'s Mirrors in Quests 9 & 10 to enter the Realm of Reflection and claim the Elven Bow of Vindication.'
    }
  ];

  const MAGE_MIRROR_TREASURE_CARDS = [
    {
      id: 'mm_tc_wolfsbane', name: 'Wolfsbane Potion', kind: 'potion',
      itemId: 'wolfsbane_potion',
      desc: 'You discover a vial of pungent silver-leaf Wolfsbane! Drink at any time to cure the Werewolf curse.'
    },
    {
      id: 'mm_tc_rejuvenation', name: 'Potion of Rejuvenation', kind: 'potion',
      desc: 'You find a glowing elven cordial! Drink to restore up to 1d6 lost Body Points (or split between Body and Mind Points).'
    },
    {
      id: 'mm_tc_magical_trap', name: 'Magical Mirror Hazard', kind: 'hazard',
      desc: 'A shard of cursed mirror flashes with Dread energy! Roll 1 combat die — on a Skull, lose 1 Mind Point and end your turn.'
    },
    {
      id: 'mm_tc_elven_gold', name: 'Elven Silver Coins (50g)', kind: 'gold', gold: 50,
      desc: 'A velvet pouch stamped with Queen Terrellia\'s crest holds 50 gold coins worth of elven silver!'
    }
  ];

  const MAGE_MIRROR_SPELLS = [
    // Mage of the Mirror Dread Spells (Zargon / Sinestra / Tormuk / High Alchemist)
    { name: 'Dispel (Dread)', desc: 'Cancels any one spell currently in effect on the gameboard.' },
    { name: 'Firestorm (Dread)', desc: 'Engulfs every Hero in the caster\'s room in flames (3 Attack Dice each; Heroes defend normally).' },
    { name: 'Mind Blast (Dread)', desc: 'Psychic strike! Target Hero rolls 1 combat die per Mind Point (or loses 1 Mind Point; check card) — drops Hero toward 0 MP Shock!' },
    { name: 'Mirror Magic (Dread)', desc: 'Reflects the next spell cast at the Dread Sorcerer back onto the Hero who cast it!' },
    { name: 'Reanimation (Dread)', desc: 'Raises defeated Skeletons, Zombies, or Mummies in the room back to unlife!' },
    { name: 'Restore Dread (Dread)', desc: 'Restores all lost Body Points to the Dread Sorcerer (or another monster in line of sight).' },
    { name: 'Summon Wolves (Dread)', desc: 'Summons 2 Giant Wolves on adjacent open squares to attack on Zargon\'s turn!' },
    { name: "Werewolf's Curse (Dread)", desc: 'Curses target Hero! Roll 2 red dice at start of every turn: 10–12 transforms Hero into a Giant Wolf under Zargon\'s control (dropping Weapon Pack) until cured!' },
    // Updated Elven Spell Group (Elf chooses 3 of 8 per quest!)
    { name: 'Disappear (Elf)', desc: 'Target Hero becomes invisible — may move past monsters unseen and cannot be attacked until they attack or cast a spell.' },
    { name: 'Double Image (Elf)', desc: 'Creates an illusory double of the Elf; attackers roll 1 red die (1–3 hits illusion for 0 damage!).' },
    { name: 'Flashback (Elf)', desc: 'Allows the Elf to immediately replay their entire turn from the start (undoing bad rolls or traps)!' },
    { name: 'Hypnotic Blaze (Elf)', desc: 'Mesmerizes all monsters in the room unless they roll a 6 on 1 red die per Mind Point; stunned foes miss their turn!' },
    { name: 'Slow (Elf)', desc: 'Halves target monster\'s Movement and reduces its Attack and Defend dice by 1.' },
    { name: 'Timestop (Elf)', desc: 'Freezes time! The Elf immediately takes an extra full turn right after this one.' },
    { name: 'Twist Wood (Elf)', desc: 'Warps a wooden weapon (e.g., an Elven Archer\'s bow drops to 1 Atk die!) or staff, rendering it useless.' },
    { name: 'Water of Healing (Elf)', desc: 'Restores up to 4 lost Body Points to any Hero in line of sight.' }
  ];

  const MAGE_MIRROR_RULES = [
    {
      title: 'Elf Solo Quests (1–3) & Double Quest (9–10)',
      text: 'Quests 1–3 are Solo Trials for the Elf alone (no Mercenaries). Quests 4–8 are Group Quests (Mercenaries allowed). Quests 9 & 10 are a linked Double Quest: Heroes cross between Silvermane\'s Lair and the Realm of Reflection WITHOUT restoring Body or Mind Points!'
    },
    {
      title: 'Updated Elven Spell System',
      text: 'After the Wizard chooses their first spell group, the Elf may choose the 8-card Elven Spell group (picking 3 of the 8 Elven Spells per quest) instead of a standard elemental group.'
    },
    {
      title: 'Iron Portcullises & Brass Key',
      text: 'Massive iron gates block line of sight until raised. Some open via traps, others require the Brass Key (or brute force in Quest 10: roll 2 red dice strictly less than current Body Points!).'
    },
    {
      title: 'Trap Doors (Dangerous Tunnels)',
      text: 'Linked Trap Doors instantly move any Hero or monster to the paired Trap Door and end their turn. Heroes must roll 1 combat die when crossing — on a Skull, lose 1 Body Point!'
    },
    {
      title: 'Long Pit Traps (2 Squares)',
      text: 'Jumping the short side works like a normal pit. Jumping the long way requires ≥3 Move left and 1 combat die: Black Shield clears it (3 Move); any other result falls in for 2 BP damage (roll 5–6 on 1d6 on a later turn to climb out; -1 Atk/Def inside).'
    },
    {
      title: 'Werewolf Curse (Quest 7 & Dread Spell)',
      text: 'Injured by a Quest 7 Werewolf or struck by Werewolf\'s Curse? Roll 2 red dice at the start of every turn: 2–9 stays Hero; 10–12 transforms into a Wolf under Zargon\'s control for 1 turn (all gear drops as a Weapon Pack) until cured by Wolfsbane or Superior Restoration!'
    },
    {
      title: 'Elven Riches & Mind Point Shock',
      text: 'Any unmarked Treasure Chest awards 200 gold coins on first search. At 0 Mind Points a Hero goes into Shock (1 Red Die Move, 1 Attack Die, 2 Defend Dice; armor/weapons do not boost dice).'
    },
    {
      title: 'Elven Archers & Large Monsters',
      text: 'Elven Archers roll 4 Attack Dice at range (non-adjacent) but only 1 Attack Die when adjacent (or if bow is warped by Twist Wood). 2-square Giant Wolves/Werewolves attack any surrounding square (including diagonally).'
    }
  ];

  const MENTOR_INTRO = "Ah, you're here at last, my elven friend. Our time together must be brief, for your skills are needed urgently. Princess Millandriell, who is but a child, has been kidnapped! Queen Terrellia received a ransom note from her evil sister, the archmage Sinestra, demanding the Queen abdicate the throne. I have chosen you to lead the rescue party — but first you must survive three solo trials to prove your worth. Once you succeed, your companions will rejoin you to infiltrate Sinestra's stronghold, cross into the Realm of Reflection, and rescue the princess!";

  const CONCLUSION = "Fearless heroes, a great celebration is about to be held in your honor! Queen Terrellia wishes to thank you for rescuing Princess Millandriell from a horrible fate. Your names have been written in the ancient Book of Elven Heroes, and in gratitude for returning the sacred Elven Bow of Vindication, the Queen bestows an ancient chest holding 2,000 gold coins to divide among you!";

  const QUESTS = [
    // =========================================================================
    // QUEST 1 — SOLO QUEST (ELF): THE SOVEREIGN SWORD RETURNS (Pages 14–15)
    // =========================================================================
    {
      id: 'mm1',
      questNumber: 1,
      questType: 'solo',
      soloHero: 'elf',
      name: 'MM Quest 1: The Sovereign Sword Returns',
      wanderingMonster: 'Mummy',
      startHero: { x: 0, y: 0 },
      initialRevealed: ['COR_N', 'COR_W'],
      intro: "As a test of your abilities, Queen Terrellia wants you to retrieve a family heirloom that was recently stolen. No ordinary heirloom, this is the legendary sword known as the Sovereign Sword. The sword was stolen by agents of Zargon and taken to a small fortress along the southern border of the Realm. The iron door is the only way in or out of the fortress. Once you have found the Sovereign Sword, leave through the iron door and bring the sword to Queen Terrellia.",
      notes: "SOLO QUEST FOR THE ELF! (No Mercenaries.)\n\n• NOTE A (Trap Doors): Linked by a dangerous tunnel (Central Sanctum (10,11) ↔ South Corridor (12,16)). Landing on one immediately moves to the other and ends turn; Elf rolls 1 combat die — Skull = -1 BP!\n• NOTE B (R16 Bookcase): First treasure search finds an Elixir of Life hidden in the bookcase!\n• NOTE C (Rooms C/R7 & R8): Monsters in R7 & R8 are IMMOBILE and unaffected by the Elf's actions until Chest D's trap is triggered!\n• NOTE D (R6 Chest & Tomb): Chest (16,1) is TRAPPED! Searching before disarming activates all monsters in Room C (R7/R8) on Zargon's next turn. After disarming (or defeating Room C), the Tomb holds the SOVEREIGN SWORD — return to the Iron Door at (0,0)!\n• NOTE E (R3 Chest): First treasure search discovers the ELVEN BRACERS (+2 BP, +1 MP for Elf)!\n• QUEST REWARD: Queen Terrellia awards ELVEN CHAIN MAIL (+2 Defend Dice for Elf, stacks with Helmet & Shield)!",
      blockedRooms: ['R4', 'R9', 'R10', 'R12', 'R13', 'R22', 'R14', 'R15', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [0,10],[0,11],[0,12],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18],
        [14,18],[15,18],[16,18],[17,18],[18,18],[19,18],[20,18],[21,18],[22,18],[23,18],[24,18],[25,18],
        [25,11],[25,12],[25,13],[25,14],[25,15],[25,16],[25,17]
      ],
      rockBlocks: [
        { x: 14, y: 0,  w: 1, h: 1 },
        { x: 25, y: 1,  w: 1, h: 1 },
        { x: 0,  y: 9,  w: 1, h: 1 },
        { x: 25, y: 10, w: 1, h: 1 },
        { x: 12, y: 15, w: 2, h: 1 },
        { x: 12, y: 18, w: 2, h: 1 }
      ],
      doors: [
        { x: 0,  y: 0,  side: 'W', ironEntrance: true, note: 'Iron Entrance & Exit Door — return here with the Sovereign Sword!' },
        { x: 1,  y: 2,  side: 'W' },
        { x: 5,  y: 2,  side: 'W' },
        { x: 8,  y: 3,  side: 'E', secret: true },
        { x: 6,  y: 4,  side: 'N', secret: true },
        { x: 15, y: 1,  side: 'N' },
        { x: 17, y: 3,  side: 'W', secret: true },
        { x: 21, y: 1,  side: 'W' },
        { x: 24, y: 3,  side: 'E' },
        { x: 15, y: 7,  side: 'E' },
        { x: 11, y: 17, side: 'E' },
        { x: 14, y: 17, side: 'W' }
      ],
      traps: [
        { x: 23, y: 9,  kind: 'Wandering Monster Trap', note: 'Ambushes the Elf with 1 Mummy!' },
        { x: 12, y: 10, kind: 'Falling Block' },
        { x: 12, y: 11, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Fireplace',        x: 9,  y: 1,  w: 3, h: 1 },
        { kind: 'Throne',           x: 10, y: 5,  w: 1, h: 1 },
        { kind: 'Chest',            x: 11, y: 5,  w: 1, h: 1, noteLetter: 'E', itemId: 'elven_bracers', note: 'Note E: Contains the Elven Bracers (+2 BP, +1 MP for Elf)!' },
        { kind: 'Chest',            x: 16, y: 1,  w: 1, h: 1, noteLetter: 'D', trapped: true, note: 'Note D: Trapped Chest! Searching before disarming awakens all monsters in Room C!' },
        { kind: 'Tomb',             x: 14, y: 3,  w: 2, h: 3, noteLetter: 'D', note: 'Note D: Holds the legendary Sovereign Sword! Claim it and return to the Iron Door.' },
        { kind: "Sorcerer's Table", x: 6,  y: 7,  w: 3, h: 2 },
        { kind: 'Bookcase',         x: 10, y: 8,  w: 3, h: 1 },
        { kind: 'Bookcase',         x: 9,  y: 13, w: 3, h: 1 },
        { kind: 'Bookcase',         x: 9,  y: 15, w: 1, h: 3, noteLetter: 'B', itemId: 'elixir_of_life', note: 'Note B: Hidden Elixir of Life inside the bookcase!' },
        { kind: 'Table',            x: 15, y: 14, w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'trap_door', x: 10, y: 11, w: 1, h: 1, pairId: 'A', label: 'A', note: 'Note A: Dangerous Trap Door linked to (12,16). Roll 1 combat die: Skull = -1 BP, turn ends.' },
        { kind: 'trap_door', x: 12, y: 16, w: 1, h: 1, pairId: 'A', label: 'A', note: 'Note A: Dangerous Trap Door linked to (10,11). Roll 1 combat die: Skull = -1 BP, turn ends.' }
      ],
      monsters: [
        mon('mm1_g1', 'Goblin',   2,  1),
        mon('mm1_g2', 'Goblin',   3,  2),
        mon('mm1_g3', 'Goblin',   7,  2),
        mon('mm1_m1', 'Mummy',    7,  5),
        mon('mm1_g4', 'Goblin',   5,  6),
        mon('mm1_o1', 'Orc',      11, 3),
        mon('mm1_s1', 'Skeleton', 19, 1, { specialNote: 'Note C: Immobile until Chest D trap is triggered!' }),
        mon('mm1_z1', 'Zombie',   18, 3, { specialNote: 'Note C: Immobile until Chest D trap is triggered!' }),
        mon('mm1_s2', 'Skeleton', 17, 4, { specialNote: 'Note C: Immobile until Chest D trap is triggered!' }),
        mon('mm1_m2', 'Mummy',    22, 1, { specialNote: 'Note C: Immobile until Chest D trap is triggered!' }),
        mon('mm1_s3', 'Skeleton', 23, 3, { specialNote: 'Note C: Immobile until Chest D trap is triggered!' }),
        mon('mm1_g5', 'Goblin',   10, 14),
        mon('mm1_g6', 'Goblin',   10, 16),
        mon('mm1_g7', 'Goblin',   14, 13),
        mon('mm1_g8', 'Goblin',   17, 15)
      ]
    },

    // =========================================================================
    // QUEST 2 — SOLO QUEST (ELF): ON SACRED GROUND (Pages 16–17)
    // =========================================================================
    {
      id: 'mm2',
      questNumber: 2,
      questType: 'solo',
      soloHero: 'elf',
      name: 'MM Quest 2: On Sacred Ground',
      wanderingMonster: '2 Orcs',
      startHero: { x: 6, y: 5 },
      stairs: { x: 5, y: 4, w: 2, h: 2, corner: 'NW' },
      initialRevealed: ['R5'],
      intro: "Your second trial requires that you rescue two of the Queen's attendants who were kidnapped recently. Foul creatures of Dread have taken these two elves to an underground cavern south of the elven Kingdom. The only entrance to this stronghold of Dread is a spiral stairway that descends far underground. Starting from this stairway, you must fight your way to the Queen's attendants, free them, and then bring them back out through the stairway.",
      notes: "SOLO QUEST FOR THE ELF! (No Mercenaries.)\n\n• NOTE A (R2 Chest): Contains 300 gold coins! Torn silk and smashed jewelry litter the floor (no value).\n• NOTE B (R9): First treasure search finds a Protective Helmet (+1 Defend Die, same as Armory).\n• NOTE C (R10 Bookcase): First treasure search finds a Potion of Healing (restores up to 4 lost BP).\n• NOTE D (R20): The Elf rescues the Queen's 2 Attendants once the Abomination is defeated! Chest holds 200 gold coins. Escort both attendants back to the Spiral Stairway (R5) for Queen Terrellia's special reward of 150 gold coins!",
      blockedRooms: ['R1', 'R6', 'R7', 'R8', 'R12', 'R13', 'R22', 'R14', 'R15', 'R18'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0],[12,0],[13,0],[14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11],[0,12],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [1,9],[2,9],[3,9],[4,9],[5,9],[6,9],[7,9],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18],[12,18],[13,18],[14,18],[15,18]
      ],
      rockBlocks: [
        { x: 25, y: 4,  w: 1, h: 1 },
        { x: 12, y: 5,  w: 2, h: 1 },
        { x: 8,  y: 9,  w: 1, h: 1 },
        { x: 17, y: 9,  w: 1, h: 1 },
        { x: 12, y: 17, w: 2, h: 1 },
        { x: 16, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 8,  y: 2,  side: 'E', secret: true },
        { x: 4,  y: 6,  side: 'E', secret: true },
        { x: 8,  y: 5,  side: 'E' },
        { x: 16, y: 6,  side: 'E' },
        { x: 20, y: 7,  side: 'E' },
        { x: 24, y: 7,  side: 'E' },
        { x: 23, y: 9,  side: 'S' },
        { x: 12, y: 11, side: 'S' },
        { x: 23, y: 13, side: 'S' },
        { x: 18, y: 16, side: 'W', secret: true },
        { x: 17, y: 17, side: 'S' }
      ],
      traps: [
        { x: 16, y: 12, kind: 'Wandering Monster Trap', note: 'Ambushes the Elf with 2 Orcs!' },
        { x: 17, y: 18, kind: 'Pit Trap' }
      ],
      props: [
        { kind: 'Chest',        x: 5,  y: 2,  w: 1, h: 1, noteLetter: 'A', gold: 300, note: 'Note A: Contains 300 gold coins! Torn silk and smashed jewelry lie scattered.' },
        { kind: 'Rack',         x: 1,  y: 4,  w: 2, h: 3 },
        { kind: 'Fireplace',    x: 18, y: 5,  w: 3, h: 1, noteLetter: 'B', itemId: 'helmet', note: 'Note B: First treasure search finds a Protective Helmet (+1 Defend Die)!' },
        { kind: 'Bookcase',     x: 18, y: 8,  w: 3, h: 1 },
        { kind: 'Bookcase',     x: 22, y: 5,  w: 3, h: 1, noteLetter: 'C', itemId: 'potion_healing', note: 'Note C: Potion of Healing (restores up to 4 lost BP)!' },
        { kind: 'Table',        x: 11, y: 8,  w: 3, h: 2 },
        { kind: 'Table',        x: 15, y: 13, w: 3, h: 2 },
        { kind: 'Weapons Rack', x: 18, y: 14, w: 3, h: 1 },
        { kind: 'Prisoner',     x: 19, y: 15, w: 1, h: 1, noteLetter: 'D', note: "Note D: Two of Queen Terrellia's Attendants! Escort back to Spiral Stairway for 150g reward." },
        { kind: 'Chest',        x: 19, y: 17, w: 1, h: 1, noteLetter: 'D', gold: 200, note: 'Note D: Contains 200 gold coins!' }
      ],
      specialTiles: [],
      monsters: [
        mon('mm2_s1',  'Skeleton',      7,  2),
        mon('mm2_o1',  'Orc',           10, 4),
        mon('mm2_o2',  'Orc',           11, 5),
        mon('mm2_s2',  'Skeleton',      3,  5),
        mon('mm2_s3',  'Skeleton',      3,  7),
        mon('mm2_gw1', 'Giant Wolf',    9,  6, { w: 2, h: 1 }),
        mon('mm2_ab1', 'Abomination',   14, 9),
        mon('mm2_o3',  'Orc',           11, 10),
        mon('mm2_dw1', 'Dread Warrior', 19, 7),
        mon('mm2_g1',  'Goblin',        22, 6),
        mon('mm2_g2',  'Goblin',        23, 8),
        mon('mm2_o4',  'Orc',           25, 8),
        mon('mm2_o5',  'Orc',           24, 9),
        mon('mm2_g3',  'Goblin',        22, 10),
        mon('mm2_o6',  'Orc',           24, 10),
        mon('mm2_o7',  'Orc',           12, 14),
        mon('mm2_gw2', 'Giant Wolf',    14, 16, { w: 2, h: 1 }),
        mon('mm2_ab2', 'Abomination',   19, 16),
        mon('mm2_g4',  'Goblin',        22, 14),
        mon('mm2_o8',  'Orc',           23, 16)
      ]
    },

    // =========================================================================
    // QUEST 3 — SOLO QUEST (ELF): TERRELLIA'S MAZE (Pages 18–19)
    // =========================================================================
    {
      id: 'mm3',
      questNumber: 3,
      questType: 'solo',
      soloHero: 'elf',
      name: "MM Quest 3: Terrellia's Maze",
      wanderingMonster: 'None (No Treasure Deck searches in this quest)',
      startHero: { x: 12, y: 0 },
      initialRevealed: ['COR_N'],
      intro: "As your final test, Queen Terrellia has decreed that you must traverse a dangerous maze of her own devising. She has placed monsters within this maze, promising them their freedom if they can kill you. To pass the test, you must find a golden book and leave the maze to tell of it. The Queen's guards bring you to the iron door that leads into the maze. Return to the iron door to leave the maze and end the test.",
      notes: "SOLO QUEST FOR THE ELF! Tell the Elf that Treasure Cards are NOT used and there are NO Wandering Monsters in this quest.\n\n• NOTE A (R6 Table): Treasure search finds a note reading: \"All is not as it seems.\"\n• NOTE B (Trap Doors): Linked by a dangerous tunnel (Corridor (10,6) ↔ Room R9 (18,7)). Roll 1 combat die: Skull = -1 BP, turn ends!\n• NOTE C (R5 Chest): Poison Needle Trap (-1 BP if searched before disarming). Contains 200 gold coins.\n• NOTE D (R15 Bookcase): Secret compartment holds a Potion of Healing (4 BP).\n• NOTE E (R13 Bookcase — OBJECTIVE!): Discovering the GOLDEN BOOK tilts the bookcase up to reveal the Secret Door into R22! A sign over the Weapons Rack says \"Choose one\" — the Elf may take ANY ONE weapon from the Base Game Armory! Then return to the Iron Door at (12,0)!\n• NOTE F (R16 Chest): Explosive Trap (-2 BP if searched before disarming). Contains 300 gold coins.",
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R8', 'R10', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],
        [15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,10],[0,11],[0,12],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [25,1],[25,2],[25,3],[25,4],[25,5],[25,6],[25,7],[25,8],[25,9],[25,10],[25,11],[25,12],[25,13],[25,14],[25,15],[25,16],[25,17],[25,18],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18],[12,18],[13,18],[14,18],[15,18],[16,18],[17,18],[18,18],[19,18],[20,18],[21,18],[22,18],[23,18],[24,18]
      ],
      rockBlocks: [
        { x: 11, y: 0,  w: 1, h: 1 },
        { x: 14, y: 0,  w: 1, h: 1 },
        { x: 11, y: 6,  w: 1, h: 1 },
        { x: 9,  y: 8,  w: 1, h: 1 },
        { x: 0,  y: 9,  w: 1, h: 1 },
        { x: 20, y: 9,  w: 1, h: 1 },
        { x: 9,  y: 10, w: 1, h: 1 },
        { x: 12, y: 14, w: 2, h: 1 },
        { x: 12, y: 16, w: 2, h: 1 }
      ],
      doors: [
        { x: 12, y: 0,  side: 'N', ironEntrance: true, note: 'Iron Entrance & Exit Door — return here after finding the Golden Book!' },
        { x: 14, y: 2,  side: 'W' },
        { x: 17, y: 2,  side: 'W', secret: true },
        { x: 19, y: 4,  side: 'S' },
        { x: 19, y: 8,  side: 'S' },
        { x: 8,  y: 6,  side: 'E' },
        { x: 9,  y: 7,  side: 'E' },
        { x: 2,  y: 9,  side: 'S', secret: true },
        { x: 2,  y: 13, side: 'S' },
        { x: 4,  y: 16, side: 'E' },
        { x: 4,  y: 11, side: 'E' },
        { x: 7,  y: 11, side: 'W', secret: true, note: 'Note E: Secret door revealed by tilting the Golden Book!' },
        { x: 11, y: 15, side: 'E' },
        { x: 14, y: 12, side: 'S', secret: true },
        { x: 14, y: 15, side: 'W', secret: true }
      ],
      traps: [
        { x: 8,  y: 6,  kind: 'Pit Trap' },
        { x: 16, y: 9,  kind: 'Spear Trap' },
        { x: 17, y: 9,  kind: 'Spear Trap' },
        { x: 18, y: 9,  kind: 'Spear Trap' },
        { x: 11, y: 15, kind: 'Pit Trap' }
      ],
      props: [
        { kind: "Sorcerer's Table", x: 14, y: 4,  w: 3, h: 2, noteLetter: 'A', note: 'Note A: Note on the table reads: "All is not as it seems."' },
        { kind: 'Chest',            x: 6,  y: 4,  w: 1, h: 1, noteLetter: 'C', trapped: true, gold: 200, note: 'Note C: Poison Needle Trap (-1 BP). Contains 200 gold coins!' },
        { kind: 'Bookcase',         x: 6,  y: 10, w: 1, h: 3, noteLetter: 'E', note: 'Note E: The GOLDEN BOOK! Tilts forward to reveal the secret door to the Weapons Rack!' },
        { kind: 'Weapons Rack',     x: 8,  y: 10, w: 1, h: 3, noteLetter: 'E', note: 'Note E: "Choose one" — Elf may claim ANY ONE weapon from the Base Game Armory!' },
        { kind: 'Bookcase',         x: 5,  y: 13, w: 3, h: 1, noteLetter: 'D', itemId: 'potion_healing', note: 'Note D: Secret compartment holds a Potion of Healing (4 BP)!' },
        { kind: 'Chest',            x: 9,  y: 15, w: 1, h: 1, noteLetter: 'F', trapped: true, gold: 300, note: 'Note F: Explosive Trap (-2 BP). Contains 300 gold coins!' },
        { kind: 'Throne',           x: 16, y: 13, w: 1, h: 1 },
        { kind: 'Fireplace',        x: 15, y: 17, w: 3, h: 1 }
      ],
      specialTiles: [
        { kind: 'trap_door', x: 10, y: 6, w: 1, h: 1, pairId: 'B', label: 'B', note: 'Note B: Dangerous Trap Door linked to (18,7). Roll 1 combat die: Skull = -1 BP, turn ends.' },
        { kind: 'trap_door', x: 18, y: 7, w: 1, h: 1, pairId: 'B', label: 'B', note: 'Note B: Dangerous Trap Door linked to (10,6). Roll 1 combat die: Skull = -1 BP, turn ends.' }
      ],
      monsters: [
        mon('mm3_z1',  'Zombie',      15, 2),
        mon('mm3_ab1', 'Abomination', 19, 2),
        mon('mm3_g1',  'Goblin',      19, 5),
        mon('mm3_z2',  'Zombie',      17, 6),
        mon('mm3_s1',  'Skeleton',    7,  5),
        mon('mm3_z3',  'Zombie',      6,  7),
        mon('mm3_g2',  'Goblin',      7,  9),
        mon('mm3_g3',  'Goblin',      8,  9),
        mon('mm3_g4',  'Goblin',      13, 7),
        mon('mm3_gw1', 'Giant Wolf',  11, 9,  { w: 1, h: 2 }),
        mon('mm3_ab2', 'Abomination', 2,  11),
        mon('mm3_o1',  'Orc',         5,  10),
        mon('mm3_o2',  'Orc',         7,  10),
        mon('mm3_m1',  'Mummy',       9,  11),
        mon('mm3_s2',  'Skeleton',    3,  15),
        mon('mm3_s3',  'Skeleton',    2,  16),
        mon('mm3_gw2', 'Giant Wolf',  7,  15, { w: 2, h: 1 }),
        mon('mm3_g5',  'Goblin',      10, 14),
        mon('mm3_g6',  'Goblin',      10, 16),
        mon('mm3_ab3', 'Abomination', 16, 15)
      ]
    },

    // =========================================================================
    // QUEST 4 — GROUP QUEST: THE ELVEN PROSPECTOR (Pages 20–21)
    // =========================================================================
    {
      id: 'mm4',
      questNumber: 4,
      questType: 'group',
      name: 'MM Quest 4: The Elven Prospector',
      wanderingMonster: '2 Dread Warriors',
      startHero: { x: 0, y: 18 },
      initialRevealed: ['COR_S', 'COR_W'],
      intro: "Your companions now join you as you begin the first part of your mission to rescue Princess Millandriell. The Queen wants you to free the royal prospector, who has been imprisoned inside an old mine by Zargon's minions. Only this prospector can identify lunarium, a magical substance that is critical to rescuing the princess. You must enter the mine through the iron door, find the prospector, and then leave through the wooden exit door with the prospector.",
      notes: "FIRST GROUP QUEST (Mercenaries may now be hired!).\n\n• NOTE A (Trapped Door A at (4,16) E): If opened before disarming, the Portcullis at (3,15) S rises immediately and the 2 Ogres in R14 attack on Zargon's turn along with the monsters in R15!\n• NOTE B (Prospector at PRO (10,17)): Imprisoned behind the locked Portcullis (10,15) S! Requires the BRASS KEY from Room C. Hand the Prospector tile to the Hero who opens the gate. (If that Hero dies, Prospector & Key return to their start spots guarded by 2 new Dread Warriors.)\n• NOTE C (R4 Chest): First treasure search finds a Treasure Without Doom spell scroll, the BRASS KEY, and 800 gold coins!\n• NOTE D (R9 Weapons Rack): Rusted beyond repair — nothing of value.\n• EXIT: Escort the Prospector out through the Wooden Exit Door at (25,0) E!",
      blockedRooms: ['R1', 'R2', 'R3', 'R5', 'R6', 'R7', 'R12', 'R17', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],
        [0,1],[0,2],[0,3],
        [25,11],[25,12],[25,13],[25,14],[25,15],[25,16],[25,17],[25,18],
        [14,18],[15,18],[16,18],[17,18],[18,18],[19,18],[20,18],[21,18],[22,18],[23,18],[24,18]
      ],
      rockBlocks: [
        { x: 21, y: 0,  w: 1, h: 1 },
        { x: 9,  y: 6,  w: 1, h: 1 },
        { x: 14, y: 6,  w: 1, h: 1 },
        { x: 0,  y: 9,  w: 1, h: 1 },
        { x: 17, y: 9,  w: 1, h: 1 },
        { x: 25, y: 10, w: 1, h: 1 },
        { x: 9,  y: 11, w: 1, h: 1 },
        { x: 16, y: 11, w: 1, h: 1 },
        { x: 1,  y: 15, w: 2, h: 1 },
        { x: 4,  y: 15, w: 1, h: 1 },
        { x: 9,  y: 16, w: 1, h: 1 },
        { x: 11, y: 16, w: 1, h: 1 },
        { x: 12, y: 18, w: 2, h: 1 }
      ],
      doors: [
        { x: 0,  y: 18, side: 'W', ironEntrance: true, note: 'Iron Entrance Door — Heroes enter the old mine here!' },
        { x: 1,  y: 17, side: 'W' },
        { x: 3,  y: 15, side: 'S', portcullis: true, note: 'Note A Portcullis: Rises to unleash 2 Ogres if Door A is opened without disarming!' },
        { x: 4,  y: 16, side: 'E', note: 'Note A Trapped Door: Opening before disarming raises Portcullis & alerts the 2 Ogres + R15!' },
        { x: 7,  y: 12, side: 'S' },
        { x: 8,  y: 9,  side: 'S' },
        { x: 10, y: 15, side: 'S', portcullis: true, locked: 'brass_key', note: 'Note B Locked Portcullis: Requires the Brass Key from Chest C to free the Royal Prospector!' },
        { x: 1,  y: 5,  side: 'W' },
        { x: 4,  y: 8,  side: 'S', secret: true },
        { x: 12, y: 7,  side: 'N' },
        { x: 15, y: 7,  side: 'N' },
        { x: 13, y: 11, side: 'S' },
        { x: 17, y: 6,  side: 'W', secret: true },
        { x: 23, y: 4,  side: 'S' },
        { x: 23, y: 0,  side: 'S', secret: true },
        { x: 25, y: 0,  side: 'E', woodenExit: true, note: 'Wooden Exit Door — leave here WITH the Royal Prospector!' }
      ],
      traps: [
        { x: 11, y: 0,  kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 2 Dread Warriors!' },
        { x: 4,  y: 9,  kind: 'Pit Trap' },
        { x: 15, y: 6,  kind: 'Spear Trap' },
        { x: 16, y: 6,  kind: 'Spear Trap' },
        { x: 13, y: 12, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Fireplace',    x: 1,  y: 4,  w: 3, h: 1 },
        { kind: 'Bookcase',     x: 4,  y: 5,  w: 1, h: 3 },
        { kind: 'Throne',       x: 1,  y: 6,  w: 1, h: 1 },
        { kind: 'Chest',        x: 1,  y: 7,  w: 1, h: 1, noteLetter: 'C', gold: 800, itemId: 'brass_key', note: 'Note C: Contains Treasure Without Doom spell scroll + Brass Key + 800 gold coins!' },
        { kind: 'Bookcase',     x: 11, y: 8,  w: 1, h: 3 },
        { kind: 'Bookcase',     x: 13, y: 8,  w: 1, h: 3 },
        { kind: 'Weapons Rack', x: 18, y: 8,  w: 3, h: 1, noteLetter: 'D', note: 'Note D: Weapons are rusted beyond repair.' },
        { kind: 'Table',        x: 23, y: 6,  w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'prospector_tile', x: 10, y: 17, w: 1, h: 1, label: 'PRO', note: 'Note B: The Royal Prospector! Free him with the Brass Key from Chest C and escort him to the Exit Door.' }
      ],
      monsters: [
        mon('mm4_og1', 'Ogre',          2,  14),
        mon('mm4_og2', 'Ogre',          3,  14),
        mon('mm4_ab1', 'Abomination',   5,  15),
        mon('mm4_dw1', 'Dread Warrior', 6,  16),
        mon('mm4_dw2', 'Dread Warrior', 7,  16),
        mon('mm4_dw3', 'Dread Warrior', 8,  14),
        mon('mm4_dw4', 'Dread Warrior', 9,  13),
        mon('mm4_dw5', 'Dread Warrior', 11, 14),
        mon('mm4_o1',  'Orc',           12, 14),
        mon('mm4_o2',  'Orc',           13, 14),
        mon('mm4_o3',  'Orc',           12, 15),
        mon('mm4_o4',  'Orc',           13, 15),
        mon('mm4_ab2', 'Abomination',   6,  9),
        mon('mm4_ab3', 'Abomination',   7,  9),
        mon('mm4_og3', 'Ogre',          9,  8),
        mon('mm4_ab4', 'Abomination',   2,  5),
        mon('mm4_g1',  'Goblin',        2,  7),
        mon('mm4_g2',  'Goblin',        3,  8),
        mon('mm4_ab5', 'Abomination',   11, 7),
        mon('mm4_ab6', 'Abomination',   13, 7),
        mon('mm4_gw1', 'Giant Wolf',    12, 8, { w: 1, h: 2 }),
        mon('mm4_o5',  'Orc',           14, 8),
        mon('mm4_o6',  'Orc',           13, 11),
        mon('mm4_o7',  'Orc',           18, 5),
        mon('mm4_ab7', 'Abomination',   19, 5),
        mon('mm4_o8',  'Orc',           18, 6),
        mon('mm4_ab8', 'Abomination',   19, 6),
        mon('mm4_o9',  'Orc',           18, 7),
        mon('mm4_o10', 'Orc',           21, 5),
        mon('mm4_o11', 'Orc',           24, 5),
        mon('mm4_dw6', 'Dread Warrior', 22, 7),
        mon('mm4_o12', 'Orc',           21, 8),
        mon('mm4_dw7', 'Dread Warrior', 21, 9),
        mon('mm4_dw8', 'Dread Warrior', 22, 9),
        mon('mm4_ab9', 'Abomination',   23, 9),
        mon('mm4_ab10','Abomination',   24, 9),
        mon('mm4_ab11','Abomination',   21, 1),
        mon('mm4_ab12','Abomination',   24, 1),
        mon('mm4_dw9', 'Dread Warrior', 22, 2),
        mon('mm4_dw10','Dread Warrior', 23, 2),
        mon('mm4_dw11','Dread Warrior', 22, 3)
      ]
    },

    // =========================================================================
    // QUEST 5 — GROUP QUEST: THE ALCHEMIST'S LABORATORY (Pages 22–23)
    // =========================================================================
    {
      id: 'mm5',
      questNumber: 5,
      questType: 'group',
      werewolfCurse: true,
      name: "MM Quest 5: The Alchemist's Laboratory",
      wanderingMonster: '3 Zombies',
      startHero: { x: 25, y: 9 },
      initialRevealed: ['COR_E'],
      intro: "The evil high alchemist's laboratory on the western border of the elven lands contains the only known supply of lunarium. You must take the prospector to the laboratory and find a flask of lunarium. Only lunarium can open an entry into the Realm of Reflection where the princess is held captive. Enter the laboratory through the iron door and find the wooden exit door to leave once you have located the flask of lunarium.",
      notes: "IF THE HERO CARRYING THE PROSPECTOR IS KILLED: Monsters take him to Room D (R2) — do NOT tell Heroes until they reach Room D!\n\n• NOTE A (Central Lab R11 — ALC): HIGH ALCHEMIST (Move 8, 3 Atk, 3 Def, 4 BP, 4 MP; Spells: Mind Blast, Restore Dread, Summon Wolves, Werewolf's Curse). First treasure search reveals hundreds of silver bottles — ONLY the Prospector can identify the true LUNARIUM FLASK!\n• NOTE B (R10 Chest): Poison Dart Trap (-2 BP if undisarmed). Contains a BRASS KEY + ELVEN BOOTS (Elf rolls 3 red dice for movement)!\n• NOTE C (R3 Chest): 2 Potions of Healing (4 BP each) + 750 gold coins!\n• NOTE D (R2 Prison Cell): If the Prospector was captured, he is held behind this Portcullis (requires Brass Key; guarded by 2 Dread Warriors).\n• LONG PIT TRAP: West corridor (0,11–12) — jump long way needs ≥3 Move & Black Shield (else 2 BP damage; 5–6 on 1d6 to climb out)!",
      blockedRooms: ['R4', 'R5', 'R6', 'R7', 'R8', 'R12', 'R13', 'R22', 'R14', 'R15', 'R16', 'R19', 'R21'],
      blockedCorridors: [
        [15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0]
      ],
      rockBlocks: [
        { x: 14, y: 0,  w: 1, h: 1 },
        { x: 25, y: 0,  w: 1, h: 1 },
        { x: 7,  y: 1,  w: 1, h: 2 },
        { x: 11, y: 6,  w: 1, h: 1 },
        { x: 0,  y: 8,  w: 1, h: 1 },
        { x: 17, y: 9,  w: 1, h: 1 },
        { x: 12, y: 17, w: 2, h: 1 },
        { x: 25, y: 17, w: 1, h: 1 }
      ],
      doors: [
        { x: 25, y: 9,  side: 'E', ironEntrance: true, note: 'Iron Entrance Door — Heroes enter the High Alchemist\'s Laboratory here!' },
        { x: 21, y: 7,  side: 'W' },
        { x: 17, y: 6,  side: 'W' },
        { x: 19, y: 10, side: 'N' },
        { x: 17, y: 15, side: 'E' },
        { x: 12, y: 11, side: 'S' },
        { x: 12, y: 3,  side: 'W', secret: true },
        { x: 7,  y: 3,  side: 'W', portcullis: true, locked: 'brass_key', note: 'Note D Locked Portcullis: Requires Brass Key from Chest B if Prospector was captured!' },
        { x: 4,  y: 2,  side: 'E', secret: true },
        { x: 1,  y: 2,  side: 'W' },
        { x: 19, y: 14, side: 'N', secret: true },
        { x: 0,  y: 7,  side: 'W', woodenExit: true, note: 'Wooden Exit Door — leave here once you have the Lunarium Flask!' }
      ],
      traps: [
        { x: 0,  y: 4,  kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 3 Zombies!' },
        { x: 16, y: 8,  kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 3 Zombies!' },
        { x: 23, y: 9,  kind: 'Pit Trap' },
        { x: 24, y: 9,  kind: 'Pit Trap' },
        { x: 4,  y: 18, kind: 'Spear Trap' },
        { x: 5,  y: 18, kind: 'Spear Trap' },
        { x: 6,  y: 18, kind: 'Spear Trap' },
        { x: 7,  y: 18, kind: 'Spear Trap' },
        { x: 18, y: 18, kind: 'Spear Trap' },
        { x: 19, y: 18, kind: 'Spear Trap' },
        { x: 20, y: 18, kind: 'Spear Trap' },
        { x: 21, y: 18, kind: 'Spear Trap' }
      ],
      props: [
        { kind: 'Chest',            x: 11, y: 4,  w: 1, h: 1, noteLetter: 'C', gold: 750, itemId: 'potion_healing', note: 'Note C: Contains 2 Potions of Healing (4 BP each) + 750 gold coins!' },
        { kind: 'Bookcase',         x: 17, y: 5,  w: 3, h: 1 },
        { kind: 'Bookcase',         x: 17, y: 8,  w: 3, h: 1 },
        { kind: 'Chest',            x: 20, y: 5,  w: 1, h: 1, noteLetter: 'B', trapped: true, itemId: 'elven_boots', note: 'Note B: Poison Dart Trap (-2 BP). Contains Brass Key + Elven Boots!' },
        { kind: 'Table',            x: 21, y: 5,  w: 3, h: 2 },
        { kind: 'Fireplace',        x: 21, y: 8,  w: 3, h: 1 },
        { kind: 'Alchemist',        x: 10, y: 7,  w: 3, h: 2, noteLetter: 'A', itemId: 'lunarium_flask', note: 'Note A: Hundreds of silver bottles — with the Prospector present, claim the Lunarium Flask!' },
        { kind: 'Bookcase',         x: 13, y: 7,  w: 3, h: 1 },
        { kind: "Sorcerer's Table", x: 14, y: 9,  w: 2, h: 3 },
        { kind: 'Weapons Rack',     x: 17, y: 10, w: 1, h: 3 },
        { kind: 'Table',            x: 18, y: 16, w: 3, h: 2 }
      ],
      specialTiles: [
        { kind: 'long_pit', x: 0, y: 11, w: 1, h: 2, label: 'LONG PIT', note: '2-Square Long Pit Trap! Jump long way needs ≥3 Move + Black Shield on 1 die (else fall for 2 BP; roll 5–6 on 1d6 to climb out).' }
      ],
      monsters: [
        mon('mm5_alc', 'High Alchemist', 12, 9,  { label: 'High Alchemist', isBoss: true }),
        mon('mm5_dw1', 'Dread Warrior',  10, 9),
        mon('mm5_dw2', 'Dread Warrior',  10, 10),
        mon('mm5_dw3', 'Dread Warrior',  12, 10),
        mon('mm5_dw4', 'Dread Warrior',  14, 8),
        mon('mm5_ab1', 'Abomination',    9,  7),
        mon('mm5_ab2', 'Abomination',    9,  8),
        mon('mm5_g1',  'Goblin',         9,  10),
        mon('mm5_g2',  'Goblin',         9,  11),
        mon('mm5_g3',  'Goblin',         9,  12),
        mon('mm5_dw5', 'Dread Warrior',  10, 6),
        mon('mm5_o1',  'Orc',            9,  1),
        mon('mm5_og1', 'Ogre',           11, 2),
        mon('mm5_o2',  'Orc',            10, 3),
        mon('mm5_gw1', 'Giant Wolf',     9,  4,  { w: 1, h: 2 }),
        mon('mm5_dw6', 'Dread Warrior',  9,  0),
        mon('mm5_dw7', 'Dread Warrior',  10, 0),
        mon('mm5_dw8', 'Dread Warrior',  11, 0),
        mon('mm5_dw9', 'Dread Warrior',  5,  1),
        mon('mm5_dw10','Dread Warrior',  5,  3),
        mon('mm5_ew1', 'Elven Warrior',  3,  1),
        mon('mm5_gw2', 'Giant Wolf',     2,  2,  { w: 2, h: 1 }),
        mon('mm5_ew2', 'Elven Warrior',  1,  3),
        mon('mm5_dw11','Dread Warrior',  1,  9),
        mon('mm5_dw12','Dread Warrior',  2,  9),
        mon('mm5_ew3', 'Elven Warrior',  18, 6),
        mon('mm5_ea1', 'Elven Archer',   19, 7),
        mon('mm5_og2', 'Ogre',           22, 7),
        mon('mm5_dw13','Dread Warrior',  25, 7),
        mon('mm5_dw14','Dread Warrior',  25, 11),
        mon('mm5_gw3', 'Giant Wolf',     20, 10, { w: 1, h: 2 }),
        mon('mm5_ew4', 'Elven Warrior',  19, 11),
        mon('mm5_ew5', 'Elven Warrior',  18, 12),
        mon('mm5_ab3', 'Abomination',    19, 13),
        mon('mm5_og3', 'Ogre',           14, 14),
        mon('mm5_dw15','Dread Warrior',  16, 14),
        mon('mm5_ew6', 'Elven Warrior',  15, 15),
        mon('mm5_gw4', 'Giant Wolf',     16, 16, { w: 2, h: 1 }),
        mon('mm5_dw16','Dread Warrior',  15, 17),
        mon('mm5_gw5', 'Giant Wolf',     10, 18, { w: 2, h: 1 }),
        mon('mm5_ew7', 'Elven Warrior',  13, 18),
        mon('mm5_ew8', 'Elven Warrior',  16, 18)
      ]
    },

    // =========================================================================
    // QUEST 6 — GROUP QUEST: TORMUK'S GUESTS (Pages 24–25)
    // =========================================================================
    {
      id: 'mm6',
      questNumber: 6,
      questType: 'group',
      werewolfCurse: true,
      name: "MM Quest 6: Tormuk's Guests",
      wanderingMonster: 'Abomination',
      startHero: { x: 25, y: 18 },
      initialRevealed: ['COR_S', 'COR_E'],
      intro: "Sinestra has struck again! One of her servants, Tormuk the necromancer, cast a spell upon two of Queen Terrellia's bodyguards, the finest elven archers in the kingdom. The archers now fight alongside Tormuk. The Queen wants you to find the archers. The spell can be broken once they are alone with you. Scouts say that Tormuk's base is in an old castle south of the elven lands. Enter the castle through the iron door and leave through the wooden exit door.",
      notes: "FREE QUEEN TERRELLIA'S ROYAL ELVEN ARCHERS!\n\n• NOTE A (R9 Cupboard/Bookcase): First treasure search finds 2 Potions of Healing (4 BP each).\n• NOTE B (R11 — 3 Trapped Chests!): EVERY chest in Room B is trapped! Searching before all 3 are disarmed deals 2 BP per undisarmed trap! First search awards 1,000 gold coins + the ANCIENT STAFF (Elf reflects 5 monster spells back onto caster & room!).\n• NOTE C (R6 — TOR): TORMUK THE NECROMANCER (Move 8, 4 Atk, 4 Def, 6 BP, 6 MP; Spells: Command, Mirror Magic, Mind Blast, Reanimation, Summon Wolves, Werewolf's Curse). First treasure search finds a Treasure Without Doom spell scroll on the table!\n• NOTE D (R2 — The Enchanted Archers!): The 2 Elven Archers fight Heroes while any other monster in Room D lives. Once the Giant Wolf & 2 Abominations are slain, Tormuk's spell breaks and surviving Elven Archers join the Elf's side for the rest of this quest!",
      blockedRooms: ['R1', 'R4', 'R5', 'R8', 'R12', 'R13', 'R22', 'R14', 'R15', 'R16', 'R18', 'R19'],
      blockedCorridors: [
        [0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11],[0,12],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [1,9],[2,9],[3,9],[4,9],[5,9],[6,9],[7,9],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18]
      ],
      rockBlocks: [
        { x: 25, y: 0,  w: 1, h: 1 },
        { x: 0,  y: 1,  w: 1, h: 1 },
        { x: 11, y: 3,  w: 1, h: 1 },
        { x: 12, y: 6,  w: 2, h: 1 },
        { x: 8,  y: 9,  w: 1, h: 1 },
        { x: 12, y: 18, w: 2, h: 1 }
      ],
      doors: [
        { x: 25, y: 18, side: 'E', ironEntrance: true, note: 'Iron Entrance Door — Heroes infiltrate Tormuk\'s castle here!' },
        { x: 21, y: 17, side: 'S' },
        { x: 21, y: 15, side: 'W' },
        { x: 18, y: 15, side: 'W' },
        { x: 12, y: 11, side: 'S' },
        { x: 24, y: 6,  side: 'E' },
        { x: 21, y: 6,  side: 'W' },
        { x: 18, y: 5,  side: 'N' },
        { x: 16, y: 6,  side: 'E' },
        { x: 13, y: 3,  side: 'E', secret: true },
        { x: 6,  y: 1,  side: 'N' },
        { x: 0,  y: 0,  side: 'W', woodenExit: true, note: 'Wooden Exit Door — escape the castle once the Archers are freed!' }
      ],
      traps: [
        { x: 25, y: 12, kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 1 Abomination!' },
        { x: 23, y: 18, kind: 'Falling Block' },
        { x: 24, y: 18, kind: 'Falling Block' },
        { x: 25, y: 7,  kind: 'Spear Trap' },
        { x: 25, y: 8,  kind: 'Spear Trap' },
        { x: 9,  y: 4,  kind: 'Spear Trap' },
        { x: 10, y: 4,  kind: 'Spear Trap' }
      ],
      props: [
        { kind: 'Tomb',             x: 22, y: 14, w: 3, h: 2 },
        { kind: 'Table',            x: 15, y: 14, w: 2, h: 3 },
        { kind: 'Chest',            x: 11, y: 7,  w: 1, h: 1, noteLetter: 'B', trapped: true, gold: 1000, itemId: 'ancient_staff', note: 'Note B (1 of 3 Trapped Chests): -2 BP per undisarmed trap! First search holds 1,000g + Ancient Staff!' },
        { kind: 'Chest',            x: 12, y: 7,  w: 1, h: 1, noteLetter: 'B', trapped: true, note: 'Note B (2 of 3 Trapped Chests): Disarm all 3 chests before searching!' },
        { kind: 'Chest',            x: 13, y: 7,  w: 1, h: 1, noteLetter: 'B', trapped: true, note: 'Note B (3 of 3 Trapped Chests): Disarm all 3 chests before searching!' },
        { kind: 'Bookcase',         x: 17, y: 5,  w: 1, h: 3 },
        { kind: 'Bookcase',         x: 18, y: 8,  w: 3, h: 1, noteLetter: 'A', itemId: 'potion_healing', note: 'Note A: First treasure search finds 2 Potions of Healing (4 BP each)!' },
        { kind: 'Rack',             x: 17, y: 1,  w: 2, h: 3 },
        { kind: "Sorcerer's Table", x: 14, y: 1,  w: 3, h: 2, noteLetter: 'C', itemId: 'scroll_treasure_without_doom', note: 'Note C: Treasure Without Doom spell scroll on Tormuk\'s table!' },
        { kind: 'Weapons Rack',     x: 9,  y: 5,  w: 3, h: 1 }
      ],
      specialTiles: [
        { kind: 'long_pit', x: 9, y: 3, w: 2, h: 1, label: 'LONG PIT', note: '2-Square Long Pit Trap in R3! Jump long way needs ≥3 Move + Black Shield (else 2 BP damage; 5–6 to climb out).' }
      ],
      monsters: [
        mon('mm6_m1',  'Mummy',         21, 14),
        mon('mm6_m2',  'Mummy',         21, 15),
        mon('mm6_z1',  'Zombie',        22, 16),
        mon('mm6_z2',  'Zombie',        23, 16),
        mon('mm6_z3',  'Zombie',        21, 17),
        mon('mm6_g1',  'Goblin',        18, 14),
        mon('mm6_g2',  'Goblin',        19, 15),
        mon('mm6_g3',  'Goblin',        20, 15),
        mon('mm6_g4',  'Goblin',        18, 16),
        mon('mm6_o1',  'Orc',           14, 13),
        mon('mm6_ab1', 'Abomination',   16, 13),
        mon('mm6_o2',  'Orc',           17, 13),
        mon('mm6_o3',  'Orc',           14, 15),
        mon('mm6_o4',  'Orc',           14, 16),
        mon('mm6_ab2', 'Abomination',   15, 17),
        mon('mm6_o5',  'Orc',           17, 17),
        mon('mm6_dw1', 'Dread Warrior', 11, 8),
        mon('mm6_dw2', 'Dread Warrior', 12, 8),
        mon('mm6_dw3', 'Dread Warrior', 13, 8),
        mon('mm6_gw1', 'Giant Wolf',    11, 9,  { w: 1, h: 2 }),
        mon('mm6_gw2', 'Giant Wolf',    12, 9,  { w: 1, h: 2 }),
        mon('mm6_gw3', 'Giant Wolf',    13, 11, { w: 2, h: 1 }),
        mon('mm6_dw4', 'Dread Warrior', 20, 9),
        mon('mm6_ew1', 'Elven Warrior', 21, 9),
        mon('mm6_g5',  'Goblin',        21, 5),
        mon('mm6_ab3', 'Abomination',   23, 5),
        mon('mm6_g6',  'Goblin',        21, 6),
        mon('mm6_g7',  'Goblin',        24, 6),
        mon('mm6_g8',  'Goblin',        21, 7),
        mon('mm6_g9',  'Goblin',        23, 7),
        mon('mm6_ab4', 'Abomination',   22, 8),
        mon('mm6_z4',  'Zombie',        19, 5),
        mon('mm6_z5',  'Zombie',        18, 6),
        mon('mm6_m3',  'Mummy',         18, 7),
        mon('mm6_m4',  'Mummy',         19, 7),
        mon('mm6_s1',  'Skeleton',      20, 7),
        mon('mm6_s2',  'Skeleton',      19, 1),
        mon('mm6_s3',  'Skeleton',      20, 2),
        mon('mm6_s4',  'Skeleton',      17, 4),
        mon('mm6_s5',  'Skeleton',      19, 4),
        mon('mm6_tor', 'Tormuk',        15, 4,  { label: 'Tormuk the Necromancer', isBoss: true }),
        mon('mm6_ab5', 'Abomination',   14, 3),
        mon('mm6_o6',  'Orc',           14, 6),
        mon('mm6_o7',  'Orc',           15, 6),
        mon('mm6_dw5', 'Dread Warrior', 12, 1),
        mon('mm6_dw6', 'Dread Warrior', 13, 1),
        mon('mm6_dw7', 'Dread Warrior', 9,  1),
        mon('mm6_ga1', 'Gargoyle',      10, 1),
        mon('mm6_ew2', 'Elven Warrior', 10, 2),
        mon('mm6_gw4', 'Giant Wolf',    5,  2,  { w: 1, h: 2 }),
        mon('mm6_ab6', 'Abomination',   6,  2),
        mon('mm6_ab7', 'Abomination',   7,  2),
        mon('mm6_ea1', 'Elven Archer',  6,  3,  { specialNote: 'Note D: Royal Bodyguard! Freed from Tormuk\'s spell once the other monsters in Room D are slain.' }),
        mon('mm6_ea2', 'Elven Archer',  7,  3,  { specialNote: 'Note D: Royal Bodyguard! Freed from Tormuk\'s spell once the other monsters in Room D are slain.' })
      ]
    },

    // =========================================================================
    // QUEST 7 — GROUP QUEST: GLINESS FEN (Pages 26–27) — WEREWOLVES!
    // =========================================================================
    {
      id: 'mm7',
      questNumber: 7,
      questType: 'group',
      werewolfCurse: true,
      name: 'MM Quest 7: Gliness Fen',
      wanderingMonster: 'Werewolf',
      startHero: { x: 5, y: 10 },
      stairs: { x: 5, y: 10, w: 2, h: 2, corner: 'NE' },
      initialRevealed: ['R13'],
      intro: "The time has come to assault Sinestra's stronghold. She lives deep within the marshes of Gliness Fen. You must enter her castle to begin your search for Princess Millandriell. Spies report that the gateway to the Realm of Reflection is in the castle's deepest dungeon. A spiral stairway winds down to the first level of the castle. Search for another spiral stairway to reach the next lower level. Millandriell's life is in your hands, my friends.",
      notes: "WEREWOLF QUEST! All Giant Wolves in Quest 7 are WEREWOLVES (injuring a Hero curses them — roll 2 red dice every turn; 10–12 transforms into a Wolf under Zargon's control until cured by Wolfsbane or Superior Restoration!).\n\n• NOTE A (R13): Heroes begin on this Spiral Stairway.\n• NOTE B (R22 Chest): Poisonous Gas Trap (-1 BP to EVERY Hero in room if undisarmed!). Holds 650 gold coins.\n• NOTE C (R16 Weapons Rack): Contains a Tool Kit + BRASS KEY!\n• NOTE D (R20 Portcullis & Chest): Portcullis requires Brass Key from Room C. Chest holds 2 Potions of Healing (4 BP each).\n• NOTE E (R11 Alchemist Bench): First treasure search finds 2 WOLFSBANE POTIONS!\n• NOTE F (Trap Doors): Linked tunnel between R2 (7,2) ↔ R8 (22,3). Roll 1 combat die: Skull = -1 BP, turn ends!\n• NOTE G (R3 Table & Exit Stairs): First treasure search finds the SKY ORB (absorbs 4 Mind Points of damage!) under the table. Spiral Stairway (9,4) descends to Quest 8!\n• NOTE H (R7 Chest): Contains 500 gold coins.",
      blockedRooms: ['R1', 'R4', 'R6', 'R12', 'R14'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0],[12,0],[13,0],[14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [0,1],[0,2],[0,3],[0,4],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18]
      ],
      rockBlocks: [
        { x: 0,  y: 5,  w: 1, h: 1 },
        { x: 12, y: 5,  w: 2, h: 1 },
        { x: 25, y: 8,  w: 1, h: 1 },
        { x: 17, y: 9,  w: 1, h: 1 },
        { x: 0,  y: 12, w: 1, h: 1 },
        { x: 11, y: 12, w: 1, h: 1 },
        { x: 14, y: 12, w: 1, h: 1 },
        { x: 18, y: 16, w: 2, h: 1 },
        { x: 12, y: 18, w: 2, h: 1 }
      ],
      doors: [
        { x: 6,  y: 12, side: 'E', secret: true },
        { x: 9,  y: 16, side: 'W' },
        { x: 11, y: 16, side: 'E' },
        { x: 14, y: 16, side: 'W' },
        { x: 17, y: 16, side: 'E' },
        { x: 20, y: 16, side: 'S', portcullis: true, locked: 'brass_key', note: 'Note D Locked Portcullis: Requires Brass Key from Room C!' },
        { x: 20, y: 17, side: 'E' },
        { x: 22, y: 17, side: 'S' },
        { x: 23, y: 13, side: 'S', secret: true },
        { x: 20, y: 12, side: 'E' },
        { x: 17, y: 10, side: 'W' },
        { x: 15, y: 9,  side: 'E' },
        { x: 17, y: 6,  side: 'W' },
        { x: 19, y: 5,  side: 'N' },
        { x: 23, y: 5,  side: 'N' },
        { x: 8,  y: 2,  side: 'E', secret: true }
      ],
      traps: [
        { x: 14, y: 6,  kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with a Werewolf!' },
        { x: 7,  y: 12, kind: 'Pit Trap' },
        { x: 9,  y: 16, kind: 'Pit Trap' },
        { x: 10, y: 16, kind: 'Pit Trap' },
        { x: 11, y: 16, kind: 'Pit Trap' },
        { x: 14, y: 16, kind: 'Spear Trap' },
        { x: 15, y: 16, kind: 'Spear Trap' },
        { x: 16, y: 16, kind: 'Spear Trap' },
        { x: 16, y: 17, kind: 'Spear Trap' },
        { x: 17, y: 17, kind: 'Spear Trap' },
        { x: 23, y: 14, kind: 'Pit Trap' },
        { x: 21, y: 6,  kind: 'Spear Trap' },
        { x: 22, y: 6,  kind: 'Spear Trap' },
        { x: 23, y: 6,  kind: 'Spear Trap' },
        { x: 23, y: 5,  kind: 'Spear Trap' },
        { x: 23, y: 3,  kind: 'Pit Trap' }
      ],
      props: [
        { kind: 'Chest',            x: 8,  y: 10, w: 1, h: 1, noteLetter: 'B', trapped: true, gold: 650, note: 'Note B: Poisonous Gas Trap (-1 BP to EVERY Hero in room). Holds 650 gold coins!' },
        { kind: 'Weapons Rack',     x: 9,  y: 13, w: 3, h: 1, noteLetter: 'C', itemId: 'brass_key', note: 'Note C: Contains Tool Kit + Brass Key (unlocks Portcullis D)!' },
        { kind: 'Chest',            x: 19, y: 15, w: 1, h: 1, noteLetter: 'D', itemId: 'potion_healing', note: 'Note D: Contains 2 Potions of Healing (4 BP each)!' },
        { kind: 'Alchemist',        x: 10, y: 8,  w: 2, h: 3, noteLetter: 'E', itemId: 'wolfsbane_potion', note: 'Note E: First treasure search finds 2 Wolfsbane Potions!' },
        { kind: 'Bookcase',         x: 13, y: 11, w: 3, h: 1 },
        { kind: 'Bookcase',         x: 18, y: 10, w: 3, h: 1 },
        { kind: 'Table',            x: 22, y: 7,  w: 3, h: 2 },
        { kind: 'Bookcase',         x: 21, y: 2,  w: 1, h: 3 },
        { kind: 'Fireplace',        x: 22, y: 1,  w: 3, h: 1 },
        { kind: 'Throne',           x: 24, y: 3,  w: 1, h: 1 },
        { kind: 'Chest',            x: 17, y: 1,  w: 1, h: 1, noteLetter: 'H', gold: 500, note: 'Note H: Contains 500 gold coins!' },
        { kind: 'Rack',             x: 5,  y: 4,  w: 2, h: 3 },
        { kind: "Sorcerer's Table", x: 10, y: 1,  w: 2, h: 3, noteLetter: 'G', itemId: 'sky_orb', note: 'Note G: Under the table lies the Sky Orb (absorbs 4 Mind Points of damage)!' }
      ],
      specialTiles: [
        { kind: 'trap_door',          x: 7,  y: 2, w: 1, h: 1, pairId: 'F', label: 'F', note: 'Note F: Dangerous Trap Door linked to (22,3). Roll 1 combat die: Skull = -1 BP, turn ends.' },
        { kind: 'trap_door',          x: 22, y: 3, w: 1, h: 1, pairId: 'F', label: 'F', note: 'Note F: Dangerous Trap Door linked to (7,2). Roll 1 combat die: Skull = -1 BP, turn ends.' },
        { kind: 'spiral_stairs_exit', x: 9,  y: 4, w: 2, h: 2, label: 'EXIT (G)', note: 'Note G: Spiral Stairway descending to Level 2 (Quest 8: The Gathering Storm)!' }
      ],
      monsters: [
        mon('mm7_m1',  'Mummy',         0,  6),
        mon('mm7_z1',  'Zombie',        0,  7),
        mon('mm7_z2',  'Zombie',        0,  8),
        mon('mm7_s1',  'Skeleton',      0,  10),
        mon('mm7_s2',  'Skeleton',      0,  11),
        mon('mm7_s3',  'Skeleton',      5,  13),
        mon('mm7_g1',  'Goblin',        7,  13),
        mon('mm7_ww1', 'Werewolf',      7,  14, { w: 2, h: 1 }),
        mon('mm7_s4',  'Skeleton',      5,  15),
        mon('mm7_g2',  'Goblin',        6,  16),
        mon('mm7_ww2', 'Werewolf',      7,  15, { w: 1, h: 2 }),
        mon('mm7_s5',  'Skeleton',      8,  17),
        mon('mm7_s6',  'Skeleton',      7,  4),
        mon('mm7_z3',  'Zombie',        7,  5),
        mon('mm7_z4',  'Zombie',        8,  6),
        mon('mm7_s7',  'Skeleton',      6,  7),
        mon('mm7_m2',  'Mummy',         7,  7),
        mon('mm7_m3',  'Mummy',         8,  8),
        mon('mm7_og1', 'Ogre',          8,  3),
        mon('mm7_og2', 'Ogre',          9,  2),
        mon('mm7_o1',  'Orc',           14, 7),
        mon('mm7_og3', 'Ogre',          13, 8),
        mon('mm7_o2',  'Orc',           13, 9),
        mon('mm7_ab1', 'Abomination',   12, 10),
        mon('mm7_ab2', 'Abomination',   14, 10),
        mon('mm7_g3',  'Goblin',        17, 11),
        mon('mm7_z5',  'Zombie',        18, 11),
        mon('mm7_z6',  'Zombie',        17, 12),
        mon('mm7_g4',  'Goblin',        18, 12),
        mon('mm7_o3',  'Orc',           18, 14),
        mon('mm7_g5',  'Goblin',        18, 15),
        mon('mm7_g6',  'Goblin',        20, 15),
        mon('mm7_ab3', 'Abomination',   21, 10),
        mon('mm7_ab4', 'Abomination',   23, 10),
        mon('mm7_dw1', 'Dread Warrior', 22, 11),
        mon('mm7_dw2', 'Dread Warrior', 23, 12),
        mon('mm7_ab5', 'Abomination',   25, 13),
        mon('mm7_ab6', 'Abomination',   25, 14),
        mon('mm7_dw3', 'Dread Warrior', 25, 15),
        mon('mm7_dw4', 'Dread Warrior', 25, 16),
        mon('mm7_ww3', 'Werewolf',      25, 17, { w: 1, h: 2 }),
        mon('mm7_o4',  'Orc',           21, 9),
        mon('mm7_o5',  'Orc',           22, 9),
        mon('mm7_o6',  'Orc',           23, 9),
        mon('mm7_dw5', 'Dread Warrior', 17, 5),
        mon('mm7_o7',  'Orc',           19, 6),
        mon('mm7_o8',  'Orc',           17, 7),
        mon('mm7_dw6', 'Dread Warrior', 18, 8),
        mon('mm7_ga1', 'Gargoyle',      18, 2),
        mon('mm7_ww4', 'Werewolf',      17, 3, { w: 2, h: 1 }),
        mon('mm7_ww5', 'Werewolf',      19, 2, { w: 1, h: 2 }),
        mon('mm7_g7',  'Goblin',        23, 2),
        mon('mm7_g8',  'Goblin',        24, 2)
      ]
    },

    // =========================================================================
    // QUEST 8 — GROUP QUEST: THE GATHERING STORM (Pages 28–29)
    // =========================================================================
    {
      id: 'mm8',
      questNumber: 8,
      questType: 'group',
      name: 'MM Quest 8: The Gathering Storm',
      wanderingMonster: 'Dread Warrior',
      startHero: { x: 23, y: 2 },
      stairs: { x: 23, y: 1, w: 2, h: 2, corner: 'NE' },
      initialRevealed: ['R8'],
      intro: "Sinestra now knows of your mission. She is gathering her evil servants to oppose you. You must hurry on despite her efforts. The closer you get to the lowest level of the castle, the greater the danger to the princess. Speed is your only ally now. From the spiral stairway that brought you down from the first level, search this second level for another spiral stairway leading lower still.",
      notes: "LEVEL 2 OF SINESTRA'S CASTLE!\n\n• NOTE A (R8 Start Stairs): As Heroes step off, read aloud: \"As you enter this subterranean level, your feet sink slightly into the soggy ground. A wet, moldy smell permeates the air.\"\n• NOTE B (R9 Chest): First treasure search finds the BONE WAND (1×/quest control all Skeletons in a room!) + 500 gold coins!\n• NOTE C (R11 — QUICKSAND & SPELLCASTING GARGOYLE!): The Gargoyle knows Dread Spells COMMAND and FIRESTORM! Dividing Room C is a bottomless QUICKSAND PIT: stand adjacent & roll 1 combat die — Black Shield jumps directly across; any other result sinks in (must immediately DISCARD ANY 2 ITEMS to survive & end turn; climb out across on next turn!). Chest holds a gem worth 900 gold coins!\n• NOTE D (R16): First treasure search finds a Bag of Heroic Brew!\n• NOTE E (R14 Exit Stairs): Descends to Silvermane's Lair (Double Quest 9 & 10)!",
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R12', 'R13', 'R22', 'R18'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0],
        [14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],
        [25,1],[25,2],[25,3],[25,4],[25,5],[25,6],[25,7]
      ],
      rockBlocks: [
        { x: 12, y: 0,  w: 2, h: 1 },
        { x: 0,  y: 8,  w: 1, h: 1 },
        { x: 25, y: 8,  w: 1, h: 1 },
        { x: 9,  y: 10, w: 1, h: 1 },
        { x: 25, y: 10, w: 1, h: 1 },
        { x: 12, y: 14, w: 2, h: 1 },
        { x: 12, y: 17, w: 2, h: 1 }
      ],
      doors: [
        { x: 21, y: 2,  side: 'E', secret: true },
        { x: 16, y: 3,  side: 'E', secret: true },
        { x: 14, y: 5,  side: 'S' },
        { x: 19, y: 5,  side: 'N', secret: true },
        { x: 23, y: 5,  side: 'N', secret: true },
        { x: 15, y: 8,  side: 'E' },
        { x: 24, y: 14, side: 'E' },
        { x: 23, y: 14, side: 'N', secret: true },
        { x: 18, y: 15, side: 'W' },
        { x: 14, y: 15, side: 'W' },
        { x: 11, y: 15, side: 'E' },
        { x: 9,  y: 15, side: 'W', secret: true },
        { x: 5,  y: 15, side: 'W' }
      ],
      traps: [
        { x: 22, y: 4,  kind: 'Falling Block' },
        { x: 23, y: 4,  kind: 'Falling Block' },
        { x: 24, y: 4,  kind: 'Falling Block' },
        { x: 17, y: 3,  kind: 'Pit Trap' },
        { x: 16, y: 6,  kind: 'Spear Trap' },
        { x: 16, y: 7,  kind: 'Spear Trap' },
        { x: 16, y: 11, kind: 'Spear Trap' },
        { x: 16, y: 12, kind: 'Spear Trap' },
        { x: 15, y: 8,  kind: 'Pit Trap' }
      ],
      props: [
        { kind: 'Chest',     x: 10, y: 8,  w: 1, h: 1, noteLetter: 'C', gold: 900, note: 'Note C: Contains a huge gem worth 900 gold coins!' },
        { kind: 'Tomb',      x: 17, y: 6,  w: 2, h: 3 },
        { kind: 'Chest',     x: 19, y: 8,  w: 1, h: 1, noteLetter: 'B', gold: 500, itemId: 'bone_wand', note: 'Note B: Contains the Bone Wand + 500 gold coins!' },
        { kind: 'Alchemist', x: 9,  y: 13, w: 3, h: 2, noteLetter: 'D', itemId: 'bag_of_heroic_brew', note: 'Note D: First treasure search finds a Bag of Heroic Brew!' },
        { kind: 'Table',     x: 18, y: 16, w: 3, h: 2 },
        { kind: 'Table',     x: 22, y: 16, w: 3, h: 2 }
      ],
      specialTiles: [
        { kind: 'quicksand',          x: 12, y: 7,  w: 2, h: 5, label: 'QUICKSAND (C)', note: 'Note C: Bottomless Quicksand dividing Room C! Roll 1 combat die to jump across: Black Shield = safe; else sink & discard 2 items!' },
        { kind: 'spiral_stairs_exit', x: 1,  y: 16, w: 2, h: 2, label: 'EXIT (E)',      note: "Note E: Spiral Stairway descending to Silvermane's Lair (Double Quest 9 & 10)!" }
      ],
      monsters: [
        mon('mm8_s1',  'Skeleton',      19, 1),
        mon('mm8_s2',  'Skeleton',      20, 2),
        mon('mm8_gw1', 'Giant Wolf',    17, 2,  { w: 2, h: 1 }),
        mon('mm8_gw2', 'Giant Wolf',    18, 3,  { w: 2, h: 1 }),
        mon('mm8_z1',  'Zombie',        20, 3),
        mon('mm8_z2',  'Zombie',        19, 4),
        mon('mm8_gw3', 'Giant Wolf',    16, 1,  { w: 1, h: 2 }),
        mon('mm8_gw4', 'Giant Wolf',    14, 3,  { w: 2, h: 1 }),
        mon('mm8_dw1', 'Dread Warrior', 14, 4),
        mon('mm8_dw2', 'Dread Warrior', 16, 4),
        mon('mm8_dw3', 'Dread Warrior', 12, 4),
        mon('mm8_dw4', 'Dread Warrior', 12, 5),
        mon('mm8_o1',  'Orc',           20, 6),
        mon('mm8_ab1', 'Abomination',   19, 7),
        mon('mm8_ab2', 'Abomination',   20, 7),
        mon('mm8_z3',  'Zombie',        22, 5),
        mon('mm8_z4',  'Zombie',        24, 5),
        mon('mm8_gw5', 'Giant Wolf',    22, 6,  { w: 1, h: 2 }),
        mon('mm8_gw6', 'Giant Wolf',    21, 7,  { w: 1, h: 2 }),
        mon('mm8_s3',  'Skeleton',      24, 6),
        mon('mm8_s4',  'Skeleton',      23, 8),
        mon('mm8_ga1', 'Gargoyle',      10, 9,  { spells: 'Command, Firestorm', specialNote: 'Note C: Spellcasting Gargoyle knowing Dread Spells Command and Firestorm!' }),
        mon('mm8_z5',  'Zombie',        1,  9),
        mon('mm8_z6',  'Zombie',        2,  9),
        mon('mm8_s5',  'Skeleton',      3,  9),
        mon('mm8_s6',  'Skeleton',      4,  9),
        mon('mm8_m1',  'Mummy',         5,  9),
        mon('mm8_m2',  'Mummy',         6,  9),
        mon('mm8_s7',  'Skeleton',      23, 11),
        mon('mm8_s8',  'Skeleton',      21, 12),
        mon('mm8_m3',  'Mummy',         23, 12),
        mon('mm8_gw7', 'Giant Wolf',    21, 13, { w: 2, h: 1 }),
        mon('mm8_s9',  'Skeleton',      25, 12),
        mon('mm8_z7',  'Zombie',        25, 13),
        mon('mm8_z8',  'Zombie',        25, 14),
        mon('mm8_m4',  'Mummy',         25, 15),
        mon('mm8_s10', 'Skeleton',      25, 16),
        mon('mm8_gw8', 'Giant Wolf',    21, 14, { w: 2, h: 1 }),
        mon('mm8_gw9', 'Giant Wolf',    22, 15, { w: 2, h: 1 }),
        mon('mm8_og1', 'Ogre',          20, 15),
        mon('mm8_dw5', 'Dread Warrior', 15, 14),
        mon('mm8_dw6', 'Dread Warrior', 16, 14),
        mon('mm8_dw7', 'Dread Warrior', 15, 16),
        mon('mm8_s11', 'Skeleton',      9,  16),
        mon('mm8_dw8', 'Dread Warrior', 10, 16),
        mon('mm8_gw10','Giant Wolf',    11, 16, { w: 1, h: 2 }),
        mon('mm8_z9',  'Zombie',        6,  13),
        mon('mm8_m5',  'Mummy',         7,  14),
        mon('mm8_s12', 'Skeleton',      6,  15),
        mon('mm8_og2', 'Ogre',          8,  15),
        mon('mm8_s13', 'Skeleton',      5,  16),
        mon('mm8_s14', 'Skeleton',      7,  16),
        mon('mm8_s15', 'Skeleton',      8,  17),
        mon('mm8_gw11','Giant Wolf',    1,  14, { w: 2, h: 1 }),
        mon('mm8_og3', 'Ogre',          4,  14),
        mon('mm8_gw12','Giant Wolf',    4,  16, { w: 1, h: 2 })
      ]
    },

    // =========================================================================
    // QUEST 9 — DOUBLE QUEST (PART 1): SILVERMANE'S LAIR (Pages 30–32)
    // =========================================================================
    {
      id: 'mm9',
      questNumber: 9,
      questType: 'double',
      linkedQuestId: 'mm10',
      werewolfCurse: true,
      name: "MM Quest 9: Silvermane's Lair (Part 1)",
      wanderingMonster: '2 Dread Warriors',
      startHero: { x: 23, y: 2 },
      stairs: { x: 23, y: 1, w: 2, h: 2, corner: 'NE' },
      initialRevealed: ['R8'],
      intro: "You have reached the depths of Sinestra's fortress, her private den known as Silvermane's Lair. Look for the large mirror. It's the entry to the Realm of Reflection where the princess is imprisoned. Rub the lunarium on the mirror's surface to gain entry. Then enter the realm to rescue Princess Millandriell. However, Sinestra must be dealt with also. Find the Elven Bow of Vindication, a magical weapon that can help you destroy her. Start at the spiral stairway and search for the child and the archmage.",
      notes: "DOUBLE QUEST (PART 1 OF 2 — LINKED TO QUEST 10 WITHOUT HEALING BP OR MP!)\n\n• NOTE A (R7 Weapons Rack): First search finds a BRASS KEY (unlocks Portcullis G in Quest 10!).\n• NOTE B (R6 Mirror — MIR): Shows Princess Millandriell! When the Hero with the LUNARIUM FLASK moves adjacent, the mirror turns black — any Hero may pass through into Quest 10 (Realm of Reflection, square G)! One-way entry (cannot return via mirror).\n• NOTE C (R19 Alchemist Bench): First search finds an Elven Potion of Speed (12 Move & 2 Attacks/turn until ≥1 BP damage).\n• NOTE D (R21 Bookcase): First search finds an Elven Potion of Vision (see secret doors & gold traps until ≥1 BP damage).\n• NOTE E (R20 Trap Door): Linked tunnel back & forth with Trap Door K in Quest 10! Roll 1 combat die: Skull = -1 BP, turn ends.\n• NOTE F (R11 — SINESTRA'S INNER SANCTUM!): Place the Inner Sanctum & Sanctum Wall! ARCHMAGE SINESTRA (Move 8, 4 Atk, 4 Def, 4 BP, 9 MP; 8 Dread Spells: Dispel, Firestorm, Mind Blast, Mirror Magic, Reanimation, Restore Dread, Summon Wolves, Werewolf's Curse). Once Sinestra is defeated AND Millandriell is rescued, read Mentor's Conclusion (2,000 gold coins reward)!",
      blockedRooms: ['R1', 'R2', 'R3', 'R4', 'R5', 'R12', 'R13', 'R22', 'R14', 'R15', 'R16'],
      blockedCorridors: [
        [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],
        [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11],[0,12],[0,13],[0,14],[0,15],[0,16],[0,17],[0,18],
        [1,9],[2,9],[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],
        [1,18],[2,18],[3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18]
      ],
      rockBlocks: [
        { x: 10, y: 0,  w: 1, h: 1 },
        { x: 12, y: 6,  w: 2, h: 1 },
        { x: 21, y: 9,  w: 1, h: 1 },
        { x: 12, y: 12, w: 2, h: 1 },
        { x: 11, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 21, y: 4,  side: 'W' },
        { x: 24, y: 7,  side: 'E' },
        { x: 20, y: 7,  side: 'E', secret: true },
        { x: 19, y: 8,  side: 'S' },
        { x: 16, y: 4,  side: 'E', secret: true },
        { x: 15, y: 9,  side: 'E', note: "Door to Archmage Sinestra's Inner Sanctum (F)!" },
        { x: 21, y: 13, side: 'S', secret: true },
        { x: 20, y: 16, side: 'E' },
        { x: 17, y: 16, side: 'E' }
      ],
      traps: [
        { x: 25, y: 18, kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 2 Dread Warriors!' },
        { x: 16, y: 7,  kind: 'Spear Trap' },
        { x: 16, y: 8,  kind: 'Spear Trap' },
        { x: 16, y: 10, kind: 'Spear Trap' },
        { x: 16, y: 11, kind: 'Spear Trap' },
        { x: 17, y: 9,  kind: 'Spear Trap' },
        { x: 16, y: 9,  kind: 'Pit Trap' },
        { x: 18, y: 10, kind: 'Pit Trap' },
        { x: 20, y: 10, kind: 'Falling Block' },
        { x: 19, y: 11, kind: 'Falling Block' },
        { x: 18, y: 12, kind: 'Falling Block' },
        { x: 21, y: 15, kind: 'Spear Trap' },
        { x: 22, y: 15, kind: 'Spear Trap' },
        { x: 23, y: 15, kind: 'Spear Trap' },
        { x: 21, y: 16, kind: 'Pit Trap' },
        { x: 22, y: 16, kind: 'Falling Block' },
        { x: 23, y: 16, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Bookcase',         x: 14, y: 2,  w: 1, h: 3 },
        { kind: 'Weapons Rack',     x: 17, y: 1,  w: 3, h: 1, noteLetter: 'A', itemId: 'brass_key', note: 'Note A: Contains a Brass Key (used in Room G of Quest 10)!' },
        { kind: "Sorcerer's Table", x: 11, y: 8,  w: 2, h: 3 },
        { kind: 'Alchemist',        x: 22, y: 10, w: 3, h: 2, noteLetter: 'C', itemId: 'potion_speed_elf', note: 'Note C: Elven Potion of Speed (12 Move & 2 Attacks/turn)!' },
        { kind: 'Bookcase',         x: 22, y: 14, w: 3, h: 1, noteLetter: 'D', itemId: 'potion_vision_elf', note: 'Note D: Elven Potion of Vision (see secret doors & gold traps)!' },
        { kind: 'Table',            x: 16, y: 13, w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'mirror_gate',   x: 15, y: 1,  w: 1, h: 1, label: 'MIR (B)', note: "Note B: Princess Millandriell's Mirror! Rub Lunarium Flask here to cross one-way into Quest 10 (Realm of Reflection, square G)!" },
        { kind: 'inner_sanctum', x: 10, y: 7,  w: 6, h: 5, label: 'INNER SANCTUM (F)', note: "Note F: Archmage Sinestra's Inner Sanctum & Sanctum Wall! Defeat Sinestra and rescue Millandriell to complete the expansion!" },
        { kind: 'trap_door',     x: 18, y: 15, w: 1, h: 1, pairId: 'E/K', label: 'E', note: 'Note E: Linked to Trap Door K in Quest 10 (Realm of Reflection)! Roll 1 combat die: Skull = -1 BP, turn ends.' }
      ],
      monsters: [
        mon('mm9_og1', 'Ogre',              23, 0),
        mon('mm9_ab1', 'Abomination',       21, 2),
        mon('mm9_s1',  'Skeleton',          21, 3),
        mon('mm9_dw1', 'Dread Warrior',     22, 3),
        mon('mm9_s2',  'Skeleton',          23, 3),
        mon('mm9_s3',  'Skeleton',          22, 4),
        mon('mm9_s4',  'Skeleton',          24, 4),
        mon('mm9_dw2', 'Dread Warrior',     18, 2),
        mon('mm9_dw3', 'Dread Warrior',     20, 2),
        mon('mm9_dw4', 'Dread Warrior',     18, 3),
        mon('mm9_ab2', 'Abomination',       18, 4),
        mon('mm9_o1',  'Orc',               15, 2),
        mon('mm9_o2',  'Orc',               15, 3),
        mon('mm9_o3',  'Orc',               15, 4),
        mon('mm9_gw1', 'Giant Wolf',        16, 1,  { w: 1, h: 2 }),
        mon('mm9_gw2', 'Giant Wolf',        15, 5,  { w: 2, h: 1 }),
        mon('mm9_ea1', 'Elven Archer',      12, 4),
        mon('mm9_ea2', 'Elven Archer',      13, 4),
        mon('mm9_ew1', 'Elven Warrior',     19, 5),
        mon('mm9_ew2', 'Elven Warrior',     17, 6),
        mon('mm9_ew3', 'Elven Warrior',     18, 7),
        mon('mm9_og2', 'Ogre',              20, 6),
        mon('mm9_g1',  'Goblin',            19, 8),
        mon('mm9_s5',  'Skeleton',          22, 6),
        mon('mm9_z1',  'Zombie',            23, 6),
        mon('mm9_z2',  'Zombie',            24, 6),
        mon('mm9_s6',  'Skeleton',          22, 7),
        mon('mm9_s7',  'Skeleton',          24, 7),
        mon('mm9_z3',  'Zombie',            22, 9),
        mon('mm9_s8',  'Skeleton',          23, 9),
        mon('mm9_s9',  'Skeleton',          24, 9),
        mon('mm9_sin', 'Archmage Sinestra', 10, 9,  { label: 'Archmage Sinestra', isBoss: true }),
        mon('mm9_ea3', 'Elven Archer',      10, 7),
        mon('mm9_ea4', 'Elven Archer',      10, 11),
        mon('mm9_gw3', 'Giant Wolf',        13, 7,  { w: 2, h: 1 }),
        mon('mm9_gw4', 'Giant Wolf',        13, 11, { w: 2, h: 1 }),
        mon('mm9_og3', 'Ogre',              14, 9),
        mon('mm9_g2',  'Goblin',            18, 11),
        mon('mm9_ab3', 'Abomination',       20, 11),
        mon('mm9_g3',  'Goblin',            19, 12),
        mon('mm9_o4',  'Orc',               21, 12),
        mon('mm9_o5',  'Orc',               22, 12),
        mon('mm9_o6',  'Orc',               23, 12),
        mon('mm9_g4',  'Goblin',            24, 15),
        mon('mm9_g5',  'Goblin',            24, 16),
        mon('mm9_g6',  'Goblin',            21, 17),
        mon('mm9_g7',  'Goblin',            22, 17),
        mon('mm9_dw5', 'Dread Warrior',     19, 14),
        mon('mm9_ew4', 'Elven Warrior',     19, 15),
        mon('mm9_dw6', 'Dread Warrior',     19, 16),
        mon('mm9_ew5', 'Elven Warrior',     19, 17),
        mon('mm9_o7',  'Orc',               15, 13),
        mon('mm9_og4', 'Ogre',              15, 14),
        mon('mm9_o8',  'Orc',               14, 15),
        mon('mm9_og5', 'Ogre',              17, 16),
        mon('mm9_z4',  'Zombie',            12, 14),
        mon('mm9_dw7', 'Dread Warrior',     13, 14),
        mon('mm9_ab4', 'Abomination',       12, 15),
        mon('mm9_ab5', 'Abomination',       12, 16),
        mon('mm9_ab6', 'Abomination',       13, 16),
        mon('mm9_g8',  'Goblin',            15, 18),
        mon('mm9_g9',  'Goblin',            16, 18),
        mon('mm9_g10', 'Goblin',            17, 18)
      ]
    },

    // =========================================================================
    // QUEST 10 — DOUBLE QUEST (PART 2): REALM OF REFLECTION (Pages 32–33)
    // =========================================================================
    {
      id: 'mm10',
      questNumber: 10,
      questType: 'double',
      linkedQuestId: 'mm9',
      name: "MM Quest 10: Silvermane's Lair (Part 2 — Reflection)",
      wanderingMonster: '2 Dread Warriors',
      startHero: { x: 10, y: 5 },
      initialRevealed: ['R3'],
      intro: "Stepping through the blackened mirror in Silvermane's Lair, you emerge into the eerie Realm of Reflection! Rescue Princess Millandriell from her cell, claim the sacred Elven Bow of Vindication from the enchanted mirror, and return via the hidden trap door to destroy Archmage Sinestra!",
      notes: "DOUBLE QUEST (PART 2 OF 2 — LINKED TO QUEST 9 WITHOUT HEALING BP OR MP!)\n\n• NOTE G (R3 Cell — MIL): PRINCESS MILLANDRIELL is held here! Hand her tile to the first Hero inside. The Brass Key from Quest 9 opens Portcullis (10,3) S — OR without the key, each Hero may try once/turn to force it open by rolling 2 red dice STRICTLY LESS than their Body Points!\n• NOTE H (R5 Chest): First treasure search finds a large ruby worth 800 gold coins!\n• NOTE I (R4 Chest): Poison Needle Trap (-3 BP if undisarmed!). Contains an Elven Potion of Speed!\n• NOTE J (R13 Mirror — MIR): Shows the ELVEN BOW OF VINDICATION! When the Hero with the Lunarium Flask moves adjacent, reach in to claim the bow (4 instant-kill arrows vs monsters unless Black Shield rolled on 1 die!).\n• NOTE K (R15 Trap Door): Linked back to Trap Door E in Quest 9 (Silvermane's Lair)! Roll 1 combat die: Skull = -1 BP, turn ends.",
      blockedRooms: ['R6', 'R7', 'R8', 'R9', 'R10', 'R11', 'R12', 'R17', 'R18', 'R19', 'R20', 'R21'],
      blockedCorridors: [
        [13,0],[14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[20,0],[21,0],[22,0],[23,0],[24,0],[25,0],
        [25,1],[25,2],[25,3],[25,4],[25,5],[25,6],[25,7],[25,8],[25,9],[25,10],[25,11],[25,12],[25,13],[25,14],[25,15],[25,16],[25,17],[25,18],
        [16,9],[17,9],[18,9],[19,9],[20,9],[21,9],[22,9],[23,9],[24,9],
        [3,18],[4,18],[5,18],[6,18],[7,18],[8,18],[9,18],[10,18],[11,18],[12,18],[13,18],[14,18],[15,18],[16,18],[17,18],[18,18],[19,18],[20,18],[21,18],[22,18],[23,18],[24,18]
      ],
      rockBlocks: [
        { x: 12, y: 0,  w: 1, h: 1 },
        { x: 11, y: 3,  w: 1, h: 1 },
        { x: 9,  y: 4,  w: 1, h: 1 },
        { x: 12, y: 6,  w: 2, h: 1 },
        { x: 1,  y: 9,  w: 1, h: 1 },
        { x: 12, y: 12, w: 2, h: 1 },
        { x: 2,  y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 10, y: 0,  side: 'S', secret: true },
        { x: 8,  y: 2,  side: 'E' },
        { x: 7,  y: 3,  side: 'S' },
        { x: 10, y: 3,  side: 'S', portcullis: true, locked: 'brass_key', note: 'Note G Locked Portcullis: Opens with Brass Key from Quest 9 OR force open by rolling 2d6 < Hero Body Points!' },
        { x: 4,  y: 9,  side: 'N' },
        { x: 8,  y: 9,  side: 'S', secret: true },
        { x: 8,  y: 13, side: 'N', secret: true },
        { x: 1,  y: 14, side: 'W' }
      ],
      traps: [
        { x: 0, y: 12, kind: 'Wandering Monster Trap', note: 'Ambushes Heroes with 2 Dread Warriors!' },
        { x: 3, y: 1,  kind: 'Falling Block' },
        { x: 7, y: 12, kind: 'Pit Trap' },
        { x: 8, y: 12, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Chest', x: 3, y: 3,  w: 1, h: 1, noteLetter: 'I', trapped: true, itemId: 'potion_speed_elf', note: 'Note I: Poison Needle Trap (-3 BP)! Contains an Elven Potion of Speed!' },
        { kind: 'Rack',  x: 1, y: 7,  w: 3, h: 2 },
        { kind: 'Chest', x: 6, y: 8,  w: 1, h: 1, noteLetter: 'H', gold: 800, note: 'Note H: Large ruby worth 800 gold coins!' },
        { kind: 'Table', x: 7, y: 14, w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'princess_tile', x: 11, y: 4,  w: 1, h: 1, label: 'MIL (G)', note: 'Note G: Princess Millandriell! Rescued here — keep her safe and return via Trap Door K to defeat Sinestra!' },
        { kind: 'mirror_gate',   x: 5,  y: 10, w: 1, h: 1, label: 'MIR (J)', note: 'Note J: Mirror of the Elven Bow of Vindication! Hero with Lunarium Flask reaches in to claim the bow (4 instant-kill arrows)!' },
        { kind: 'trap_door',     x: 4,  y: 16, w: 1, h: 1, pairId: 'K/E', label: 'K', note: "Note K: Linked back to Trap Door E in Quest 9 (Silvermane's Lair)! Roll 1 combat die: Skull = -1 BP, turn ends." }
      ],
      monsters: [
        mon('mm10_dw1', 'Dread Warrior', 1,  0),
        mon('mm10_dw2', 'Dread Warrior', 3,  0),
        mon('mm10_dw3', 'Dread Warrior', 5,  0),
        mon('mm10_ew1', 'Elven Warrior', 5,  1),
        mon('mm10_gw1', 'Giant Wolf',    7,  1,  { w: 2, h: 1 }),
        mon('mm10_gw2', 'Giant Wolf',    6,  2,  { w: 2, h: 1 }),
        mon('mm10_ew2', 'Elven Warrior', 5,  3),
        mon('mm10_dw4', 'Dread Warrior', 6,  3),
        mon('mm10_og1', 'Ogre',          10, 2),
        mon('mm10_gw3', 'Giant Wolf',    10, 6,  { w: 2, h: 1 }),
        mon('mm10_s1',  'Skeleton',      1,  4),
        mon('mm10_s2',  'Skeleton',      4,  4),
        mon('mm10_s3',  'Skeleton',      2,  5),
        mon('mm10_z1',  'Zombie',        3,  6),
        mon('mm10_m1',  'Mummy',         4,  6),
        mon('mm10_z2',  'Zombie',        4,  7),
        mon('mm10_s4',  'Skeleton',      2,  9),
        mon('mm10_z3',  'Zombie',        3,  9),
        mon('mm10_g1',  'Goblin',        5,  5),
        mon('mm10_ga1', 'Gargoyle',      7,  5),
        mon('mm10_og2', 'Ogre',          6,  6),
        mon('mm10_g2',  'Goblin',        8,  6),
        mon('mm10_o1',  'Orc',           5,  7),
        mon('mm10_o2',  'Orc',           8,  8),
        mon('mm10_ab1', 'Abomination',   6,  9),
        mon('mm10_o3',  'Orc',           7,  9),
        mon('mm10_o4',  'Orc',           9,  9),
        mon('mm10_og3', 'Ogre',          5,  11),
        mon('mm10_o5',  'Orc',           6,  11),
        mon('mm10_o6',  'Orc',           6,  12),
        mon('mm10_g3',  'Goblin',        7,  11),
        mon('mm10_g4',  'Goblin',        8,  11),
        mon('mm10_gw4', 'Giant Wolf',    10, 12, { w: 2, h: 1 }),
        mon('mm10_o7',  'Orc',           7,  13),
        mon('mm10_ab2', 'Abomination',   6,  14),
        mon('mm10_ab3', 'Abomination',   6,  15),
        mon('mm10_s5',  'Skeleton',      5,  16),
        mon('mm10_s6',  'Skeleton',      2,  14),
        mon('mm10_ew3', 'Elven Warrior', 4,  14),
        mon('mm10_dw5', 'Dread Warrior', 3,  15),
        mon('mm10_dw6', 'Dread Warrior', 2,  16),
        mon('mm10_ew4', 'Elven Warrior', 3,  16),
        mon('mm10_dw7', 'Dread Warrior', 1,  18)
      ]
    }
  ];

  global.HQ_EXPANSIONS.register({
    id: 'mage_mirror',
    name: 'The Mage of the Mirror',
    shortName: 'Mage of the Mirror',
    icon: '🪞',
    subtitle: '10 Official Quests • Ready',
    description: '10 Official Elf Quest Pack adventures: 3 Elf Solo Trials, Gliness Fen Werewolves, Quicksand, Mirrors, and the Double Quest Finale against Archmage Sinestra!',
    theme: { accent: '#c58fff', bg: '#1b1426' },
    mentorIntro: MENTOR_INTRO,
    conclusion: CONCLUSION,
    rules: MAGE_MIRROR_RULES,
    dreadSpells: MAGE_MIRROR_SPELLS,
    monsters: MAGE_MIRROR_MONSTERS,
    monsterArt: MAGE_MIRROR_ART,
    items: MAGE_MIRROR_ITEMS,
    treasureCards: MAGE_MIRROR_TREASURE_CARDS,
    quests: QUESTS
  });
})(window);
