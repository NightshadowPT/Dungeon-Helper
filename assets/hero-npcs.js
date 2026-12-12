/**
 * NightShadow's Dungeon Helper — Canonical HeroQuest Board NPC Registry & Cards
 *
 * Covers every board-present NPC across the Base Game (14 quests) and all 6
 * official Expansions (Kellar's Keep, Return of the Witch Lord, The Frozen
 * Horror, The Mage of the Mirror, Against the Ogre Horde, Rise of the Dread Moon).
 *
 * Shared by dm.html and all 12 Hero dashboards so board tokens and 2:3 NPC Cards
 * stay 100% faithful to the official HeroQuest Quest Books.
 */
(function (global) {
  'use strict';

  const NPC_CATALOG = {
    sir_ragnar: {
      id: 'sir_ragnar',
      name: 'Sir Ragnar',
      title: 'Knight of the Emperor',
      questRef: 'Quest 2: The Rescue of Sir Ragnar',
      artUrl: 'assets/npcs/sir_ragnar.webp?v=1',
      badge: 'SR',
      ringColor: '#6ad1ff',
      fillColor: '#1d4f73',
      move: '1d6',
      atk: 0,
      atkLabel: '0',
      def: 2,
      bp: 2,
      mp: 3,
      tagline: 'Wounded imperial knight held captive by Ulag the Orc Warlord.',
      body: 'Cannot attack. Rolls 1 red die for movement and 2 Defend dice. Opening his cell sounds the dungeon alarm and opens all doors; escort him safely to the spiral stairway.'
    },
    gothar: {
      id: 'gothar',
      name: 'Gothar',
      title: 'Captive Northern Scout',
      questRef: 'Frozen Horror · Quest 3: The Rescue',
      artUrl: 'assets/npcs/gothar.webp?v=1',
      badge: 'GO',
      ringColor: '#8ae3ff',
      fillColor: '#1f4f66',
      move: 6,
      atk: 1,
      def: 2,
      bp: 2,
      mp: 4,
      tagline: 'Weathered northern scout imprisoned deep within the ice caverns.',
      body: 'Fights bravely if cornered (1 Attack Die) and defends with 2 Dice. Escort Gothar safely back to the spiral stairway to complete the solo rescue.'
    },
    terrellia_attendants: {
      id: 'terrellia_attendants',
      name: "Queen's Attendants",
      title: 'Royal Court of Elethorn',
      questRef: 'Mage of the Mirror · Quest 2: On Sacred Ground',
      artUrl: 'assets/npcs/terrellia_attendants.webp?v=1',
      badge: 'QA',
      ringColor: '#7be8a8',
      fillColor: '#1c5938',
      move: 6,
      atk: 0,
      atkLabel: '0',
      def: 2,
      bp: 2,
      mp: 4,
      tagline: 'Two noble elven attendants of Queen Terrellia held in the sacred catacombs.',
      body: 'Non-combatant royal retainers captured by Sinestra\'s forces. Guide both attendants safely back to the spiral stairway to earn a 150 gold coin reward.'
    },
    elven_prospector: {
      id: 'elven_prospector',
      name: 'Royal Prospector',
      title: 'Master Miner of the Realm',
      questRef: 'Mage of the Mirror · Quest 4: The Elven Prospector',
      artUrl: 'assets/npcs/elven_prospector.webp?v=1',
      badge: 'RP',
      ringColor: '#ffd46b',
      fillColor: '#664a17',
      move: 6,
      atk: 1,
      def: 2,
      bp: 2,
      mp: 3,
      tagline: 'Sharp-eyed elven prospector locked away by Archmage Sinestra\'s minions.',
      body: 'Unlock his cell with the Brass Key from Chest C and escort him safely to the wooden exit door. Defends with 2 Dice and strikes with 1 Attack Die if forced to fight.'
    },
    princess_millandriell: {
      id: 'princess_millandriell',
      name: 'Princess Millandriell',
      title: 'Heir of the Elven Kingdom',
      questRef: 'Mage of the Mirror · Quest 10: Silvermane\'s Lair',
      artUrl: 'assets/npcs/princess_millandriell.webp?v=1',
      badge: 'PM',
      ringColor: '#9cf2c0',
      fillColor: '#1f5e42',
      move: 6,
      atk: 1,
      def: 2,
      bp: 3,
      mp: 5,
      tagline: 'Daughter of Queen Terrellia, imprisoned within the Realm of Reflection.',
      body: 'Keep Princess Millandriell safe from Sinestra\'s guards and lead her back through Trap Door K to confront and defeat Archmage Sinestra.'
    },
    zerese: {
      id: 'zerese',
      name: 'Zerese',
      title: 'Underground Market Alchemist',
      questRef: 'Rise of the Dread Moon · Quests 2 & 8',
      artUrl: 'assets/npcs/zerese.webp?v=1',
      badge: 'ZE',
      ringColor: '#78f0b8',
      fillColor: '#4a1f45',
      move: '—',
      atk: 0,
      atkLabel: '0',
      def: 2,
      bp: 3,
      mp: 5,
      tagline: 'Shrewd underground smuggler dealing in rare gear and alchemical brews.',
      body: 'Operates Elethorn\'s hidden Underground Market in the sewers. Heroes adjacent to Zerese may buy or sell equipment and rare Alchemy potions.'
    },
    elven_veteran: {
      id: 'elven_veteran',
      name: 'Elven Veteran',
      title: 'Elethorn Resistance Ally',
      questRef: 'Rise of the Dread Moon · Quests 3, 4 & 8',
      artUrl: 'assets/npcs/elven_veteran.webp?v=1',
      badge: 'EV',
      ringColor: '#7be088',
      fillColor: '#224f2c',
      move: 6,
      atk: 2,
      def: 3,
      bp: 2,
      mp: 3,
      tagline: 'Seasoned defender of Elethorn\'s underground resistance.',
      body: 'Earn their trust with a Reputation Token or free them from captivity to recruit an Elven Mercenary who fights alongside the Heroes.'
    },
    wounded_elf: {
      id: 'wounded_elf',
      name: 'Wounded Elf',
      title: 'Elethorn Secret Courier',
      questRef: 'Rise of the Dread Moon · Quest 4: New Friends in Low Places',
      artUrl: 'assets/npcs/wounded_elf.webp?v=1',
      badge: 'WE',
      ringColor: '#ffe082',
      fillColor: '#59421c',
      move: '—',
      atk: 0,
      atkLabel: '0',
      def: 1,
      bp: 1,
      mp: 4,
      tagline: 'Gravely wounded elven courier clinging to a vital secret artifact.',
      body: 'Too injured to travel. Spend 1 Reputation Token to gain their trust and receive the Star-Shaped Amulet, needed in Quest 5.'
    },
    elethorn_merchant: {
      id: 'elethorn_merchant',
      name: 'Elethorn Merchant',
      title: 'Besieged Guild Trader',
      questRef: 'Rise of the Dread Moon · Quest 5: Pandemonium in the Streets',
      artUrl: 'assets/npcs/elethorn_merchant.webp?v=1',
      badge: 'EM',
      ringColor: '#f5b96b',
      fillColor: '#66242c',
      move: 5,
      atk: 0,
      atkLabel: '0',
      def: 2,
      bp: 2,
      mp: 3,
      tagline: 'Cornered Elethorn guild merchant trapped amid Zargon\'s street raiders.',
      body: 'Has 2 Body Points and rolls 2 Defend dice. Protect the merchant from surrounding monsters to earn 400 gold coins and uncover the hidden Trap Door.'
    },
    ghostly_stranger: {
      id: 'ghostly_stranger',
      name: 'Ghostly Stranger',
      title: 'Ethereal Hooded Spirit',
      questRef: 'Rise of the Dread Moon · Quest 8: Voices From Beyond',
      artUrl: 'assets/npcs/ghostly_stranger.webp?v=1',
      badge: 'GS',
      ringColor: '#9ee8ff',
      fillColor: '#1c3e52',
      move: '—',
      atk: 0,
      atkLabel: '0',
      def: 4,
      bp: 3,
      mp: 6,
      tagline: 'Spectral hooded apparition drifting between Elethorn and the Realm of Reflection.',
      body: 'Buys Reputation Tokens for 200 gold coins each and vanishes if attacked. Emerges again in the Central Sanctum to gift the Dawnshield artifact.'
    },
    queen_terrellia: {
      id: 'queen_terrellia',
      name: 'Queen Terrellia',
      title: 'Sovereign of Elethorn (Imprisoned)',
      questRef: 'Rise of the Dread Moon · Quest 10: Under the Dread Moon',
      artUrl: 'assets/npcs/queen_terrellia.webp?v=1',
      badge: 'QT',
      ringColor: '#d99bff',
      fillColor: '#3f1e5c',
      move: '—',
      atk: 0,
      atkLabel: '0',
      def: 3,
      bp: 4,
      mp: 6,
      tagline: 'Sovereign Queen of the Elven Kingdom bound inside Magrian\'s Arcane Prison.',
      body: 'While in Room C, Magrian the Dread Wraith heals +1 Body Point each turn by draining the Queen. Defeat the true Magrian to shatter the Arcane Prison and save Elethorn.'
    }
  };

  function cloneNpc(base, overrides) {
    if (!base) return null;
    return { ...base, ...(overrides || {}) };
  }

  function resolveNpcForProp(missionId, prop) {
    if (!prop || prop.kind !== 'Prisoner') return null;
    const mid = String(missionId || '').toLowerCase();
    const note = String(prop.note || '');
    if (mid === 'q2' || /ragnar/i.test(note)) {
      return cloneNpc(NPC_CATALOG.sir_ragnar, { note });
    }
    if (mid === 'fh3' || /gothar/i.test(note)) {
      return cloneNpc(NPC_CATALOG.gothar, { note });
    }
    if (mid === 'mm2' || /attendant|terrellia/i.test(note)) {
      return cloneNpc(NPC_CATALOG.terrellia_attendants, { note });
    }
    return cloneNpc(NPC_CATALOG.sir_ragnar, {
      id: 'prisoner',
      name: prop.label || 'Captive Prisoner',
      title: 'Dungeon Captive',
      tagline: note || 'A captive ally awaiting rescue.',
      body: note || 'Escort this captive safely to the dungeon exit.',
      note
    });
  }

  function resolveNpcForSpecialTile(missionId, tile) {
    if (!tile) return null;
    const kind = String(tile.kind || tile.type || '').toLowerCase();
    const mid = String(missionId || '').toLowerCase();
    const note = String(tile.note || '');
    const lbl = String(tile.label || tile.noteLetter || '');

    if (kind === 'prospector_tile') {
      return cloneNpc(NPC_CATALOG.elven_prospector, { note });
    }
    if (kind === 'princess_tile') {
      return cloneNpc(NPC_CATALOG.princess_millandriell, { note });
    }
    if (kind === 'arcane_prison') {
      return cloneNpc(NPC_CATALOG.queen_terrellia, { note });
    }
    if (kind === 'stranger') {
      if (/zerese/i.test(note)) {
        return cloneNpc(NPC_CATALOG.zerese, { note });
      }
      if (/ghostly/i.test(note)) {
        return cloneNpc(NPC_CATALOG.ghostly_stranger, { note });
      }
      if (/wounded\s*elf|amulet/i.test(note)) {
        return cloneNpc(NPC_CATALOG.wounded_elf, { note });
      }
      if (/merchant/i.test(note) && !/zerese/i.test(note)) {
        return cloneNpc(NPC_CATALOG.elethorn_merchant, { note });
      }
      if (/loyal\s+elethorn\s+soldier/i.test(note)) {
        return cloneNpc(NPC_CATALOG.elven_veteran, {
          name: 'Loyal Elethorn Soldier',
          title: 'Elethorn Resistance Fighter',
          tagline: 'A steadfast Elethorn soldier holding the line against the undead.',
          body: 'Unlocks 1 Elven Mercenary who joins the board immediately. If all monsters in the room are defeated while they survive, they fight alongside the Heroes for the rest of the quest.',
          note
        });
      }
      if (/prisoner/i.test(note)) {
        return cloneNpc(NPC_CATALOG.elven_veteran, {
          name: 'Captive Elven Rebel',
          title: 'Imprisoned Resistance Ally',
          tagline: 'An unjustly imprisoned rebel bearing a grudge against Sir Ragnar.',
          body: 'Freeing this captive from Zargon\'s prison cells unlocks 1 Elven Mercenary to serve the Heroes in future quests.',
          note
        });
      }
      if (/veteran|mercenary/i.test(note) || mid === 'dm3') {
        return cloneNpc(NPC_CATALOG.elven_veteran, {
          name: 'Retired Elven Veteran',
          title: 'Elethorn Resistance Ally',
          tagline: 'A retired elven veteran watching the rain-soaked streets of Elethorn.',
          body: 'Spend 1 Reputation Token to convince this seasoned warrior to join your cause, unlocking 1 Elven Mercenary for future quests.',
          note
        });
      }
      return cloneNpc(NPC_CATALOG.elven_veteran, {
        name: lbl ? `Mysterious Stranger (${lbl})` : 'Mysterious Stranger',
        note
      });
    }
    return null;
  }

  function getQuestNpcs(mission) {
    if (!mission) return [];
    const out = [];
    (mission.props || []).forEach((p, idx) => {
      const npc = resolveNpcForProp(mission.id, p);
      if (npc) {
        out.push({
          ...npc,
          uid: `npc-prop-${mission.id}-${idx}`,
          x: p.x,
          y: p.y,
          w: p.w || 1,
          h: p.h || 1,
          sourceKind: 'prop'
        });
      }
    });
    (mission.specialTiles || []).forEach((t, idx) => {
      const npc = resolveNpcForSpecialTile(mission.id, t);
      if (npc) {
        out.push({
          ...npc,
          uid: `npc-tile-${mission.id}-${idx}`,
          x: t.x,
          y: t.y,
          w: t.w || 1,
          h: t.h || 1,
          sourceKind: 'specialTile'
        });
      }
    });
    return out;
  }

  global.HQ_NPCS = {
    CATALOG: NPC_CATALOG,
    getById(id) { return NPC_CATALOG[id] || null; },
    getAll() { return Object.values(NPC_CATALOG); },
    resolveNpcForProp,
    resolveNpcForSpecialTile,
    getQuestNpcs
  };
})(window);
