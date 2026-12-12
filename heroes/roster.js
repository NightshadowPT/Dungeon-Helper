/**
 * NightShadow's Dungeon Helper — Complete 12-Hero Roster, BP Portrait Progression & Expansion Rules
 * Shared across index.html, dm.html, wizard.html, and all dedicated Hero Dashboard pages.
 */
(function (global) {
  'use strict';

  const HEROES = [
    {
      id: 'barbarian',
      name: 'Barbarian',
      bannerLabel: 'BARBARIAN',
      defaultName: 'Caramon',
      short: 'Ba',
      icon: '🪓',
      page: 'barbarian.html',
      color: '#8f2222',
      origin: 'Base Game',
      originGroup: 'core',
      maxBp: 8,
      mp: 2,
      atk: 3,
      def: 2,
      startWeapon: 'Broadsword (3 Atk)',
      startWeaponId: 'broadsword',
      startGearText: 'Broadsword',
      desc: 'Mighty northern warrior — 8 BP, 2 MP, Broadsword (3 Atk). Toughest frontline fighter.',
      lore: 'Forged in the frozen northern wilds, the Barbarian relies on raw strength, towering endurance, and a heavy broadsword to cleave through Zargon\'s deadliest champions.',
      hasProgression: true,
      bpThresholds: [8, 6, 4, 2, 0],
      restrictions: {},
      spellSlots: 0,
      spellSystem: 'none',
      skills: [
        { name: 'Northern Might', type: 'Passive', desc: 'Starts with a Broadsword (3 Attack Dice) and the highest Body Points (8 BP) of any Core Hero.' },
        { name: 'Barbarian Artifact Mastery', type: 'Expansion', desc: 'In The Frozen Horror, may wield Barbarian-exclusive relics such as the Amulet of the North, Armband of Ice, and Snowshoes of Speed.' }
      ]
    },
    {
      id: 'dwarf',
      name: 'Dwarf',
      bannerLabel: 'DWARF',
      defaultName: 'Flint',
      short: 'Dw',
      icon: '⚒️',
      page: 'dwarf.html',
      color: '#9e681b',
      origin: 'Base Game',
      originGroup: 'core',
      maxBp: 7,
      mp: 3,
      atk: 2,
      def: 2,
      startWeapon: 'Shortsword (2 Atk)',
      startWeaponId: 'shortsword',
      startGearText: 'Shortsword, Innate Trap Disarm',
      desc: 'Stout master of stone & steel — 7 BP, 3 MP, disarms dungeon traps without a Tool Kit.',
      lore: 'A resilient veteran of Kellar\'s Keep and the deep stone halls, the Dwarf spots weak masonry and disarms deadly dungeon traps with unmatched reliability.',
      hasProgression: true,
      bpThresholds: [7, 5, 3, 1, 0],
      restrictions: {},
      spellSlots: 0,
      spellSystem: 'none',
      skills: [
        { name: 'Master Trap Disarmer', type: 'Passive', desc: 'Can disarm discovered traps without owning a Tool Kit. Roll 1 Combat Die: only a Black Shield springs the trap!' },
        { name: 'Stout Resilience', type: 'Passive', desc: 'Starts with 7 Body Points and 3 Mind Points and may equip any non-Wizard armor, shields, and heavy weapons.' }
      ]
    },
    {
      id: 'elf',
      name: 'Elf',
      bannerLabel: 'ELF',
      defaultName: 'Tanis',
      short: 'El',
      icon: '🏹',
      page: 'elf.html',
      color: '#2b7a4b',
      origin: 'Base Game',
      originGroup: 'core',
      maxBp: 6,
      mp: 4,
      atk: 2,
      def: 2,
      startWeapon: 'Shortsword (2 Atk)',
      startWeaponId: 'shortsword',
      startGearText: 'Shortsword, 1 Elemental Spell School',
      desc: 'Agile spellblade — 6 BP, 4 MP, Shortsword + 1 Elemental Spell Group (3 Spells).',
      lore: 'Graceful champion of the royal woods of Elethorn, blending steel and elemental magic seamlessly—and able to master the ancient Elven Spells in Mage of the Mirror.',
      hasProgression: true,
      bpThresholds: [6, 4, 2, 1, 0],
      restrictions: {},
      spellSlots: 3,
      spellSystem: 'elemental_1',
      skills: [
        { name: 'Elven Spellblade', type: 'Magic', desc: 'Chooses 1 Elemental Spell Group (3 Spells: Air, Earth, Fire, or Water) before each Quest, or 3 Elf Spells in Mage of the Mirror.' },
        { name: 'Martial Versatility', type: 'Passive', desc: 'Unlike the Wizard, the Elf may wear metal armor, carry shields, and wield heavy weapons while still casting spells.' }
      ]
    },
    {
      id: 'wizard',
      name: 'Wizard',
      bannerLabel: 'WIZARD',
      defaultName: 'Raistlin',
      short: 'Wz',
      icon: '🔮',
      page: 'wizard.html',
      color: '#34589c',
      origin: 'Base Game',
      originGroup: 'core',
      maxBp: 4,
      mp: 6,
      atk: 1,
      def: 2,
      startWeapon: 'Dagger (1 Atk)',
      startWeaponId: 'dagger',
      startGearText: 'Dagger, 3 Elemental Spell Schools',
      desc: 'Arcane master — 4 BP, 6 MP, 3 Elemental Spell Groups (9 Spells). No heavy gear.',
      lore: 'Master of the high arcane arts, commanding three full schools of elemental magic to incinerate foes, veil allies in rock skin, and bend dungeon stone.',
      hasProgression: false,
      bpThresholds: [4, 3, 2, 1, 0],
      restrictions: { noWizard: true },
      spellSlots: 9,
      spellSystem: 'elemental_3',
      skills: [
        { name: 'Archmage of the Elements', type: 'Magic', desc: 'Wields 3 Elemental Spell Groups (9 Spells total) every Quest, plus expansion spell schools when active.' },
        { name: 'Arcane Restrictions', type: 'Limitation', desc: 'May only use Wizard-permitted weapons (Dagger, Staff, Wizard\'s Staff) and protective gear (Bracers, Wizard\'s Cloak).' }
      ]
    },
    {
      id: 'bard',
      name: 'Orc Bard',
      bannerLabel: 'ORC BARD',
      defaultName: 'Grimshaw',
      short: 'Bd',
      icon: '🪕',
      page: 'bard.html',
      color: '#6b3fa0',
      origin: 'Mythic Hero Collection',
      originGroup: 'collection',
      maxBp: 5,
      mp: 5,
      atk: 2,
      def: 2,
      startWeapon: 'Rapier (2 Atk, Diagonal)',
      startWeaponId: 'shortsword',
      startGearText: 'Rapier, Lute, 3 Bard Spells',
      desc: 'Inspiring virtuoso — 5 BP, 5 MP, Rapier (diagonal), 3 Bard Spells & +1 Def unarmored.',
      lore: 'A charismatic orcish minstrel who turned away from Zargon\'s horde to rally Heroes with thunderous chords, diagonal rapier thrusts, and restorative ballads.',
      hasProgression: true,
      bpThresholds: [5, 4, 2, 1, 0],
      restrictions: { bardUnarmoredBonus: true },
      spellSlots: 3,
      spellSystem: 'bard',
      skills: [
        { name: 'Agile Virtuoso', type: 'Passive', desc: 'Rolls +1 extra Defend Die (3 Def total) whenever NOT wearing metal armor and NOT carrying a Shield.' },
        { name: 'Rapier Mastery', type: 'Passive', desc: 'Starts with a Rapier giving 2 Attack Dice and the ability to attack diagonally.' }
      ],
      classSpells: [
        { id: 'healing_song', name: 'Healing Song', school: 'Bard Spell', desc: 'Restore up to 2 lost Body Points to yourself or any Hero you can see. Recharges if the target is currently at 1 BP when cast!' },
        { id: 'inspiring_tale', name: 'Inspiring Tale', school: 'Bard Spell', desc: 'Target Hero you can see rolls +1 extra Attack Die and +1 extra Defend Die until they suffer 1 or more Body Points of damage.' },
        { id: 'lullaby', name: 'Lullaby', school: 'Bard Spell', desc: 'Put a visible monster to sleep (target defends with 1 die per Mind Point; if no 6s rolled, it falls asleep and cannot act until damaged or awakened).' }
      ]
    },
    {
      id: 'druid',
      name: 'Druid',
      bannerLabel: 'DRUID',
      defaultName: 'Sylvara',
      short: 'Dr',
      icon: '🌿',
      page: 'druid.html',
      color: '#2e6f40',
      origin: 'Against the Ogre Horde',
      originGroup: 'ogre_horde',
      maxBp: 6,
      mp: 4,
      atk: 1,
      def: 2,
      startWeapon: 'Dagger / Sickle (1 Atk)',
      startWeaponId: 'dagger',
      startGearText: 'Dagger, 3 Druid Spells',
      desc: 'Wild shapeshifter — 6 BP, 4 MP, 3 Druid Spells (Shapeshift, Lifeforce, Pixie). No metal armor.',
      lore: 'Keeper of ancient groves and untamed nature, able to channel primal healing, summon woodland spirits, or shift into a ferocious bear mid-battle.',
      hasProgression: true,
      bpThresholds: [6, 4, 2, 1, 0],
      restrictions: { noMetalArmor: true },
      spellSlots: 3,
      spellSystem: 'druid',
      skills: [
        { name: 'Oath of Nature', type: 'Limitation', desc: 'Cannot wear metal armor (Chain Mail, Plate Mail, Helmet). May wield non-heavy weapons and Shields.' },
        { name: 'Primal Channeling', type: 'Passive', desc: 'Shapeshift restores automatically whenever the Druid regains full Body Points or rests between encounters.' }
      ],
      classSpells: [
        { id: 'lifeforce', name: 'Lifeforce', school: 'Druid Spell', desc: 'Restore up to 4 lost Body Points to yourself or a Hero you can see (cannot exceed starting maximum).' },
        { id: 'pixie', name: 'Pixie', school: 'Druid Spell', desc: 'Summon a woodland pixie to restore 2 lost Body Points OR let a Hero immediately open a door, disarm a trap, or reveal a hidden threat.' },
        { id: 'shapeshift', name: 'Shapeshift', school: 'Druid Spell', desc: 'Transform into a savage bear: gain +1 Attack Die and +1 Defend Die (+2 Atk if unarmed/dagger) until you suffer 1 or more Body Points of damage!' }
      ]
    },
    {
      id: 'warlock',
      name: 'Warlock',
      bannerLabel: 'WARLOCK',
      defaultName: 'Malakor',
      short: 'Wl',
      icon: '🕯️',
      page: 'warlock.html',
      color: '#5a2a82',
      origin: 'Mythic Hero Collection',
      originGroup: 'collection',
      maxBp: 4,
      mp: 6,
      atk: 1,
      def: 2,
      startWeapon: 'Wand (2 Atk Ranged)',
      startWeaponId: 'dagger',
      startGearText: 'Arcane Wand (2 Atk Ranged), 3 Warlock Spells',
      desc: 'Pact-bound caster — 4 BP, 6 MP, Ranged Wand (2 Atk) & 3 Shadow Spells (Demonform).',
      lore: 'Wielding forbidden shadow pacts against Zargon himself, the Warlock blasts monsters from afar with an arcane wand and assumes a horned Demonform when cornered.',
      hasProgression: true,
      bpThresholds: [6, 4, 2, 1, 0],
      restrictions: { noMetalArmor: true, noShield: true },
      spellSlots: 3,
      spellSystem: 'warlock',
      skills: [
        { name: 'Arcane Wand', type: 'Weapon', desc: 'Starts with a mystical Wand allowing 2 Attack Dice against any visible monster (melee or ranged!).' },
        { name: 'Shadow Pact', type: 'Limitation', desc: 'Cannot wear metal armor or carry Shields; relies on Demonform, Bracers, and ranged positioning.' }
      ],
      classSpells: [
        { id: 'demonform', name: 'Demonform', school: 'Warlock Spell', desc: 'Transform into a horned fiend: gain +1 Attack Die and +1 Defend Die until you suffer 1 or more Body Points of damage. Regained when you defeat a monster in Demonform!' },
        { id: 'dark_wings', name: 'Dark Wings', school: 'Warlock Spell', desc: 'Sprout shadowy wings and move immediately to any unoccupied space you can see, passing safely over monsters and pits.' },
        { id: 'fear', name: 'Fear', school: 'Warlock Spell', desc: 'Curse a visible monster with terror: it rolls only 1 Attack Die on its next turn unless it rolls a 6 on 1 die per Mind Point.' }
      ]
    },
    {
      id: 'knight',
      name: 'Guardian Knight',
      bannerLabel: 'GUARDIAN KNIGHT',
      defaultName: 'Sir Aldric',
      short: 'Kn',
      icon: '🛡️',
      page: 'knight.html',
      color: '#8c6a24',
      origin: 'Rise of the Dread Moon',
      originGroup: 'dread_moon',
      maxBp: 7,
      mp: 2,
      atk: 2,
      def: 2,
      startWeapon: 'Shortsword + Shield (2 Atk, 3 Def)',
      startWeaponId: 'shortsword',
      startingItems: ['shield'],
      startGearText: 'Shortsword, Lion Shield (+1 Def), 3 Knight Skills',
      desc: 'Sworn defender of Elethorn — 7 BP, 2 MP, starts with Shield (3 Def) & 3 Guardian Skills.',
      lore: 'Armored paragon of the Elethorn Royal Guard, stepping directly into lethal blows to shield wounded companions and taunting Dread champions into single combat.',
      hasProgression: true,
      bpThresholds: [7, 5, 3, 1, 0],
      restrictions: {},
      spellSlots: 0,
      spellSystem: 'skills',
      skills: [
        { name: "Knight's Challenge", type: '1× / Quest', desc: 'Force a visible monster to target ONLY you on its next turn, pulling aggro off vulnerable allies like the Wizard.' },
        { name: 'Shield Block', type: '1× / Quest', desc: 'When you or an adjacent Hero is attacked while you carry a Shield, negate up to 2 Skulls from that attack roll!' },
        { name: 'Stalwart', type: '1× / Quest', desc: 'When an adjacent ally is attacked, immediately step in and roll your own Defend Dice to absorb the strike for them.' }
      ]
    },
    {
      id: 'rogue',
      name: 'Rogue Heir',
      bannerLabel: 'ROGUE HEIR',
      defaultName: 'Kaelen',
      short: 'Rg',
      icon: '🗡️',
      page: 'rogue.html',
      color: '#3c5f6e',
      origin: 'Hero Collection: Elethorn',
      originGroup: 'dread_moon',
      maxBp: 5,
      mp: 4,
      atk: 1,
      def: 2,
      startWeapon: '2 Daggers + Bandolier',
      startWeaponId: 'dagger',
      startGearText: '2 Daggers, Bandolier (Tool Kit), 3 Rogue Skills',
      desc: 'Elven shadow striker — 5 BP, 4 MP, Ambidextrous dual strikes, Bandolier & flanking bonus.',
      lore: 'A swift heir of Elethorn\'s shadowed alleys who weaves straight through enemy formations, disarms traps with a hidden bandolier, and strikes twice in a flash.',
      hasProgression: true,
      bpThresholds: [5, 4, 2, 1, 0],
      restrictions: { noMetalArmor: true, noShield: true },
      spellSlots: 0,
      spellSystem: 'skills',
      skills: [
        { name: 'Ambidextrous', type: 'Passive', desc: 'Once per turn when attacking with a Dagger or Shortsword, you may make an additional free off-hand Dagger attack (1 Attack Die)!' },
        { name: 'Opportunistic Striker', type: 'Passive', desc: 'Roll +1 extra Attack Die whenever attacking a monster that is already adjacent to another Hero.' },
        { name: 'Combat Mobility', type: 'Passive', desc: 'You may move cleanly through spaces occupied by monsters during your movement. Starts with a Bandolier (counts as Tool Kit).' }
      ]
    },
    {
      id: 'monk',
      name: 'Wandering Monk',
      bannerLabel: 'WANDERING MONK',
      defaultName: 'Shen',
      short: 'Mk',
      icon: '☯️',
      page: 'monk.html',
      color: '#b8681f',
      origin: 'Path of the Wandering Monk',
      originGroup: 'collection',
      maxBp: 6,
      mp: 4,
      atk: 1,
      def: 2,
      startWeapon: 'Unarmed / Quarterstaff (Elemental Styles)',
      startWeaponId: 'dagger',
      startGearText: 'Unarmed Mastery, 4 Elemental Style Techniques',
      desc: 'Martial mystic — 6 BP, 4 MP, 4 cycling Elemental Style Techniques. No metal armor/shields.',
      lore: 'Disciplined pilgrim of the four elemental winds who channels Earth, Fire, Water, and Wind stances into breathtaking flurries, dodges, and unarmed strikes.',
      hasProgression: true,
      bpThresholds: [6, 4, 2, 1, 0],
      restrictions: { noMetalArmor: true, noShield: true },
      spellSlots: 0,
      spellSystem: 'skills',
      skills: [
        { name: 'Earth Style (Strength of Mountain)', type: 'Technique', desc: 'Channel stone poise to gain +2 Defend Dice until your next turn and resist knockback or trap impact.' },
        { name: 'Fire Style (Touching Endless Sky)', type: 'Technique', desc: 'Unleash blazing fists: attack with 3 Combat Dice unarmed (or +1 die with a Staff), scorching adjacent foes.' },
        { name: 'Water Style (Twirling Boo)', type: 'Technique', desc: 'Flow like water to attack up to TWO adjacent monsters with 2 Combat Dice each in a single fluid strike.' },
        { name: 'Wind Style (Eye of the Storm)', type: 'Technique', desc: 'Sprint with +3 extra movement squares, leap over traps, and pass freely through enemy spaces.' }
      ]
    },
    {
      id: 'berserker',
      name: 'Berserker',
      bannerLabel: 'BERSERKER',
      defaultName: 'Torvald',
      short: 'Bs',
      icon: '⚔️',
      page: 'berserker.html',
      color: '#9c2519',
      origin: 'Jungles of Delthrak',
      originGroup: 'collection',
      maxBp: 8,
      mp: 2,
      atk: 3,
      def: 2,
      startWeapon: 'Broadsword / War Axe (3 Atk)',
      startWeaponId: 'broadsword',
      startGearText: 'Broadsword, 3 Berserker Rage Skills',
      desc: 'Furious vanguard — 8 BP, 2 MP, Broadsword (3 Atk) & 3 Rage Skills (Enrage, Frenzy, Retaliation).',
      lore: 'Painted in woad and laughing at pain, the Berserker grows deadlier with every wound—trading blood for ferocious extra attacks and unstoppable fury.',
      hasProgression: true,
      bpThresholds: [7, 5, 3, 1, 0],
      restrictions: {},
      spellSlots: 0,
      spellSystem: 'skills',
      skills: [
        { name: 'Enrage', type: '1× / Quest', desc: 'Lose 1 Body Point voluntarily to unleash +2 extra Attack Dice on your next melee strike!' },
        { name: 'Frenzy', type: '1× / Quest', desc: 'When at half Body Points or fewer, make TWO full melee attacks on your turn (cannot wear Plate Mail).' },
        { name: 'Retaliation', type: '1× / Quest', desc: 'Immediately counter-attack with 2 Combat Dice against an adjacent monster that just dealt damage to you.' }
      ]
    },
    {
      id: 'explorer',
      name: 'Explorer',
      bannerLabel: 'EXPLORER',
      defaultName: 'Bram',
      short: 'Ex',
      icon: '🧭',
      page: 'explorer.html',
      color: '#3f6d3a',
      origin: 'Jungles of Delthrak',
      originGroup: 'collection',
      maxBp: 6,
      mp: 4,
      atk: 2,
      def: 2,
      startWeapon: 'Hand Axe (2 Atk, Throwable)',
      startWeaponId: 'hand_axe',
      startGearText: 'Hand Axe, Explorer Pack, 3 Pathfinder Skills',
      desc: 'Dungeon pathfinder — 6 BP, 4 MP, Hand Axe & 3 Exploration Skills (Trap Detection, Survivalist).',
      lore: 'A seasoned cartographer and relic hunter who reads ancient dungeon drafts, detects traps automatically before stepping on them, and thrives in lethal frontiers.',
      hasProgression: true,
      bpThresholds: [5, 4, 2, 1, 0],
      restrictions: {},
      spellSlots: 0,
      spellSystem: 'skills',
      skills: [
        { name: 'Danger Sense', type: 'Passive', desc: 'Automatically senses traps and secret doors within 1 adjacent square—even without spending an action to search!' },
        { name: 'Trap Detection', type: 'Passive', desc: 'May move diagonally through dungeon corridors and disarm discovered traps with the same skill as a Tool Kit.' },
        { name: 'Survivalist', type: '1× / Quest', desc: 'Ignore the damage of 1 triggered Trap or Hazard and immediately step to an adjacent safe square.' }
      ]
    }
  ];

  const HERO_MAP = Object.fromEntries(HEROES.map(h => [h.id, h]));

  function getHero(id) {
    return HERO_MAP[id] || HEROES[0];
  }

  /**
   * Returns the exact portrait path for a hero based on Gender ('M'|'F') and remaining Body Points.
   * Respects the exact BP thresholds printed beneath each hero's 5-stage progression sheet.
   * Stage 0 = Full/Healthy, Stage 1 = Lightly Bruised, Stage 2 = Wounded, Stage 3 = Critical, Stage 4 = 0 BP Skeleton.
   */
  function getPortraitStageForBp(heroId, curBp, maxBpOverride) {
    const hero = getHero(heroId);
    if (!hero || !hero.hasProgression) return 0;
    const bp = Number(curBp);
    if (!Number.isFinite(bp)) return 0;
    if (bp <= 0) return 4;
    const maxBp = Number.isFinite(Number(maxBpOverride)) && Number(maxBpOverride) > 0
      ? Number(maxBpOverride)
      : hero.maxBp;
    // Full health or over-buffed always uses stage 0 (unscathed)
    if (bp >= maxBp) return 0;

    const th = hero.bpThresholds || [maxBp, Math.ceil(maxBp * 0.75), Math.ceil(maxBp * 0.45), 1, 0];
    // For Warlock (official 4 BP with 6-BP sheet thresholds [6,4,2,1,0]), if maxBp <= 4 map 4->0, 3->1, 2->2, 1->3, 0->4
    if (maxBp <= 4 && th[1] >= maxBp) {
      if (bp <= 1) return 3;
      if (bp <= 2) return 2;
      if (bp <= 3) return 1;
      return 0;
    }
    if (bp <= th[3]) return 3;
    if (bp <= th[2]) return 2;
    if (bp <= th[1]) return 1;
    return 0;
  }

  const POPOUT_VARIANTS = new Set([
    'barbarian:m', 'barbarian:f',
    'dwarf:m', 'dwarf:f',
    'berserker:m', 'berserker:f',
    'explorer:m', 'explorer:f',
    'bard:f'
  ]);

  function getHeroPortraitForBp(heroId, gender, curBp, maxBpOverride) {
    const hero = getHero(heroId);
    const g = String(gender || 'M').toUpperCase() === 'F' ? 'f' : 'm';
    if (!hero.hasProgression) {
      if (hero.id === 'wizard') {
        return g === 'm' ? 'assets/wizard/wizard-portrait-m.webp' : 'assets/heroes/wizard/f_0.webp';
      }
      return `assets/heroes/${hero.id}/${g}_0.webp?v=3`;
    }
    const stage = getPortraitStageForBp(hero.id, curBp, maxBpOverride);
    return `assets/heroes/${hero.id}/${g}_${stage}.webp?v=3`;
  }

  const PORTRAIT_BACKDROP = 'assets/heroes/portrait-backdrop.webp?v=4';

  function getHeroPortraitCutoutForBp(heroId, gender, curBp, maxBpOverride) {
    const hero = getHero(heroId);
    if (!hero || !hero.hasProgression) return null;
    const g = String(gender || 'M').toUpperCase() === 'F' ? 'f' : 'm';
    if (!POPOUT_VARIANTS.has(`${hero.id}:${g}`)) return null;
    const stage = getPortraitStageForBp(hero.id, curBp, maxBpOverride);
    return `assets/heroes/${hero.id}/${g}_${stage}_cutout.webp?v=4`;
  }

  function getHeroPortraitPopoutForBp(heroId, gender, curBp, maxBpOverride) {
    return getHeroPortraitCutoutForBp(heroId, gender, curBp, maxBpOverride);
  }

  function heroHasSpells(heroId) {
    const hero = getHero(heroId);
    if (!hero) return false;
    return Number(hero.spellSlots || 0) > 0 || (Array.isArray(hero.classSpells) && hero.classSpells.length > 0);
  }

  /**
   * Returns exact Hero selection options & limitations for a given Game Set + Starting Quest.
   * Official HeroQuest rules:
   *  - Standard party size is 1–4 Heroes (max 4 active at once).
   *  - Frozen Horror Quests 1–3: STRICTLY Barbarian Solo (1 Hero only). Quests 4–10: Barbarian required + up to 3 others.
   *  - Mage of the Mirror Quests 1–3: STRICTLY Elf Solo (1 Hero only). Quests 4–10: Elf required + up to 3 others.
   *  - Rise of the Dread Moon: Features Guardian Knight & Rogue Heir of Elethorn (1–4 Heroes from full roster).
   *  - Against the Ogre Horde: Features Druid (1–4 Heroes from full roster).
   *  - Base Game / Kellar's Keep / Return of the Witch Lord: Core 4 default; any of the 12 Heroes may be swapped in (max 4).
   */
  function getExpansionHeroRules(gameSet, questObj) {
    const allIds = HEROES.map(h => h.id);
    const setId = String(gameSet || 'base_game');
    const q = questObj || {};
    const isSolo = q.questType === 'solo';

    if (setId === 'frozen_horror') {
      if (isSolo || q.soloHero === 'barbarian') {
        return {
          maxParty: 1,
          minParty: 1,
          allowedHeroes: ['barbarian'],
          requiredHeroes: ['barbarian'],
          featuredHeroes: ['barbarian'],
          defaultSelected: ['barbarian'],
          lockReason: 'Barbarian Solo Quest (Quests 1–3)',
          ruleSummary: '❄️ Frozen Horror Solo Quest (Q1–3): Barbarian ONLY (1 Hero). Additional companions unlock starting in Quest 4.'
        };
      }
      return {
        maxParty: 4,
        minParty: 1,
        allowedHeroes: allIds,
        requiredHeroes: ['barbarian'],
        featuredHeroes: ['barbarian'],
        defaultSelected: ['barbarian', 'dwarf', 'elf', 'wizard'],
        lockReason: '',
        ruleSummary: '❄️ The Frozen Horror (Q4–10): Barbarian is required to lead the party. Choose up to 3 additional Heroes (max 4).'
      };
    }

    if (setId === 'mage_mirror') {
      if (isSolo || q.soloHero === 'elf') {
        return {
          maxParty: 1,
          minParty: 1,
          allowedHeroes: ['elf'],
          requiredHeroes: ['elf'],
          featuredHeroes: ['elf'],
          defaultSelected: ['elf'],
          lockReason: 'Elf Solo Quest (Quests 1–3)',
          ruleSummary: '🪞 Mage of the Mirror Solo Quest (Q1–3): Elf ONLY (1 Hero). Additional companions join starting in Quest 4.'
        };
      }
      return {
        maxParty: 4,
        minParty: 1,
        allowedHeroes: allIds,
        requiredHeroes: ['elf'],
        featuredHeroes: ['elf'],
        defaultSelected: ['barbarian', 'dwarf', 'elf', 'wizard'],
        lockReason: '',
        ruleSummary: '🪞 Mage of the Mirror (Q4–10): Elf is required to lead the party. Choose up to 3 additional Heroes (max 4).'
      };
    }

    if (setId === 'dread_moon') {
      return {
        maxParty: 4,
        minParty: 1,
        allowedHeroes: allIds,
        requiredHeroes: [],
        featuredHeroes: ['knight', 'rogue', 'elf'],
        defaultSelected: ['knight', 'dwarf', 'elf', 'wizard'],
        lockReason: '',
        ruleSummary: '🌙 Rise of the Dread Moon: Choose 1–4 Heroes. Guardian Knight & Rogue Heir of Elethorn are featured expansion Heroes!'
      };
    }

    if (setId === 'ogre_horde') {
      return {
        maxParty: 4,
        minParty: 1,
        allowedHeroes: allIds,
        requiredHeroes: [],
        featuredHeroes: ['druid'],
        defaultSelected: ['barbarian', 'dwarf', 'druid', 'wizard'],
        lockReason: '',
        ruleSummary: '🪓 Against the Ogre Horde: Choose 1–4 Heroes. The Druid is included in this expansion and ready to join your party!'
      };
    }

    if (setId === 'witch_lord' && q.splitStart) {
      return {
        maxParty: 4,
        minParty: 2,
        allowedHeroes: allIds,
        requiredHeroes: [],
        featuredHeroes: ['barbarian', 'dwarf', 'elf', 'wizard'],
        defaultSelected: ['barbarian', 'dwarf', 'elf', 'wizard'],
        lockReason: '',
        ruleSummary: '☠️ Return of the Witch Lord (Split Start): Choose 2–4 Heroes — half start imprisoned while companions rescue them.'
      };
    }

    return {
      maxParty: 4,
      minParty: 1,
      allowedHeroes: allIds,
      requiredHeroes: [],
      featuredHeroes: ['barbarian', 'dwarf', 'elf', 'wizard'],
      defaultSelected: ['barbarian', 'dwarf', 'elf', 'wizard'],
      lockReason: '',
      ruleSummary: '⚔️ Standard Party (1–4 Heroes): Core 4 pre-selected, or swap in any of the 12 official Heroes from the full roster.'
    };
  }

  function makeInitialHeroMap(fn) {
    const out = {};
    HEROES.forEach(h => { out[h.id] = fn(h); });
    return out;
  }

  global.HQ_HERO_ROSTER = {
    HEROES,
    HERO_MAP,
    PORTRAIT_BACKDROP,
    getHero,
    getPortraitStageForBp,
    getHeroPortraitForBp,
    getHeroPortraitCutoutForBp,
    getHeroPortraitPopoutForBp,
    heroHasSpells,
    getExpansionHeroRules,
    makeInitialHeroMap
  };
})(window);
