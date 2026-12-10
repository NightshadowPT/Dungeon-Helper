/**
 * NightShadow's Dungeon Helper — Modular Expansion Registry
 *
 * Allows HeroQuest expansions (e.g. The Frozen Horror, Kellar's Keep,
 * Return of the Witch Lord, Mage of the Mirror, Rise of the Dread Moon)
 * to plug into index.html, dm.html, player.html, and all Hero sheets
 * without duplicating core code.
 *
 * To add a new expansion in the future:
 *   1. Create `expansions/<expansion-id>.js` calling `window.HQ_EXPANSIONS.register({...})`
 *   2. Include `<script src="expansions/<expansion-id>.js"></script>` after `expansions/registry.js`
 *      in index.html, dm.html, player.html, and the hero HTML pages.
 */
(function (global) {
  'use strict';

  const UPCOMING_CATALOG = [
    { id: 'kellars_keep',  name: "Kellar's Keep",            icon: '⛏️', subtitle: 'Expansion • Coming Soon' },
    { id: 'witch_lord',    name: 'Return of the Witch Lord', icon: '☠️', subtitle: 'Expansion • Coming Soon' },
    { id: 'frozen_horror', name: 'The Frozen Horror',        icon: '❄️', subtitle: 'Expansion • Coming Soon' },
    { id: 'mage_mirror',   name: 'Mage of the Mirror',       icon: '🪞', subtitle: 'Expansion • Coming Soon' },
    { id: 'dread_moon',    name: 'Rise of the Dread Moon',   icon: '🌙', subtitle: 'Expansion • Coming Soon' },
    { id: 'ogre_horde',    name: 'Against the Ogre Horde',   icon: '🪓', subtitle: 'Expansion • Coming Soon' }
  ];

  const registered = new Map();
  const order = [];

  function svgDataUri(svg) {
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim().replace(/\s+/g, ' '));
  }

  /**
   * Generates a crisp dark-fantasy portrait SVG data URI for expansion monsters
   * and mercenaries so every page (DM, Player TV, Hero sheets) displays rich artwork
   * without bloating the repository with large binary images.
   */
  function makePortraitSvg({ title, subtitle = '', glyph = '⚔️', bgTop = '#1c2b3a', bgBot = '#0b1118', ring = '#7ec8f2', accent = '#d8f3ff', isBoss = false }) {
    const safeTitle = String(title || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const safeSub = String(subtitle || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
        <defs>
          <radialGradient id="g" cx="50%" cy="38%" r="68%">
            <stop offset="0%" stop-color="${bgTop}"/>
            <stop offset="100%" stop-color="${bgBot}"/>
          </radialGradient>
          <radialGradient id="halo" cx="50%" cy="42%" r="42%">
            <stop offset="0%" stop-color="${ring}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${ring}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="240" height="240" rx="18" fill="url(#g)"/>
        <circle cx="120" cy="100" r="90" fill="url(#halo)"/>
        <rect x="8" y="8" width="224" height="224" rx="14" fill="none" stroke="${ring}" stroke-opacity="${isBoss ? '0.85' : '0.45'}" stroke-width="${isBoss ? '3' : '2'}"/>
        <circle cx="120" cy="96" r="56" fill="rgba(6,10,16,0.52)" stroke="${ring}" stroke-width="${isBoss ? '3' : '2'}" stroke-opacity="0.72"/>
        <text x="120" y="114" text-anchor="middle" font-size="56" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">${glyph}</text>
        ${isBoss ? `<text x="120" y="34" text-anchor="middle" font-size="11" font-weight="800" letter-spacing="2" fill="#ffe27a" font-family="Georgia, serif">★ BOSS ★</text>` : ''}
        <text x="120" y="186" text-anchor="middle" font-size="18" font-weight="800" fill="${accent}" font-family="Georgia, serif">${safeTitle}</text>
        ${safeSub ? `<text x="120" y="208" text-anchor="middle" font-size="11" font-weight="600" fill="${ring}" fill-opacity="0.9" font-family="sans-serif">${safeSub}</text>` : ''}
      </svg>
    `);
  }

  function register(exp) {
    if (!exp || !exp.id) throw new Error('HQ_EXPANSIONS.register requires an expansion with an id.');
    const normalized = {
      id: exp.id,
      name: exp.name || exp.id,
      shortName: exp.shortName || exp.name || exp.id,
      icon: exp.icon || '📜',
      subtitle: exp.subtitle || `${(exp.quests || []).length} Official Quests • Ready`,
      description: exp.description || '',
      theme: exp.theme || { accent: '#c99b42', bg: '#1a1410' },
      mentorIntro: exp.mentorIntro || '',
      conclusion: exp.conclusion || '',
      rules: Array.isArray(exp.rules) ? exp.rules : [],
      dreadSpells: Array.isArray(exp.dreadSpells) ? exp.dreadSpells : [],
      monsters: exp.monsters || {},
      monsterArt: exp.monsterArt || {},
      items: Array.isArray(exp.items) ? exp.items : [],
      treasureCards: Array.isArray(exp.treasureCards) ? exp.treasureCards : [],
      quests: (Array.isArray(exp.quests) ? exp.quests : []).map(q => ({
        ...q,
        expansionId: exp.id
      }))
    };
    if (!registered.has(exp.id)) order.push(exp.id);
    registered.set(exp.id, normalized);
    return normalized;
  }

  function get(id) {
    return registered.get(id) || null;
  }

  function getAll() {
    return order.map(id => registered.get(id)).filter(Boolean);
  }

  function getGameSetsForPortal(baseQuests) {
    const sets = [
      {
        id: 'base_game',
        name: 'Base Game',
        icon: '⚔️',
        ready: true,
        subtitle: `${(baseQuests || []).length} Official Quests • Ready`,
        quests: (baseQuests || []).map(q => ({ id: q.id, name: q.name, questType: q.questType || 'group' }))
      }
    ];
    const seen = new Set(['base_game']);
    UPCOMING_CATALOG.forEach(stub => {
      seen.add(stub.id);
      const reg = registered.get(stub.id);
      if (reg) {
        sets.push({
          id: reg.id,
          name: reg.name,
          icon: reg.icon,
          ready: true,
          subtitle: reg.subtitle,
          quests: reg.quests.map(q => ({ id: q.id, name: q.name, questType: q.questType || 'group' }))
        });
      } else {
        sets.push({
          id: stub.id,
          name: stub.name,
          icon: stub.icon,
          ready: false,
          subtitle: stub.subtitle,
          quests: []
        });
      }
    });
    // Include any additional registered expansions not in UPCOMING_CATALOG
    getAll().forEach(reg => {
      if (seen.has(reg.id)) return;
      sets.push({
        id: reg.id,
        name: reg.name,
        icon: reg.icon,
        ready: true,
        subtitle: reg.subtitle,
        quests: reg.quests.map(q => ({ id: q.id, name: q.name, questType: q.questType || 'group' }))
      });
    });
    // Show ready/playable sets first (Base Game + installed expansions), followed by Coming Soon stubs
    const readySets = sets.filter(s => s.ready);
    const comingSoonSets = sets.filter(s => !s.ready);
    return [...readySets, ...comingSoonSets];
  }

  function getAllQuests() {
    const out = [];
    getAll().forEach(exp => out.push(...exp.quests));
    return out;
  }

  function getQuestsForSet(setId, baseMissions) {
    if (!setId || setId === 'base_game') return baseMissions || [];
    const exp = registered.get(setId);
    return exp ? exp.quests : (baseMissions || []);
  }

  function getExpansionForQuest(questId) {
    for (const exp of getAll()) {
      if (exp.quests.some(q => q.id === questId)) return exp;
    }
    return null;
  }

  function getSetLabel(setId) {
    if (!setId || setId === 'base_game') return 'Base Game';
    const exp = registered.get(setId);
    if (exp) return exp.name;
    const stub = UPCOMING_CATALOG.find(x => x.id === setId);
    return stub ? stub.name : setId;
  }

  function mergeIntoApp({ MONSTER_STATS, EMBEDDED_MONSTER_ART, HQ_ITEM_CATALOG, HQ_ITEM_MAP, DEFAULT_MISSIONS, SPAWNABLE_MONSTER_ORDER, HQ_TREASURE_DECK }) {
    getAll().forEach(exp => {
      if (MONSTER_STATS && exp.monsters) {
        Object.entries(exp.monsters).forEach(([type, stats]) => {
          MONSTER_STATS[type] = { ...stats, expansionId: exp.id };
          if (Array.isArray(SPAWNABLE_MONSTER_ORDER) && !SPAWNABLE_MONSTER_ORDER.includes(type)) {
            SPAWNABLE_MONSTER_ORDER.push(type);
          }
        });
      }
      if (EMBEDDED_MONSTER_ART && exp.monsterArt) {
        Object.entries(exp.monsterArt).forEach(([type, uri]) => {
          if (!EMBEDDED_MONSTER_ART[type]) EMBEDDED_MONSTER_ART[type] = uri;
        });
      }
      if (Array.isArray(HQ_ITEM_CATALOG) && exp.items.length > 0) {
        exp.items.forEach(item => {
          const tagged = { ...item, expansionId: exp.id };
          if (!HQ_ITEM_CATALOG.some(existing => existing.id === item.id)) {
            HQ_ITEM_CATALOG.push(tagged);
          }
          if (HQ_ITEM_MAP) HQ_ITEM_MAP[item.id] = tagged;
        });
      }
      if (Array.isArray(DEFAULT_MISSIONS) && exp.quests.length > 0) {
        exp.quests.forEach(q => {
          if (!DEFAULT_MISSIONS.some(existing => existing.id === q.id)) {
            DEFAULT_MISSIONS.push(q);
          }
        });
      }
      if (Array.isArray(HQ_TREASURE_DECK) && exp.treasureCards.length > 0) {
        exp.treasureCards.forEach(card => {
          if (!HQ_TREASURE_DECK.some(existing => existing.id && existing.id === card.id)) {
            HQ_TREASURE_DECK.push({ ...card, expansionId: exp.id });
          }
        });
      }
    });
  }

  global.HQ_EXPANSIONS = {
    register,
    get,
    getAll,
    getGameSetsForPortal,
    getAllQuests,
    getQuestsForSet,
    getExpansionForQuest,
    getSetLabel,
    mergeIntoApp,
    makePortraitSvg
  };
})(window);
