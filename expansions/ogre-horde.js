/**
 * HeroQuest Expansion: Against the Ogre Horde (F9528)
 * Modular expansion pack for NightShadow's Dungeon Helper.
 *
 * Registers:
 *  - 12+ official Ogre Horde enemies, bosses, & allies with bespoke 640x480 WebP portraits
 *  - Multi-phase bosses (Spawn of the Pit 2-phase, Gruzbella Hammerhand 3-phase)
 *  - Official items, treasures, & allies (Bone Battleaxe, Bone Longsword, Bloodred Chainmail,
 *    Festral's Ring of Power, Ogre Supply Crate Potion, Ogre Mercenary, Wolf Animal Ally)
 *  - 3 Official Dread Sorcerer Spells (Mind Lock, Dominate, Mind Burst)
 *  - Complete Expansion Rules (Stone Doorways, Swinging Blade Traps, Pits of Darkness,
 *    Supply Crates, Large Monsters, Multi-Phase Enemies, World's End Tournament & Trophy Tiles)
 *  - All 10 official Against the Ogre Horde Quests (Quests 1–3 World's End Tournament Arena,
 *    Quests 4–10 Dirgrusht Ogre Fortress)
 */
(function (global) {
  'use strict';
  if (!global.HQ_EXPANSIONS) return;

  const ART = {
    'Ogre Warrior':     'expansions/assets/ogre-horde/ogre_warrior.webp',
    'Ogre Champion':    'expansions/assets/ogre-horde/ogre_champion.webp',
    'Ogre Commander':   'expansions/assets/ogre-horde/ogre_commander.webp',
    'Ogre Lord':        'expansions/assets/ogre-horde/ogre_lord.webp',
    'Orc Archer':       'expansions/assets/ogre-horde/orc_archer.webp',
    'Goblin Archer':    'expansions/assets/ogre-horde/goblin_archer.webp',
    'Skeleton Archer':  'expansions/assets/ogre-horde/skeleton_archer.webp',
    'Ogre Mercenary':   'expansions/assets/ogre-horde/ogre_mercenary.webp',
    'Wolf':             'expansions/assets/ogre-horde/wolf_ally.webp',
    'Gruzbella':        'expansions/assets/ogre-horde/gruzbella.webp',
    'Spawn of the Pit': 'expansions/assets/ogre-horde/spawn_of_the_pit.webp',
    'Festral':          'expansions/assets/ogre-horde/festral.webp',
    'Guardian Effigy':  'expansions/assets/ogre-horde/orc_archer.webp'
  };

  const MONSTERS = {
    'Ogre Warrior': {
      code: 'OW', bp: 5, atk: 5, def: 4, move: 6, mp: 1,
      color: '#5a6e38', sfx: 'sfx_orc', isBoss: false,
      desc: 'Towering Dirgrusht ogre foot-soldier armed with a spiked battle club and iron-studded hide (Move 6, 5 Atk, 4 Def, 5 BP, 1 MP).'
    },
    'Ogre Champion': {
      code: 'OCh', bp: 6, atk: 5, def: 4, move: 6, mp: 1, large: true,
      color: '#6b5328', sfx: 'sfx_gargoyle', isBoss: false,
      desc: 'Large (2×1) iron-helmed ogre champion. Attacks any creature on its surrounding 10 squares (Move 6, 5 Atk, 4 Def, 6 BP, 1 MP).'
    },
    'Ogre Commander': {
      code: 'OCm', bp: 6, atk: 6, def: 5, move: 4, mp: 2, large: true,
      color: '#733824', sfx: 'sfx_gargoyle', isBoss: false,
      desc: 'Large (2×1) horned-helm ogre field commander clad in massive iron plates (Move 4, 6 Atk, 5 Def, 6 BP, 2 MP).'
    },
    'Ogre Lord': {
      code: 'OL', bp: 10, atk: 6, def: 6, move: 4, mp: 5, large: true, isBoss: true,
      color: '#661a24', sfx: 'sfx_gargoyle',
      desc: 'Ekur, Lord of the Dirgrusht Ogre Horde! Massive 2×1 tyrant wielding a colossal war-axe (Move 4, 6 Atk, 6 Def, 10 BP, 5 MP). Drops his jewel-encrusted crown (450g) when slain.'
    },
    'Orc Archer': {
      code: 'OA', bp: 1, atk: 3, atkLabel: '3(1)', def: 2, move: 8, mp: 2,
      color: '#3f6e34', sfx: 'sfx_orc', isBoss: false,
      desc: 'Ranged Orc marksman: attacks any Hero in line of sight with 3 Attack Dice (1 Attack Die only if adjacent!).'
    },
    'Goblin Archer': {
      code: 'GA', bp: 1, atk: 2, atkLabel: '2(1)', def: 1, move: 10, mp: 1,
      color: '#4f7a2c', sfx: 'sfx_goblin', isBoss: false,
      desc: 'Nimble ranged Goblin archer: attacks any Hero in line of sight with 2 Attack Dice (1 Attack Die only if adjacent!).'
    },
    'Skeleton Archer': {
      code: 'SA', bp: 1, atk: 2, atkLabel: '2(1)', def: 2, move: 6, mp: 0,
      color: '#6c685e', sfx: 'sfx_skeleton', isBoss: false,
      desc: 'Undead skeletal bowman: fires arrows at any Hero in line of sight with 2 Attack Dice (1 Attack Die only if adjacent!).'
    },
    'Ogre Mercenary': {
      code: 'OM', bp: 5, atk: 4, def: 4, move: 6, mp: 1, isMercenary: true, hireCost: 200, retainCost: 100,
      color: '#466c44', sfx: 'sfx_orc', isBoss: false,
      desc: 'Ally Mercenary (200g hire / 100g retain, max 1): Sparring partner of Gruzbella! Moves, opens doors, attacks (4 Atk), and defends (4 Def, 5 BP). Cannot use items or search.'
    },
    'Wolf': {
      code: 'Wf', bp: 5, atk: 3, def: 2, move: 10, mp: 1, isMercenary: true, hireCost: 0,
      color: '#4c5f73', sfx: 'sfx_orc', isBoss: false,
      desc: 'Faithful Animal Ally (free for parties of fewer than 4 Heroes): Move 10, attacks orthogonally OR diagonally with 3 Attack Dice! Cannot open doors or use items (adjacent Hero may feed potions).'
    },
    'Spawn of the Pit': {
      code: 'SP', bp: 4, atk: 4, def: 3, move: 6, mp: 3, isBoss: true,
      color: '#7a1f36', sfx: 'sfx_gargoyle',
      desc: 'Multi-Phase Tournament Abomination! Phase 1: 4 Atk / 3 Def / 6 Move / 4 BP / 3 MP. At 0 BP, DO NOT REMOVE — erupts into Phase 2 (Enraged: 5 Atk / 1 Def / 10 Move / 6 BP / 1 MP)!'
    },
    'Gruzbella': {
      code: 'Gz', bp: 5, atk: 4, def: 6, move: 5, mp: 4, large: true, isBoss: true,
      color: '#8c4b1e', sfx: 'sfx_gargoyle',
      desc: 'Gruzbella Hammerhand — Master of Battle! Large (2×1) 3-Phase Boss (Confident → Determined → Reckless) + 3 once-per-battle free abilities: Break, Resilience, Deflect!'
    },
    'Festral': {
      code: 'Fs', bp: 3, atk: 4, def: 5, move: 6, mp: 8, isBoss: true,
      color: '#4d1b6e', sfx: 'sfx_mummy',
      desc: 'Festral the Dread Sorcerer! Master of the Pit of Dread (Move 6, 4 Atk, 5 Def, 3 BP, 8 MP). Casts Mind Burst (×3), Mind Lock (×3), and Dominate (×3)!'
    },
    'Guardian Effigy': {
      code: 'GE', bp: 2, atk: 3, def: 5, move: 0, mp: 0, isBoss: false,
      color: '#5c6652', sfx: 'sfx_gargoyle',
      desc: 'Stationary magical Orc statue guarding the Iron Gate (Quest 4 Note D). Launches a 3-Attack-Die fireball at any Hero in line of sight each turn. Cannot move; immune to all spells.'
    }
  };

  const ITEMS = [
    {
      id: 'bone_battleaxe', name: 'Bone Battleaxe', icon: '🪓',
      category: 'weapon', source: 'Tournament Treasure', cost: 0, slot: 'mainHand',
      twoHanded: true, atkBonus: 4,
      modSummary: '4 Attack Dice • Two-Handed (No Shield • Unsellable)',
      desc: 'Massive jagged bone axe won from a World\'s End Tournament chest (roll 7 on 2d6). Grants 4 Attack Dice; two-handed (cannot use shield). Cannot be sold.'
    },
    {
      id: 'bone_longsword', name: 'Bone Longsword', icon: '🦴',
      category: 'weapon', source: 'Quest 4 Loot', cost: 0, slot: 'mainHand',
      atkBonus: 3, diagonal: true,
      modSummary: '3 Attack Dice • Diagonal Attack (Unsellable)',
      desc: 'Wicked serrated blade carved from giant bone (Quest 4 Note C). Grants 3 Attack Dice and allows diagonal attacks. Cannot be sold.'
    },
    {
      id: 'bloodred_chainmail', name: 'Bloodred Chainmail', icon: '🛡️',
      category: 'armor', source: 'Quest 7 Loot', cost: 0, slot: 'chest',
      defBonus: 1,
      modSummary: '+1 Defend Die (3 Total) • No Move Penalty',
      desc: 'Crimson-forged ogre-steel chainmail found in Quest 7 (Note C). Grants 1 extra Defend Die (3 total) with no movement penalty. May be combined with Helmet & Shield.'
    },
    {
      id: 'festrals_ring_of_power', name: "Festral's Ring of Power", icon: '💍',
      category: 'artifact', source: 'Quest 8 Artifact', cost: 0,
      modSummary: 'Quest 8 Key Artifact • Hurl into Pit of Dread!',
      desc: 'Dark iron band hidden in a hollowed-out book in Quest 8 (Note B). Must be hurled into the Pit of Dread to destroy the wellspring and complete Quest 8.'
    },
    {
      id: 'ogre_supply_potion', name: 'Potion of Healing (Supply Crate)', icon: '🧪',
      category: 'potion', source: 'Supply Crate', cost: 0, consumable: true,
      effect: 'heal', healBp: 4,
      modSummary: 'Restores 1 Red Die (1d6) of Lost Body Points',
      desc: 'Smuggled into the fortress by Gruzbella Hammerhand (4 per Supply Crate). Drink at any time to restore 1 red die roll (1d6) of lost Body Points.'
    },
    {
      id: 'hire_ogre_mercenary', name: 'Hire Ogre Mercenary', icon: '👹',
      category: 'mercenary', source: 'Armory (Ogre Horde)', cost: 200,
      modSummary: '200g Hire / 100g Retain • Move 6, 4 Atk, 4 Def, 5 BP',
      desc: 'Recruit Gruzbella\'s trusted ogre sparring partner between quests (max 1 per party). Moves 6, attacks with 4 dice, defends with 4 dice, 5 BP, 1 MP. Retain next quest for 100g.'
    },
    {
      id: 'recruit_wolf_ally', name: 'Wolf (Animal Ally)', icon: '🐺',
      category: 'mercenary', source: 'Animal Ally (<4 Heroes)', cost: 0,
      modSummary: 'Free for <4 Hero Parties • Move 10, 3 Atk (Diag), 2 Def, 5 BP',
      desc: 'Loyal hunting wolf joining parties of fewer than 4 Heroes. Move 10, attacks orthogonally or diagonally with 3 dice, defends with 2 dice, 5 BP. Cannot open doors or use items.'
    }
  ];

  const TREASURE_CARDS = [
    { id: 'oh_tr_crate',   outcome: 'found', title: 'Hidden Ogre Ration Pouch!', icon: '🧪', gold: 0,   itemId: 'ogre_supply_potion', desc: 'You discover a waxed-leather flask tucked behind a barrel — restores 1d6 lost Body Points!' },
    { id: 'oh_tr_tribute', outcome: 'found', title: 'Dirgrusht War Tribute!',   icon: '🪙', gold: 150, itemId: '', desc: 'A heavy iron coffer stamped with the Dirgrusht tusks yields 150 Gold Coins!' },
    { id: 'oh_tr_trophy',  outcome: 'found', title: 'Arena Champion Medallion!', icon: '🏆', gold: 100, itemId: '', desc: 'A gilded World\'s End Arena medallion worth 100 Gold Coins!' }
  ];

  const DREAD_SPELLS = [
    {
      name: 'Mind Lock',
      desc: 'Caster & target Hero both roll combat dice equal to their Mind Points. Target is frozen for 1 turn per skull rolled by the caster (defends with 1 die, cannot move or act). At the end of each frozen turn, discard 1 Mind Lock card & roll MP dice; 3+ skulls breaks the spell.'
    },
    {
      name: 'Dominate',
      desc: 'Caster & target Hero both roll combat dice equal to their Mind Points. If the caster rolls 2+ skulls, Zargon immediately takes that Hero\'s full move and action (including attacking allies or walking into the Pit of Dread!). Ends at end of Zargon\'s turn.'
    },
    {
      name: 'Mind Burst',
      desc: 'Discard 1 Mind Burst card from the caster\'s reserve. Both caster and target Hero roll combat dice equal to their Mind Points. Whoever rolls MORE skulls deals the skull difference in Mind Point damage to the other! (At 0 MP, a Hero enters Shock: 1 Move die, 1 Atk, 2 Def.)'
    }
  ];

  const RULES = [
    {
      title: "World's End Tournament (Quests 1–3)",
      text: 'Alternating activations! Defender Team goes first each round, activating 1 figure, then Challenger Team activates 1 Hero, alternating until all figures are activated. A Solo Combatant (last figure on their team) gets a bonus Basic Maneuver (move OR 2-die adjacent attack) after every opponent\'s turn!'
    },
    {
      title: 'Trophy Tiles & Arena Chests',
      text: 'End a turn on a Trophy Tile to claim it into your team pool (White/Black Shield +1 Def, White Skull +1 Atk, ×2 Skulls +2 Atk, +2 Healing Potion, Riposte counter-attack, OR discard any tile for +2 Move Burst of Speed!). Search an Arena Chest adjacent/diagonal and roll 2d6 (2: -3 BP, 3–4: -2 BP, 5–6: -1 BP, 7: Bone Battleaxe, 8–9: 100g, 10–11: 200g, 12: 300g).'
    },
    {
      title: 'Stone Doorways (ST)',
      text: 'Massive carved stone slabs that require brute force to open: roll base Attack Dice (no weapon/spell bonuses). On 2+ skulls, the stone door swings open for the rest of the quest! (The Wizard has only 1 base Attack Die and cannot open Stone Doorways.)'
    },
    {
      title: 'Swinging Blade Traps',
      text: 'Triggered when a Hero steps onto the red trigger square (gold overlay). A giant ceiling blade sweeps across the red square AND all adjacent white blade squares, attacking every Hero on those squares with 2 Attack Dice! (Dwarf disarms automatically; Tool Kit disarms on a shield.)'
    },
    {
      title: 'Pits of Darkness',
      text: '30-foot-deep pits that CANNOT be disarmed (can be jumped once discovered). Falling deals 1 BP (no/non-metal armor), 2 BP (metal armor), or 3 BP (Plate Mail)!'
    },
    {
      title: 'Large Monsters (2×1) & Multi-Phase Bosses',
      text: 'Ogre Champions, Commanders, Lords, Doralf, and Gruzbella occupy 2 squares and can attack any creature in their surrounding 10 squares. Multi-phase bosses (Spawn of the Pit, Gruzbella) DO NOT DIE at 0 BP in earlier phases — click "⚡ Advance Phase" in the DM spotlight to unleash their next form!'
    },
    {
      title: 'Ranged Archers & Supply Crates',
      text: 'Orc (3), Goblin (2), and Skeleton (2) Archers fire at any Hero in line of sight, but roll only 1 Attack Die against adjacent foes. Purple Supply Crates smuggled by Gruzbella grant 4 Potions of Healing (1d6 BP each) to the first Hero who searches the room.'
    },
    {
      title: 'Ogre Mercenaries & Wolf Animal Allies',
      text: 'Between quests (after Quest 3), Heroes may hire 1 Ogre Mercenary (200g hire / 100g retain). Parties with fewer than 4 Heroes may bring faithful Wolf allies (Move 10, 3 Atk orthogonal/diagonal, 2 Def, 5 BP) for free!'
    }
  ];

  const MENTOR_INTRO = "A hearty welcome to you, heroes! The runes twist and take shape on the pages of Loretome, warning of strange happenings in the land of the ogres. Zargon's latest plot targets the Dirgrusht horde, a powerful and secretive community of ogres far to the north. He seeks to corrupt the lord of the Dirgrusht clan and use their fighting prowess towards his own designs. Alas, I cannot divine the location of the Dirgrusht fortress, but Loretome reveals the identity of a potential ally who may have information for you — the reigning Master of Battle at the notorious World's End Tournament! Prove your merit in the World's End Tournament, infiltrate the Dirgrusht ogres' hold, and sever Zargon's newfound alliances!";

  const CONCLUSION = "After your thrilling escape from the fortress, the King's auxiliary forces met with you and Gruzbella to defeat the last of Ekur's most staunch followers. Gruzbella and her legion of warriors are staying with the remainder of the Dirgrusht clan to aid them in determining their next leader. Under Gruzbella's watchful guidance, we need not worry that their next lord will be one so susceptible to Dread temptations. You have foiled the insidious plot of Zargon once again — until Loretome calls again, let us revel in this worthy victory!";

  // Helper to build standard World's End Tournament Arena layout (Quests 1–3)
  // Centered cleanly on the 26x19 grid:
  //   Challenger Tile (4x4): x=5..8, y=7..10
  //   Central Arena  (9x8):  x=9..17, y=5..12
  //   Defender Tile  (4x4):  x=18..21, y=7..10
  function makeArenaLayout() {
    return {
      questType: 'tournament',
      wanderingMonster: 'None (Tournament Arena — no Treasure Deck searches)',
      startHero: { x: 6, y: 8 },
      initialRevealed: ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10', 'R11', 'R12', 'R13', 'R14', 'R15', 'R16', 'R17', 'R18', 'R19', 'R20', 'R21', 'R22'],
      blockedRooms: [],
      rockBlocks: [
        { x: 11, y: 9, w: 1, h: 1 },
        { x: 15, y: 8, w: 1, h: 1 }
      ],
      doors: [
        { x: 8,  y: 8, side: 'E', open: true, note: 'Challenger Arena Gate (North Half): Raises at the start of battle!' },
        { x: 8,  y: 9, side: 'E', open: true, note: 'Challenger Arena Gate (South Half): Raises at the start of battle!' },
        { x: 18, y: 8, side: 'W', open: true, note: 'Defender Arena Gate (North Half): Raises at the start of battle!' },
        { x: 18, y: 9, side: 'W', open: true, note: 'Defender Arena Gate (South Half): Raises at the start of battle!' }
      ],
      traps: [],
      props: [],
      specialTiles: [
        { kind: 'arena_floor',      x: 9,  y: 5,  w: 9, h: 8, label: "WORLD'S END ARENA", note: 'Central 9×8 Tournament Hall on the ancient ruins of Alvakryn. Alternating activations — Defender goes first each round!' },
        { kind: 'arena_challenger', x: 5,  y: 7,  w: 4, h: 4, label: 'CHALLENGER',        note: 'Challenger Team starting zone (4×4): Place Heroes and any Wolf allies here.' },
        { kind: 'arena_defender',   x: 18, y: 7,  w: 4, h: 4, label: 'DEFENDER',          note: 'Defender Team starting zone (4×4): Zargon places Defender combatants here (new waves spawn here in Quest 1!).' },
        { kind: 'trophy_tile',      x: 9,  y: 5,  w: 1, h: 1, label: '🏆', note: 'Trophy Tile (NW): End turn here to collect facedown Trophy Tile into team pool (or discard for +2 Move Burst of Speed!).' },
        { kind: 'trophy_tile',      x: 17, y: 5,  w: 1, h: 1, label: '🏆', note: 'Trophy Tile (NE): End turn here to collect facedown Trophy Tile into team pool.' },
        { kind: 'trophy_tile',      x: 13, y: 8,  w: 1, h: 1, label: '🏆', note: 'Trophy Tile (Center N): End turn here to collect facedown Trophy Tile into team pool.' },
        { kind: 'trophy_tile',      x: 13, y: 9,  w: 1, h: 1, label: '🏆', note: 'Trophy Tile (Center S): End turn here to collect facedown Trophy Tile into team pool.' },
        { kind: 'trophy_tile',      x: 9,  y: 12, w: 1, h: 1, label: '🏆', note: 'Trophy Tile (SW): End turn here to collect facedown Trophy Tile into team pool.' },
        { kind: 'trophy_tile',      x: 17, y: 12, w: 1, h: 1, label: '🏆', note: 'Trophy Tile (SE): End turn here to collect facedown Trophy Tile into team pool.' },
        { kind: 'arena_chest',      x: 13, y: 5,  w: 1, h: 1, label: 'CHEST', note: 'North Arena Chest: Search adjacent/diagonal & roll 2d6! (2:-3 BP, 3–4:-2 BP, 5–6:-1 BP, 7: Bone Battleaxe, 8–9: 100g, 10–11: 200g, 12: 300g)' },
        { kind: 'arena_chest',      x: 13, y: 12, w: 1, h: 1, label: 'CHEST', note: 'South Arena Chest: Search adjacent/diagonal & roll 2d6! (2:-3 BP, 3–4:-2 BP, 5–6:-1 BP, 7: Bone Battleaxe, 8–9: 100g, 10–11: 200g, 12: 300g)' }
      ]
    };
  }

  function mon(id, type, x, y, extra) {
    return extra ? { id, type, x, y, ...extra } : { id, type, x, y };
  }

  const QUESTS = [
    // =========================================================================
    // QUEST 1: THE TOURNAMENT GAUNTLET (Pages 20–21)
    // =========================================================================
    {
      ...makeArenaLayout(),
      id: 'oh1',
      questNumber: 1,
      multiPhaseBoss: true,
      name: 'OH Quest 1: The Tournament Gauntlet',
      intro: "The World's End Tournament is held on the ancient ruins of Alvakryn, where one does not wander by accident. It is bustling with formidable warriors who have traveled far and wide to win glory and riches. You will need to defeat three teams of competitors to advance and face the current reigning champions. Before you do, you will need to name your team!",
      notes: "WORLD'S END TOURNAMENT — 3 CONSECUTIVE WAVES!\nWhen a wave is defeated, immediately add the next wave to the Defender Tile (East) and continue the current round! Heroes maintain their activation tokens; Trophy Tiles do NOT replenish between waves.\n\n• WAVE 1 — Skutter Rat and the Bruisers (on board): 4 Orcs at (18,7..10) + 1 Goblin (Skutter Rat) at (20,8).\n• WAVE 2 — Death's Chosen (click Defender Tile → Spawn Wave 2): 2 Zombies at (18,8–9), 2 Skeletons at (19,7 & 19,10), 1 Dread Warrior at (21,10).\n• WAVE 3 — Spawn of the Pit (click Defender Tile → Spawn Wave 3): SOLO COMBATANT + 2-PHASE BOSS! Do NOT tell Heroes about Phase 2!\n  — Phase 1: 4 Atk, 3 Def, 6 Move, 4 BP, 3 MP.\n  — Phase 2 (Enraged — click ⚡ Advance Phase when BP hits 0!): 5 Atk, 1 Def, 10 Move, 6 BP, 1 MP!",
      tournamentWaves: [
        {
          waveNumber: 2,
          name: "Wave 2: Death's Chosen",
          monsters: [
            { id: 'oh1_w2_z1', type: 'Zombie',        x: 18, y: 8 },
            { id: 'oh1_w2_z2', type: 'Zombie',        x: 18, y: 9 },
            { id: 'oh1_w2_s1', type: 'Skeleton',      x: 19, y: 7 },
            { id: 'oh1_w2_s2', type: 'Skeleton',      x: 19, y: 10 },
            { id: 'oh1_w2_dw', type: 'Dread Warrior', x: 21, y: 10 }
          ]
        },
        {
          waveNumber: 3,
          name: 'Wave 3: Spawn of the Pit (2-Phase Boss)',
          monsters: [
            {
              id: 'oh1_w3_sp',
              type: 'Spawn of the Pit',
              label: 'Spawn of the Pit',
              x: 18, y: 9,
              isBoss: true,
              atk: 4, def: 3, move: 6, bp: 4, mp: 3,
              specialNote: 'Solo Combatant (+1 basic maneuver after each Hero turn)! SECRET 2-PHASE BOSS: Do not remove at 0 BP — click ⚡ Advance Phase to unleash Enraged form!',
              phases: [
                { label: 'Spawn of the Pit',           atk: 4, def: 3, move: 6,  bp: 4, mp: 3, specialNote: 'Phase 1 (Solo Combatant): 4 Atk, 3 Def, 6 Move, 4 BP. At 0 BP, erupts into Enraged phase!' },
                { label: 'Spawn of the Pit (Enraged)', atk: 5, def: 1, move: 10, bp: 6, mp: 1, specialNote: 'Phase 2 ENRAGED (Solo Combatant): Blinding speed (Move 10) and ferocious 5 Atk, but only 1 Def!' }
              ]
            }
          ]
        }
      ],
      monsters: [
        // Wave 1: Skutter Rat and the Bruisers
        mon('oh1_m1', 'Orc',    18, 7),
        mon('oh1_m2', 'Orc',    18, 8),
        mon('oh1_m3', 'Orc',    18, 9),
        mon('oh1_m4', 'Orc',    18, 10),
        mon('oh1_m5', 'Goblin', 20, 8, { label: 'Skutter Rat (Goblin)' })
      ]
    },

    // =========================================================================
    // QUEST 2: PROVEN WORTHY (Pages 22–23)
    // =========================================================================
    {
      ...makeArenaLayout(),
      id: 'oh2',
      questNumber: 2,
      name: 'OH Quest 2: Proven Worthy',
      intro: "The current World's End Arena champions are led by a ferocious ogre pit fighter called Doralf. They call themselves the Wolves of World's End. Defeat these opponents and you may earn the respect of the Master of Battle, who is most certainly watching.",
      notes: "WORLD'S END CHAMPIONSHIP MATCH — WOLVES OF WORLD'S END!\n\n• DEFENDER TEAM SETUP: Doralf (large 2×1 Ogre pit fighter: 6 Atk, 5 Def, 6 Move, 7 BP, 3 MP) starts at the gate (18,8–9). Zargon builds the rest of the Defender Team using the World's End Team Roster (Team Power ≤ Challenger Team Power; use the '+ Spawn Monster' button to place Doralf's teammates onto the East Defender Tile!).\n• AFTERMATH: As dust settles, Master of Battle Gruzbella Hammerhand applauds the Heroes! She hates Ekur's alliance with Zargon and offers to guide them to the Dirgrusht Fortress — IF they accept her personal duel in the arena right now (Quest 3)!",
      monsters: [
        mon('oh2_doralf', 'Ogre Commander', 18, 8, {
          w: 1, h: 2,
          label: 'Doralf (Wolves of World\'s End)',
          isBoss: true,
          atk: 6, def: 5, move: 6, bp: 7, mp: 3,
          specialNote: 'Reigning Arena Champion (Large 2×1)! Attacks any creature in his surrounding 10 squares. Use "+ Spawn Monster" to add his Wolves of World\'s End teammates up to Challenger Team Power.'
        })
      ]
    },

    // =========================================================================
    // QUEST 3: GLORY AND GOLD (Pages 24–25)
    // =========================================================================
    {
      ...makeArenaLayout(),
      id: 'oh3',
      questNumber: 3,
      multiPhaseBoss: true,
      name: 'OH Quest 3: Glory and Gold',
      intro: "You have agreed to test your mettle against Gruzbella Hammerhand, the World's End Master of Battle. She is undeniably a formidable opponent, but you are the heroes of the realm — and you have proven yourself in battle thus far.",
      notes: "DUEL AGAINST THE MASTER OF BATTLE — 3-PHASE SOLO BOSS!\nDo NOT reveal to Heroes that Gruzbella has 3 phases! She is a Solo Combatant (takes a bonus Basic Maneuver — Move OR 2-die adjacent attack — after EVERY Hero turn!) and a Large (2×1) fighter (attacks surrounding 10 squares).\n\n• ONCE-PER-BATTLE FREE ABILITIES (no action required):\n  1. BREAK: End any one spell currently active on Gruzbella.\n  2. RESILIENCE: Ignore ALL damage from one attack.\n  3. DEFLECT: Redirect an incoming attack onto any Hero in Gruzbella's surrounding 10 squares!\n\n• 3 PHASES (use ⚡ Advance Phase in spotlight whenever BP hits 0!):\n  — Phase 1 — Gruzbella the Confident: 4 Atk, 6 Def, 5 Move, 5 BP, 4 MP.\n  — Phase 2 — Gruzbella the Determined: 5 Atk, 5 Def, 7 Move, 5 BP, 4 MP.\n  — Phase 3 — Gruzbella the Reckless: 6 Atk, 1 Def, 8 Move, 5 BP, 4 MP.\n\n• VICTORY REWARD: When Gruzbella the Reckless reaches 0 BP, she shakes each Hero's hand, awards a Champion Coin Purse of 1,000 GOLD COINS, reveals the secret path to the Dirgrusht Fortress, and unlocks Ogre Mercenaries & smuggled Supply Crates!",
      monsters: [
        mon('oh3_gruzbella', 'Gruzbella', 18, 8, {
          w: 1, h: 2,
          label: 'Gruzbella the Confident',
          isBoss: true,
          atk: 4, def: 6, move: 5, bp: 5, mp: 4,
          specialNote: 'Phase 1/3 (Solo Combatant + Large 2×1). Free 1×/battle abilities: Break (end 1 spell), Resilience (negate 1 attack), Deflect (redirect attack to adjacent Hero). At 0 BP, click ⚡ Advance Phase!',
          phases: [
            { label: 'Gruzbella the Confident',  atk: 4, def: 6, move: 5, bp: 5, mp: 4, specialNote: 'Phase 1/3 (Solo Combatant • Large 2×1). Free 1× abilities: Break, Resilience, Deflect. At 0 BP → Determined!' },
            { label: 'Gruzbella the Determined', atk: 5, def: 5, move: 7, bp: 5, mp: 4, specialNote: 'Phase 2/3 DETERMINED (Solo Combatant • Large 2×1): Faster (Move 7) and harder-hitting (5 Atk)! At 0 BP → Reckless!' },
            { label: 'Gruzbella the Reckless',   atk: 6, def: 1, move: 8, bp: 5, mp: 4, specialNote: 'Phase 3/3 RECKLESS (Final Form • Solo Combatant): 6 Atk & Move 8, only 1 Def! Defeat to win 1,000g & path to Dirgrusht Fortress!' }
          ]
        })
      ]
    },

    // =========================================================================
    // QUEST 4: INFILTRATING THE FORTRESS OF OGRES (Pages 26–27)
    // =========================================================================
    {
      id: 'oh4',
      questNumber: 4,
      questType: 'group',
      name: 'OH Quest 4: Infiltrating the Fortress of Ogres',
      wanderingMonster: '4 Goblins',
      intro: "Your information led you through the unruly wilderness to the vast network of earthen tunnels surrounding the entrance to the fortress. Now it is up to you, my heroes, to find the fortress's iron gate, hidden within the coils of the caverns. But tread warily! The denizens of that fortress will surely have placed guardians and traps to protect their domain.",
      notes: "Wandering Monster: 4 Goblins.\n\n• START / EXIT: Heroes begin on the Overground Tile in the SE corner (18..25, 14..18) and must reach the Iron Gate Wooden Exit Door in the far NW corner (0,0).\n• A. CENTRAL ARMORY (R11): First Hero to search for treasure finds 1 Crossbow, 2 Potions of Healing, and 200 gold coins!\n• B. RIGGED CHEST (R14): Chest at (2,14) is rigged to the Swinging Blade Trap at (2,15–17)! Triggers if searched before disarming (or on failed disarm). Chest holds 50 gold coins.\n• C. SKILLED ORCS (R5): All 6 Orcs in this room are skilled combatants and MAY ATTACK DIAGONALLY! First Hero to search finds 1 Bone Longsword (3 Atk, diagonal, unsellable) and 60 gold coins!\n• D. GUARDIAN EFFIGY (0,18): Magical Orc statue guarding the Iron Gate passage! Move 0, 3 Atk (launches a 3-die fireball at any Hero in line of sight each turn), 5 Def, 2 BP, 0 MP. IMMUNE to all spells!",
      startHero: { x: 20, y: 15 },
      initialRevealed: ['R20', 'R21', 'C:25,14', 'C:25,15', 'C:25,16', 'C:25,17', 'C:25,18', 'C:18,18', 'C:19,18', 'C:20,18', 'C:21,18', 'C:22,18', 'C:23,18', 'C:24,18'],
      blockedRooms: ['R1', 'R2', 'R6', 'R7', 'R8', 'R12', 'R13', 'R16', 'R19'],
      rockBlocks: [
        { x: 12, y: 1,  w: 2, h: 1 },
        { x: 1,  y: 9,  w: 1, h: 1 },
        { x: 16, y: 9,  w: 1, h: 1 },
        { x: 25, y: 9,  w: 1, h: 1 },
        { x: 10, y: 12, w: 1, h: 1 },
        { x: 0,  y: 16, w: 1, h: 1 },
        { x: 12, y: 16, w: 1, h: 1 }
      ],
      doors: [
        { x: 0,  y: 0,  side: 'W', woodenExit: true, note: 'Fortress Iron Gate Exit: Reach this door to infiltrate the Dirgrusht Fortress!' },
        { x: 4,  y: 4,  side: 'E' },
        { x: 8,  y: 4,  side: 'E' },
        { x: 8,  y: 7,  side: 'E' },
        { x: 16, y: 6,  side: 'E' },
        { x: 23, y: 8,  side: 'S' },
        { x: 13, y: 11, side: 'S' },
        { x: 8,  y: 10, side: 'E' },
        { x: 7,  y: 12, side: 'S' },
        { x: 19, y: 13, side: 'S', note: 'Cavern tunnel entrance from the Overground Tile.' },
        { x: 25, y: 13, side: 'S', note: 'Eastern cavern passage (Spear Trap right inside!).' },
        { x: 17, y: 18, side: 'E', note: 'Southern cavern passage from the Overground Tile.' },
        { x: 10, y: 1,  side: 'N', secret: true },
        { x: 18, y: 8,  side: 'S', secret: true },
        { x: 17, y: 13, side: 'E', secret: true },
        { x: 1,  y: 17, side: 'S', secret: true, note: 'Leads into the Guardian Effigy (Note D) corridor!' }
      ],
      traps: [
        { x: 4,  y: 4,  kind: 'Spear Trap' },
        { x: 25, y: 13, kind: 'Spear Trap' },
        { x: 21, y: 9,  kind: 'Pit Trap' },
        { x: 10, y: 4,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1 BP unarmored, 2 BP metal armor, 3 BP plate mail!' },
        { x: 19, y: 9,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1 BP unarmored, 2 BP metal armor, 3 BP plate mail!' },
        { x: 7,  y: 18, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1 BP unarmored, 2 BP metal armor, 3 BP plate mail!' },
        { x: 11, y: 18, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1 BP unarmored, 2 BP metal armor, 3 BP plate mail!' },
        { x: 23, y: 8,  kind: 'Falling Block' },
        { x: 13, y: 16, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Throne',       x: 1,  y: 6,  w: 1, h: 1 },
        { kind: 'Table',        x: 6,  y: 5,  w: 2, h: 3, noteLetter: 'C', gold: 60, itemId: 'bone_longsword', note: 'Note C: First treasure search finds the Bone Longsword (3 Atk, diagonal) + 60 gold coins!' },
        { kind: 'Fireplace',    x: 18, y: 5,  w: 3, h: 1 },
        { kind: 'Weapons Rack', x: 10, y: 8,  w: 1, h: 3 },
        { kind: 'Chest',        x: 10, y: 11, w: 1, h: 1, noteLetter: 'A', gold: 200, itemId: 'crossbow', note: 'Note A: Contains 1 Crossbow, 2 Potions of Healing, and 200 gold coins!' },
        { kind: 'Bookcase',     x: 15, y: 9,  w: 1, h: 3 },
        { kind: 'Chest',        x: 2,  y: 14, w: 1, h: 1, noteLetter: 'B', gold: 50, note: 'Note B: Rigged to the Swinging Blade Trap at (2,15–17)! Holds 50 gold coins.' },
        { kind: 'Tomb',         x: 15, y: 15, w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'overground_tile',        x: 18, y: 14, w: 8, h: 5, label: 'OVERGROUND', note: 'Wilderness cavern mouth where the Heroes begin Quest 4.' },
        { kind: 'swinging_blade_trigger', x: 10, y: 6,  w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (10,6)–(12,6) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 11, y: 6,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (10,6) triggers).' },
        { kind: 'swinging_blade_zone',    x: 12, y: 6,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (10,6) triggers).' },
        { kind: 'swinging_blade_trigger', x: 7,  y: 13, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (7,11)–(7,13) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 7,  y: 11, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (7,13) triggers).' },
        { kind: 'swinging_blade_zone',    x: 7,  y: 12, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (7,13) triggers).' },
        { kind: 'swinging_blade_zone',    x: 2,  y: 15, w: 1, h: 1, note: 'Note B Swinging Blade Sweep Zone: Triggered by Chest (2,14)!' },
        { kind: 'swinging_blade_zone',    x: 2,  y: 16, w: 1, h: 1, note: 'Note B Swinging Blade Sweep Zone: Triggered by Chest (2,14)!' },
        { kind: 'swinging_blade_zone',    x: 2,  y: 17, w: 1, h: 1, note: 'Note B Swinging Blade Sweep Zone: Triggered by Chest (2,14)!' }
      ],
      monsters: [
        // R3
        mon('oh4_m1',  'Dread Warrior',   9,  1),
        mon('oh4_m2',  'Ogre Warrior',    10, 2),
        mon('oh4_m3',  'Dread Warrior',   9,  5),
        // R4
        mon('oh4_m4',  'Zombie',          3,  4),
        mon('oh4_m5',  'Skeleton Archer', 2,  5),
        mon('oh4_m6',  'Zombie',          4,  6),
        mon('oh4_m7',  'Skeleton Archer', 3,  7),
        // R5 (Note C — Skilled Orcs attack diagonally!)
        mon('oh4_m8',  'Orc', 6, 4, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        mon('oh4_m9',  'Orc', 7, 4, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        mon('oh4_m10', 'Orc', 8, 6, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        mon('oh4_m11', 'Orc', 6, 8, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        mon('oh4_m12', 'Orc', 7, 8, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        mon('oh4_m13', 'Orc', 8, 8, { specialNote: 'Note C: Skilled combatant — may attack diagonally!' }),
        // Corridor & R11 (A)
        mon('oh4_m14', 'Abomination', 9,  6),
        mon('oh4_m15', 'Gargoyle',    13, 7),
        // R9
        mon('oh4_m16', 'Dread Warrior', 18, 6),
        mon('oh4_m17', 'Dread Warrior', 19, 6),
        mon('oh4_m18', 'Dread Warrior', 20, 6),
        mon('oh4_m19', 'Abomination',   20, 8),
        // R18
        mon('oh4_m20', 'Goblin', 17, 11),
        mon('oh4_m21', 'Goblin', 19, 11),
        mon('oh4_m22', 'Goblin', 20, 11),
        mon('oh4_m23', 'Goblin', 18, 12),
        mon('oh4_m24', 'Goblin', 20, 13),
        // R17
        mon('oh4_m25', 'Mummy',    14, 13),
        mon('oh4_m26', 'Skeleton', 16, 13),
        mon('oh4_m27', 'Mummy',    15, 14),
        mon('oh4_m28', 'Skeleton', 17, 14),
        mon('oh4_m29', 'Skeleton', 17, 15),
        // R14 (B) & R15
        mon('oh4_m30', 'Skeleton', 3, 14),
        mon('oh4_m31', 'Skeleton', 3, 16),
        mon('oh4_m32', 'Orc',      6, 13),
        mon('oh4_m33', 'Orc',      5, 15),
        mon('oh4_m34', 'Orc',      8, 16),
        // Note D: Guardian Effigy
        mon('oh4_effigy', 'Guardian Effigy', 0, 18, {
          label: 'Guardian Effigy (Note D)',
          atk: 3, def: 5, move: 0, bp: 2, mp: 0,
          specialNote: 'Note D: Magical Orc statue guarding the Iron Gate! Launches a 3-Attack-Die fireball at any Hero in line of sight each turn. Cannot move; immune to all spells.'
        })
      ]
    },

    // =========================================================================
    // QUEST 5: BEYOND THE GATE (Pages 28–29)
    // =========================================================================
    {
      id: 'oh5',
      questNumber: 5,
      questType: 'group',
      holdCentralRoom: true,
      name: 'OH Quest 5: Beyond the Gate',
      wanderingMonster: 'Dread Warrior',
      intro: "You have found the entrance to the ogre fortress, marked by a worn but sturdy iron gate. You must now strike at their raiding parties and destroy the subterranean war room where they plan and execute their raids. To do so, you must keep the central chamber free of monsters for at least one hero's turn, then escape.",
      notes: "Wandering Monster: Dread Warrior.\n\n• OBJECTIVE: Heroes enter via the Iron Gate on the East edge (25,9) and CANNOT exit via the South Exit Door (6,18) until the Central Chamber (C) is completely free of monsters and occupied solely by Heroes for 1 full Hero turn!\n• A. EMERALD CHEST (R20): First Hero to search finds a cluster of emeralds worth 300 gold coins.\n• B. WEST TOMB (R4): First Hero to search finds 300 gold coins.\n• C. WAR ROOM (R11): Clear all monsters and hold the room for 1 full Hero turn! Contains raid loot totaling 600 gold coins + 1 Potion of Healing.\n• D. AMBUSH TRIGGER (X at 20,0): If a Hero steps onto square X (20,0), the secret door at (20,1) N swings open and all Orcs in Room D immediately activate!\n• SUPPLY CRATE (R8, 21,4): Gruzbella's smuggled Supply Crate — first search yields 4 Potions of Healing (1d6 BP each)!",
      startHero: { x: 25, y: 9 },
      initialRevealed: ['C:25,9', 'C:25,10'],
      blockedRooms: ['R2', 'R5', 'R12', 'R14', 'R16', 'R18', 'R19'],
      rockBlocks: [
        { x: 0,  y: 2,  w: 1, h: 1 },
        { x: 12, y: 1,  w: 2, h: 1 },
        { x: 24, y: 0,  w: 1, h: 1 },
        { x: 7,  y: 9,  w: 2, h: 1 },
        { x: 24, y: 9,  w: 1, h: 1 },
        { x: 9,  y: 12, w: 1, h: 1 },
        { x: 1,  y: 18, w: 1, h: 1 },
        { x: 11, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 25, y: 9,  side: 'E', ironEntrance: true, note: 'Fortress Iron Gate Entrance.' },
        { x: 6,  y: 18, side: 'S', woodenExit: true,   note: 'Fortress Exit: Locked until Central War Room (C) is cleared and held for 1 full Hero turn! (Beware Spear Trap on threshold!)' },
        { x: 3,  y: 1,  side: 'N' },
        { x: 10, y: 1,  side: 'N' },
        { x: 15, y: 1,  side: 'N' },
        { x: 16, y: 0,  side: 'E' },
        { x: 22, y: 1,  side: 'N' },
        { x: 24, y: 2,  side: 'E' },
        { x: 16, y: 5,  side: 'E' },
        { x: 9,  y: 9,  side: 'E', stoneDoor: true, note: 'Stone Doorway into Central War Room (C): Roll base Attack Dice; 2 skulls forces it open!' },
        { x: 11, y: 11, side: 'S', stoneDoor: true, note: 'Stone Doorway leaving Central War Room (C): Roll base Attack Dice; 2 skulls forces it open!' },
        { x: 25, y: 8,  side: 'S', stoneDoor: true, note: 'Stone Doorway sealing northern passage: 2 skulls on base Attack Dice to open.' },
        { x: 25, y: 10, side: 'S', stoneDoor: true, note: 'Stone Doorway sealing southern passage: 2 skulls on base Attack Dice to open.' },
        { x: 8,  y: 11, side: 'E' },
        { x: 7,  y: 17, side: 'S' },
        { x: 16, y: 17, side: 'S' },
        { x: 24, y: 16, side: 'E' },
        { x: 3,  y: 4,  side: 'N', secret: true },
        { x: 20, y: 1,  side: 'N', secret: true, note: 'Note D: Opens automatically when a Hero steps on X (20,0)!' },
        { x: 21, y: 6,  side: 'W', secret: true },
        { x: 24, y: 8,  side: 'E', secret: true },
        { x: 17, y: 17, side: 'N', secret: true },
        { x: 20, y: 17, side: 'N', secret: true }
      ],
      traps: [
        { x: 25, y: 3,  kind: 'Spear Trap' },
        { x: 25, y: 7,  kind: 'Spear Trap' },
        { x: 6,  y: 18, kind: 'Spear Trap' },
        { x: 9,  y: 3,  kind: 'Pit Trap' },
        { x: 10, y: 3,  kind: 'Pit Trap' },
        { x: 11, y: 3,  kind: 'Pit Trap' },
        { x: 23, y: 7,  kind: 'Pit Trap' },
        { x: 11, y: 6,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 18, y: 5,  kind: 'Falling Block' },
        { x: 18, y: 6,  kind: 'Falling Block' },
        { x: 6,  y: 11, kind: 'Falling Block' },
        { x: 12, y: 16, kind: 'Falling Block' },
        { x: 13, y: 17, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Tomb',         x: 2,  y: 6,  w: 2, h: 3, noteLetter: 'B', gold: 300, note: 'Note B: First treasure search finds 300 gold coins!' },
        { kind: 'Table',        x: 14, y: 8,  w: 2, h: 3, noteLetter: 'C', gold: 600, itemId: 'potion_healing', note: 'Note C (War Room): Clear & hold for 1 full Hero turn! Loot: 600 gold coins + 1 Potion of Healing.' },
        { kind: 'Weapons Rack', x: 12, y: 11, w: 3, h: 1 },
        { kind: 'Rack',         x: 5,  y: 14, w: 2, h: 3 },
        { kind: 'Bookcase',     x: 14, y: 13, w: 3, h: 1 },
        { kind: 'Fireplace',    x: 17, y: 13, w: 1, h: 3 },
        { kind: 'Chest',        x: 19, y: 14, w: 1, h: 1, noteLetter: 'A', gold: 300, note: 'Note A: Cluster of emeralds worth 300 gold coins!' },
        { kind: 'Table',        x: 21, y: 14, w: 3, h: 2 }
      ],
      specialTiles: [
        { kind: 'spawn_x',                x: 20, y: 0,  w: 1, h: 1, label: 'X', note: 'Note D Ambush Trigger: Stepping here opens the secret door at (20,1) and activates all Orcs in Room D!' },
        { kind: 'supply_crate',           x: 21, y: 4,  w: 1, h: 1, label: 'CRATE', note: "Gruzbella's Supply Crate (R8): First Hero to search this room receives 4 Potions of Healing (1d6 BP each)!" },
        { kind: 'swinging_blade_trigger', x: 20, y: 18, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (20,18)–(22,18) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 21, y: 18, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (20,18) triggers).' },
        { kind: 'swinging_blade_zone',    x: 22, y: 18, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (20,18) triggers).' }
      ],
      monsters: [
        mon('oh5_m1',  'Ogre Warrior',  7,  0),
        mon('oh5_m2',  'Orc',           25, 0),
        mon('oh5_m3',  'Orc',           13, 18),
        // R1 & R4 (B)
        mon('oh5_m4',  'Skeleton', 1, 1),
        mon('oh5_m5',  'Skeleton', 1, 2),
        mon('oh5_m6',  'Skeleton', 4, 2),
        mon('oh5_m7',  'Skeleton', 2, 3),
        mon('oh5_m8',  'Mummy',    1, 4),
        mon('oh5_m9',  'Mummy',    4, 4),
        // R3 & R6
        mon('oh5_m10', 'Ogre Champion', 9,  4, { w: 1, h: 2 }),
        mon('oh5_m11', 'Orc',           10, 5),
        mon('oh5_m12', 'Orc',           11, 5),
        mon('oh5_m13', 'Ogre Warrior',  14, 3),
        mon('oh5_m14', 'Ogre Warrior',  15, 5),
        // R7 (D) & R9
        mon('oh5_m15', 'Orc',    17, 1),
        mon('oh5_m16', 'Orc',    18, 2),
        mon('oh5_m17', 'Orc',    19, 2),
        mon('oh5_m18', 'Orc',    19, 3),
        mon('oh5_m19', 'Goblin', 18, 8),
        // R11 (C — War Room)
        mon('oh5_m20', 'Dread Warrior', 14, 7),
        mon('oh5_m21', 'Dread Warrior', 15, 7),
        mon('oh5_m22', 'Dread Warrior', 10, 8),
        mon('oh5_m23', 'Abomination',   11, 10),
        // R22 & R15
        mon('oh5_m24', 'Abomination', 7, 10),
        mon('oh5_m25', 'Abomination', 5, 11),
        mon('oh5_m26', 'Goblin',      7, 11),
        mon('oh5_m27', 'Goblin',      7, 12),
        mon('oh5_m28', 'Goblin',      6, 13),
        mon('oh5_m29', 'Goblin',      7, 14),
        mon('oh5_m30', 'Goblin',      7, 15),
        mon('oh5_m31', 'Gargoyle',    8, 15),
        mon('oh5_m32', 'Goblin',      7, 16),
        mon('oh5_m33', 'Goblin',      5, 17),
        // R17, R20 (A), R21
        mon('oh5_m34', 'Ogre Warrior', 15, 15),
        mon('oh5_m35', 'Orc',          17, 16),
        mon('oh5_m36', 'Orc',          14, 17),
        mon('oh5_m37', 'Zombie',       18, 14),
        mon('oh5_m38', 'Zombie',       20, 14),
        mon('oh5_m39', 'Orc',          24, 14),
        mon('oh5_m40', 'Orc',          24, 15),
        mon('oh5_m41', 'Orc',          21, 16),
        mon('oh5_m42', 'Abomination',  22, 16),
        mon('oh5_m43', 'Abomination',  23, 16)
      ]
    },

    // =========================================================================
    // QUEST 6: LAIR OF THE OGRE HORDE (Pages 30–31)
    // =========================================================================
    {
      id: 'oh6',
      questNumber: 6,
      questType: 'group',
      name: 'OH Quest 6: Lair of the Ogre Horde',
      wanderingMonster: '3 Orcs',
      intro: "In order to reach the heart of the fortress, you must make your way through the lair that houses the might of the Dirgrusht ogre horde. Be wary not to alert these forces to your presence; even you might be hard-pressed to best an entire army.",
      notes: "Wandering Monsters: 3 Orcs.\n\n• ENTRY / EXIT: Enter from North Iron Door (12,0) and escape via South Wooden Exit Door (12,18).\n• A. NORTH TOMB (R3): First Hero to search finds 200 gold coins in the chest.\n• B. ALERT CORRIDORS (surrounding Central Chamber R11): During Zargon's turn, if ANY Hero stands in any corridor marked B (north, west, or south of R11), roll 1 red die: 1–2 = ALL monsters in R11 activate and the door (9,9) swings open! 3–6 = Nothing happens.\n• C. TOGRAK'S CHAMBER (R18): Guarded by Tograk, a high-ranked Ogre Commander (2×1, 6 Atk, 5 Def, 6 BP) and 2 Goblins.\n• D. NEXRAEL'S SANCTUM (R17): Apprentice Dread Sorcerer Nexrael (3 Atk, 4 Def, 8 Move, 1 BP, 5 MP; casts Mind Burst with a reserve of 4 cards!). First treasure search finds 2 Potions of Healing + 150 gold coins.\n• E. HORDE TREASURY (R22): One of the two chests hides a Spear Trap (1 BP if not disarmed). Together the chests hold 900 gold coins!",
      startHero: { x: 12, y: 0 },
      initialRevealed: ['C:12,0', 'C:13,0', 'C:11,0', 'C:14,0', 'C:10,0', 'C:15,0'],
      blockedRooms: ['R1', 'R2', 'R6', 'R7', 'R8', 'R9', 'R10', 'R13', 'R19'],
      rockBlocks: [
        { x: 12, y: 1,  w: 2, h: 1 },
        { x: 1,  y: 9,  w: 1, h: 1 },
        { x: 24, y: 9,  w: 1, h: 1 },
        { x: 1,  y: 15, w: 3, h: 1 },
        { x: 12, y: 17, w: 2, h: 1 },
        { x: 1,  y: 18, w: 1, h: 1 },
        { x: 24, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 12, y: 0,  side: 'N', ironEntrance: true, note: 'North Lair Entrance.' },
        { x: 12, y: 18, side: 'S', woodenExit: true,   note: 'South Exit leading deeper into the Fortress!' },
        { x: 1,  y: 6,  side: 'W' },
        { x: 4,  y: 7,  side: 'E' },
        { x: 7,  y: 8,  side: 'S' },
        { x: 9,  y: 9,  side: 'E', note: 'Central Chamber door (swings open on Note B alert roll 1–2!).' },
        { x: 20, y: 10, side: 'N' },
        { x: 19, y: 13, side: 'S' },
        { x: 2,  y: 13, side: 'S' },
        { x: 4,  y: 13, side: 'E' },
        { x: 8,  y: 13, side: 'E' },
        { x: 11, y: 13, side: 'E' },
        { x: 3,  y: 17, side: 'S' },
        { x: 9,  y: 4,  side: 'W', secret: true },
        { x: 8,  y: 12, side: 'S', secret: true },
        { x: 20, y: 15, side: 'S', secret: true },
        { x: 25, y: 16, side: 'W', secret: true }
      ],
      traps: [
        { x: 21, y: 15, kind: 'Spear Trap' },
        { x: 3,  y: 17, kind: 'Spear Trap' },
        { x: 2,  y: 13, kind: 'Pit Trap' },
        { x: 9,  y: 15, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 11, y: 15, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 19, y: 15, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 24, y: 16, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Tomb',           x: 9,  y: 1,  w: 3, h: 2 },
        { kind: 'Chest',          x: 10, y: 5,  w: 1, h: 1, noteLetter: 'A', gold: 200, note: 'Note A: Contains 200 gold coins!' },
        { kind: 'Table',          x: 2,  y: 4,  w: 3, h: 2 },
        { kind: 'Fireplace',      x: 1,  y: 8,  w: 3, h: 1 },
        { kind: 'Weapons Rack',   x: 5,  y: 4,  w: 3, h: 1 },
        { kind: 'Bookcase',       x: 8,  y: 6,  w: 1, h: 3 },
        { kind: 'Table',          x: 12, y: 8,  w: 2, h: 3 },
        { kind: 'Chest',          x: 7,  y: 10, w: 1, h: 1, noteLetter: 'E', gold: 900, note: 'Note E: Together both chests hold 900 gold coins! (Chest at 8,10 hides a 1-BP Spear Trap!)' },
        { kind: 'Chest',          x: 8,  y: 10, w: 1, h: 1, noteLetter: 'E', note: 'Note E: Conceals a Spear Trap (1 BP if searched before disarming)!' },
        { kind: 'Rack',           x: 17, y: 10, w: 2, h: 3 },
        { kind: 'Chest',          x: 14, y: 13, w: 1, h: 1, noteLetter: 'D', gold: 150, itemId: 'potion_healing', note: 'Note D (Nexrael): 2 Potions of Healing + 150 gold coins!' },
        { kind: "Sorcerer's Table", x: 14, y: 14, w: 2, h: 3 }
      ],
      specialTiles: [
        { kind: 'swinging_blade_trigger', x: 0, y: 3,  w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (0,1)–(0,3) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 0, y: 1,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (0,3) triggers).' },
        { kind: 'swinging_blade_zone',    x: 0, y: 2,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (0,3) triggers).' },
        { kind: 'swinging_blade_trigger', x: 4, y: 16, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (4,14)–(4,16) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 4, y: 14, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (4,16) triggers).' },
        { kind: 'swinging_blade_zone',    x: 4, y: 15, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (4,16) triggers).' },
        { kind: 'swinging_blade_trigger', x: 8, y: 15, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (8,15)–(8,17) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 8, y: 16, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (8,15) triggers).' },
        { kind: 'swinging_blade_zone',    x: 8, y: 17, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice if (8,15) triggers).' }
      ],
      monsters: [
        mon('oh6_m1',  'Orc', 1,  0),
        mon('oh6_m2',  'Orc', 24, 0),
        // R3 (A)
        mon('oh6_m3',  'Mummy', 9,  3),
        mon('oh6_m4',  'Mummy', 11, 3),
        // R4 & R5
        mon('oh6_m5',  'Orc',          1, 4),
        mon('oh6_m6',  'Orc',          1, 5),
        mon('oh6_m7',  'Ogre Warrior', 3, 6),
        mon('oh6_m8',  'Orc',          1, 7),
        mon('oh6_m9',  'Orc',          2, 7),
        mon('oh6_m10', 'Orc',          3, 7),
        mon('oh6_m11', 'Abomination',  8, 5),
        mon('oh6_m12', 'Abomination',  6, 6),
        mon('oh6_m13', 'Abomination',  6, 8),
        // R11 (Central Alert Chamber B)
        mon('oh6_m14', 'Ogre Warrior',  12, 7),
        mon('oh6_m15', 'Dread Warrior', 14, 9),
        mon('oh6_m16', 'Ogre Warrior',  10, 10),
        // R18 (Note C — Tograk)
        mon('oh6_m17', 'Goblin',         19, 10),
        mon('oh6_tograk', 'Ogre Commander', 19, 11, { w: 2, h: 1, label: 'Tograk (Ogre Commander)', isBoss: true, specialNote: 'Note C: High-ranked Ogre Commander (Large 2×1) of the Dirgrusht Horde!' }),
        mon('oh6_m18', 'Goblin',         19, 12),
        // R14, R15, R16
        mon('oh6_m19', 'Dread Warrior', 1,  14),
        mon('oh6_m20', 'Ogre Warrior',  3,  16),
        mon('oh6_m21', 'Dread Warrior', 4,  17),
        mon('oh6_m22', 'Goblin',        6,  13),
        mon('oh6_m23', 'Goblin',        7,  13),
        mon('oh6_m24', 'Goblin',        5,  15),
        mon('oh6_m25', 'Goblin',        7,  15),
        mon('oh6_m26', 'Goblin',        6,  16),
        mon('oh6_m27', 'Orc',           10, 15),
        mon('oh6_m28', 'Dread Warrior', 9,  16),
        mon('oh6_m29', 'Ogre Champion', 10, 17, { w: 2, h: 1 }),
        // R17 (Note D — Nexrael)
        mon('oh6_m30', 'Mummy', 17, 14),
        mon('oh6_nexrael', 'Festral', 16, 15, {
          label: 'Nexrael (Apprentice Dread Sorcerer)',
          isBoss: true,
          atk: 3, def: 4, move: 8, bp: 1, mp: 5,
          spells: 'Mind Burst (4-card reserve)',
          specialNote: 'Note D: Apprentice Dread Sorcerer! Casts Mind Burst from a reserve of 4 cards.'
        }),
        mon('oh6_m31', 'Mummy', 17, 16),
        // R20 & R21
        mon('oh6_m32', 'Zombie',   19, 14),
        mon('oh6_m33', 'Zombie',   18, 15),
        mon('oh6_m34', 'Skeleton', 18, 17),
        mon('oh6_m35', 'Skeleton', 19, 17),
        mon('oh6_m36', 'Skeleton', 20, 17),
        mon('oh6_m37', 'Gargoyle', 22, 15)
      ]
    },

    // =========================================================================
    // QUEST 7: TUMULTUOUS HALLS (Pages 32–33)
    // =========================================================================
    {
      id: 'oh7',
      questNumber: 7,
      questType: 'group',
      name: 'OH Quest 7: Tumultuous Halls',
      wanderingMonster: '2 Abominations',
      intro: "You have successfully entered the inner reaches of the fortress. Between you and their leader lies the horde's large mess halls, no doubt full of raucous warriors. The presence of Dread Sorcerers in the lair confirms our suspicions to come here — keep your senses keen for Zargon's vile influences!",
      notes: "Wandering Monsters: 2 Abominations.\n\n• ENTRY / EXIT: Enter from West Iron Door (0,17) and escape via East Wooden Exit Door (25,16).\n• A. RIGGED RIGHT DOOR (13,0 S): The door on the LEFT (12,0 S) is a Stone Doorway. Opening the green-marked door on the RIGHT (13,0 S) immediately activates the Swinging Blade Trap at (13,0)–(15,0)! It cannot be activated in any other way.\n• B. MESS HALL CHEST (R20): First Hero to search finds 200 gold coins in the chest.\n• C. ARMORY (R12): First Hero to search finds a suit of BLOODRED CHAINMAIL (+1 Defend Die = 3 total, no move penalty!) and 2 Potions of Healing!\n• D. DIAMOND FIREPLACE (R16): First Hero to search finds 5 diamonds hidden behind a stone in the fireplace, each worth 100 gold coins (500g total!).",
      startHero: { x: 0, y: 17 },
      initialRevealed: ['C:0,17', 'C:0,16', 'C:0,15', 'C:0,14', 'C:0,13', 'C:0,12', 'C:0,18'],
      blockedRooms: ['R1', 'R2', 'R3', 'R7', 'R8', 'R9', 'R10', 'R13', 'R22', 'R17'],
      rockBlocks: [
        { x: 0,  y: 8,  w: 1, h: 1 },
        { x: 24, y: 9,  w: 1, h: 1 },
        { x: 0,  y: 11, w: 1, h: 1 },
        { x: 11, y: 18, w: 1, h: 1 },
        { x: 24, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 0,  y: 17, side: 'W', ironEntrance: true, note: 'West Entrance into the Tumultuous Halls.' },
        { x: 25, y: 16, side: 'E', woodenExit: true,   note: 'East Exit toward the Pit of Dread!' },
        { x: 8,  y: 0,  side: 'E' },
        { x: 12, y: 0,  side: 'S', stoneDoor: true, note: 'Left Door (Stone Doorway): Safe from Note A trap — 2 skulls on base Attack Dice to open.' },
        { x: 13, y: 0,  side: 'S', note: 'Note A TRAPPED RIGHT DOOR: Opening this door immediately activates the Swinging Blade Trap across (13,0)–(15,0)!' },
        { x: 4,  y: 8,  side: 'S' },
        { x: 6,  y: 8,  side: 'S' },
        { x: 9,  y: 9,  side: 'E' },
        { x: 15, y: 8,  side: 'E' },
        { x: 12, y: 11, side: 'S' },
        { x: 2,  y: 10, side: 'N' },
        { x: 20, y: 11, side: 'E' },
        { x: 4,  y: 17, side: 'E' },
        { x: 10, y: 17, side: 'S' },
        { x: 20, y: 17, side: 'E' },
        { x: 1,  y: 5,  side: 'W', secret: true },
        { x: 15, y: 5,  side: 'S', secret: true },
        { x: 24, y: 11, side: 'E', secret: true },
        { x: 2,  y: 14, side: 'N', secret: true },
        { x: 9,  y: 16, side: 'W', secret: true },
        { x: 18, y: 17, side: 'S', secret: true },
        { x: 24, y: 17, side: 'E', secret: true }
      ],
      traps: [
        { x: 2,  y: 11, kind: 'Spear Trap' },
        { x: 23, y: 12, kind: 'Spear Trap' },
        { x: 0,  y: 9,  kind: 'Pit Trap' },
        { x: 22, y: 11, kind: 'Pit Trap' },
        { x: 20, y: 17, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 3,  y: 10, kind: 'Falling Block' },
        { x: 24, y: 17, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Rack',           x: 2,  y: 5,  w: 2, h: 3 },
        { kind: 'Table',          x: 5,  y: 5,  w: 3, h: 2 },
        { kind: 'Table',          x: 12, y: 8,  w: 2, h: 3 },
        { kind: 'Weapons Rack',   x: 1,  y: 11, w: 1, h: 3, noteLetter: 'C', itemId: 'bloodred_chainmail', note: 'Note C: Bloodred Chainmail (+1 Def, no move penalty) + 2 Potions of Healing!' },
        { kind: 'Bookcase',       x: 4,  y: 14, w: 1, h: 3 },
        { kind: "Sorcerer's Table", x: 5,  y: 13, w: 3, h: 2 },
        { kind: 'Fireplace',      x: 9,  y: 13, w: 3, h: 1, noteLetter: 'D', gold: 500, note: 'Note D: 5 hidden diamonds worth 100g each (500 gold coins total)!' },
        { kind: 'Chest',          x: 18, y: 15, w: 1, h: 1, noteLetter: 'B', gold: 200, note: 'Note B: Contains 200 gold coins!' }
      ],
      specialTiles: [
        { kind: 'swinging_blade_zone',    x: 13, y: 0,  w: 1, h: 1, note: 'Note A Swinging Blade: Activates ONLY when right door (13,0 S) is opened! (2 Attack Dice)' },
        { kind: 'swinging_blade_zone',    x: 14, y: 0,  w: 1, h: 1, note: 'Note A Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 15, y: 0,  w: 1, h: 1, note: 'Note A Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_trigger', x: 16, y: 7,  w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (16,7)–(16,9) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 16, y: 8,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 16, y: 9,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_trigger', x: 12, y: 16, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (12,16)–(12,18) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 12, y: 17, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 12, y: 18, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' }
      ],
      monsters: [
        mon('oh7_m1',  'Goblin', 0,  0),
        mon('oh7_m2',  'Goblin', 1,  0),
        mon('oh7_m3',  'Goblin', 10, 0),
        // R6 (A)
        mon('oh7_m4',  'Skeleton Archer', 14, 1),
        mon('oh7_m5',  'Skeleton Archer', 16, 1),
        mon('oh7_m6',  'Zombie',          14, 3),
        mon('oh7_m7',  'Zombie',          16, 3),
        mon('oh7_m8',  'Skeleton',        14, 5),
        mon('oh7_m9',  'Skeleton',        16, 5),
        // R4 & R5
        mon('oh7_m10', 'Orc',           1, 4),
        mon('oh7_m11', 'Orc',           4, 5),
        mon('oh7_m12', 'Orc',           4, 7),
        mon('oh7_m13', 'Orc',           3, 8),
        mon('oh7_m14', 'Goblin Archer', 5, 4),
        mon('oh7_m15', 'Goblin Archer', 7, 4),
        mon('oh7_m16', 'Goblin',        8, 7),
        mon('oh7_m17', 'Goblin',        8, 8),
        // Corridor & R11 (Central Mess Hall)
        mon('oh7_m18', 'Goblin',        9,  9),
        mon('oh7_m19', 'Ogre Warrior',  11, 8),
        mon('oh7_m20', 'Ogre Warrior',  14, 8),
        mon('oh7_m21', 'Ogre Champion', 10, 9, { w: 2, h: 1 }),
        mon('oh7_m22', 'Orc',           14, 9),
        mon('oh7_m23', 'Orc',           11, 10),
        mon('oh7_m24', 'Orc',           14, 10),
        // R12 (C)
        mon('oh7_m25', 'Dread Warrior', 3, 11),
        mon('oh7_m26', 'Dread Warrior', 2, 12),
        mon('oh7_m27', 'Dread Warrior', 4, 12),
        // R18 & R19
        mon('oh7_m28', 'Gargoyle', 19, 10),
        mon('oh7_m29', 'Mummy',    20, 11),
        mon('oh7_m30', 'Skeleton', 17, 12),
        mon('oh7_m31', 'Skeleton', 18, 13),
        mon('oh7_m32', 'Mummy',    20, 13),
        mon('oh7_m33', 'Skeleton', 21, 11),
        mon('oh7_m34', 'Skeleton', 22, 12),
        // R14, R15, R16 (D)
        mon('oh7_m35', 'Dread Warrior', 3,  14),
        mon('oh7_m36', 'Dread Warrior', 1,  15),
        mon('oh7_m37', 'Ogre Warrior',  3,  16),
        mon('oh7_m38', 'Dread Warrior', 1,  17),
        mon('oh7_m39', 'Dread Warrior', 5,  15),
        mon('oh7_m40', 'Dread Warrior', 7,  15),
        mon('oh7_m41', 'Ogre Warrior',  6,  16),
        mon('oh7_m42', 'Dread Warrior', 8,  17),
        mon('oh7_m43', 'Abomination',   9,  14),
        mon('oh7_m44', 'Abomination',   11, 14),
        mon('oh7_m45', 'Abomination',   10, 15)
      ]
    },

    // =========================================================================
    // QUEST 8: THE PIT OF DREAD (Pages 34–35)
    // =========================================================================
    {
      id: 'oh8',
      questNumber: 8,
      questType: 'group',
      pitOfDreadObjective: true,
      name: 'OH Quest 8: The Pit of Dread',
      wanderingMonster: '2 Dread Warriors',
      intro: "Tread carefully, heroes, for I sense that you now approach a powerful source of Dread power. Loretome warns of a fate worse than death for any who underestimate the Pit of Dread. You must destroy this wellspring of Dread by obtaining the Dread Sorcerer Festral's Ring of Power and hurling it into the Pit.",
      notes: "Wandering Monsters: 2 Dread Warriors.\n\n• OBJECTIVE: Heroes enter via North Iron Door (5,0) and CANNOT exit via South Wooden Exit Door (23,18) until they obtain Festral's Ring of Power (Room B) and throw it into the Pit of Dread (Room A)!\n• A. THE PIT OF DREAD & FESTRAL (Central 8×7 Sanctum, 9..16, 6..12): Any Hero who willingly enters the Pit — or is forced in by Dominate and fails to escape on their next turn — is consumed by Dread forever! Guarded by FESTRAL (4 Atk, 5 Def, 6 Move, 3 BP, 8 MP; 3× Mind Burst, 3× Mind Lock, 3× Dominate!) and 4 Personal Guard Dread Warriors (5 Atk, 5 Def each!).\n• B. FESTRAL'S STUDY (R10): First Hero to search finds FESTRAL'S RING OF POWER hidden in a hollowed-out book + 10 diamonds worth 75g each (750g total)!\n• C. BOTTOMLESS ABYSS (R15): Center columns (6..7) are a bottomless abyss crossed by a 1-square stone bridge along row 15! Any Hero or monster entering an abyss square plunges immediately to their death.\n• SUPPLY CRATE (R1, 4,1): Gruzbella's Supply Crate — 4 Potions of Healing (1d6 BP each)!",
      startHero: { x: 5, y: 0 },
      initialRevealed: ['C:5,0', 'C:4,0', 'C:6,0', 'C:3,0', 'C:7,0', 'C:2,0', 'C:8,0'],
      blockedRooms: ['R2', 'R3', 'R5', 'R6', 'R12', 'R14', 'R16', 'R20'],
      rockBlocks: [
        { x: 25, y: 2,  w: 1, h: 1 },
        { x: 12, y: 5,  w: 2, h: 1 },
        { x: 2,  y: 9,  w: 1, h: 1 },
        { x: 21, y: 9,  w: 1, h: 1 },
        { x: 18, y: 11, w: 1, h: 2 },
        { x: 20, y: 11, w: 1, h: 1 },
        { x: 12, y: 13, w: 2, h: 1 },
        { x: 14, y: 18, w: 1, h: 1 },
        { x: 24, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 5,  y: 0,  side: 'N', ironEntrance: true, note: 'North Entrance toward the Pit of Dread.' },
        { x: 23, y: 18, side: 'S', woodenExit: true,   note: 'South Exit: Locked until Festral\'s Ring of Power is hurled into the Pit of Dread!' },
        { x: 1,  y: 2,  side: 'W' },
        { x: 1,  y: 4,  side: 'W' },
        { x: 6,  y: 10, side: 'N' },
        { x: 6,  y: 11, side: 'E' },
        { x: 8,  y: 12, side: 'S' },
        { x: 5,  y: 17, side: 'S' },
        { x: 9,  y: 9,  side: 'W', stoneDoor: true, note: 'West Stone Doorway into the Pit of Dread (A): 2 skulls on base Attack Dice to open!' },
        { x: 16, y: 9,  side: 'E', stoneDoor: true, note: 'East Stone Doorway into the Pit of Dread (A): 2 skulls on base Attack Dice to open!' },
        { x: 23, y: 8,  side: 'S' },
        { x: 13, y: 15, side: 'E' },
        { x: 22, y: 13, side: 'S' },
        { x: 20, y: 6,  side: 'E', secret: true },
        { x: 4,  y: 8,  side: 'S', secret: true },
        { x: 22, y: 9,  side: 'N', secret: true },
        { x: 15, y: 12, side: 'S', secret: true }
      ],
      traps: [
        { x: 1,  y: 2,  kind: 'Spear Trap' },
        { x: 6,  y: 10, kind: 'Spear Trap' },
        { x: 6,  y: 11, kind: 'Spear Trap' },
        { x: 2,  y: 18, kind: 'Spear Trap' },
        { x: 10, y: 18, kind: 'Spear Trap' },
        { x: 0,  y: 4,  kind: 'Pit Trap' },
        { x: 20, y: 4,  kind: 'Pit Trap' },
        { x: 10, y: 9,  kind: 'Pit Trap' },
        { x: 15, y: 9,  kind: 'Pit Trap' },
        { x: 5,  y: 14, kind: 'Pit Trap' },
        { x: 7,  y: 11, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 23, y: 15, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 19, y: 11, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Table',           x: 2,  y: 5,  w: 2, h: 3 },
        { kind: 'Tomb',            x: 17, y: 1,  w: 2, h: 3 },
        { kind: 'Alchemist', x: 17, y: 5,  w: 3, h: 2 },
        { kind: 'Bookcase',        x: 22, y: 5,  w: 3, h: 1, noteLetter: 'B', gold: 750, itemId: 'festrals_ring_of_power', note: "Note B: Hollowed-out book holds Festral's Ring of Power + 10 diamonds (750 gold coins)!" },
        { kind: 'Weapons Rack',    x: 24, y: 10, w: 1, h: 3 },
        { kind: "Sorcerer's Table",  x: 15, y: 16, w: 3, h: 2 }
      ],
      specialTiles: [
        { kind: 'supply_crate',           x: 4,  y: 1,  w: 1, h: 1, label: 'CRATE',       note: "Gruzbella's Supply Crate (R1): First Hero to search receives 4 Potions of Healing (1d6 BP each)!" },
        { kind: 'pit_of_dread',           x: 9,  y: 6,  w: 8, h: 7, label: 'PIT OF DREAD', note: "Note A: Swirling Pit of Dread! Hurl Festral's Ring of Power here to destroy it. Entering willingly (or failing to leave after Dominate) consumes the Hero forever!" },
        { kind: 'carpet_room',            x: 21, y: 5,  w: 4, h: 4, label: 'STUDY (B)',   note: "Note B: Festral's ornate study — search for Festral's Ring of Power & 10 diamonds (750g)!" },
        { kind: 'abyss_chasm',            x: 6,  y: 13, w: 2, h: 2, label: 'ABYSS',       note: 'Note C: Bottomless Abyss! Any Hero or monster stepping here plunges immediately to their death.' },
        { kind: 'abyss_chasm',            x: 6,  y: 16, w: 2, h: 2, label: 'ABYSS',       note: 'Note C: Bottomless Abyss! Any Hero or monster stepping here plunges immediately to their death.' },
        { kind: 'abyss_bridge',           x: 5,  y: 15, w: 4, h: 1, label: 'BRIDGE',      note: 'Note C: Narrow stone bridge spanning the Bottomless Abyss!' },
        { kind: 'swinging_blade_trigger', x: 19, y: 9,  w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (17,9)–(19,9) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 17, y: 9,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 18, y: 9,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' }
      ],
      monsters: [
        mon('oh8_m1',  'Orc', 0, 5),
        // R4
        mon('oh8_m2',  'Orc', 2, 4),
        mon('oh8_m3',  'Orc', 4, 4),
        mon('oh8_m4',  'Orc', 4, 6),
        mon('oh8_m5',  'Orc', 1, 7),
        mon('oh8_m6',  'Orc', 3, 8),
        mon('oh8_m7',  'Ogre Warrior', 7, 9),
        // Room A: Festral & 4 Personal Guard Dread Warriors (5 Atk / 5 Def!)
        mon('oh8_festral', 'Festral', 13, 6, {
          label: 'Festral (Dread Sorcerer)',
          isBoss: true,
          atk: 4, def: 5, move: 6, bp: 3, mp: 8,
          spells: '3× Mind Burst, 3× Mind Lock, 3× Dominate',
          specialNote: 'Note A Boss: Master of the Pit of Dread! Uses Dominate to walk Heroes into the Pit!'
        }),
        mon('oh8_g1', 'Dread Warrior', 9,  6,  { label: "Festral's Guard", atk: 5, def: 5, specialNote: "Note A: Festral's Personal Guard (5 Attack Dice, 5 Defend Dice)!" }),
        mon('oh8_g2', 'Dread Warrior', 16, 6,  { label: "Festral's Guard", atk: 5, def: 5, specialNote: "Note A: Festral's Personal Guard (5 Attack Dice, 5 Defend Dice)!" }),
        mon('oh8_g3', 'Dread Warrior', 9,  12, { label: "Festral's Guard", atk: 5, def: 5, specialNote: "Note A: Festral's Personal Guard (5 Attack Dice, 5 Defend Dice)!" }),
        mon('oh8_g4', 'Dread Warrior', 16, 12, { label: "Festral's Guard", atk: 5, def: 5, specialNote: "Note A: Festral's Personal Guard (5 Attack Dice, 5 Defend Dice)!" }),
        // R7, R9, R10 (B)
        mon('oh8_m8',  'Skeleton',        19, 1),
        mon('oh8_m9',  'Skeleton Archer', 20, 1),
        mon('oh8_m10', 'Skeleton',        19, 3),
        mon('oh8_m11', 'Skeleton Archer', 17, 4),
        mon('oh8_m12', 'Skeleton',        18, 4),
        mon('oh8_m13', 'Goblin',          19, 7),
        mon('oh8_m14', 'Mummy',           21, 8),
        mon('oh8_m15', 'Mummy',           24, 8),
        // R18, R19, R15 (C), R17, R21
        mon('oh8_m16', 'Ogre Warrior',  21, 11),
        mon('oh8_m17', 'Ogre Warrior',  23, 13),
        mon('oh8_m18', 'Zombie',        19, 13),
        mon('oh8_m19', 'Ogre Champion', 7,  15, { w: 2, h: 1 }),
        mon('oh8_m20', 'Abomination',   14, 13),
        mon('oh8_m21', 'Abomination',   16, 13),
        mon('oh8_m22', 'Ogre Warrior',  13, 15),
        mon('oh8_m23', 'Goblin',        13, 18),
        mon('oh8_m24', 'Goblin',        21, 14),
        mon('oh8_m25', 'Goblin',        23, 14),
        mon('oh8_m26', 'Goblin Archer', 24, 14),
        mon('oh8_m27', 'Goblin',        21, 15),
        mon('oh8_m28', 'Goblin',        22, 16),
        mon('oh8_m29', 'Goblin',        21, 17),
        mon('oh8_m30', 'Goblin',        23, 17)
      ]
    },

    // =========================================================================
    // QUEST 9: FORTRESS OF THE OGRE LORD (Pages 36–37)
    // =========================================================================
    {
      id: 'oh9',
      questNumber: 9,
      questType: 'group',
      name: 'OH Quest 9: Fortress of the Ogre Lord',
      wanderingMonster: 'Ogre Warrior',
      intro: "At last, you have reached the heart of the fortress where Ekur, the lord of the Dirgrusht ogres, presides over his domain. Ekur has become completely corrupted by the lure of Zargon, but there is yet hope for the ogre people under his reign. If you can defeat Ekur, you will break the unity of the horde and save the realm from Zargon's threat.",
      notes: "Wandering Monster: Ogre Warrior.\n\n• OBJECTIVE: Enter via North Iron Door (12,0). Heroes CANNOT complete the quest until OGRE LORD EKUR (Room D) is defeated! Then exit via the Spiral Stairway in R17 (14,16).\n• A. BANQUET ROOM (R5): First Hero to search finds a bejeweled cat figurine worth 200 gold coins.\n• B. ALL-SEEING EYE (R10): Chamber of Xenloth the Dread Mage (2 Atk, 4 Def, 6 Move, 1 BP, 4 MP; casts Mind Lock ×5 and Mind Burst ×5!).\n• C. OGLE LORD'S TREASURY (R18): Two chests holding a combined 2,100 GOLD COINS! One conceals a Poison Gas Trap (-2 BP if searched before disarming).\n• D. EKUR'S GREAT HALL (R11, sealed by Stone Doorway at 12,11 S): Ogre Lord EKUR (2×1, 6 Atk, 6 Def, 4 Move, 10 BP, 5 MP!) sits with his Ogre Commander, Ogre Champion, and Ogre Warrior! If Ekur is slain, the first Hero to search finds his jewel-encrusted crown worth 450 gold coins!\n• SUPPLY CRATE (R14, 1,17): Gruzbella's final smuggled Supply Crate — 4 Potions of Healing (1d6 BP each)!",
      startHero: { x: 12, y: 0 },
      stairs: { x: 14, y: 16, w: 2, h: 2, corner: 'SW' },
      initialRevealed: ['C:12,0', 'C:13,0', 'C:11,0', 'C:14,0', 'C:10,0', 'C:15,0'],
      blockedRooms: ['R1', 'R4', 'R7', 'R8', 'R22', 'R19', 'R20', 'R21'],
      rockBlocks: [
        { x: 10, y: 7,  w: 1, h: 1 },
        { x: 16, y: 7,  w: 1, h: 1 },
        { x: 0,  y: 9,  w: 1, h: 1 },
        { x: 8,  y: 9,  w: 1, h: 1 },
        { x: 25, y: 9,  w: 1, h: 1 },
        { x: 16, y: 10, w: 1, h: 1 },
        { x: 15, y: 12, w: 1, h: 1 },
        { x: 5,  y: 14, w: 2, h: 1 }
      ],
      doors: [
        { x: 12, y: 0,  side: 'N', ironEntrance: true, note: 'North Entrance to the Heart of the Fortress.' },
        { x: 8,  y: 2,  side: 'E' },
        { x: 11, y: 1,  side: 'E' },
        { x: 14, y: 1,  side: 'W' },
        { x: 7,  y: 4,  side: 'N' },
        { x: 16, y: 5,  side: 'E' },
        { x: 6,  y: 8,  side: 'S' },
        { x: 3,  y: 10, side: 'N' },
        { x: 18, y: 10, side: 'N' },
        { x: 8,  y: 13, side: 'E' },
        { x: 4,  y: 15, side: 'E' },
        { x: 11, y: 17, side: 'E' },
        { x: 12, y: 11, side: 'S', stoneDoor: true, note: "Massive Stone Doorway sealing Ogre Lord Ekur's Great Hall (D)! 2 skulls on base Attack Dice to open." },
        { x: 19, y: 8,  side: 'S', secret: true },
        { x: 6,  y: 10, side: 'N', secret: true },
        { x: 15, y: 11, side: 'S', secret: true },
        { x: 17, y: 13, side: 'W', secret: true, note: 'Secret passage from Treasury (C) directly to the Spiral Stairway exit!' }
      ],
      traps: [
        { x: 10, y: 13, kind: 'Spear Trap' },
        { x: 24, y: 0,  kind: 'Pit Trap' },
        { x: 25, y: 5,  kind: 'Pit Trap' },
        { x: 19, y: 9,  kind: 'Pit Trap' },
        { x: 6,  y: 11, kind: 'Pit Trap' },
        { x: 7,  y: 13, kind: 'Pit Trap' },
        { x: 13, y: 16, kind: 'Pit Trap' },
        { x: 18, y: 7,  kind: 'Falling Block' },
        { x: 16, y: 11, kind: 'Falling Block' }
      ],
      props: [
        { kind: 'Table',          x: 5,  y: 5,  w: 2, h: 3, noteLetter: 'A', gold: 200, note: 'Note A: Bejeweled cat figurine worth 200 gold coins!' },
        { kind: 'Bookcase',       x: 18, y: 5,  w: 3, h: 1 },
        { kind: "Sorcerer's Table", x: 23, y: 5,  w: 2, h: 3 },
        { kind: 'Bookcase',       x: 10, y: 8,  w: 1, h: 3 },
        { kind: 'Throne',         x: 15, y: 8,  w: 1, h: 2, noteLetter: 'D', gold: 450, note: "Note D: Ogre Lord Ekur's Throne! After slaying Ekur, search to claim his jewel-encrusted crown (450g)!" },
        { kind: 'Table',          x: 1,  y: 11, w: 3, h: 2 },
        { kind: 'Chest',          x: 18, y: 13, w: 1, h: 1, noteLetter: 'C', gold: 2100, note: 'Note C: Illustrious Ogre Lord Treasury — 2,100 gold coins combined! (Poison Gas Trap: -2 BP if not disarmed!)' },
        { kind: 'Chest',          x: 20, y: 13, w: 1, h: 1, noteLetter: 'C', note: 'Note C: Second Treasury Chest (2,100g combined with chest at 18,13).' },
        { kind: 'Bookcase',       x: 6,  y: 17, w: 3, h: 1 }
      ],
      specialTiles: [
        { kind: 'all_seeing_eye',         x: 21, y: 5,  w: 4, h: 4, label: 'ALL-SEEING EYE', note: "Note B: Xenloth the Dread Mage's mystic floor mosaic! (5× Mind Lock, 5× Mind Burst)." },
        { kind: 'supply_crate',           x: 1,  y: 17, w: 1, h: 1, label: 'CRATE',          note: "Gruzbella's Supply Crate (R14): First Hero to search receives 4 Potions of Healing (1d6 BP each)!" },
        { kind: 'swinging_blade_trigger', x: 12, y: 16, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (12,16)–(12,18) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 12, y: 17, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 12, y: 18, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' }
      ],
      monsters: [
        // R2, R3, R6, R5 (A)
        mon('oh9_m1',  'Orc',           6,  1),
        mon('oh9_m2',  'Orc',           6,  2),
        mon('oh9_m3',  'Orc',           5,  3),
        mon('oh9_m4',  'Orc',           5,  4),
        mon('oh9_m5',  'Ogre Warrior',  9,  3),
        mon('oh9_m6',  'Ogre Warrior',  15, 3),
        mon('oh9_m7',  'Dread Warrior', 8,  5),
        mon('oh9_m8',  'Dread Warrior', 8,  7),
        mon('oh9_m9',  'Dread Warrior', 5,  8),
        mon('oh9_m10', 'Orc',           12, 6),
        mon('oh9_m11', 'Orc',           13, 6),
        // R9 & R10 (Note B — Xenloth)
        mon('oh9_m12', 'Abomination', 19, 6),
        mon('oh9_m13', 'Abomination', 17, 8),
        mon('oh9_m14', 'Abomination', 20, 8),
        mon('oh9_xenloth', 'Festral', 22, 6, {
          label: 'Xenloth (Dread Mage)',
          isBoss: true,
          atk: 2, def: 4, move: 6, bp: 1, mp: 4,
          spells: '5× Mind Lock, 5× Mind Burst',
          specialNote: "Note B: Festral's assistant! Casts Mind Lock (5 cards) and Mind Burst (5 cards)."
        }),
        // R11 (Note D — Ogre Lord Ekur's Great Hall!)
        mon('oh9_ekur', 'Ogre Lord', 14, 8, {
          w: 1, h: 2,
          label: 'Ekur, Ogre Lord',
          isBoss: true,
          atk: 6, def: 6, move: 4, bp: 10, mp: 5,
          specialNote: 'Note D Final Fortress Boss (Large 2×1)! Must be defeated to complete Quest 9. Drops jewel-encrusted crown worth 450g!'
        }),
        mon('oh9_cmd', 'Ogre Commander', 11, 8,  { w: 2, h: 1, label: "Ekur's General (Ogre Commander)" }),
        mon('oh9_chp', 'Ogre Champion',  14, 10, { w: 2, h: 1 }),
        mon('oh9_w1',  'Ogre Warrior',   11, 11),
        mon('oh9_w2',  'Ogre Warrior',   11, 12),
        // R12, R13, R18 (C), R15, R16
        mon('oh9_m15', 'Goblin',        1,  10),
        mon('oh9_m16', 'Orc',           4,  11),
        mon('oh9_m17', 'Orc',           4,  12),
        mon('oh9_m18', 'Orc',           1,  13),
        mon('oh9_m19', 'Orc',           2,  13),
        mon('oh9_m20', 'Orc',           3,  13),
        mon('oh9_m21', 'Skeleton',      5,  10),
        mon('oh9_m22', 'Skeleton',      5,  11),
        mon('oh9_m23', 'Skeleton',      5,  12),
        mon('oh9_m24', 'Skeleton',      6,  12),
        mon('oh9_m25', 'Mummy',         17, 10),
        mon('oh9_m26', 'Zombie',        19, 10),
        mon('oh9_m27', 'Mummy',         20, 10),
        mon('oh9_m28', 'Zombie',        17, 12),
        mon('oh9_m29', 'Goblin',        5,  13),
        mon('oh9_m30', 'Dread Warrior', 8,  14),
        mon('oh9_m31', 'Dread Warrior', 8,  15),
        mon('oh9_m32', 'Goblin',        5,  16),
        mon('oh9_m33', 'Goblin',        7,  16),
        mon('oh9_m34', 'Dread Warrior', 8,  16),
        mon('oh9_m35', 'Ogre Champion', 9,  16, { w: 2, h: 1 }),
        mon('oh9_m36', 'Ogre Warrior',  11, 17)
      ]
    },

    // =========================================================================
    // QUEST 10: FLIGHT TO THE SURFACE (Pages 38–39)
    // =========================================================================
    {
      id: 'oh10',
      questNumber: 10,
      questType: 'group',
      escapeAlarm: true,
      name: 'OH Quest 10: Flight to the Surface',
      wanderingMonster: 'Zargon activates 1 room immediately!',
      intro: "A thousand praises, my heroes! You have destroyed the formidable Ekur and shattered the might of the horde, keeping its might from the clutches of Zargon. But do not rest, for we cannot rejoice yet! You are still deep within the fortress and the alarm has been raised. You must escape and reach the surface!",
      notes: "Wandering Monster: Zargon immediately activates 1 room!\n\n• ALARM ESCAPE MECHANIC (click 🎲 Roll Alarm Room Activation in header each Zargon turn!): Each Zargon turn, roll 1 red die: 1–5 = activate ALL monsters in 1 unopened room (lay out room, open door, monsters move immediately!); 6 = activate TWO rooms!\n• A. SPIRAL STAIRWAY PURSUIT (R15): Heroes begin here. On EACH Zargon turn after all Heroes have left Room A, Zargon places up to 3 available Orcs on the Spiral Stairway tile — they move immediately!\n• B. DECOY DOOR & FALLING BLOCK (1,17 S → X at 1,18): First Hero to open the green-marked door at B triggers a Falling Block Trap onto square X (1,18)! The chest inside R14 is empty.\n• C. SURFACE ESCAPE (20,13 S → Overground Tile): Once Heroes pass through Door C onto the SE Overground Tile (18..25, 14..18), they are SAFE and WIN THE CAMPAIGN! No monsters may follow them onto the Overground Tile.",
      startHero: { x: 6, y: 14 },
      stairs: { x: 5, y: 16, w: 2, h: 2, corner: 'SW' },
      initialRevealed: ['R15'],
      blockedRooms: ['R3', 'R4', 'R8', 'R12'],
      rockBlocks: [
        { x: 2,  y: 0,  w: 1, h: 1 },
        { x: 11, y: 6,  w: 1, h: 1 },
        { x: 14, y: 6,  w: 1, h: 1 },
        { x: 5,  y: 9,  w: 1, h: 1 },
        { x: 9,  y: 10, w: 1, h: 1 },
        { x: 17, y: 9,  w: 2, h: 1 },
        { x: 24, y: 9,  w: 1, h: 1 },
        { x: 25, y: 13, w: 1, h: 1 },
        { x: 12, y: 17, w: 1, h: 1 },
        { x: 17, y: 18, w: 1, h: 1 }
      ],
      doors: [
        { x: 1,  y: 2,  side: 'W' },
        { x: 4,  y: 2,  side: 'E' },
        { x: 7,  y: 4,  side: 'N' },
        { x: 18, y: 1,  side: 'N' },
        { x: 18, y: 5,  side: 'N' },
        { x: 15, y: 5,  side: 'S' },
        { x: 20, y: 6,  side: 'E' },
        { x: 24, y: 7,  side: 'E' },
        { x: 6,  y: 8,  side: 'S' },
        { x: 8,  y: 9,  side: 'S' },
        { x: 9,  y: 9,  side: 'E' },
        { x: 15, y: 9,  side: 'E' },
        { x: 7,  y: 12, side: 'S' },
        { x: 20, y: 13, side: 'S', woodenExit: true, note: 'Note C Surface Escape Door: Step onto the Overground Tile to escape safely and complete Against the Ogre Horde!' },
        { x: 1,  y: 17, side: 'S', note: 'Note B TRAPPED DOOR: Opening this door drops a Falling Block Trap onto square X (1,18)!' },
        { x: 13, y: 16, side: 'E' },
        { x: 10, y: 17, side: 'S' },
        { x: 6,  y: 1,  side: 'N', secret: true },
        { x: 22, y: 8,  side: 'S', secret: true },
        { x: 23, y: 10, side: 'N', secret: true },
        { x: 20, y: 11, side: 'E', secret: true },
        { x: 8,  y: 15, side: 'E', secret: true }
      ],
      traps: [
        { x: 25, y: 1,  kind: 'Spear Trap' },
        { x: 15, y: 6,  kind: 'Spear Trap' },
        { x: 16, y: 7,  kind: 'Spear Trap' },
        { x: 7,  y: 9,  kind: 'Pit Trap' },
        { x: 13, y: 17, kind: 'Pit Trap' },
        { x: 8,  y: 0,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 13, y: 0,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 25, y: 3,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 1,  y: 9,  kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 4,  y: 18, kind: 'Pit of Darkness', note: '30-ft Pit of Darkness (cannot disarm): 1/2/3 BP by armor!' },
        { x: 1,  y: 18, kind: 'Falling Block',   note: 'Note B: Drops onto X (1,18) when Door B (1,17 S) is opened!' }
      ],
      props: [
        { kind: 'Table',        x: 5,  y: 5,  w: 2, h: 3 },
        { kind: 'Bookcase',     x: 20, y: 2,  w: 1, h: 3 },
        { kind: 'Weapons Rack', x: 17, y: 8,  w: 3, h: 1 },
        { kind: 'Rack',         x: 10, y: 10, w: 3, h: 2 },
        { kind: 'Throne',       x: 24, y: 11, w: 1, h: 1 },
        { kind: 'Chest',        x: 3,  y: 14, w: 1, h: 1, noteLetter: 'B', note: 'Note B: This decoy chest is completely empty!' }
      ],
      specialTiles: [
        { kind: 'overground_tile',        x: 18, y: 14, w: 8, h: 5, label: 'SAFE SURFACE (C)', note: 'Note C: Escape through Door C onto the Overground Tile to win! No monsters may enter.' },
        { kind: 'spawn_x',                x: 1,  y: 18, w: 1, h: 1, label: 'X',                note: 'Note B: Falling Block drops here when Door B (1,17 S) is opened!' },
        { kind: 'swinging_blade_trigger', x: 7,  y: 6,  w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (7,6)–(7,8) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 7,  y: 7,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 7,  y: 8,  w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_trigger', x: 0,  y: 15, w: 1, h: 1, note: 'Swinging Blade Trigger: Sweeps (0,15)–(0,17) for 2 Attack Dice!' },
        { kind: 'swinging_blade_zone',    x: 0,  y: 16, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' },
        { kind: 'swinging_blade_zone',    x: 0,  y: 17, w: 1, h: 1, note: 'Swinging Blade Sweep Zone (2 Attack Dice).' }
      ],
      monsters: [
        // R1, R2, R5
        mon('oh10_m1',  'Dread Warrior', 1, 3),
        mon('oh10_m2',  'Dread Warrior', 7, 1),
        mon('oh10_m3',  'Dread Warrior', 5, 3),
        mon('oh10_m4',  'Dread Warrior', 7, 4),
        // R6 & R7
        mon('oh10_m5',  'Ogre Warrior', 15, 2),
        mon('oh10_m6',  'Orc',          16, 3),
        mon('oh10_m7',  'Orc',          14, 4),
        mon('oh10_m8',  'Orc',          14, 5),
        mon('oh10_m9',  'Ogre Warrior', 19, 1),
        mon('oh10_m10', 'Orc',          18, 3),
        mon('oh10_m11', 'Orc',          17, 4),
        // R9 & R10
        mon('oh10_m12', 'Orc',         19, 5),
        mon('oh10_m13', 'Abomination', 17, 6),
        mon('oh10_m14', 'Orc',         18, 7),
        mon('oh10_m15', 'Goblin',      21, 5),
        mon('oh10_m16', 'Goblin',      22, 5),
        mon('oh10_m17', 'Goblin',      24, 6),
        mon('oh10_m18', 'Goblin',      21, 8),
        // R11
        mon('oh10_m19', 'Dread Warrior', 13, 7),
        mon('oh10_m20', 'Ogre Champion', 10, 8, { w: 2, h: 1 }),
        mon('oh10_m21', 'Ogre Warrior',  13, 10),
        // R18 & R19
        mon('oh10_m22', 'Mummy',    20, 10),
        mon('oh10_m23', 'Skeleton', 18, 11),
        mon('oh10_m24', 'Mummy',    20, 12),
        mon('oh10_m25', 'Zombie',   21, 10),
        mon('oh10_m26', 'Skeleton', 22, 10),
        mon('oh10_m27', 'Skeleton', 21, 12),
        mon('oh10_m28', 'Zombie',   21, 13),
        mon('oh10_m29', 'Skeleton', 23, 13),
        // R14, R16, R17 & Corridor
        mon('oh10_m30', 'Zombie',       1,  14),
        mon('oh10_m31', 'Abomination',  11, 13),
        mon('oh10_m32', 'Abomination',  10, 14),
        mon('oh10_m33', 'Ogre Warrior', 10, 16),
        mon('oh10_m34', 'Gargoyle',     15, 17),
        mon('oh10_m35', 'Goblin',       16, 18)
      ]
    }
  ];

  global.HQ_EXPANSIONS.register({
    id: 'ogre_horde',
    name: 'Against the Ogre Horde',
    shortName: 'Ogre Horde',
    icon: '🪓',
    subtitle: '10 Official Quests • Ready',
    description: "Compete in the World's End Tournament against Gruzbella Hammerhand, then infiltrate the subterranean Dirgrusht Fortress to break Dread Sorcerer Festral's Pit of Dread and defeat Ogre Lord Ekur!",
    theme: { accent: '#d97834', bg: '#1e1510' },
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
})(window);
