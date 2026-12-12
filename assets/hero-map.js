/**
 * NightShadow's Dungeon Helper — 4K Interactive Hero Dungeon Map & DM Sync Engine
 *
 * Powers the Map page (first page of the open book) across all 12 Hero dashboards.
 * - Renders the 4K HeroQuest dungeon board (`assets/wizard/map/dungeon-board-4k.webp`)
 * - Reads live campaign & dungeon state directly from DM page storage (`nightshadow_campaign_data_*`,
 *   `ZargonDB` IndexedDB, `nightshadow_live_state*`, `BroadcastChannel`, and ntfy.sh `-campaign` stream)
 *   without modifying dm.html
 * - Faithfully renders every Quest Book element for Base Game (14 quests), all 6 Expansions,
 *   and custom quests: doors (open/closed/locked/iron/exit/portcullis/stone/magical), discovered
 *   secret doors, stairs, furniture, chests, triggered/disarmed traps, solid rock, special tiles,
 *   live monster miniature tokens, and live hero miniature tokens
 * - Enforces strict Hero Fog of War (unexplored rooms/corridors, hidden traps, undiscovered secret
 *   doors, and unrevealed monsters never leak)
 * - Full map navigation: default ~60% active-room zoom, click-and-drag pan, touch swipe pan,
 *   pinch-to-zoom, cursor-anchored wheel zoom, +/−/Center/Full buttons, and hover/tap inspection.
 */
(function (global) {
  'use strict';

  const BOARD_COLS = 26;
  const BOARD_ROWS = 19;
  const BOARD_4K_URL = 'assets/wizard/map/dungeon-board-4k.webp?v=1';
  // Exact playable 26x19 grid bounding box inside the 4096x3072 4K map image
  const IMG_W = 4096;
  const IMG_H = 3072;
  const GRID_X0 = 148;
  const GRID_Y0 = 148;
  const GRID_W = 3799;
  const GRID_H = 2777;
  const SRC_TILE_W = GRID_W / BOARD_COLS;
  const SRC_TILE_H = GRID_H / BOARD_ROWS;

  // Exact official HeroQuest 26x19 room layout (mirrors dm.html BOARD_ROOMS)
  const BOARD_ROOMS = [
    { id: 'R1',  name: 'NW Crypt',         x: 1,  y: 1,  w: 4, h: 3 },
    { id: 'R2',  name: 'North Guardroom',  x: 5,  y: 1,  w: 4, h: 3 },
    { id: 'R3',  name: 'North Armory',     x: 9,  y: 1,  w: 3, h: 5 },
    { id: 'R4',  name: 'West Study',       x: 1,  y: 4,  w: 4, h: 5 },
    { id: 'R5',  name: 'Inner Barracks',   x: 5,  y: 4,  w: 4, h: 5 },
    { id: 'R6',  name: 'Alchemist Lab',    x: 14, y: 1,  w: 3, h: 5 },
    { id: 'R7',  name: 'Torture Chamber',  x: 17, y: 1,  w: 4, h: 4 },
    { id: 'R8',  name: 'NE Vault',         x: 21, y: 1,  w: 4, h: 4 },
    { id: 'R9',  name: 'Inner Library',    x: 17, y: 5,  w: 4, h: 4 },
    { id: 'R10', name: 'East Cellblock',   x: 21, y: 5,  w: 4, h: 4 },
    { id: 'R11', name: 'Central Sanctum',  x: 10, y: 7,  w: 6, h: 5 },
    { id: 'R12', name: 'West Guardroom',   x: 1,  y: 10, w: 4, h: 4 },
    { id: 'R13', name: 'SW Antechamber',   x: 5,  y: 10, w: 2, h: 3 },
    { id: 'R22', name: 'SW Inner Cell',    x: 7,  y: 10, w: 2, h: 3 },
    { id: 'R14', name: 'SW Storeroom',     x: 1,  y: 14, w: 4, h: 4 },
    { id: 'R15', name: 'South Mess Hall',  x: 5,  y: 13, w: 4, h: 5 },
    { id: 'R16', name: 'South Shrine',     x: 9,  y: 13, w: 3, h: 5 },
    { id: 'R17', name: 'South Tomb',       x: 14, y: 13, w: 4, h: 5 },
    { id: 'R18', name: 'SE War Room',      x: 17, y: 10, w: 4, h: 4, exclude: [{ x: 17, y: 13 }] },
    { id: 'R19', name: 'East Watchpost',   x: 21, y: 10, w: 4, h: 4 },
    { id: 'R20', name: 'SE Barracks',      x: 18, y: 14, w: 3, h: 4 },
    { id: 'R21', name: 'SE Treasury',      x: 21, y: 14, w: 4, h: 4 }
  ];

  const CORRIDOR_NAMES = {
    COR_NORTH:  'Northern Outer Corridor',
    COR_SOUTH:  'Southern Outer Corridor',
    COR_WEST:   'Western Outer Corridor',
    COR_EAST:   'Eastern Outer Corridor',
    COR_MID_W:  'Western Crossway',
    COR_MID_E:  'Eastern Crossway',
    COR_MID_N:  'Northern Grand Hallway',
    COR_MID_S:  'Southern Grand Hallway',
    COR_RING_N: 'North Inner Passage',
    COR_RING_S: 'South Inner Passage',
    COR_RING_W: 'West Inner Passage',
    COR_RING_E: 'East Inner Passage'
  };

  function roomHasCell(room, col, row) {
    if (!room) return false;
    if (col < room.x || col >= room.x + room.w || row < room.y || row >= room.y + room.h) return false;
    if (room.exclude && room.exclude.some(e => e.x === col && e.y === row)) return false;
    return true;
  }

  function getRoomAt(col, row) {
    for (let i = 0; i < BOARD_ROOMS.length; i++) {
      if (roomHasCell(BOARD_ROOMS[i], col, row)) return BOARD_ROOMS[i];
    }
    return null;
  }

  function getRoomIdAt(col, row) {
    const r = getRoomAt(col, row);
    return r ? r.id : null;
  }

  function getZoneId(col, row) {
    const rid = getRoomIdAt(col, row);
    if (rid) return rid;
    if (row === 0) return 'COR_NORTH';
    if (row === BOARD_ROWS - 1) return 'COR_SOUTH';
    if (col === 0) return 'COR_WEST';
    if (col === BOARD_COLS - 1) return 'COR_EAST';
    if (row === 9 && col <= 9) return 'COR_MID_W';
    if (row === 9 && col >= 16) return 'COR_MID_E';
    if ((col === 12 || col === 13) && row <= 6) return 'COR_MID_N';
    if ((col === 12 || col === 13) && row >= 12) return 'COR_MID_S';
    if (row === 6) return 'COR_RING_N';
    if (row === 12) return 'COR_RING_S';
    if (col === 9) return 'COR_RING_W';
    if (col === 16) return 'COR_RING_E';
    return 'COR_RING_N';
  }

  function getZoneName(zoneId) {
    const r = BOARD_ROOMS.find(x => x.id === zoneId);
    if (r) return r.name;
    return CORRIDOR_NAMES[zoneId] || 'Dungeon Corridor';
  }

  function normalizeCampaignCode(raw) {
    return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  // ==================== ASSET & IMAGE CACHE ====================
  const imgCache = new Map();
  let boardImg = null;
  let boardImgLoaded = false;

  function requestImage(url, onLoad) {
    if (!url) return null;
    const cached = imgCache.get(url);
    if (cached) {
      if (cached.ready) return cached.img;
      if (onLoad && !cached.failed) cached.listeners.push(onLoad);
      return null;
    }
    const entry = { img: new Image(), ready: false, failed: false, listeners: onLoad ? [onLoad] : [] };
    entry.img.crossOrigin = 'anonymous';
    entry.img.onload = () => {
      entry.ready = true;
      const cbs = entry.listeners.splice(0);
      cbs.forEach(fn => { try { fn(); } catch (_) {} });
    };
    entry.img.onerror = () => {
      entry.failed = true;
      entry.listeners.length = 0;
    };
    entry.img.src = url;
    imgCache.set(url, entry);
    return null;
  }

  function ensureBoardImage(onLoad) {
    if (boardImg && boardImgLoaded) return boardImg;
    if (!boardImg) {
      boardImg = new Image();
      boardImg.onload = () => {
        boardImgLoaded = true;
        if (typeof onLoad === 'function') onLoad();
        scheduleRedraw();
      };
      boardImg.src = BOARD_4K_URL;
    } else if (onLoad) {
      boardImg.addEventListener('load', onLoad, { once: true });
    }
    return boardImgLoaded ? boardImg : null;
  }

  // Hand-painted orthographic top-down tabletop miniature sprites (matched to 4K board art style)
  const PROP_SPRITES = {
    'Table':            'assets/wizard/map/props/table.webp?v=1',
    'Alchemist':        'assets/wizard/map/props/alchemist.webp?v=1',
    "Sorcerer's Table": 'assets/wizard/map/props/sorcerer_table.webp?v=1',
    'Tomb':             'assets/wizard/map/props/tomb.webp?v=1',
    'Rack':             'assets/wizard/map/props/rack.webp?v=1',
    'Bookcase':         'assets/wizard/map/props/bookcase.webp?v=1',
    'Cupboard':         'assets/wizard/map/props/cupboard.webp?v=1',
    'Weapons Rack':     'assets/wizard/map/props/weapons_rack.webp?v=1',
    'Fireplace':        'assets/wizard/map/props/fireplace.webp?v=1',
    'Throne':           'assets/wizard/map/props/throne.webp?v=1',
    'ChestClosed':      'assets/wizard/map/props/chest_closed.webp?v=1',
    'ChestOpen':        'assets/wizard/map/props/chest_open.webp?v=1',
    'Stairs':           'assets/wizard/map/props/stairs.webp?v=1',
    'RockBlock':        'assets/wizard/map/props/rock_block.webp?v=1',
    'PitTrap':          'assets/wizard/map/props/pit_trap.webp?v=1',
    'DoorClosed':       'assets/wizard/map/props/door_closed.webp?v=1',
    'DoorOpen':         'assets/wizard/map/props/door_open.webp?v=1',
    'DoorSecret':       'assets/wizard/map/props/door_secret.webp?v=1',
    'FogBase':          'assets/wizard/map/fog-mist-base.webp?v=2',
    'FogWisp':          'assets/wizard/map/fog-mist-wisp.webp?v=2'
  };

  let propsPreloaded = false;
  function preloadPropSprites() {
    if (propsPreloaded) return;
    propsPreloaded = true;
    Object.values(PROP_SPRITES).forEach(url => requestImage(url, scheduleRedraw));
  }

  function getPropSprite(key) {
    const url = PROP_SPRITES[key];
    return url ? requestImage(url, scheduleRedraw) : null;
  }

  // Draws a horizontal-authored prop sprite cleanly inside (x, y, w, h), rotating 90deg when slot is taller than wide
  function drawPropSprite(ctx, img, x, y, w, h, padFrac = 0.04, allowRotate = true) {
    if (!img || !img.naturalWidth) return false;
    const padX = w * padFrac;
    const padY = h * padFrac;
    const rw = Math.max(2, w - padX * 2);
    const rh = Math.max(2, h - padY * 2);
    const cx = x + w / 2;
    const cy = y + h / 2;
    const imgIsHoriz = img.naturalWidth > img.naturalHeight * 1.15;
    const slotIsVert = rh > rw * 1.15;
    const rotate = allowRotate && imgIsHoriz && slotIsVert;

    ctx.save();
    ctx.translate(cx, cy);
    if (rotate) ctx.rotate(Math.PI / 2);
    const boxW = rotate ? rh : rw;
    const boxH = rotate ? rw : rh;
    // Slight contain-to-fill fit preserving visual proportions while filling the furniture footprint nicely
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const boxAspect = boxW / boxH;
    let dw = boxW, dh = boxH;
    if (Math.abs(imgAspect - boxAspect) > 0.35) {
      if (imgAspect > boxAspect) {
        dh = boxW / imgAspect;
      } else {
        dw = boxH * imgAspect;
      }
    }
    ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
    return true;
  }

  // Pre-warm parchment fog noise tile (subtle dark-aged cartographic parchment grain)
  let fogPatternCanvas = null;
  function getFogPatternCanvas() {
    if (fogPatternCanvas) return fogPatternCanvas;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#1b140d';
    x.fillRect(0, 0, 128, 128);
    // Subtle deterministic parchment-smoke mottling
    for (let i = 0; i < 420; i++) {
      const rx = ((i * 73 + 19) % 128);
      const ry = ((i * 41 + 53) % 128);
      const r = 1.5 + (i % 5) * 1.4;
      x.fillStyle = (i % 2 === 0) ? 'rgba(62, 46, 28, 0.14)' : 'rgba(10, 7, 4, 0.22)';
      x.beginPath();
      x.arc(rx, ry, r, 0, Math.PI * 2);
      x.fill();
    }
    // Delicate cartographic diagonal crosshatch
    x.strokeStyle = 'rgba(198, 165, 108, 0.045)';
    x.lineWidth = 1;
    for (let d = -128; d < 256; d += 16) {
      x.beginPath();
      x.moveTo(d, 0);
      x.lineTo(d + 128, 128);
      x.stroke();
    }
    fogPatternCanvas = c;
    return c;
  }

  // ==================== DM DATA & CAMPAIGN SNAPSHOT SYNC ====================
  const syncStore = {
    callbacks: null,
    campaignCode: '',
    idbRecord: null,
    remoteRecord: null,
    remoteCode: '',
    remoteEventSource: null,
    remoteReconnectTimer: null,
    lastRemotePollMs: 0,
    lastDataFingerprint: '',
    pollInterval: null,
    initialized: false
  };

  function getActiveCallbacks() {
    return syncStore.callbacks || {};
  }

  function resolveCampaignCode(liveState) {
    if (liveState && liveState.campaignCode) {
      const c = normalizeCampaignCode(liveState.campaignCode);
      if (c) return c;
    }
    try {
      const p = new URLSearchParams(global.location.search || '');
      const qCode = normalizeCampaignCode(p.get('campaign') || p.get('room') || '');
      if (qCode) return qCode;
    } catch (_) {}
    try {
      const pr = normalizeCampaignCode(localStorage.getItem('nightshadow_player_room') || '');
      if (pr) return pr;
    } catch (_) {}
    try {
      const last = normalizeCampaignCode(localStorage.getItem('nightshadow_last_active_campaign') || '');
      if (last) return last;
    } catch (_) {}
    try {
      const idxRaw = localStorage.getItem('nightshadow_campaigns_index_v1');
      if (idxRaw) {
        const list = JSON.parse(idxRaw);
        if (Array.isArray(list) && list[0] && (list[0].code || list[0].id)) {
          return normalizeCampaignCode(list[0].code || list[0].id);
        }
      }
    } catch (_) {}
    return '';
  }

  function readLocalCampaignRecord(code) {
    if (!code) return null;
    try {
      const raw = localStorage.getItem('nightshadow_campaign_data_' + code);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function recordTimestamp(rec) {
    if (!rec) return 0;
    const ts = rec.updatedAt || (rec.snapshot && rec.snapshot.savedAt) || rec.createdAt || '';
    const parsed = Date.parse(ts);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function getBestCampaignRecord(code) {
    const localRec = readLocalCampaignRecord(code);
    const idbRec = (syncStore.idbRecord && normalizeCampaignCode(syncStore.idbRecord.code || syncStore.idbRecord.id) === code)
      ? syncStore.idbRecord
      : null;
    const remRec = (syncStore.remoteRecord && normalizeCampaignCode(syncStore.remoteRecord.code || syncStore.remoteRecord.id) === code)
      ? syncStore.remoteRecord
      : null;
    const candidates = [localRec, idbRec, remRec].filter(Boolean);
    if (!candidates.length) return null;
    candidates.sort((a, b) => recordTimestamp(b) - recordTimestamp(a));
    return candidates[0];
  }

  // Read-only lookup from ZargonDB IndexedDB as fallback when localStorage copy is absent or older
  function refreshCampaignFromIDB(code) {
    if (!code || typeof indexedDB === 'undefined') return;
    try {
      const req = indexedDB.open('ZargonScreenDB_v2', 3);
      req.onsuccess = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('campaigns')) {
          try { db.close(); } catch (_) {}
          return;
        }
        try {
          const tx = db.transaction('campaigns', 'readonly');
          const g = tx.objectStore('campaigns').get(code);
          g.onsuccess = () => {
            if (g.result) {
              syncStore.idbRecord = g.result;
              notifyMapDataChanged();
            }
            try { db.close(); } catch (_) {}
          };
          g.onerror = () => { try { db.close(); } catch (_) {} };
        } catch (_) {
          try { db.close(); } catch (_) {}
        }
      };
    } catch (_) {}
  }

  function parseNtfyCampaignLines(text) {
    let latest = null;
    const lines = String(text || '').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (!t) continue;
      try {
        const env = JSON.parse(t);
        if (env && env.event === 'message' && env.message) {
          const rec = JSON.parse(env.message);
          if (rec && typeof rec === 'object' && rec.snapshot) latest = rec;
        }
      } catch (_) {}
    }
    return latest;
  }

  async function pollRemoteCampaignSnapshot(code) {
    if (!code || !global.location || !String(global.location.protocol || '').startsWith('http')) return;
    const now = Date.now();
    if (now - syncStore.lastRemotePollMs < 2500) return;
    syncStore.lastRemotePollMs = now;
    const topic = 'nightshadow-hq-' + code.toLowerCase() + '-campaign';
    try {
      const res = await fetch(`https://ntfy.sh/${topic}/json?poll=1&since=12h`, { cache: 'no-store' });
      if (!res.ok) return;
      const txt = await res.text();
      const latest = parseNtfyCampaignLines(txt);
      if (latest) {
        syncStore.remoteRecord = latest;
        notifyMapDataChanged();
      }
    } catch (_) {}
  }

  function ensureRemoteCampaignStream(code) {
    if (!code || !global.location || !String(global.location.protocol || '').startsWith('http')) return;
    if (syncStore.remoteCode === code && syncStore.remoteEventSource && syncStore.remoteEventSource.readyState !== 2) return;
    clearTimeout(syncStore.remoteReconnectTimer);
    if (syncStore.remoteEventSource) {
      try { syncStore.remoteEventSource.close(); } catch (_) {}
      syncStore.remoteEventSource = null;
    }
    syncStore.remoteCode = code;
    pollRemoteCampaignSnapshot(code);
    const topic = 'nightshadow-hq-' + code.toLowerCase() + '-campaign';
    try {
      const es = new EventSource(`https://ntfy.sh/${topic}/sse?since=12h`);
      syncStore.remoteEventSource = es;
      es.onmessage = (ev) => {
        try {
          const env = JSON.parse(ev.data);
          if (env && env.event === 'message' && env.message) {
            const rec = JSON.parse(env.message);
            if (rec && typeof rec === 'object' && rec.snapshot) {
              syncStore.remoteRecord = rec;
              notifyMapDataChanged();
            }
          }
        } catch (_) {}
      };
      es.onerror = () => {
        try { es.close(); } catch (_) {}
        if (syncStore.remoteEventSource === es) syncStore.remoteEventSource = null;
        clearTimeout(syncStore.remoteReconnectTimer);
        syncStore.remoteReconnectTimer = setTimeout(() => {
          if (syncStore.remoteCode === code) ensureRemoteCampaignStream(code);
        }, 5000);
      };
    } catch (_) {}
  }

  // ==================== QUEST & RUNTIME RESOLUTION ====================
  function getAllQuests(snapshotPayload) {
    const out = [];
    const seen = new Set();
    const pushList = (arr) => {
      if (!Array.isArray(arr)) return;
      for (let i = 0; i < arr.length; i++) {
        const q = arr[i];
        if (q && q.id && !seen.has(q.id)) {
          seen.add(q.id);
          out.push(q);
        }
      }
    };
    pushList(global.HQ_BASE_QUESTS);
    if (global.HQ_EXPANSIONS && typeof global.HQ_EXPANSIONS.getAllQuests === 'function') {
      pushList(global.HQ_EXPANSIONS.getAllQuests());
    }
    if (snapshotPayload && Array.isArray(snapshotPayload.customQuests)) {
      pushList(snapshotPayload.customQuests);
    }
    try {
      const cqRaw = localStorage.getItem('hq_custom_quests');
      if (cqRaw) pushList(JSON.parse(cqRaw));
    } catch (_) {}
    return out;
  }

  function resolveActiveMission(snapshotRecord, liveState) {
    const payload = (snapshotRecord && snapshotRecord.snapshot && snapshotRecord.snapshot.payload) || null;
    const all = getAllQuests(payload);
    if (!all.length) return null;

    const tryById = (id) => id ? all.find(q => q.id === id) || null : null;
    // 1. Prefer liveState.questId if present (most immediate DM switch)
    if (liveState && liveState.questId) {
      const hit = tryById(liveState.questId);
      if (hit) return hit;
    }
    // 2. Campaign snapshot currentMissionId
    const snapId = (payload && payload.currentMissionId) || (snapshotRecord && snapshotRecord.currentMissionId);
    if (snapId) {
      const hit = tryById(snapId);
      if (hit) return hit;
    }
    // 3. Match by questName (strip "(Preview)")
    const rawName = (liveState && liveState.questName) || (snapshotRecord && snapshotRecord.currentQuestName) || '';
    if (rawName) {
      const norm = String(rawName).replace(/\s*\(Preview\)\s*/i, '').trim().toLowerCase();
      const exact = all.find(q => String(q.name || '').trim().toLowerCase() === norm);
      if (exact) return exact;
      const partial = all.find(q => norm.includes(String(q.name || '').trim().toLowerCase()) || String(q.name || '').trim().toLowerCase().includes(norm));
      if (partial) return partial;
    }
    // 4. Default Quest 1: The Trial
    return tryById('q1') || all[0];
  }

  function isRoomBlocked(mission, roomId) {
    return Boolean(mission && Array.isArray(mission.blockedRooms) && mission.blockedRooms.includes(roomId));
  }

  function isSquareSolidRock(mission, col, row) {
    if (!mission) return false;
    const rid = getRoomIdAt(col, row);
    if (rid && isRoomBlocked(mission, rid)) return true;
    if (Array.isArray(mission.blockedCorridors)) {
      for (let i = 0; i < mission.blockedCorridors.length; i++) {
        const sq = mission.blockedCorridors[i];
        if (sq && sq[0] === col && sq[1] === row) return true;
      }
    }
    if (Array.isArray(mission.rockBlocks)) {
      for (let i = 0; i < mission.rockBlocks.length; i++) {
        const rb = mission.rockBlocks[i];
        if (rb && col >= rb.x && col < rb.x + (rb.w || 1) && row >= rb.y && row < rb.y + (rb.h || 1)) return true;
      }
    }
    return false;
  }

  function isCellRevealed(mission, runtime, col, row) {
    if (!mission) return false;
    if (mission.questType === 'tournament') return true;
    const revealed = runtime.revealedZones;
    const rid = getRoomIdAt(col, row);
    if (rid) {
      return !isRoomBlocked(mission, rid) && revealed.has(rid);
    }
    if (isSquareSolidRock(mission, col, row)) return false;
    if (revealed.has(`C:${col},${row}`)) return true;
    const zid = getZoneId(col, row);
    if (revealed.has(zid)) return true;
    if (zid.startsWith('COR_RING_') && revealed.has('COR_RING')) return true;
    return false;
  }

  // Blocking stones (rockBlocks & blockedCorridors) are shown to Heroes as soon as
  // an adjacent corridor square (or the containing room, or an open doorway) is explored!
  function isBlockingStoneVisible(mission, runtime, x, y, w, h) {
    if (!mission) return false;
    if (mission.questType === 'tournament') return true;
    const rw = w || 1, rh = h || 1;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) {
        const c = x + dx, r = y + dy;
        const myRoom = getRoomIdAt(c, r);
        if (myRoom && runtime.revealedZones.has(myRoom)) return true;
        for (let d = 0; d < 4; d++) {
          const nc = c + dirs[d][0], nr = r + dirs[d][1];
          if (nc < 0 || nc >= BOARD_COLS || nr < 0 || nr >= BOARD_ROWS) continue;
          if (!isCellRevealed(mission, runtime, nc, nr)) continue;
          const nbRoom = getRoomIdAt(nc, nr);
          if (myRoom === nbRoom) return true;
        }
      }
    }
    // Also check if an open door connects an explored cell directly onto this blocking stone
    const doors = mission.doors || [];
    for (let i = 0; i < doors.length; i++) {
      if (!runtime.openedDoors.has(i)) continue;
      const d = doors[i];
      if (!d) continue;
      let ox = d.x, oy = d.y;
      if (d.side === 'N') oy -= 1;
      else if (d.side === 'S') oy += 1;
      else if (d.side === 'W') ox -= 1;
      else if (d.side === 'E') ox += 1;
      const aIn = (d.x >= x && d.x < x + rw && d.y >= y && d.y < y + rh);
      const bIn = (ox >= x && ox < x + rw && oy >= y && oy < y + rh);
      if (aIn && ox >= 0 && ox < BOARD_COLS && oy >= 0 && oy < BOARD_ROWS && isCellRevealed(mission, runtime, ox, oy)) return true;
      if (bIn && isCellRevealed(mission, runtime, d.x, d.y)) return true;
    }
    return false;
  }

  function readNewestLiveState(cbLiveState, code) {
    const candidates = [];
    if (cbLiveState && typeof cbLiveState === 'object') candidates.push(cbLiveState);
    try {
      const keys = code ? [`nightshadow_live_state_${code}`, 'nightshadow_live_state'] : ['nightshadow_live_state'];
      keys.forEach(k => {
        const raw = localStorage.getItem(k);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') candidates.push(parsed);
      });
    } catch (_) {}
    if (!candidates.length) return {};
    candidates.sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0));
    return candidates[0];
  }

  function computeDefaultHeroPositions(mission, activeHeroIds) {
    const ironDoor = (mission.doors || []).find(d => d && d.ironEntrance);
    const base = mission.startHero || mission.startPos || (ironDoor ? { x: ironDoor.x, y: ironDoor.y } : { x: 3, y: 15 });
    const startZone = getZoneId(base.x, base.y);
    const startRoom = mission.questType === 'tournament' ? null : BOARD_ROOMS.find(r => r.id === startZone);
    const isCorridorStart = !startRoom && mission.questType !== 'tournament' && getRoomIdAt(base.x, base.y) === null;
    const candidates = [
      { x: base.x, y: base.y },
      { x: base.x + 1, y: base.y },
      { x: base.x - 1, y: base.y },
      { x: base.x, y: base.y + 1 },
      { x: base.x, y: base.y - 1 },
      { x: base.x + 2, y: base.y },
      { x: base.x - 2, y: base.y },
      { x: base.x, y: base.y + 2 },
      { x: base.x, y: base.y - 2 },
      { x: base.x + 1, y: base.y + 1 },
      { x: base.x - 1, y: base.y + 1 },
      { x: base.x + 1, y: base.y - 1 }
    ].filter(pt =>
      pt.x >= 0 && pt.x < BOARD_COLS && pt.y >= 0 && pt.y < BOARD_ROWS &&
      (!startRoom || roomHasCell(startRoom, pt.x, pt.y)) &&
      (!isCorridorStart || getRoomIdAt(pt.x, pt.y) === null) &&
      !isSquareSolidRock(mission, pt.x, pt.y)
    );
    const pick = (i) => candidates[i] || candidates[0] || { x: base.x, y: base.y };
    const out = {};
    const list = (Array.isArray(activeHeroIds) && activeHeroIds.length)
      ? activeHeroIds
      : ['barbarian', 'dwarf', 'elf', 'wizard'];
    list.forEach((hid, idx) => {
      out[hid] = { ...pick(idx) };
    });
    return out;
  }

  function buildMapContext() {
    const cbs = getActiveCallbacks();
    const cbLive = (typeof cbs.getLiveState === 'function' ? cbs.getLiveState() : null) || {};
    const myHeroId = (typeof cbs.getActiveHeroId === 'function' ? cbs.getActiveHeroId() : null) || global.HERO_PAGE_ID || 'wizard';
    const initialCode = resolveCampaignCode(cbLive);
    const liveState = readNewestLiveState(cbLive, initialCode);
    const code = resolveCampaignCode(liveState) || initialCode;
    if (code && code !== syncStore.campaignCode) {
      syncStore.campaignCode = code;
      refreshCampaignFromIDB(code);
      ensureRemoteCampaignStream(code);
    }

    const rec = getBestCampaignRecord(code);
    const payload = (rec && rec.snapshot && rec.snapshot.payload) || null;
    const mission = resolveActiveMission(rec, liveState);
    if (!mission) return null;

    const mid = mission.id;
    const liveTs = Number(liveState && liveState.ts) || 0;
    const recTs = recordTimestamp(rec);
    const hasMatchingLiveMap = Boolean(liveState && liveState.mapState && liveState.mapState.missionId === mid);
    // Prefer whichever authoritative DM state is newer (real-time liveState.mapState vs campaign snapshot)
    const useLiveMap = hasMatchingLiveMap && (!payload || liveTs >= recTs || !payload.revealedZones || !payload.revealedZones[mid]);
    const liveMap = useLiveMap ? liveState.mapState : null;

    const activeHeroIds = (Array.isArray(liveState.activeHeroes) && liveState.activeHeroes.length)
      ? liveState.activeHeroes
      : ((rec && Array.isArray(rec.activeHeroes) && rec.activeHeroes.length)
        ? rec.activeHeroes
        : ['barbarian', 'dwarf', 'elf', 'wizard']);
    const heroIdsToShow = activeHeroIds.includes(myHeroId) ? activeHeroIds : [...activeHeroIds, myHeroId];

    // Hydrate DM runtime state for this mission strictly from the authoritative DM source
    // (if the DM hides a previously discovered room, it immediately disappears from revealedZones!)
    const rawRev = (liveMap && Array.isArray(liveMap.revealedZones))
      ? liveMap.revealedZones
      : (payload && payload.revealedZones && Array.isArray(payload.revealedZones[mid])
        ? payload.revealedZones[mid]
        : (hasMatchingLiveMap && Array.isArray(liveState.mapState.revealedZones)
          ? liveState.mapState.revealedZones
          : null));
    const revealedZones = new Set(Array.isArray(rawRev) ? rawRev : (mission.initialRevealed || ['R14']));

    const rawDefeated = (liveMap && Array.isArray(liveMap.defeatedMonsters))
      ? liveMap.defeatedMonsters
      : (payload && payload.defeatedMonsters && payload.defeatedMonsters[mid]);
    const defeatedMonsters = new Set(Array.isArray(rawDefeated) ? rawDefeated : []);

    const rawOpenedDoors = (liveMap && Array.isArray(liveMap.openedDoors))
      ? liveMap.openedDoors
      : (payload && payload.openedDoors && payload.openedDoors[mid]);
    const openedDoors = new Set();
    if (Array.isArray(rawOpenedDoors)) {
      rawOpenedDoors.forEach(idx => openedDoors.add(idx));
    } else {
      (mission.doors || []).forEach((d, idx) => { if (d && d.open) openedDoors.add(idx); });
    }

    const rawRevealedSecrets = (liveMap && Array.isArray(liveMap.revealedSecretDoors))
      ? liveMap.revealedSecretDoors
      : (payload && payload.revealedSecretDoors && payload.revealedSecretDoors[mid]);
    const revealedSecretDoors = new Set(Array.isArray(rawRevealedSecrets) ? rawRevealedSecrets : []);

    const rawOpenedChests = (liveMap && Array.isArray(liveMap.openedChests))
      ? liveMap.openedChests
      : (payload && payload.openedChests && payload.openedChests[mid]);
    const openedChests = new Set(Array.isArray(rawOpenedChests) ? rawOpenedChests : []);

    const trapStates = (liveMap && liveMap.trapStates) || (payload && payload.trapStates && payload.trapStates[mid]) || {};
    const monsterBp = (liveMap && liveMap.monsterBp) || (payload && payload.monsterBp && payload.monsterBp[mid]) || {};
    const monsterPositions = (liveMap && liveMap.monsterPositions) || (payload && payload.monsterPositions && payload.monsterPositions[mid]) || {};
    const spawnedList = (liveMap && Array.isArray(liveMap.spawnedMonsters))
      ? liveMap.spawnedMonsters
      : ((payload && payload.spawnedMonsters && Array.isArray(payload.spawnedMonsters[mid]))
        ? payload.spawnedMonsters[mid]
        : []);

    // Combine base mission monsters + DM-spawned monsters + live DM monster positions
    const monsters = [];
    const seenMonIds = new Set();
    (mission.monsters || []).forEach(mon => {
      if (!mon || !mon.id) return;
      seenMonIds.add(mon.id);
      const savedPos = monsterPositions[mon.id];
      monsters.push({
        ...mon,
        x: (savedPos && typeof savedPos.x === 'number') ? savedPos.x : mon.x,
        y: (savedPos && typeof savedPos.y === 'number') ? savedPos.y : mon.y
      });
    });
    spawnedList.forEach(sm => {
      if (!sm || !sm.id || seenMonIds.has(sm.id)) return;
      seenMonIds.add(sm.id);
      const savedPos = monsterPositions[sm.id];
      monsters.push({
        ...sm,
        x: (savedPos && typeof savedPos.x === 'number') ? savedPos.x : sm.x,
        y: (savedPos && typeof savedPos.y === 'number') ? savedPos.y : sm.y,
        spawned: true
      });
    });

    // Hero positions from DM liveMap / snapshot (with graceful fallback to Quest starting positions)
    const fallbackHeroPos = computeDefaultHeroPositions(mission, heroIdsToShow);
    const savedHeroPos = (liveMap && liveMap.heroPositions) || (payload && payload.heroPositions && payload.heroPositions[mid]) || null;
    const heroPositions = {};
    heroIdsToShow.forEach(hid => {
      const p = (savedHeroPos && savedHeroPos[hid] && typeof savedHeroPos[hid].x === 'number')
        ? savedHeroPos[hid]
        : fallbackHeroPos[hid];
      if (p) heroPositions[hid] = { x: p.x, y: p.y };
    });

    const heroBp = { ...(payload && payload.heroBp ? payload.heroBp : {}), ...(liveState.heroBp || {}) };
    const heroNames = { ...(rec && rec.heroNames ? rec.heroNames : {}), ...(liveState.heroNames || {}) };

    // Build live ordinal badges (#1, #2...) for revealed alive monsters of duplicate type (matching dm.html)
    const revealedAliveByType = new Map();
    monsters.forEach(mon => {
      if (defeatedMonsters.has(mon.id)) return;
      if (!isMonsterExplored(mission, { revealedZones }, mon)) return;
      if (!revealedAliveByType.has(mon.type)) revealedAliveByType.set(mon.type, []);
      revealedAliveByType.get(mon.type).push(mon);
    });
    const monsterOrdinals = new Map();
    revealedAliveByType.forEach(list => {
      if (list.length > 1) {
        list.forEach((mon, i) => monsterOrdinals.set(mon.id, i + 1));
      }
    });

    return {
      code,
      hasDmSnapshot: Boolean(payload || liveMap),
      mission,
      myHeroId,
      activeHeroIds: heroIdsToShow,
      heroBp,
      heroNames,
      liveState,
      runtime: {
        revealedZones,
        defeatedMonsters,
        openedDoors,
        revealedSecretDoors,
        openedChests,
        trapStates,
        monsterBp,
        monsters,
        monsterOrdinals,
        heroPositions
      }
    };
  }

  function getMonsterLocationName(mon) {
    if (!mon) return '';
    if (mon.roomName && String(mon.roomName).trim()) return String(mon.roomName).trim();
    if (typeof mon.x === 'number' && typeof mon.y === 'number') {
      return getZoneName(getZoneId(mon.x, mon.y));
    }
    const ctx = buildMapContext();
    if (!ctx || !ctx.runtime) return '';
    const { mission, runtime } = ctx;
    const idTarget = mon.id || mon.key;
    if (idTarget) {
      const byId = runtime.monsters.find(m => m.id === idTarget);
      if (byId && typeof byId.x === 'number' && typeof byId.y === 'number') {
        return getZoneName(getZoneId(byId.x, byId.y));
      }
    }
    const typeLower = String(mon.type || '').trim().toLowerCase();
    if (!typeLower) return '';
    const candidates = runtime.monsters.filter(m =>
      !runtime.defeatedMonsters.has(m.id) &&
      isMonsterExplored(mission, runtime, m) &&
      String(m.type || '').trim().toLowerCase() === typeLower
    );
    if (!candidates.length) return '';
    if (typeof mon.num === 'number' && mon.num >= 1) {
      const byOrd = candidates.find(m => runtime.monsterOrdinals.get(m.id) === mon.num) || candidates[mon.num - 1];
      if (byOrd) return getZoneName(getZoneId(byOrd.x, byOrd.y));
    }
    const labelMatch = String(mon.displayName || mon.label || '').match(/#(\d+)/);
    if (labelMatch) {
      const ordNum = parseInt(labelMatch[1], 10);
      const byOrd = candidates.find(m => runtime.monsterOrdinals.get(m.id) === ordNum) || candidates[ordNum - 1];
      if (byOrd) return getZoneName(getZoneId(byOrd.x, byOrd.y));
    }
    const first = candidates[0];
    return first ? getZoneName(getZoneId(first.x, first.y)) : '';
  }

  function isMonsterExplored(mission, runtime, mon) {
    const mw = mon.w || 1;
    const mh = mon.h || 1;
    for (let dy = 0; dy < mh; dy++) {
      for (let dx = 0; dx < mw; dx++) {
        if (isCellRevealed(mission, runtime, mon.x + dx, mon.y + dy)) return true;
      }
    }
    return false;
  }

  function isRectExplored(mission, runtime, x, y, w, h) {
    const rw = w || 1, rh = h || 1;
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) {
        if (isCellRevealed(mission, runtime, x + dx, y + dy)) return true;
      }
    }
    return false;
  }

  function getDoorNeighbor(door) {
    let nx = door.x, ny = door.y;
    if (door.side === 'N') ny -= 1;
    else if (door.side === 'S') ny += 1;
    else if (door.side === 'W') nx -= 1;
    else nx += 1;
    return { x: nx, y: ny };
  }

  function isDoorVisibleToHero(mission, runtime, door, idx) {
    const isOpen = runtime.openedDoors.has(idx);
    const nb = getDoorNeighbor(door);
    const touchingExplored = isCellRevealed(mission, runtime, door.x, door.y) || isCellRevealed(mission, runtime, nb.x, nb.y);
    if (!touchingExplored) return false;
    if (door.secret) {
      // Secret doors are NEVER shown to Heroes unless explicitly revealed or opened by the DM!
      return (runtime.revealedSecretDoors && runtime.revealedSecretDoors.has(idx)) || isOpen;
    }
    return true;
  }

  // ==================== SUMMARY HELPER FOR RIGHT PAGE ====================
  function getLiveMapSummary() {
    const ctx = buildMapContext();
    if (!ctx) return null;
    const { mission, runtime, myHeroId } = ctx;
    const myPos = runtime.heroPositions[myHeroId] || Object.values(runtime.heroPositions)[0];
    const zoneId = myPos ? getZoneId(myPos.x, myPos.y) : (mission.initialRevealed && mission.initialRevealed[0]) || 'R14';
    const room = BOARD_ROOMS.find(r => r.id === zoneId) || null;
    const chamberTitle = getZoneName(zoneId);

    // Collect real Points of Interest inside the hero's current room/zone
    const poi = [];
    const sideLabel = { N: 'North', S: 'South', E: 'East', W: 'West' };
    const oppSide = { N: 'S', S: 'N', E: 'W', W: 'E' };

    (mission.doors || []).forEach((d, idx) => {
      if (!isDoorVisibleToHero(mission, runtime, d, idx)) return;
      const nb = getDoorNeighbor(d);
      const z1 = getZoneId(d.x, d.y);
      const z2 = getZoneId(nb.x, nb.y);
      let dir = null;
      if (z1 === zoneId) dir = sideLabel[d.side];
      else if (z2 === zoneId) dir = sideLabel[oppSide[d.side]];
      if (!dir) return;
      const isOpen = runtime.openedDoors.has(idx);
      let kind = d.secret ? 'Secret Door' : (d.ironEntrance ? 'Iron Entrance Door' : (d.woodenExit ? 'Wooden Exit Door' : (d.portcullis ? 'Portcullis' : (d.stoneDoor ? 'Stone Door' : (d.locked ? 'Locked Door' : (d.magical ? 'Magical Door' : 'Door'))))));
      poi.push(`${isOpen ? 'Open' : 'Closed'} ${kind} (${dir})`);
    });

    if (mission.stairs && getZoneId(mission.stairs.x, mission.stairs.y) === zoneId) {
      poi.push('Spiral Stairway');
    }

    (mission.props || []).forEach(p => {
      if (getZoneId(p.x, p.y) !== zoneId) return;
      if (p.kind === 'Chest') {
        const opened = runtime.openedChests.has(`${p.x},${p.y}`);
        poi.push(`Treasure Chest (${opened ? 'Opened' : 'Unopened'})`);
      } else if (p.kind === 'Prisoner') {
        const npc = (global.HQ_NPCS && global.HQ_NPCS.resolveNpcForProp) ? global.HQ_NPCS.resolveNpcForProp(mission.id, p) : null;
        poi.push(npc ? `${npc.name} (NPC)` : 'Captive Prisoner');
      } else if (p.kind === 'Marker') {
        if (p.label || p.markerText) poi.push(p.label || p.markerText);
      } else {
        poi.push(p.kind);
      }
    });

    (mission.specialTiles || []).forEach(t => {
      const npc = (global.HQ_NPCS && global.HQ_NPCS.resolveNpcForSpecialTile) ? global.HQ_NPCS.resolveNpcForSpecialTile(mission.id, t) : null;
      if (npc && getZoneId(t.x, t.y) === zoneId) {
        poi.push(`${npc.name} (NPC)`);
      }
    });

    (mission.traps || []).forEach(tr => {
      const st = runtime.trapStates[`${tr.x},${tr.y}`];
      if (!st || st === 'hidden') return;
      if (getZoneId(tr.x, tr.y) !== zoneId) return;
      poi.push(`${tr.kind} (${st === 'disarmed' ? 'Disarmed' : 'Sprung'})`);
    });

    // Deduplicate while preserving order
    const uniquePoi = [];
    const seenP = new Set();
    poi.forEach(item => {
      if (!seenP.has(item)) {
        seenP.add(item);
        uniquePoi.push(item);
      }
    });

    const questTitle = String(mission.name || 'Quest 1: The Trial');
    const objectiveBody = mission.intro
      ? String(mission.intro).replace(/^["“]|["”]$/g, '').trim()
      : null;

    return {
      questId: mission.id,
      questName: questTitle,
      chamberTitle,
      zoneId,
      room,
      pointsOfInterest: uniquePoi.slice(0, 6),
      objectiveBody,
      hasDmSnapshot: ctx.hasDmSnapshot,
      exploredCount: runtime.revealedZones.size
    };
  }

  // ==================== CAMERA & VIEWPORT CONTROLLER ====================
  const view = {
    canvas: null,
    viewport: null,
    tooltipEl: null,
    zoomBadgeEl: null,
    btnZoomIn: null,
    btnZoomOut: null,
    btnCenter: null,
    btnFull: null,
    // Camera in board tile coordinates (center cx, cy in [0..26]x[0..19], tilePx = CSS px per board square)
    cx: 3,
    cy: 16,
    tilePx: 54,
    // Smooth animation target
    targetCx: 3,
    targetCy: 16,
    targetTilePx: 54,
    animating: false,
    userNavigated: false,
    lastAutoZoneKey: '',
    initializedCamera: false,
    // Last rendered frame projection metrics (for room hover hit-testing)
    lastOx: 0,
    lastOy: 0,
    lastTilePx: 54,
    lastMapCtx: null,
    // Hover hitboxes built each frame in CSS px relative to canvas
    hitTargets: [],
    hoveredTarget: null,
    rafId: 0,
    pulsePhase: 0,
    fogTime: 0,
    lastDrawMs: 0,
    resizeObserver: null,
    cleanupFns: []
  };

  function getViewportSize() {
    if (!view.viewport) return { w: 400, h: 400 };
    const r = view.viewport.getBoundingClientRect();
    return { w: Math.max(120, r.width || 400), h: Math.max(120, r.height || 400) };
  }

  function getMinTilePx(vw, vh) {
    // Fit entire 26x19 board + slight dark margin cleanly inside viewport
    return Math.min(vw / (BOARD_COLS + 1.4), vh / (BOARD_ROWS + 1.4));
  }

  function getMaxTilePx(vw, vh, defaultTilePx) {
    return Math.max(146, defaultTilePx * 2.35, Math.min(vw, vh) * 0.34);
  }

  // Compute the default camera so the active room fills approximately 60% of the map viewport!
  function computeHeroRoomCamera(ctx, vw, vh) {
    const { mission, runtime, myHeroId } = ctx;
    const myPos = runtime.heroPositions[myHeroId] || Object.values(runtime.heroPositions)[0];
    let focusX = 3.0;
    let focusY = 16.0;
    let effW = 4.0;
    let effH = 4.0;

    if (mission.questType === 'tournament') {
      focusX = 13;
      focusY = 9.5;
      effW = 9;
      effH = 8;
    } else if (myPos) {
      const room = getRoomAt(myPos.x, myPos.y);
      if (room) {
        focusX = room.x + room.w / 2;
        focusY = room.y + room.h / 2;
        effW = Math.max(3.0, Math.min(6.5, room.w));
        effH = Math.max(3.0, Math.min(5.5, room.h));
      } else {
        focusX = myPos.x + 0.5;
        focusY = myPos.y + 0.5;
        effW = 4.2;
        effH = 4.2;
      }
    } else if (mission.initialRevealed && mission.initialRevealed.length) {
      const r0 = BOARD_ROOMS.find(r => r.id === mission.initialRevealed[0]);
      if (r0) {
        focusX = r0.x + r0.w / 2;
        focusY = r0.y + r0.h / 2;
        effW = Math.max(3.0, Math.min(6.5, r0.w));
        effH = Math.max(3.0, Math.min(5.5, r0.h));
      }
    }

    const minT = getMinTilePx(vw, vh);
    const targetTilePx = Math.max(minT, Math.min((vw * 0.60) / effW, (vh * 0.60) / effH));
    return { cx: focusX, cy: focusY, tilePx: targetTilePx };
  }

  function clampCamera(cx, cy, tilePx, vw, vh) {
    const minT = getMinTilePx(vw, vh);
    const maxT = Math.max(150, minT * 10);
    const t = Math.max(minT, Math.min(maxT, tilePx));

    const boardVisW = (BOARD_COLS + 1.2) * t;
    const boardVisH = (BOARD_ROWS + 1.2) * t;
    let nx = cx;
    let ny = cy;

    if (boardVisW <= vw) {
      nx = BOARD_COLS / 2;
    } else {
      const halfVisCols = (vw / 2) / t;
      const minX = halfVisCols - 0.8;
      const maxX = BOARD_COLS + 0.8 - halfVisCols;
      nx = Math.max(minX, Math.min(maxX, cx));
    }
    if (boardVisH <= vh) {
      ny = BOARD_ROWS / 2;
    } else {
      const halfVisRows = (vh / 2) / t;
      const minY = halfVisRows - 0.8;
      const maxY = BOARD_ROWS + 0.8 - halfVisRows;
      ny = Math.max(minY, Math.min(maxY, cy));
    }
    return { cx: nx, cy: ny, tilePx: t };
  }

  function setCameraTarget(cx, cy, tilePx, instant = false) {
    const { w, h } = getViewportSize();
    const clamped = clampCamera(cx, cy, tilePx, w, h);
    view.targetCx = clamped.cx;
    view.targetCy = clamped.cy;
    view.targetTilePx = clamped.tilePx;
    if (instant) {
      view.cx = clamped.cx;
      view.cy = clamped.cy;
      view.tilePx = clamped.tilePx;
      view.animating = false;
    } else {
      view.animating = true;
    }
    updateZoomControlsUI();
    scheduleRedraw();
  }

  function updateZoomControlsUI() {
    const { w, h } = getViewportSize();
    const minT = getMinTilePx(w, h);
    const ctx = buildMapContext();
    const defCam = ctx ? computeHeroRoomCamera(ctx, w, h) : { tilePx: minT * 3.5 };
    const maxT = getMaxTilePx(w, h, defCam.tilePx);
    const curT = view.animating ? view.targetTilePx : view.tilePx;

    if (view.zoomBadgeEl) {
      const pct = Math.round((curT / minT) * 100);
      view.zoomBadgeEl.textContent = `${pct}%`;
      view.zoomBadgeEl.classList.add('is-shown');
    }
    if (view.btnZoomIn) view.btnZoomIn.disabled = curT >= maxT - 1;
    if (view.btnZoomOut) view.btnZoomOut.disabled = curT <= minT + 0.5;
  }

  function centerOnHero(instant = false) {
    const ctx = buildMapContext();
    if (!ctx) return;
    const { w, h } = getViewportSize();
    const cam = computeHeroRoomCamera(ctx, w, h);
    view.userNavigated = false;
    setCameraTarget(cam.cx, cam.cy, cam.tilePx, instant);
  }

  function fitFullBoard(instant = false) {
    const { w, h } = getViewportSize();
    const minT = getMinTilePx(w, h);
    view.userNavigated = true;
    setCameraTarget(BOARD_COLS / 2, BOARD_ROWS / 2, minT, instant);
  }

  function zoomByFactor(factor, anchorCssX, anchorCssY, instant = false) {
    const { w, h } = getViewportSize();
    const minT = getMinTilePx(w, h);
    const ctx = buildMapContext();
    const defCam = ctx ? computeHeroRoomCamera(ctx, w, h) : { tilePx: minT * 3.5 };
    const maxT = getMaxTilePx(w, h, defCam.tilePx);

    const baseT = instant ? view.tilePx : view.targetTilePx;
    const baseCx = instant ? view.cx : view.targetCx;
    const baseCy = instant ? view.cy : view.targetCy;
    const nextT = Math.max(minT, Math.min(maxT, baseT * factor));

    let nextCx = baseCx;
    let nextCy = baseCy;
    if (typeof anchorCssX === 'number' && typeof anchorCssY === 'number') {
      // Keep the board point under (anchorCssX, anchorCssY) pinned during zoom
      const bx = baseCx + (anchorCssX - w / 2) / baseT;
      const by = baseCy + (anchorCssY - h / 2) / baseT;
      nextCx = bx - (anchorCssX - w / 2) / nextT;
      nextCy = by - (anchorCssY - h / 2) / nextT;
    }

    view.userNavigated = true;
    setCameraTarget(nextCx, nextCy, nextT, instant);
  }

  // ==================== TOP-DOWN HEROQUEST ART RENDERERS ====================
  function drawSolidRockBlock(ctx, x, y, w, h, isMasonryBlock) {
    ctx.save();
    if (isMasonryBlock) {
      const rockImg = getPropSprite('RockBlock');
      if (rockImg && rockImg.naturalWidth > 0) {
        const tileSide = Math.min(w, h);
        const cols = Math.max(1, Math.round(w / tileSide));
        const rows = Math.max(1, Math.round(h / tileSide));
        const cw = w / cols, ch = h / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.drawImage(rockImg, x + c * cw, y + r * ch, cw, ch);
          }
        }
        ctx.strokeStyle = 'rgba(18, 12, 8, 0.85)';
        ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.04);
        ctx.strokeRect(x + 0.6, y + 0.6, w - 1.2, h - 1.2);
        ctx.restore();
        return;
      }
    }
    ctx.fillStyle = isMasonryBlock ? '#3d3732' : '#231f1e';
    ctx.fillRect(x, y, w, h);

    // Chiseled stone block joints
    ctx.strokeStyle = isMasonryBlock ? 'rgba(14, 10, 8, 0.72)' : 'rgba(255, 245, 228, 0.06)';
    ctx.lineWidth = Math.max(1, Math.min(w, h) * 0.03);
    if (isMasonryBlock) {
      const midY = y + h * 0.5;
      ctx.beginPath();
      ctx.moveTo(x + 1, midY);
      ctx.lineTo(x + w - 1, midY);
      ctx.moveTo(x + w * 0.45, y + 1);
      ctx.lineTo(x + w * 0.45, midY);
      ctx.moveTo(x + w * 0.65, midY);
      ctx.lineTo(x + w * 0.65, y + h - 1);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 244, 224, 0.22)';
      ctx.lineWidth = Math.max(1, w * 0.025);
      ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.strokeStyle = '#140f0c';
      ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.045);
      ctx.strokeRect(x + 0.8, y + 0.8, w - 1.6, h - 1.6);
    } else {
      ctx.beginPath();
      ctx.moveTo(x + 2, y + h - 2); ctx.lineTo(x + w - 2, y + 2);
      ctx.moveTo(x + 2, y + h * 0.5); ctx.lineTo(x + w * 0.5, y + 2);
      ctx.moveTo(x + w * 0.5, y + h - 2); ctx.lineTo(x + w - 2, y + h * 0.5);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(10, 8, 8, 0.6)';
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    }
    ctx.restore();
  }

  function drawSpiralStairs(ctx, sx, sy, sw, sh, corner, isExit) {
    const c = corner || 'NW';
    ctx.save();
    const stairsImg = getPropSprite('Stairs');
    if (stairsImg && stairsImg.naturalWidth > 0) {
      const rot = c === 'NE' ? Math.PI * 0.5 : (c === 'SE' ? Math.PI : (c === 'SW' ? Math.PI * 1.5 : 0));
      ctx.translate(sx + sw / 2, sy + sh / 2);
      if (rot) ctx.rotate(rot);
      ctx.drawImage(stairsImg, -sw / 2 + 1, -sh / 2 + 1, sw - 2, sh - 2);
      ctx.rotate(-rot);
      ctx.strokeStyle = isExit ? '#f2cc70' : 'rgba(20, 12, 6, 0.85)';
      ctx.lineWidth = Math.max(1.5, sw * 0.024);
      ctx.strokeRect(-sw / 2 + 1, -sh / 2 + 1, sw - 2, sh - 2);
      if (isExit && sw >= 36) {
        ctx.font = `800 ${Math.max(8, Math.round(sw * 0.14))}px Cinzel, Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(12, 8, 4, 0.92)';
        ctx.strokeText('EXIT', 0, sh / 2 - 4);
        ctx.fillStyle = '#ffe59c';
        ctx.fillText('EXIT', 0, sh / 2 - 4);
      }
      ctx.restore();
      return;
    }

    // Vector fallback while sprite decodes
    ctx.fillStyle = '#3c3026';
    ctx.fillRect(sx + 1, sy + 1, sw - 2, sh - 2);
    ctx.strokeStyle = isExit ? '#f2cc70' : '#18100a';
    ctx.lineWidth = Math.max(1.5, sw * 0.025);
    ctx.strokeRect(sx + 1.5, sy + 1.5, sw - 3, sh - 3);

    const pivX = (c === 'NE' || c === 'SE') ? sx + sw - 3 : sx + 3;
    const pivY = (c === 'SW' || c === 'SE') ? sy + sh - 3 : sy + 3;
    const a0 = c === 'NW' ? 0 : (c === 'NE' ? Math.PI * 0.5 : (c === 'SE' ? Math.PI : Math.PI * 1.5));
    const maxR = Math.min(sw, sh) - 5;
    const steps = 8;

    for (let i = 0; i < steps; i++) {
      const ang1 = a0 + (i / steps) * (Math.PI * 0.5);
      const ang2 = a0 + ((i + 1) / steps) * (Math.PI * 0.5);
      const shade = 192 - i * 11;
      ctx.fillStyle = `rgb(${shade}, ${Math.round(shade * 0.90)}, ${Math.round(shade * 0.76)})`;
      ctx.beginPath();
      ctx.moveTo(pivX, pivY);
      ctx.arc(pivX, pivY, maxR, ang1, ang2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2a1d13';
      ctx.lineWidth = Math.max(1, sw * 0.015);
      ctx.stroke();
    }

    ctx.fillStyle = '#1b120b';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.arc(pivX, pivY, maxR * 0.30, a0, a0 + Math.PI * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5c4938';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    if (isExit && sw >= 36) {
      ctx.font = `800 ${Math.max(8, Math.round(sw * 0.14))}px Cinzel, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(12, 8, 4, 0.9)';
      ctx.strokeText('EXIT', sx + sw / 2, sy + sh - 3);
      ctx.fillStyle = '#ffe59c';
      ctx.fillText('EXIT', sx + sw / 2, sy + sh - 3);
    }
    ctx.restore();
  }

  function drawProp(ctx, p, fx, fy, fw, fh, T, isOpenedChest) {
    const cx = fx + fw / 2;
    const cy = fy + fh / 2;
    const pad = Math.max(2, T * 0.08);
    ctx.save();
    // Subtle tabletop drop shadow cast directly onto the 4K stone tiles
    ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
    ctx.shadowBlur = Math.max(3, T * 0.14);
    ctx.shadowOffsetX = Math.max(1.2, T * 0.045);
    ctx.shadowOffsetY = Math.max(1.8, T * 0.065);

    // Hand-painted 4K-style orthographic top-down miniature sprite path
    const spriteKey = p.kind === 'Chest'
      ? (isOpenedChest ? 'ChestOpen' : 'ChestClosed')
      : p.kind;
    const spriteImg = getPropSprite(spriteKey);
    if (spriteImg && spriteImg.naturalWidth > 0) {
      if (isOpenedChest) ctx.globalAlpha = 0.86;
      const padFrac = (p.kind === 'Chest' || p.kind === 'Throne') ? 0.08 : 0.035;
      drawPropSprite(ctx, spriteImg, fx, fy, fw, fh, padFrac, p.kind !== 'Chest' && p.kind !== 'Throne');
      ctx.restore();
      return;
    }

    if (p.kind === 'Chest') {
      const cw = fw - pad * 2.2;
      const ch = fh - pad * 3.0;
      const rx = cx - cw / 2;
      const ry = cy - ch / 2;
      if (isOpenedChest) ctx.globalAlpha = 0.72;
      // Rich arched oak wood chest body
      const grad = ctx.createLinearGradient(rx, ry, rx, ry + ch);
      grad.addColorStop(0, isOpenedChest ? '#5d4d3a' : '#c48330');
      grad.addColorStop(0.5, isOpenedChest ? '#3d3225' : '#8c5318');
      grad.addColorStop(1, isOpenedChest ? '#2c2319' : '#63370c');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, cw, ch, Math.max(2, T * 0.09));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      // Iron straps & gold clasp
      ctx.strokeStyle = '#241408';
      ctx.lineWidth = Math.max(1.2, T * 0.035);
      ctx.stroke();
      ctx.fillStyle = '#2a221c';
      const bandW = Math.max(2, cw * 0.12);
      ctx.fillRect(rx + cw * 0.16, ry, bandW, ch);
      ctx.fillRect(rx + cw * 0.84 - bandW, ry, bandW, ch);
      ctx.fillRect(rx, cy - Math.max(1, ch * 0.08), cw, Math.max(2, ch * 0.16));
      // Golden lock clasp
      ctx.fillStyle = isOpenedChest ? '#8ee09a' : '#ffd978';
      ctx.fillRect(cx - Math.max(2, cw * 0.10), cy - Math.max(2, ch * 0.14), Math.max(4, cw * 0.20), Math.max(4, ch * 0.28));
      if (isOpenedChest && T >= 24) {
        ctx.fillStyle = '#d4ffdc';
        ctx.font = `800 ${Math.max(8, Math.round(T * 0.26))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✓', cx, cy + 0.5);
      }
    } else if (p.kind === 'Table') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#8a5b32');
      grad.addColorStop(0.5, '#6e4522');
      grad.addColorStop(1, '#523116');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      // Wood plank seams along longer axis
      ctx.strokeStyle = 'rgba(28, 14, 5, 0.55)';
      ctx.lineWidth = Math.max(0.8, T * 0.02);
      const horiz = rw >= rh;
      const planks = 4;
      for (let i = 1; i < planks; i++) {
        ctx.beginPath();
        if (horiz) {
          const py = ry + (rh * i) / planks;
          ctx.moveTo(rx + 2, py); ctx.lineTo(rx + rw - 2, py);
        } else {
          const px = rx + (rw * i) / planks;
          ctx.moveTo(px, ry + 2); ctx.lineTo(px, ry + rh - 2);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = '#261408';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.strokeStyle = 'rgba(255, 224, 172, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 2, ry + 2, rw - 4, rh - 4);
    } else if (p.kind === 'Bookcase') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const horiz = rw >= rh;
      // Rich dark oak frame
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#5e381b');
      grad.addColorStop(1, '#3b210e');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.05));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      // Vintage leather-bound book spines inset inside wooden shelf rim
      const bookCols = ['#7c2a24', '#2c4a6b', '#33593a', '#9c6e2c', '#59335e', '#6e3d20', '#4f4a3c', '#823b2c'];
      const rail = Math.max(3, T * 0.14);
      const bx0 = rx + (horiz ? rail * 0.55 : rail);
      const by0 = ry + (horiz ? rail : rail * 0.55);
      const bw0 = Math.max(4, rw - (horiz ? rail * 1.1 : rail * 2));
      const bh0 = Math.max(4, rh - (horiz ? rail * 2 : rail * 1.1));
      ctx.fillStyle = '#1e1107';
      ctx.fillRect(bx0, by0, bw0, bh0);
      const count = Math.max(5, Math.floor((horiz ? bw0 : bh0) / Math.max(4.5, T * 0.14)));
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = bookCols[(i * 5 + p.x * 3 + p.y * 7) % bookCols.length];
        if (horiz) {
          const step = bw0 / count;
          ctx.fillRect(bx0 + i * step + 0.6, by0 + 1, Math.max(1.5, step - 1.2), bh0 - 2);
          ctx.fillStyle = 'rgba(245, 218, 158, 0.35)';
          ctx.fillRect(bx0 + i * step + 0.8, by0 + bh0 * 0.44, Math.max(1.2, step - 1.6), Math.max(1, bh0 * 0.12));
        } else {
          const step = bh0 / count;
          ctx.fillRect(bx0 + 1, by0 + i * step + 0.6, bw0 - 2, Math.max(1.5, step - 1.2));
          ctx.fillStyle = 'rgba(245, 218, 158, 0.35)';
          ctx.fillRect(bx0 + bw0 * 0.44, by0 + i * step + 0.8, Math.max(1, bw0 * 0.12), Math.max(1.2, step - 1.6));
        }
      }
      ctx.strokeStyle = '#221206';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.strokeStyle = 'rgba(240, 206, 150, 0.24)';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 2, ry + 2, rw - 4, rh - 4);
    } else if (p.kind === 'Cupboard') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#734824');
      grad.addColorStop(1, '#4c2c13');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#241307';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(240, 206, 152, 0.30)';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 3.5, ry + 3.5, rw - 7, rh - 7);
      // Center seam + brass knobs
      ctx.strokeStyle = 'rgba(28, 14, 5, 0.55)';
      ctx.beginPath();
      if (rw >= rh) { ctx.moveTo(cx, ry + 3); ctx.lineTo(cx, ry + rh - 3); }
      else { ctx.moveTo(rx + 3, cy); ctx.lineTo(rx + rw - 3, cy); }
      ctx.stroke();
      ctx.fillStyle = '#d9b15e';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1.5, T * 0.06), 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'Fireplace') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      ctx.fillStyle = '#5c544e';
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#1f1a17';
      ctx.lineWidth = Math.max(1.5, T * 0.04);
      ctx.stroke();
      const glow = ctx.createRadialGradient(cx, cy, 1, cx, cy, Math.max(rw, rh) * 0.46);
      glow.addColorStop(0, '#fff29e');
      glow.addColorStop(0.45, '#e8611a');
      glow.addColorStop(1, '#3b150c');
      ctx.fillStyle = glow;
      ctx.fillRect(rx + rw * 0.16, ry + rh * 0.18, rw * 0.68, rh * 0.64);
    } else if (p.kind === 'Weapons Rack') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      ctx.fillStyle = '#4f3825';
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#201309';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.stroke();
      ctx.strokeStyle = '#dbe4ee';
      ctx.lineWidth = Math.max(1.4, T * 0.045);
      ctx.beginPath();
      ctx.moveTo(rx + rw * 0.2, ry + rh * 0.25); ctx.lineTo(rx + rw * 0.8, ry + rh * 0.75);
      ctx.moveTo(rx + rw * 0.8, ry + rh * 0.25); ctx.lineTo(rx + rw * 0.2, ry + rh * 0.75);
      ctx.stroke();
      ctx.strokeStyle = '#c99b42';
      ctx.lineWidth = Math.max(1.4, T * 0.04);
      ctx.beginPath();
      ctx.moveTo(cx, ry + rh * 0.2); ctx.lineTo(cx, ry + rh * 0.8);
      ctx.stroke();
    } else if (p.kind === 'Alchemist') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const horiz = rw >= rh;
      // Dark weathered wooden alchemist workbench with plank grain
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#6a4a2e');
      grad.addColorStop(0.55, '#523821');
      grad.addColorStop(1, '#3d2816');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(24, 12, 4, 0.5)';
      ctx.lineWidth = Math.max(0.8, T * 0.02);
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        if (horiz) {
          const py = ry + (rh * i) / 4;
          ctx.moveTo(rx + 2, py); ctx.lineTo(rx + rw - 2, py);
        } else {
          const px = rx + (rw * i) / 4;
          ctx.moveTo(px, ry + 2); ctx.lineTo(px, ry + rh - 2);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = '#1f150c';
      ctx.lineWidth = Math.max(1.4, T * 0.035);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.strokeStyle = 'rgba(242, 214, 164, 0.22)';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 2.5, ry + 2.5, rw - 5, rh - 5);
      // Small parchment notes sheet on one end of the bench
      const noteW = Math.min(rw * 0.34, T * 0.44);
      const noteH = Math.min(rh * 0.28, T * 0.52);
      ctx.fillStyle = '#d9c59b';
      ctx.strokeStyle = '#5e492c';
      ctx.lineWidth = 0.9;
      ctx.fillRect(rx + rw * 0.14, ry + rh * 0.14, noteW, noteH);
      ctx.strokeRect(rx + rw * 0.14, ry + rh * 0.14, noteW, noteH);
      // Delicate miniature alchemical glass flasks (sized cleanly relative to single tile T!)
      const fr = Math.max(2.2, Math.min(T * 0.135, Math.min(rw, rh) * 0.14));
      const flasks = [
        { x: rx + rw * 0.72, y: ry + rh * 0.26, col: '#3db86a', hi: '#a8ffd0' },
        { x: rx + rw * 0.62, y: ry + rh * 0.56, col: '#c93838', hi: '#ffb0b0' },
        { x: rx + rw * 0.34, y: ry + rh * 0.74, col: '#3c8ec9', hi: '#b5e3ff' },
        { x: rx + rw * 0.74, y: ry + rh * 0.78, col: '#c9932c', hi: '#ffe59c' }
      ];
      flasks.forEach(f => {
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.arc(f.x, f.y, fr, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1e150e';
        ctx.lineWidth = 1;
        ctx.stroke();
        // Specular glass glint
        ctx.fillStyle = f.hi;
        ctx.beginPath();
        ctx.arc(f.x - fr * 0.28, f.y - fr * 0.28, fr * 0.32, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (p.kind === "Sorcerer's Table") {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#5a3066');
      grad.addColorStop(1, '#361940');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#d4a652';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.stroke();
      // Open arcane grimoire + glowing crystal orb sized relative to single tile T
      const bw = Math.min(rw * 0.36, T * 0.50), bh = Math.min(rh * 0.38, T * 0.42);
      ctx.fillStyle = '#e8d4a6';
      ctx.strokeStyle = '#4a3219';
      ctx.lineWidth = 1;
      ctx.fillRect(cx - bw * 0.9, cy - bh * 0.5, bw, bh);
      ctx.strokeRect(cx - bw * 0.9, cy - bh * 0.5, bw, bh);
      const orbR = Math.max(2.5, Math.min(T * 0.16, Math.min(rw, rh) * 0.16));
      ctx.fillStyle = '#b983ff';
      ctx.beginPath();
      ctx.arc(cx + rw * 0.18, cy, orbR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff2ff';
      ctx.lineWidth = 1;
      ctx.stroke();
    } else if (p.kind === 'Tomb') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#8d867d');
      grad.addColorStop(1, '#5a544d');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(3, T * 0.08));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#1f1c19';
      ctx.lineWidth = Math.max(1.5, T * 0.04);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(245, 238, 226, 0.45)';
      ctx.lineWidth = Math.max(1.2, T * 0.03);
      ctx.strokeRect(rx + rw * 0.12, ry + rh * 0.12, rw * 0.76, rh * 0.76);
      ctx.beginPath();
      if (rw >= rh) {
        ctx.moveTo(rx + rw * 0.22, cy); ctx.lineTo(rx + rw * 0.78, cy);
        ctx.moveTo(rx + rw * 0.36, ry + rh * 0.24); ctx.lineTo(rx + rw * 0.36, ry + rh * 0.76);
      } else {
        ctx.moveTo(cx, ry + rh * 0.22); ctx.lineTo(cx, ry + rh * 0.78);
        ctx.moveTo(rx + rw * 0.24, ry + rh * 0.36); ctx.lineTo(rx + rw * 0.76, ry + rh * 0.36);
      }
      ctx.stroke();
    } else if (p.kind === 'Rack') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      const horiz = rw >= rh;
      // Dark weathered torture rack bed + heavy timber frame rails + iron rollers
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0, '#5e3524');
      grad.addColorStop(1, '#3b1e12');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.05));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#1d0d07';
      ctx.lineWidth = Math.max(1.4, T * 0.035);
      ctx.stroke();
      // Heavy wood side beams & slatted center bed
      ctx.strokeStyle = 'rgba(24, 10, 4, 0.58)';
      ctx.lineWidth = Math.max(1, T * 0.025);
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        if (horiz) {
          const px = rx + (rw * i) / 4;
          ctx.moveTo(px, ry + rh * 0.16); ctx.lineTo(px, ry + rh * 0.84);
        } else {
          const py = ry + (rh * i) / 4;
          ctx.moveTo(rx + rw * 0.16, py); ctx.lineTo(rx + rw * 0.84, py);
        }
        ctx.stroke();
      }
      // Twin iron roller spindles & chain restraints
      ctx.fillStyle = '#7e8691';
      ctx.strokeStyle = '#1b1d20';
      ctx.lineWidth = 1;
      if (horiz) {
        const rollerW = Math.max(3, T * 0.11);
        ctx.fillRect(rx + rw * 0.10, ry + rh * 0.14, rollerW, rh * 0.72);
        ctx.strokeRect(rx + rw * 0.10, ry + rh * 0.14, rollerW, rh * 0.72);
        ctx.fillRect(rx + rw * 0.90 - rollerW, ry + rh * 0.14, rollerW, rh * 0.72);
        ctx.strokeRect(rx + rw * 0.90 - rollerW, ry + rh * 0.14, rollerW, rh * 0.72);
      } else {
        const rollerH = Math.max(3, T * 0.11);
        ctx.fillRect(rx + rw * 0.14, ry + rh * 0.10, rw * 0.72, rollerH);
        ctx.strokeRect(rx + rw * 0.14, ry + rh * 0.10, rw * 0.72, rollerH);
        ctx.fillRect(rx + rw * 0.14, ry + rh * 0.90 - rollerH, rw * 0.72, rollerH);
        ctx.strokeRect(rx + rw * 0.14, ry + rh * 0.90 - rollerH, rw * 0.72, rollerH);
      }
    } else if (p.kind === 'Throne') {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      ctx.fillStyle = '#7c1c1e';
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(3, T * 0.1));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#f2cc70';
      ctx.lineWidth = Math.max(1.6, T * 0.045);
      ctx.stroke();
      if (T >= 20) {
        ctx.fillStyle = '#ffe79c';
        ctx.font = `700 ${Math.max(9, Math.round(T * 0.38))}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♛', cx, cy + 1);
      }
    } else if (p.kind === 'Prisoner') {
      ctx.fillStyle = '#235e82';
      ctx.beginPath();
      ctx.arc(cx, cy, T * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#bfe7ff';
      ctx.lineWidth = Math.max(1.5, T * 0.045);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 ${Math.max(8, Math.round(T * 0.32))}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.noteLetter || 'X', cx, cy + 0.5);
    } else if (p.kind === 'Marker') {
      ctx.fillStyle = 'rgba(38, 24, 12, 0.88)';
      ctx.beginPath();
      ctx.roundRect(fx + pad, fy + pad, fw - pad * 2, fh - pad * 2, Math.max(3, T * 0.1));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#f0c76e';
      ctx.lineWidth = Math.max(1.3, T * 0.035);
      ctx.stroke();
      ctx.fillStyle = '#ffe9b0';
      const mt = p.markerText || p.noteLetter || '★';
      ctx.font = `800 ${Math.max(8, Math.round(T * (mt.length > 3 ? 0.22 : 0.32)))}px Cinzel, Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(mt, cx, cy + 0.5);
    } else {
      const rx = fx + pad, ry = fy + pad, rw = fw - pad * 2, rh = fh - pad * 2;
      ctx.fillStyle = '#6b4a2b';
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, Math.max(2, T * 0.06));
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#24150a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHeroDoor(ctx, door, isOpen, ox, oy, T) {
    const isHoriz = (door.side === 'N' || door.side === 'S');
    const wallX = door.side === 'W' ? ox + door.x * T : (door.side === 'E' ? ox + (door.x + 1) * T : ox + (door.x + 0.5) * T);
    const wallY = door.side === 'N' ? oy + door.y * T : (door.side === 'S' ? oy + (door.y + 1) * T : oy + (door.y + 0.5) * T);
    const doorLen = T * 0.72;
    const doorThick = Math.max(4, T * 0.17);

    ctx.save();
    ctx.translate(wallX, wallY);
    if (!isHoriz) ctx.rotate(Math.PI / 2);

    // Hand-painted top-down door sprite path
    const doorSpriteKey = door.secret ? 'DoorSecret' : (isOpen ? 'DoorOpen' : 'DoorClosed');
    const doorImg = getPropSprite(doorSpriteKey);
    if (doorImg && doorImg.naturalWidth > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.62)';
      ctx.shadowBlur = Math.max(2.5, T * 0.10);
      ctx.shadowOffsetY = Math.max(1, T * 0.035);
      const dw = T * (door.secret ? 1.06 : 1.04);
      const dh = dw * (doorImg.naturalHeight / doorImg.naturalWidth);
      if (door.secret) {
        ctx.drawImage(doorImg, -dw / 2, -dh * 0.62, dw, dh);
      } else if (isOpen) {
        ctx.drawImage(doorImg, -dw / 2, -dh * 0.76, dw, dh);
      } else {
        ctx.drawImage(doorImg, -dw / 2, -dh / 2, dw, dh);
      }
      ctx.restore();

      const badgeColor = door.ironEntrance ? '#4b7396'
        : (door.woodenExit ? '#c97828'
          : (door.portcullis ? '#4c5768'
            : (door.stoneDoor ? '#737f8c'
              : (door.locked ? '#2487b5'
                : (door.magical ? '#8045c4'
                  : (door.barricaded ? '#7a4520' : null))))));
      const glyph = door.secret ? 'S'
        : (door.portcullis ? 'PC'
          : (door.stoneDoor ? 'ST'
            : (door.locked === 'x_door' ? 'X'
              : (door.locked === 'amulet' ? '★'
                : (door.barricaded ? 'B'
                  : (door.locked ? 'K'
                    : (door.magical ? '✦'
                      : (door.ironEntrance ? 'IN'
                        : (door.woodenExit ? 'EX' : '')))))))));
      if (glyph && T >= 22 && (!isOpen || door.secret)) {
        const br = Math.max(6, T * 0.17);
        ctx.save();
        if (!isHoriz) ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = badgeColor || '#6e4e18';
        ctx.strokeStyle = '#ffe9a8';
        ctx.lineWidth = Math.max(1.1, T * 0.028);
        ctx.beginPath();
        ctx.arc(0, 0, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 ${Math.max(7, Math.round(br * 1.18))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(glyph, 0, 0.5);
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    // Door frame / stone jambs on both sides (vector fallback while sprites decode)
    const jambW = Math.max(2.5, T * 0.085);
    const jambH = doorThick * 1.15;

    if (isOpen) {
      // Open passage gap clearing the white wall line + warm open wood door leaf + subtle swing arc!
      ctx.fillStyle = door.secret ? '#b89452' : '#c6a267';
      ctx.fillRect(-doorLen / 2, -doorThick * 0.45, doorLen, doorThick * 0.9);

      // Subtle door swing arc
      ctx.strokeStyle = 'rgba(245, 218, 152, 0.55)';
      ctx.lineWidth = Math.max(1, T * 0.025);
      ctx.beginPath();
      ctx.arc(-doorLen / 2, 0, doorLen * 0.78, -Math.PI * 0.48, 0);
      ctx.stroke();

      // Swung-open wooden door leaf
      ctx.fillStyle = door.ironEntrance ? '#5c93b5' : (door.magical ? '#8e63c9' : (door.secret ? '#d4a652' : '#a86b2a'));
      ctx.strokeStyle = '#241408';
      ctx.lineWidth = Math.max(1, T * 0.028);
      ctx.save();
      ctx.translate(-doorLen / 2, 0);
      ctx.rotate(-Math.PI * 0.44);
      ctx.fillRect(0, -doorThick * 0.34, doorLen * 0.80, doorThick * 0.68);
      ctx.strokeRect(0, -doorThick * 0.34, doorLen * 0.80, doorThick * 0.68);
      ctx.restore();

      // Stone jamb blocks
      ctx.fillStyle = '#3b2615';
      ctx.fillRect(-doorLen / 2 - jambW * 0.4, -jambH / 2, jambW, jambH);
      ctx.fillRect(doorLen / 2 - jambW * 0.6, -jambH / 2, jambW, jambH);

      if (door.secret && T >= 24) {
        ctx.fillStyle = '#fff5d0';
        ctx.strokeStyle = '#241408';
        ctx.lineWidth = 2;
        ctx.font = `800 ${Math.max(7, Math.round(T * 0.22))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeText('S', 0, 0);
        ctx.fillText('S', 0, 0);
      }
    } else {
      // Closed door beam across the wall
      const fillCol = door.ironEntrance ? '#4b7396'
        : (door.woodenExit ? '#c97828'
          : (door.portcullis ? '#4c5768'
            : (door.stoneDoor ? '#737f8c'
              : (door.locked ? '#2487b5'
                : (door.magical ? '#8045c4'
                  : (door.barricaded ? '#7a4520' : '#9e6228'))))));
      const strokeCol = door.locked ? '#a8ecff' : (door.magical ? '#e4c2ff' : (door.ironEntrance ? '#cfeaff' : '#1d1007'));
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = Math.max(2, T * 0.08);
      ctx.fillStyle = fillCol;
      ctx.fillRect(-doorLen / 2, -doorThick / 2, doorLen, doorThick);
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = Math.max(1.2, T * 0.032);
      ctx.strokeRect(-doorLen / 2, -doorThick / 2, doorLen, doorThick);

      // Center wood/iron seam line
      ctx.strokeStyle = 'rgba(255, 232, 188, 0.35)';
      ctx.lineWidth = Math.max(0.8, T * 0.02);
      ctx.beginPath();
      ctx.moveTo(-doorLen * 0.42, 0);
      ctx.lineTo(doorLen * 0.42, 0);
      ctx.stroke();

      // Jamb brackets
      ctx.fillStyle = '#241408';
      ctx.fillRect(-doorLen / 2 - jambW * 0.3, -jambH / 2, jambW, jambH);
      ctx.fillRect(doorLen / 2 - jambW * 0.7, -jambH / 2, jambW, jambH);

      // Special glyph for non-standard doors (never reveals falseDoor as false!)
      const glyph = door.portcullis ? 'PC'
        : (door.stoneDoor ? 'ST'
          : (door.locked === 'x_door' ? 'X'
            : (door.locked === 'amulet' ? '★'
              : (door.barricaded ? 'B'
                : (door.locked ? 'K'
                  : (door.magical ? '✦'
                    : (door.ironEntrance ? 'IN'
                      : (door.woodenExit ? 'EX' : ''))))))));
      if (glyph && T >= 22) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#180d06';
        ctx.lineWidth = 2;
        ctx.font = `800 ${Math.max(7, Math.round(T * 0.21))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeText(glyph, 0, 0.5);
        ctx.fillText(glyph, 0, 0.5);
      }
    }
    ctx.restore();
  }

  function drawRevealedTrap(ctx, tr, st, x0, y0, T) {
    const cx = x0 + T / 2, cy = y0 + T / 2;
    ctx.save();
    if (st === 'triggered' && tr.kind === 'Falling Block') {
      // Heavy collapsed granite rubble blocking the square
      drawSolidRockBlock(ctx, x0 + 1, y0 + 1, T - 2, T - 2, true);
      const rockImg = getPropSprite('RockBlock');
      if (!rockImg || !rockImg.naturalWidth) {
        ctx.fillStyle = '#73685e';
        ctx.strokeStyle = '#1a1410';
        ctx.lineWidth = Math.max(1, T * 0.03);
        ctx.beginPath(); ctx.roundRect(x0 + T * 0.12, y0 + T * 0.14, T * 0.42, T * 0.34, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(x0 + T * 0.46, y0 + T * 0.24, T * 0.40, T * 0.38, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(x0 + T * 0.18, y0 + T * 0.52, T * 0.50, T * 0.34, 3); ctx.fill(); ctx.stroke();
      }
    } else if (st === 'triggered' && (tr.kind === 'Pit Trap' || tr.kind === 'Pit of Darkness')) {
      const isDark = tr.kind === 'Pit of Darkness';
      const pitImg = getPropSprite('PitTrap');
      if (pitImg && pitImg.naturalWidth > 0) {
        ctx.drawImage(pitImg, x0 + T * 0.03, y0 + T * 0.03, T * 0.94, T * 0.94);
        if (isDark) {
          ctx.fillStyle = 'rgba(72, 10, 56, 0.42)';
          ctx.fillRect(x0 + T * 0.06, y0 + T * 0.06, T * 0.88, T * 0.88);
          ctx.strokeStyle = '#e04872';
          ctx.lineWidth = Math.max(1.5, T * 0.045);
          ctx.strokeRect(x0 + T * 0.06, y0 + T * 0.06, T * 0.88, T * 0.88);
        }
      } else {
        ctx.fillStyle = isDark ? '#08030b' : '#120d0a';
        ctx.fillRect(x0 + T * 0.08, y0 + T * 0.08, T * 0.84, T * 0.84);
        ctx.strokeStyle = isDark ? '#e04872' : '#d4873c';
        ctx.lineWidth = Math.max(1.5, T * 0.045);
        ctx.strokeRect(x0 + T * 0.08, y0 + T * 0.08, T * 0.84, T * 0.84);
        ctx.strokeStyle = isDark ? 'rgba(240, 108, 152, 0.35)' : 'rgba(255, 224, 175, 0.28)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x0 + T * 0.18, y0 + T * 0.18, T * 0.64, T * 0.64);
        if (T >= 22) {
          ctx.fillStyle = isDark ? '#ff9cb8' : '#f2be72';
          ctx.font = `800 ${Math.max(7, Math.round(T * 0.22))}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(isDark ? 'POD' : 'PIT', cx, cy + 0.5);
        }
      }
    } else if (st === 'triggered' && tr.kind === 'Swinging Axe Trap') {
      ctx.fillStyle = 'rgba(154, 24, 24, 0.90)';
      ctx.strokeStyle = '#ffd780';
      ctx.lineWidth = Math.max(1.5, T * 0.045);
      ctx.beginPath(); ctx.roundRect(x0 + T * 0.1, y0 + T * 0.1, T * 0.8, T * 0.8, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff5e0';
      ctx.font = `800 ${Math.max(9, Math.round(T * 0.36))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🪓', cx, cy + 0.5);
    } else if (st === 'triggered' && (tr.kind === 'Slippery Ice' || tr.kind === 'Ice Slide')) {
      ctx.fillStyle = 'rgba(108, 202, 245, 0.72)';
      ctx.strokeStyle = '#e8f9ff';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x0 + 2, y0 + 2, T - 4, T - 4);
      ctx.strokeRect(x0 + 2, y0 + 2, T - 4, T - 4);
    } else if (st === 'triggered') {
      ctx.fillStyle = 'rgba(42, 36, 32, 0.72)';
      ctx.strokeStyle = '#a89a8a';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(x0 + T * 0.18, y0 + T * 0.18, T * 0.64, T * 0.64, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ded4c6';
      ctx.font = `800 ${Math.max(8, Math.round(T * 0.24))}px Inter, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('—', cx, cy + 0.5);
    } else if (st === 'disarmed') {
      ctx.fillStyle = 'rgba(34, 88, 44, 0.84)';
      ctx.strokeStyle = '#8ef0a2';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, T * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8ffed';
      ctx.font = `800 ${Math.max(8, Math.round(T * 0.28))}px Inter, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✓', cx, cy + 0.5);
    }
    ctx.restore();
  }

  function drawSpecialTile(ctx, tile, tx, ty, tw, th, T) {
    const kind = tile.kind || tile.type || '';
    // Strictly hide hidden Zargon-only special tiles from Heroes
    if (kind === 'slippery_ice' || kind === 'ice_slide' || kind === 'swinging_blade_trigger' || kind === 'swinging_blade_zone') return;
    const tcx = tx + tw / 2, tcy = ty + th / 2;
    ctx.save();
    if (kind === 'spiral_stairs_exit') {
      drawSpiralStairs(ctx, tx, ty, tw, th, tile.corner || 'NW', true);
      ctx.restore();
      return;
    }
    if (kind === 'icy_river' || kind === 'waterway') {
      ctx.fillStyle = kind === 'icy_river' ? 'rgba(30, 114, 174, 0.68)' : 'rgba(24, 96, 162, 0.70)';
      ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      ctx.strokeStyle = 'rgba(175, 236, 255, 0.58)';
      ctx.lineWidth = Math.max(1, T * 0.03);
      for (let wy = ty + T * 0.25; wy < ty + th - 4; wy += Math.max(8, T * 0.34)) {
        ctx.beginPath();
        ctx.moveTo(tx + 4, wy);
        ctx.quadraticCurveTo(tx + tw * 0.25, wy - 3, tx + tw * 0.5, wy);
        ctx.quadraticCurveTo(tx + tw * 0.75, wy + 3, tx + tw - 4, wy);
        ctx.stroke();
      }
      ctx.strokeStyle = '#7ad4ff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
    } else if (kind === 'bottomless_chasm' || kind === 'abyss_chasm') {
      ctx.fillStyle = kind === 'abyss_chasm' ? '#0c0712' : '#0b1420';
      ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      ctx.strokeStyle = kind === 'abyss_chasm' ? '#a85878' : '#5bb8e8';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'abyss_bridge') {
      ctx.fillStyle = '#8a7a64';
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      ctx.strokeStyle = '#f0d8a8';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'pit_of_dread') {
      ctx.fillStyle = '#2a1638';
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      const vr = Math.min(tw, th) * 0.34;
      const g = ctx.createRadialGradient(tcx, tcy, 3, tcx, tcy, vr);
      g.addColorStop(0, '#07020a');
      g.addColorStop(0.55, '#46104f');
      g.addColorStop(1, 'rgba(214, 58, 134, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(tcx, tcy, vr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff70b8';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'carpet_room') {
      ctx.fillStyle = 'rgba(116, 28, 42, 0.72)';
      ctx.fillRect(tx + 3, ty + 3, tw - 6, th - 6);
      ctx.strokeStyle = '#f0c76e';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 4, ty + 4, tw - 8, th - 8);
    } else if (kind === 'revolving_room') {
      ctx.fillStyle = 'rgba(60, 52, 37, 0.86)';
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      ctx.strokeStyle = '#f2c86b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tcx, tcy, Math.min(tw, th) * 0.43, 0, Math.PI * 2); ctx.stroke();
    } else if (kind === 'throne_room' || kind === 'inner_sanctum' || kind === 'plaza' || kind === 'hideout' || kind === 'overground_tile' || kind === 'ice_gremlin_treasure') {
      const fills = {
        throne_room: 'rgba(40, 24, 52, 0.78)',
        inner_sanctum: 'rgba(54, 20, 63, 0.76)',
        plaza: 'rgba(58, 57, 76, 0.78)',
        hideout: 'rgba(45, 39, 70, 0.78)',
        overground_tile: 'rgba(71, 92, 54, 0.80)',
        ice_gremlin_treasure: 'rgba(59, 106, 130, 0.82)'
      };
      const strokes = {
        throne_room: '#d89bff',
        inner_sanctum: '#e49cff',
        plaza: '#c6b4e8',
        hideout: '#e8c474',
        overground_tile: '#b6d98a',
        ice_gremlin_treasure: '#ffe07d'
      };
      ctx.fillStyle = fills[kind] || 'rgba(52, 68, 86, 0.72)';
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      ctx.strokeStyle = strokes[kind] || '#d4e8ff';
      ctx.lineWidth = 2;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'arena_floor') {
      ctx.fillStyle = '#b49770';
      ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      ctx.strokeStyle = 'rgba(42, 28, 16, 0.34)';
      ctx.lineWidth = 1;
      for (let c = 1; c < (tile.w || 9); c++) {
        ctx.beginPath(); ctx.moveTo(tx + c * T, ty + 2); ctx.lineTo(tx + c * T, ty + th - 2); ctx.stroke();
      }
      for (let r = 1; r < (tile.h || 8); r++) {
        ctx.beginPath(); ctx.moveTo(tx + 2, ty + r * T); ctx.lineTo(tx + tw - 2, ty + r * T); ctx.stroke();
      }
      ctx.strokeStyle = '#e8b95c';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
    } else if (kind === 'arena_challenger' || kind === 'arena_defender') {
      ctx.fillStyle = kind === 'arena_challenger' ? '#224569' : '#691f23';
      ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      ctx.strokeStyle = kind === 'arena_challenger' ? '#7cc8ff' : '#ff9688';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
    } else if (kind === 'coffin') {
      drawProp(ctx, { kind: 'Tomb', x: tile.x, y: tile.y, w: tile.w, h: tile.h }, tx, ty, tw, th, T, false);
      ctx.restore();
      return;
    } else if (kind === 'long_pit') {
      const pitImg = getPropSprite('PitTrap');
      if (pitImg && pitImg.naturalWidth > 0) {
        const cols = Math.max(1, tile.w || Math.round(tw / T));
        const rows = Math.max(1, tile.h || Math.round(th / T));
        const cw = tw / cols, ch = th / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            ctx.drawImage(pitImg, tx + c * cw + 1, ty + r * ch + 1, cw - 2, ch - 2);
          }
        }
      } else {
        ctx.fillStyle = '#140e0a';
        ctx.fillRect(tx + 2.5, ty + 2.5, tw - 5, th - 5);
        ctx.strokeStyle = '#e08a38';
        ctx.lineWidth = 2;
        ctx.strokeRect(tx + 2.5, ty + 2.5, tw - 5, th - 5);
      }
    } else if (kind === 'quicksand') {
      ctx.fillStyle = 'rgba(140, 107, 50, 0.82)';
      ctx.fillRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
      ctx.strokeStyle = '#f5d98a';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'weapons_forge') {
      const fGrad = ctx.createRadialGradient(tcx, tcy, 2, tcx, tcy, Math.max(tw, th) * 0.5);
      fGrad.addColorStop(0, '#fff09c');
      fGrad.addColorStop(0.45, '#e85e1e');
      fGrad.addColorStop(1, '#4a1c12');
      ctx.fillStyle = fGrad;
      ctx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.strokeStyle = '#ffcf5c';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    } else if (kind === 'short_stairs' || kind === 'long_stairs') {
      const isHoriz = tw >= th;
      const steps = kind === 'long_stairs' ? 10 : 6;
      for (let i = 0; i < steps; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#a8967f' : '#857562';
        if (isHoriz) ctx.fillRect(tx + 2 + (i * (tw - 4)) / steps, ty + 2, (tw - 4) / steps, th - 4);
        else ctx.fillRect(tx + 2, ty + 2 + (i * (th - 4)) / steps, tw - 4, (th - 4) / steps);
      }
      ctx.strokeStyle = '#e8d4b0';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(tx + 1.5, ty + 1.5, tw - 3, th - 3);
    } else if (kind === 'arcane_prison') {
      const g = ctx.createRadialGradient(tcx, tcy, 2, tcx, tcy, Math.max(tw, th) * 0.56);
      g.addColorStop(0, 'rgba(186, 128, 255, 0.72)');
      g.addColorStop(0.6, 'rgba(92, 34, 152, 0.76)');
      g.addColorStop(1, 'rgba(32, 12, 58, 0.85)');
      ctx.fillStyle = g;
      ctx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.strokeStyle = '#e5a8ff';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(tx + 2.5, ty + 2.5, tw - 5, th - 5);
    } else if ((kind === 'stranger' || kind === 'prospector_tile' || kind === 'princess_tile') && global.HQ_NPCS) {
      // Rendered as crisp HD circular NPC tokens in Step 8b (only when explored)
      ctx.restore();
      return;
    } else if (kind === 'ice_tunnel' || kind === 'trap_door' || kind === 'mirror_gate' || kind === 'trophy_tile' || kind === 'arena_chest' || kind === 'supply_crate' || kind === 'stranger' || kind === 'statue' || kind === 'orc_statue' || kind === 'prospector_tile' || kind === 'princess_tile' || kind === 'rolling_boulder') {
      ctx.fillStyle = kind === 'ice_tunnel' ? 'rgba(38, 126, 178, 0.88)' : (kind === 'mirror_gate' ? 'rgba(92, 48, 156, 0.86)' : 'rgba(116, 76, 36, 0.88)');
      ctx.strokeStyle = '#ffe59c';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(tcx, tcy, Math.min(tw, th) * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (T >= 22) {
        const txt = tile.label || (kind === 'ice_tunnel' ? 'T' : (kind === 'trophy_tile' ? '🏆' : (kind === 'trap_door' ? 'TD' : '★')));
        ctx.fillStyle = '#fff9e6';
        ctx.font = `800 ${Math.max(8, Math.round(T * 0.24))}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(txt).slice(0, 4), tcx, tcy + 0.5);
      }
    } else if (kind === 'cloud_of_dread' || kind === 'death_mist_zone') {
      ctx.fillStyle = kind === 'cloud_of_dread' ? 'rgba(86, 36, 134, 0.65)' : 'rgba(34, 118, 86, 0.32)';
      ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      ctx.strokeStyle = kind === 'cloud_of_dread' ? '#e2a8ff' : '#68e8ae';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = 'rgba(64, 98, 124, 0.45)';
      ctx.fillRect(tx + 2, ty + 2, tw - 4, th - 4);
      ctx.strokeStyle = '#a8dcff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(tx + 2, ty + 2, tw - 4, th - 4);
    }
    ctx.restore();
  }

  function drawCircularToken(ctx, cx, cy, rad, { imgUrl, fillColor, ringColor, ringWidth, label, subBadge, isCurrentHero, pulsePhase, hpRatio }) {
    ctx.save();
    // Pulsing golden halo for the current Hero's own token
    if (isCurrentHero) {
      const pulse = 0.5 + 0.5 * Math.sin(pulsePhase);
      const auraR = rad * (1.28 + pulse * 0.14);
      const grad = ctx.createRadialGradient(cx, cy, rad * 0.85, cx, cy, auraR);
      grad.addColorStop(0, 'rgba(255, 224, 120, 0.72)');
      grad.addColorStop(0.65, 'rgba(240, 185, 62, 0.28)');
      grad.addColorStop(1, 'rgba(240, 185, 62, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp drop shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
    ctx.shadowBlur = Math.max(4, rad * 0.42);
    ctx.shadowOffsetY = Math.max(1.5, rad * 0.14);

    // Token base circle
    ctx.fillStyle = fillColor || '#5e2222';
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Clip & draw portrait image if loaded
    const img = imgUrl ? requestImage(imgUrl, scheduleRedraw) : null;
    if (img && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2, rad - ringWidth * 0.55), 0, Math.PI * 2);
      ctx.clip();
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) * 0.5;
      const sy = Math.max(0, (img.naturalHeight - side) * 0.22); // bias slightly toward face/head
      ctx.drawImage(img, sx, sy, side, side, cx - rad, cy - rad, rad * 2, rad * 2);
      ctx.restore();
    } else if (label) {
      ctx.fillStyle = '#fff8e7';
      ctx.font = `800 ${Math.max(8, Math.round(rad * 0.86))}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, cy + 0.5);
    }

    // Metallic bezel ring
    ctx.strokeStyle = ringColor || '#f2d08a';
    ctx.lineWidth = ringWidth;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Inner bevel ring
    ctx.strokeStyle = 'rgba(20, 12, 6, 0.75)';
    ctx.lineWidth = Math.max(0.8, ringWidth * 0.35);
    ctx.beginPath();
    ctx.arc(cx, cy, rad + ringWidth * 0.45, 0, Math.PI * 2);
    ctx.stroke();

    // Wounded HP mini-bar underneath monster/hero token if damaged
    if (typeof hpRatio === 'number' && hpRatio < 0.999 && rad >= 10) {
      const bw = rad * 1.6;
      const bh = Math.max(3, rad * 0.22);
      const bx = cx - bw / 2;
      const by = cy + rad + 2;
      ctx.fillStyle = 'rgba(18, 10, 6, 0.88)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      ctx.fillStyle = hpRatio > 0.5 ? '#5fd46e' : (hpRatio > 0.25 ? '#f2b84b' : '#e64949');
      ctx.fillRect(bx, by, bw * Math.max(0, hpRatio), bh);
    }

    // Corner badge (#1/#2 battle ordinal or hero initials)
    if (subBadge && rad >= 9) {
      const br = Math.max(5.5, rad * 0.36);
      const bx = cx + rad * 0.72;
      const by = cy + rad * 0.72;
      ctx.fillStyle = isCurrentHero ? '#6e450a' : '#1b120c';
      ctx.strokeStyle = isCurrentHero ? '#fff0a6' : '#ffe27a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff5d0';
      ctx.font = `800 ${Math.max(7, Math.round(br * 1.25))}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(subBadge), bx, by + 0.5);
    }
    ctx.restore();
  }

  // ==================== ANIMATED HAND-PAINTED FOG OF WAR ====================
  let cachedFogPatCtx = null;
  let cachedFogBasePat = null;
  let cachedFogWispPat = null;

  function drawAnimatedFogBackdrop(ctx, vw, vh, ox, oy, T, fogTime) {
    const baseImg = getPropSprite('FogBase');
    const wispImg = getPropSprite('FogWisp');
    if (cachedFogPatCtx !== ctx) {
      cachedFogPatCtx = ctx;
      cachedFogBasePat = null;
      cachedFogWispPat = null;
    }
    if (baseImg && baseImg.naturalWidth > 0 && !cachedFogBasePat) {
      cachedFogBasePat = ctx.createPattern(baseImg, 'repeat');
    }
    if (wispImg && wispImg.naturalWidth > 0 && !cachedFogWispPat) {
      cachedFogWispPat = ctx.createPattern(wispImg, 'repeat');
    }

    const t = fogTime || 0;
    const baseS = Math.max(0.46, Math.min(1.24, (T * 5.2) / 512));

    if (cachedFogBasePat) {
      // Layer 1: Dense velvety umber-charcoal base cloud bank drifting slowly NE -> SW
      const tile1 = 512 * baseS;
      const dx1 = ((t * 9.5) % tile1 + tile1) % tile1;
      const dy1 = ((-t * 5.6) % tile1 + tile1) % tile1;
      const tx1 = ox + dx1;
      const ty1 = oy + dy1;
      ctx.save();
      ctx.translate(tx1, ty1);
      ctx.scale(baseS, baseS);
      ctx.fillStyle = cachedFogBasePat;
      ctx.fillRect(-tx1 / baseS - 2, -ty1 / baseS - 2, vw / baseS + 4, vh / baseS + 4);
      ctx.restore();
    } else {
      const fallbackPat = ctx.createPattern(getFogPatternCanvas(), 'repeat');
      ctx.fillStyle = fallbackPat || '#18110b';
      ctx.fillRect(0, 0, vw, vh);
    }

    if (cachedFogWispPat) {
      // Layer 2: Heavy billowing mid-layer dungeon fog clouds counter-drifting with sinusoidal roll
      const s2 = baseS * 1.18;
      const tile2 = 512 * s2;
      const dx2 = (((-t * 15.0 + Math.sin(t * 0.44) * 26) % tile2) + tile2) % tile2;
      const dy2 = (((t * 8.8 + Math.cos(t * 0.36) * 20) % tile2) + tile2) % tile2;
      const tx2 = ox + dx2;
      const ty2 = oy + dy2;
      ctx.save();
      ctx.globalAlpha = 0.84 + 0.12 * Math.sin(t * 0.65);
      ctx.translate(tx2, ty2);
      ctx.scale(s2, s2);
      ctx.fillStyle = cachedFogWispPat;
      ctx.fillRect(-tx2 / s2 - 2, -ty2 / s2 - 2, vw / s2 + 4, vh / s2 + 4);
      ctx.restore();

      // Layer 3: Thick foreground rolling fog banks curling SE -> NW for dense 3D cloud volume
      const s3 = baseS * 0.84;
      const tile3 = 512 * s3;
      const dx3 = (((t * 11.4 + Math.cos(t * 0.31) * 18) % tile3) + tile3) % tile3;
      const dy3 = (((t * 13.6 + Math.sin(t * 0.39) * 16) % tile3) + tile3) % tile3;
      const tx3 = ox + dx3;
      const ty3 = oy + dy3;
      ctx.save();
      ctx.globalAlpha = 0.56 + 0.14 * Math.cos(t * 0.52);
      ctx.translate(tx3, ty3);
      ctx.scale(s3, s3);
      ctx.fillStyle = cachedFogWispPat;
      ctx.fillRect(-tx3 / s3 - 2, -ty3 / s3 - 2, vw / s3 + 4, vh / s3 + 4);
      ctx.restore();

      // Layer 4: Slow heavy low-lying mist blanket binding all layers into a thick impenetrable veil
      const s4 = baseS * 1.52;
      const tile4 = 512 * s4;
      const dx4 = (((-t * 6.2 + Math.cos(t * 0.27) * 16) % tile4) + tile4) % tile4;
      const dy4 = (((-t * 7.8 + Math.sin(t * 0.29) * 16) % tile4) + tile4) % tile4;
      const tx4 = ox + dx4;
      const ty4 = oy + dy4;
      ctx.save();
      ctx.globalAlpha = 0.42 + 0.10 * Math.sin(t * 0.41 + 1.2);
      ctx.translate(tx4, ty4);
      ctx.scale(s4, s4);
      ctx.fillStyle = cachedFogWispPat;
      ctx.fillRect(-tx4 / s4 - 2, -ty4 / s4 - 2, vw / s4 + 4, vh / s4 + 4);
      ctx.restore();
    }
  }

  // ==================== MAIN CANVAS RENDER LOOP ====================
  function drawMapFrame() {
    if (!view.canvas || !view.viewport) return;
    const mapCtx = buildMapContext();
    if (!mapCtx) return;

    const { w: vw, h: vh } = getViewportSize();
    const dpr = Math.min(2.5, global.devicePixelRatio || 1);
    const targetW = Math.round(vw * dpr);
    const targetH = Math.round(vh * dpr);
    if (view.canvas.width !== targetW || view.canvas.height !== targetH) {
      view.canvas.width = targetW;
      view.canvas.height = targetH;
    }

    // Auto-initialize camera on first draw (or smoothly follow hero into a newly entered room if user hasn't panned manually)
    const { mission, runtime, myHeroId } = mapCtx;
    const myPos = runtime.heroPositions[myHeroId] || Object.values(runtime.heroPositions)[0];
    const autoKey = `${mission.id}:${myPos ? getZoneId(myPos.x, myPos.y) : 'init'}`;
    if (!view.initializedCamera) {
      const def = computeHeroRoomCamera(mapCtx, vw, vh);
      view.initializedCamera = true;
      view.lastAutoZoneKey = autoKey;
      setCameraTarget(def.cx, def.cy, def.tilePx, true);
    } else if (!view.userNavigated && autoKey !== view.lastAutoZoneKey) {
      const def = computeHeroRoomCamera(mapCtx, vw, vh);
      view.lastAutoZoneKey = autoKey;
      setCameraTarget(def.cx, def.cy, def.tilePx, false);
    }

    // Advance smooth camera animation
    if (view.animating) {
      const lerp = 0.22;
      view.cx += (view.targetCx - view.cx) * lerp;
      view.cy += (view.targetCy - view.cy) * lerp;
      view.tilePx += (view.targetTilePx - view.tilePx) * lerp;
      if (
        Math.abs(view.targetCx - view.cx) < 0.004 &&
        Math.abs(view.targetCy - view.cy) < 0.004 &&
        Math.abs(view.targetTilePx - view.tilePx) < 0.08
      ) {
        view.cx = view.targetCx;
        view.cy = view.targetCy;
        view.tilePx = view.targetTilePx;
        view.animating = false;
      }
    }

    const ctx = view.canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const T = view.tilePx;
    const ox = vw / 2 - view.cx * T; // screen X of board tile (0,0) top-left
    const oy = vh / 2 - view.cy * T; // screen Y of board tile (0,0) top-left
    const boardPxW = BOARD_COLS * T;
    const boardPxH = BOARD_ROWS * T;
    view.lastOx = ox;
    view.lastOy = oy;
    view.lastTilePx = T;
    view.lastMapCtx = mapCtx;

    // 0. Living swirling sepia-mist backdrop behind the dungeon board
    drawAnimatedFogBackdrop(ctx, vw, vh, ox, oy, T, view.fogTime);

    const isTournament = mission.questType === 'tournament';

    // 1. 4K Dungeon Board Image (mapped with exact sub-pixel 26x19 grid alignment!)
    if (isTournament) {
      ctx.fillStyle = '#1b1613';
      ctx.fillRect(ox, oy, boardPxW, boardPxH);
      ctx.strokeStyle = 'rgba(220, 185, 118, 0.10)';
      ctx.lineWidth = 1;
      for (let c = 0; c <= BOARD_COLS; c++) {
        ctx.beginPath(); ctx.moveTo(ox + c * T, oy); ctx.lineTo(ox + c * T, oy + boardPxH); ctx.stroke();
      }
      for (let r = 0; r <= BOARD_ROWS; r++) {
        ctx.beginPath(); ctx.moveTo(ox, oy + r * T); ctx.lineTo(ox + boardPxW, oy + r * T); ctx.stroke();
      }
    } else {
      const bImg = ensureBoardImage(scheduleRedraw);
      if (bImg) {
        // Map full 4096x3072 image so its exact playable grid [148..3946, 148..2924] lands on [ox..ox+26*T, oy..oy+19*T]
        // Clip strictly to the 26x19 playable grid so the source image's outer black border never interrupts the animated mist
        const scaleX = T / SRC_TILE_W;
        const scaleY = T / SRC_TILE_H;
        const drawX = ox - GRID_X0 * scaleX;
        const drawY = oy - GRID_Y0 * scaleY;
        const drawW = IMG_W * scaleX;
        const drawH = IMG_H * scaleY;
        ctx.save();
        ctx.beginPath();
        ctx.rect(ox, oy, boardPxW, boardPxH);
        ctx.clip();
        ctx.drawImage(bImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      } else {
        // Instant placeholder stone floor while 4K WebP finishes decoding (first 50ms)
        ctx.fillStyle = '#8d7963';
        ctx.fillRect(ox, oy, boardPxW, boardPxH);
      }
    }

    // 2. Solid Rock (Blocked Rooms & Corridors) + Masonry Rock Blocks (only visible outside fog)
    if (!isTournament) {
      for (let i = 0; i < BOARD_ROOMS.length; i++) {
        const room = BOARD_ROOMS[i];
        if (!isRoomBlocked(mission, room.id)) continue;
        for (let r = room.y; r < room.y + room.h; r++) {
          for (let c = room.x; c < room.x + room.w; c++) {
            if (roomHasCell(room, c, r)) {
              drawSolidRockBlock(ctx, ox + c * T, oy + r * T, T, T, false);
            }
          }
        }
      }
      (mission.blockedCorridors || []).forEach(sq => {
        drawSolidRockBlock(ctx, ox + sq[0] * T, oy + sq[1] * T, T, T, false);
      });
    }

    const drawRockBlocks = () => {
      (mission.rockBlocks || []).forEach(rb => {
        const bx = ox + rb.x * T, by = oy + rb.y * T;
        const bw = (rb.w || 1) * T, bh = (rb.h || 1) * T;
        drawSolidRockBlock(ctx, bx, by, bw, bh, true);
      });
    };
    if (!isTournament) drawRockBlocks();

    // 3. Expansion Special Tiles (clipped to explored areas naturally when fog renders on top)
    (mission.specialTiles || []).forEach(tile => {
      const tx = ox + tile.x * T, ty = oy + tile.y * T;
      const tw = (tile.w || 1) * T, th = (tile.h || 1) * T;
      drawSpecialTile(ctx, tile, tx, ty, tw, th, T);
    });
    if (isTournament) drawRockBlocks();

    view.hitTargets = [];

    // 4. Official 2x2 Spiral Dungeon Stairway
    if (mission.stairs && isRectExplored(mission, runtime, mission.stairs.x, mission.stairs.y, mission.stairs.w || 2, mission.stairs.h || 2)) {
      const sx = ox + mission.stairs.x * T;
      const sy = oy + mission.stairs.y * T;
      const sw = (mission.stairs.w || 2) * T;
      const sh = (mission.stairs.h || 2) * T;
      drawSpiralStairs(ctx, sx, sy, sw, sh, mission.stairs.corner || 'NW', false);
      const sRoom = getZoneName(getZoneId(mission.stairs.x, mission.stairs.y));
      view.hitTargets.push({ kind: 'rect', x: sx, y: sy, w: sw, h: sh, title: 'Spiral Stairway', sub: `Dungeon Entrance · ${sRoom}` });
    }

    // 5. Furniture, Chests & Quest Markers (ONLY in explored cells! Prisoners rendered as HD NPC tokens in Step 8b)
    (mission.props || []).forEach(p => {
      if (!isRectExplored(mission, runtime, p.x, p.y, p.w || 1, p.h || 1)) return;
      if (p.kind === 'Prisoner' && global.HQ_NPCS && typeof global.HQ_NPCS.resolveNpcForProp === 'function' && global.HQ_NPCS.resolveNpcForProp(mission.id, p)) {
        return;
      }
      const fx = ox + p.x * T;
      const fy = oy + p.y * T;
      const fw = (p.w || 1) * T;
      const fh = (p.h || 1) * T;
      const isOpenedChest = p.kind === 'Chest' && runtime.openedChests.has(`${p.x},${p.y}`);
      drawProp(ctx, p, fx, fy, fw, fh, T, isOpenedChest);
      const pRoom = getZoneName(getZoneId(p.x, p.y));
      const baseSub = p.kind === 'Chest' ? (isOpenedChest ? 'Already Looted' : 'Unopened Treasure') : (p.kind === 'Prisoner' ? 'Rescue Target' : 'Dungeon Furniture');
      view.hitTargets.push({ kind: 'rect', x: fx, y: fy, w: fw, h: fh, title: p.kind === 'Chest' ? 'Treasure Chest' : p.kind, sub: `${baseSub} · ${pRoom}` });
    });

    // 6. Triggered / Disarmed Traps (NEVER hidden traps!)
    (mission.traps || []).forEach(tr => {
      const st = runtime.trapStates[`${tr.x},${tr.y}`];
      if (!st || st === 'hidden') return;
      if (!isCellRevealed(mission, runtime, tr.x, tr.y)) return;
      const tx = ox + tr.x * T;
      const ty = oy + tr.y * T;
      drawRevealedTrap(ctx, tr, st, tx, ty, T);
      view.hitTargets.push({
        kind: 'rect', x: tx, y: ty, w: T, h: T,
        title: tr.kind,
        sub: st === 'disarmed' ? 'Disarmed & Safe' : (tr.kind === 'Falling Block' ? 'Collapsed Rubble (Blocked)' : 'Sprung Hazard')
      });
    });

    // 7. Animated Hand-Painted Fog of War Veil (strictly covers EVERY unexplored cell!)
    if (!isTournament) {
      ctx.save();
      // Pass A: Clip to all unexplored cells and composite living counter-drifting hand-painted mist
      ctx.beginPath();
      let hasFogCells = false;
      for (let r = 0; r < BOARD_ROWS; r++) {
        for (let c = 0; c < BOARD_COLS; c++) {
          if (!isCellRevealed(mission, runtime, c, r)) {
            ctx.rect(ox + c * T - 0.7, oy + r * T - 0.7, T + 1.4, T + 1.4);
            hasFogCells = true;
          }
        }
      }
      if (hasFogCells) {
        ctx.save();
        ctx.clip();
        drawAnimatedFogBackdrop(ctx, vw, vh, ox, oy, T, view.fogTime);
        ctx.restore();
      }
      // Pass B: Thick creeping mist-shadow tendrils along the frontier between explored & unexplored cells
      const edgeW = Math.max(12, T * 0.46);
      const breathe = 0.88 + 0.08 * Math.sin((view.fogTime || 0) * 0.85);
      const mistEdgeDark = `rgba(14, 9, 5, ${breathe.toFixed(3)})`;
      const mistEdgeMid = `rgba(38, 28, 17, ${(breathe * 0.56).toFixed(3)})`;
      const mistEdgeClear = 'rgba(18, 12, 7, 0)';
      for (let r = 0; r < BOARD_ROWS; r++) {
        for (let c = 0; c < BOARD_COLS; c++) {
          if (!isCellRevealed(mission, runtime, c, r)) continue;
          const cx0 = ox + c * T, cy0 = oy + r * T;
          if (r > 0 && !isCellRevealed(mission, runtime, c, r - 1)) {
            const g = ctx.createLinearGradient(0, cy0, 0, cy0 + edgeW);
            g.addColorStop(0, mistEdgeDark); g.addColorStop(0.45, mistEdgeMid); g.addColorStop(1, mistEdgeClear);
            ctx.fillStyle = g; ctx.fillRect(cx0, cy0, T, edgeW);
          }
          if (r < BOARD_ROWS - 1 && !isCellRevealed(mission, runtime, c, r + 1)) {
            const g = ctx.createLinearGradient(0, cy0 + T, 0, cy0 + T - edgeW);
            g.addColorStop(0, mistEdgeDark); g.addColorStop(0.45, mistEdgeMid); g.addColorStop(1, mistEdgeClear);
            ctx.fillStyle = g; ctx.fillRect(cx0, cy0 + T - edgeW, T, edgeW);
          }
          if (c > 0 && !isCellRevealed(mission, runtime, c - 1, r)) {
            const g = ctx.createLinearGradient(cx0, 0, cx0 + edgeW, 0);
            g.addColorStop(0, mistEdgeDark); g.addColorStop(0.45, mistEdgeMid); g.addColorStop(1, mistEdgeClear);
            ctx.fillStyle = g; ctx.fillRect(cx0, cy0, edgeW, T);
          }
          if (c < BOARD_COLS - 1 && !isCellRevealed(mission, runtime, c + 1, r)) {
            const g = ctx.createLinearGradient(cx0 + T, 0, cx0 + T - edgeW, 0);
            g.addColorStop(0, mistEdgeDark); g.addColorStop(0.45, mistEdgeMid); g.addColorStop(1, mistEdgeClear);
            ctx.fillStyle = g; ctx.fillRect(cx0 + T - edgeW, cy0, edgeW, T);
          }
        }
      }
      ctx.restore();

      // 7b. Visible Blocking Stones (Single & Double Blocked-Square Masonry Rock Tiles + frontier blocked corridors)
      // Drawn AFTER Fog of War so stones blocking an explored passage are clearly visible without leaking behind fog!
      const drawnRockCells = new Set();
      (mission.rockBlocks || []).forEach(rb => {
        const rw = rb.w || 1, rh = rb.h || 1;
        for (let dy = 0; dy < rh; dy++) {
          for (let dx = 0; dx < rw; dx++) {
            drawnRockCells.add(`${rb.x + dx},${rb.y + dy}`);
          }
        }
        if (!isBlockingStoneVisible(mission, runtime, rb.x, rb.y, rw, rh)) return;
        const bx = ox + rb.x * T, by = oy + rb.y * T;
        const bw = rw * T, bh = rh * T;
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
        ctx.shadowBlur = Math.max(4, T * 0.14);
        ctx.shadowOffsetY = Math.max(1.5, T * 0.04);
        drawSolidRockBlock(ctx, bx, by, bw, bh, true);
        ctx.restore();
        view.hitTargets.push({
          kind: 'rect',
          x: bx,
          y: by,
          w: bw,
          h: bh,
          title: 'Blocked Passage',
          sub: 'Solid Stone Block — Impassable'
        });
      });

      (mission.blockedCorridors || []).forEach(sq => {
        const key = `${sq[0]},${sq[1]}`;
        if (drawnRockCells.has(key)) return;
        if (!isBlockingStoneVisible(mission, runtime, sq[0], sq[1], 1, 1)) return;
        const bx = ox + sq[0] * T, by = oy + sq[1] * T;
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
        ctx.shadowBlur = Math.max(4, T * 0.12);
        ctx.shadowOffsetY = Math.max(1.5, T * 0.04);
        drawSolidRockBlock(ctx, bx, by, T, T, true);
        ctx.restore();
        view.hitTargets.push({
          kind: 'rect',
          x: bx,
          y: by,
          w: T,
          h: T,
          title: 'Blocked Passage',
          sub: 'Collapsed Stone — Impassable'
        });
      });
    }

    // 8. Doors & Discovered Secret Doors (drawn AFTER fog so doors on the wall of an explored room stay crisp!)
    (mission.doors || []).forEach((door, idx) => {
      if (!isDoorVisibleToHero(mission, runtime, door, idx)) return;
      const isOpen = runtime.openedDoors.has(idx);
      drawHeroDoor(ctx, door, isOpen, ox, oy, T);
      const isHoriz = (door.side === 'N' || door.side === 'S');
      const wx = door.side === 'W' ? ox + door.x * T : (door.side === 'E' ? ox + (door.x + 1) * T : ox + (door.x + 0.5) * T);
      const wy = door.side === 'N' ? oy + door.y * T : (door.side === 'S' ? oy + (door.y + 1) * T : oy + (door.y + 0.5) * T);
      const hr = Math.max(9, T * 0.28);
      const label = door.secret ? 'Secret Door' : (door.ironEntrance ? 'Iron Entrance' : (door.woodenExit ? 'Exit Door' : (door.portcullis ? 'Portcullis' : (door.locked ? 'Locked Door' : 'Door'))));
      view.hitTargets.push({
        kind: 'circle', cx: wx, cy: wy, r: hr,
        title: label,
        sub: isOpen ? 'Open Passage' : (isHoriz ? 'Closed (N/S Wall)' : 'Closed (E/W Wall)')
      });
    });

    // 8b. Board-Present Quest NPCs in Explored Zones (HD hand-painted portrait tokens + clickable NPC Cards!)
    if (global.HQ_NPCS && typeof global.HQ_NPCS.getQuestNpcs === 'function') {
      const questNpcs = global.HQ_NPCS.getQuestNpcs(mission);
      questNpcs.forEach(npc => {
        if (!isRectExplored(mission, runtime, npc.x, npc.y, npc.w || 1, npc.h || 1)) return;
        const nw = npc.w || 1, nh = npc.h || 1;
        const cx = ox + (npc.x + nw / 2) * T;
        const cy = oy + (npc.y + nh / 2) * T;
        const rad = (nw > 1 || nh > 1) ? (Math.min(nw, nh) * T * 0.42) : (T * 0.41);
        drawCircularToken(ctx, cx, cy, rad, {
          imgUrl: npc.artUrl,
          fillColor: npc.fillColor || '#1d4f73',
          ringColor: npc.ringColor || '#7ce0ff',
          ringWidth: Math.max(2, rad * 0.15),
          label: npc.badge || 'NPC',
          subBadge: '★',
          isCurrentHero: false,
          pulsePhase: 0,
          hpRatio: 1
        });
        const npcRoom = getZoneName(getZoneId(npc.x, npc.y));
        view.hitTargets.push({
          kind: 'circle',
          cx,
          cy,
          r: Math.max(rad + 5, 14),
          title: `${npc.name} (NPC)`,
          sub: `${npc.title} · ${npcRoom} · Click for Card`,
          clickAction: { kind: 'npc', npc: { ...npc, roomName: npcRoom } }
        });
      });
    }

    // 9. Active Monsters in Explored Zones (live DM positions + HD portraits + clickable Monster Cards!)
    const cbs = getActiveCallbacks();
    const monBuckets = {};
    runtime.monsters.forEach(mon => {
      if (runtime.defeatedMonsters.has(mon.id)) return;
      if (!isMonsterExplored(mission, runtime, mon)) return;
      const key = `${mon.x},${mon.y}`;
      if (!monBuckets[key]) monBuckets[key] = [];
      monBuckets[key].push(mon);
    });

    Object.values(monBuckets).forEach(group => {
      const count = group.length;
      const offs = count === 1 ? [[0, 0]] : count === 2 ? [[-0.22, 0], [0.22, 0]] : [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]];
      group.forEach((mon, idx) => {
        const mw = mon.w || 1, mh = mon.h || 1;
        const isLarge = mw > 1 || mh > 1;
        const [fxOff, fyOff] = isLarge ? [0, 0] : (offs[idx] || [0, 0]);
        const cx = isLarge ? (ox + (mon.x + mw / 2) * T) : (ox + (mon.x + 0.5 + fxOff) * T);
        const cy = isLarge ? (oy + (mon.y + mh / 2) * T) : (oy + (mon.y + 0.5 + fyOff) * T);
        const rad = isLarge ? (Math.min(mw, mh) * T * 0.44) : (count === 1 ? T * 0.40 : T * 0.29);

        const stats = (typeof cbs.getMonsterStats === 'function' ? cbs.getMonsterStats(mon.type) : null) || {};
        const artObj = typeof cbs.getMonsterArtUrl === 'function' ? cbs.getMonsterArtUrl(mon.type) : null;
        const imgUrl = artObj ? (typeof artObj === 'string' ? artObj : artObj.url) : null;
        const maxBp = Math.max(1, Number(mon.bp || stats.bp || 1));
        const curBp = (typeof runtime.monsterBp[mon.id] === 'number') ? runtime.monsterBp[mon.id] : maxBp;
        const ord = runtime.monsterOrdinals.get(mon.id);
        const isBoss = Boolean(stats.isBoss || mon.isBoss);
        const shortCode = stats.code || String(mon.type || '?').slice(0, 2).toUpperCase();
        const monRoom = getZoneName(getZoneId(mon.x, mon.y));
        const monLabel = mon.name || (ord ? `${mon.type} #${ord}` : mon.type);

        drawCircularToken(ctx, cx, cy, rad, {
          imgUrl,
          fillColor: stats.color || (isBoss ? '#5b2878' : '#8f2222'),
          ringColor: isBoss ? '#ffe27a' : '#e05848',
          ringWidth: Math.max(1.8, rad * (isBoss ? 0.16 : 0.12)),
          label: shortCode,
          subBadge: ord ? String(ord) : null,
          isCurrentHero: false,
          pulsePhase: 0,
          hpRatio: curBp / maxBp
        });

        view.hitTargets.push({
          kind: 'circle', cx, cy, r: Math.max(rad + 4, 12),
          title: monLabel,
          sub: `${curBp}/${maxBp} BP${isBoss ? ' · Boss' : ''} · ${monRoom} · Click for Card`,
          clickAction: {
            kind: 'monster',
            monster: {
              id: mon.id,
              type: mon.type,
              displayName: String(monLabel).toUpperCase(),
              label: monLabel,
              num: ord || null,
              bp: curBp,
              maxBp,
              mp: typeof mon.mp === 'number' ? mon.mp : (stats.mp ?? 0),
              move: typeof mon.move === 'number' ? mon.move : (stats.move ?? 6),
              atk: typeof mon.atk === 'number' ? mon.atk : (stats.atk ?? 2),
              atkLabel: mon.atkLabel || stats.atkLabel || '',
              def: typeof mon.def === 'number' ? mon.def : (stats.def ?? 2),
              defLabel: mon.defLabel || stats.defLabel || '',
              sfx: stats.sfx || 'sfx_orc',
              isBoss,
              desc: mon.desc || stats.desc || '',
              roomName: monRoom,
              source: 'active',
              discovered: true
            }
          }
        });
      });
    });

    // 10. Active Party Hero Miniature Tokens (live DM positions, golden halo on current Hero!)
    const roster = global.HQ_HERO_ROSTER;
    const heroBuckets = {};
    mapCtx.activeHeroIds.forEach(hid => {
      const pos = runtime.heroPositions[hid];
      if (!pos) return;
      const key = `${pos.x},${pos.y}`;
      if (!heroBuckets[key]) heroBuckets[key] = [];
      heroBuckets[key].push({ hid, pos });
    });

    Object.values(heroBuckets).forEach(group => {
      // Draw current hero LAST so they sit cleanly on top when sharing a tile
      group.sort((a, b) => (a.hid === myHeroId ? 1 : 0) - (b.hid === myHeroId ? 1 : 0));
      const count = group.length;
      const offs = count === 1 ? [[0, 0]] : count === 2 ? [[-0.22, 0], [0.22, 0]] : [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]];
      group.forEach((item, idx) => {
        const [fxOff, fyOff] = offs[idx] || [0, 0];
        const cx = ox + (item.pos.x + 0.5 + fxOff) * T;
        const cy = oy + (item.pos.y + 0.5 + fyOff) * T;
        const isMe = item.hid === myHeroId;
        const rad = count === 1 ? T * (isMe ? 0.43 : 0.40) : T * (isMe ? 0.31 : 0.28);
        const rh = (roster && roster.getHero) ? roster.getHero(item.hid) : null;
        const maxBp = (rh && rh.maxBp) || 6;
        const curBp = (typeof mapCtx.heroBp[item.hid] === 'number') ? mapCtx.heroBp[item.hid] : maxBp;
        const gender = (typeof cbs.getHeroGender === 'function' ? cbs.getHeroGender(item.hid) : 'm') || 'm';
        const portraitUrl = (roster && roster.getHeroPortraitForBp)
          ? roster.getHeroPortraitForBp(item.hid, gender, curBp, maxBp)
          : `assets/heroes/${item.hid}/m_0.webp`;
        const dispName = (mapCtx.heroNames && mapCtx.heroNames[item.hid]) || (rh && rh.defaultName) || item.hid;
        const clsName = (rh && rh.name) || item.hid;

        drawCircularToken(ctx, cx, cy, rad, {
          imgUrl: portraitUrl,
          fillColor: (rh && rh.color) || '#3b73c4',
          ringColor: isMe ? '#ffe47a' : '#eef4ff',
          ringWidth: Math.max(2, rad * (isMe ? 0.17 : 0.13)),
          label: (rh && rh.short) || item.hid.slice(0, 2).toUpperCase(),
          subBadge: isMe ? '★' : ((rh && rh.short) || ''),
          isCurrentHero: isMe,
          pulsePhase: view.pulsePhase,
          hpRatio: curBp / maxBp
        });

        view.hitTargets.push({
          kind: 'circle', cx, cy, r: Math.max(rad + 5, 14),
          title: isMe ? `${dispName} (${clsName} · You)` : `${dispName} (${clsName})`,
          sub: `${curBp}/${maxBp} BP · ${getZoneName(getZoneId(item.pos.x, item.pos.y))}`
        });
      });
    });

    updateZoomControlsUI();
  }

  function tickFrame(nowMs) {
    view.rafId = 0;
    if (!view.canvas || !view.canvas.isConnected) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    const now = typeof nowMs === 'number' ? nowMs : (global.performance ? global.performance.now() : Date.now());
    const minInterval = view.animating ? 0 : 38; // 60fps during pan/zoom, smooth ~26fps for ambient drifting fog
    if (!view.lastDrawMs || (now - view.lastDrawMs) >= minInterval) {
      view.lastDrawMs = now;
      view.fogTime = now * 0.001;
      view.pulsePhase = (now * 0.0042) % (Math.PI * 2);
      drawMapFrame();
    }
    if (view.canvas && view.canvas.isConnected) {
      view.rafId = global.requestAnimationFrame(tickFrame);
    }
  }

  function scheduleRedraw() {
    view.lastDrawMs = 0;
    if (view.rafId || !view.canvas || !view.canvas.isConnected) return;
    view.rafId = global.requestAnimationFrame(tickFrame);
  }

  function hitTestAt(cssX, cssY) {
    // Check in reverse order so heroes & monsters (drawn on top) take priority over furniture/doors
    for (let i = view.hitTargets.length - 1; i >= 0; i--) {
      const t = view.hitTargets[i];
      if (t.kind === 'circle') {
        if (Math.hypot(cssX - t.cx, cssY - t.cy) <= t.r) return t;
      } else if (t.kind === 'rect') {
        if (cssX >= t.x && cssX <= t.x + t.w && cssY >= t.y && cssY <= t.y + t.h) return t;
      }
    }
    // Fallback: hovering over any explored room or corridor shows its name (never leaks fog-of-war cells!)
    if (view.lastMapCtx && view.lastTilePx > 0) {
      const col = Math.floor((cssX - view.lastOx) / view.lastTilePx);
      const row = Math.floor((cssY - view.lastOy) / view.lastTilePx);
      if (col >= 0 && col < BOARD_COLS && row >= 0 && row < BOARD_ROWS) {
        const { mission, runtime } = view.lastMapCtx;
        if (isCellRevealed(mission, runtime, col, row)) {
          const zoneId = getZoneId(col, row);
          const room = getRoomAt(col, row);
          return {
            title: getZoneName(zoneId),
            sub: room ? 'Explored Room' : 'Explored Corridor'
          };
        }
      }
    }
    return null;
  }

  function updateTooltip(hit, cssX, cssY) {
    if (!view.tooltipEl) return;
    if (!hit) {
      view.tooltipEl.classList.remove('is-visible');
      return;
    }
    view.tooltipEl.innerHTML = `<strong>${escapeHtml(hit.title)}</strong>${hit.sub ? `<span>${escapeHtml(hit.sub)}</span>` : ''}`;
    const { w, h } = getViewportSize();
    const left = Math.max(8, Math.min(w - 150, cssX + 12));
    const top = Math.max(8, Math.min(h - 46, cssY - 38));
    view.tooltipEl.style.left = `${left}px`;
    view.tooltipEl.style.top = `${top}px`;
    view.tooltipEl.classList.add('is-visible');
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ==================== MOUNT & GESTURE INTERACTIONS ====================
  function unmount() {
    if (view.rafId) {
      global.cancelAnimationFrame(view.rafId);
      view.rafId = 0;
    }
    if (view.resizeObserver) {
      try { view.resizeObserver.disconnect(); } catch (_) {}
      view.resizeObserver = null;
    }
    view.cleanupFns.forEach(fn => { try { fn(); } catch (_) {} });
    view.cleanupFns = [];
    view.canvas = null;
    view.viewport = null;
    view.tooltipEl = null;
    view.zoomBadgeEl = null;
    view.btnZoomIn = null;
    view.btnZoomOut = null;
    view.btnCenter = null;
    view.btnFull = null;
  }

  function mount(leftPageEl, options) {
    unmount();
    if (options) syncStore.callbacks = { ...(syncStore.callbacks || {}), ...options };
    ensureSyncListeners();

    const viewport = leftPageEl && leftPageEl.querySelector('#wiz-map-viewport');
    const canvas = leftPageEl && leftPageEl.querySelector('#wiz-map-canvas-el');
    if (!viewport || !canvas) return;

    view.viewport = viewport;
    view.canvas = canvas;
    view.tooltipEl = leftPageEl.querySelector('#wiz-map-tooltip');
    view.zoomBadgeEl = leftPageEl.querySelector('#wiz-map-zoom-badge');
    view.btnZoomIn = leftPageEl.querySelector('#btn-ob-map-zoom-in');
    view.btnZoomOut = leftPageEl.querySelector('#btn-ob-map-zoom-out');
    view.btnCenter = leftPageEl.querySelector('#btn-ob-map-center');
    view.btnFull = leftPageEl.querySelector('#btn-ob-map-full');

    ensureBoardImage(scheduleRedraw);
    preloadPropSprites();

    const addL = (el, ev, fn, opts) => {
      if (!el) return;
      el.addEventListener(ev, fn, opts);
      view.cleanupFns.push(() => el.removeEventListener(ev, fn, opts));
    };

    // Toolbar buttons
    addL(view.btnZoomIn, 'click', () => zoomByFactor(1.32));
    addL(view.btnZoomOut, 'click', () => zoomByFactor(1 / 1.32));
    addL(view.btnCenter, 'click', () => centerOnHero(false));
    addL(view.btnFull, 'click', () => fitFullBoard(false));

    // Wheel zoom anchored to cursor
    addL(viewport, 'wheel', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const rect = viewport.getBoundingClientRect();
      const factor = e.deltaY < 0 ? 1.18 : (1 / 1.18);
      zoomByFactor(factor, e.clientX - rect.left, e.clientY - rect.top, false);
    }, { passive: false });

    // Mouse / Pen click-and-drag pan + hover tooltip
    let mouseDragging = false;
    let dragMoved = false;
    let startX = 0, startY = 0, origCx = 0, origCy = 0;

    addL(viewport, 'pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      e.stopPropagation();
      mouseDragging = true;
      dragMoved = false;
      view.animating = false;
      startX = e.clientX;
      startY = e.clientY;
      origCx = view.cx;
      origCy = view.cy;
      viewport.classList.add('is-dragging');
      updateTooltip(null);
      if (viewport.setPointerCapture) {
        try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    addL(viewport, 'pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = viewport.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (mouseDragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
        view.userNavigated = true;
        const { w, h } = getViewportSize();
        const clamped = clampCamera(origCx - dx / view.tilePx, origCy - dy / view.tilePx, view.tilePx, w, h);
        view.cx = view.targetCx = clamped.cx;
        view.cy = view.targetCy = clamped.cy;
        scheduleRedraw();
      } else {
        const hit = hitTestAt(lx, ly);
        viewport.style.cursor = (hit && hit.clickAction) ? 'pointer' : '';
        updateTooltip(hit, lx, ly);
      }
    });

    const triggerHitAction = (hit) => {
      if (!hit || !hit.clickAction) return false;
      const cbs = getActiveCallbacks();
      if (hit.clickAction.kind === 'monster' && typeof cbs.onMonsterClick === 'function') {
        cbs.onMonsterClick(hit.clickAction.monster);
        return true;
      }
      if (hit.clickAction.kind === 'npc' && typeof cbs.onNpcClick === 'function') {
        cbs.onNpcClick(hit.clickAction.npc);
        return true;
      }
      return false;
    };

    const endMouseDrag = (e) => {
      if (!mouseDragging) return;
      mouseDragging = false;
      viewport.classList.remove('is-dragging');
      if (!dragMoved && e && e.clientX !== undefined) {
        const rect = viewport.getBoundingClientRect();
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        const hit = hitTestAt(lx, ly);
        updateTooltip(hit, lx, ly);
        if (e.type === 'pointerup') triggerHitAction(hit);
      }
    };
    addL(viewport, 'pointerup', endMouseDrag);
    addL(viewport, 'pointercancel', endMouseDrag);
    addL(viewport, 'pointerleave', () => {
      viewport.style.cursor = '';
      if (!mouseDragging) updateTooltip(null);
    });

    // Double-click toggles between 60% Hero Room view and Full Board overview
    addL(viewport, 'dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const { w, h } = getViewportSize();
      const minT = getMinTilePx(w, h);
      if (view.tilePx <= minT * 1.25) centerOnHero(false);
      else fitFullBoard(false);
    });

    // Dedicated Touch Swipe-to-Pan & 2-Finger Pinch-to-Zoom (blocks book-page swipe while navigating map!)
    let touchMode = null; // 'pan' | 'pinch'
    let tStartX = 0, tStartY = 0, tOrigCx = 0, tOrigCy = 0;
    let pinchDist0 = 0, pinchTile0 = 0, pinchMidBx = 0, pinchMidBy = 0;
    let lastTapMs = 0;
    let touchMoved = false;

    addL(viewport, 'touchstart', (e) => {
      e.stopPropagation();
      view.animating = false;
      touchMoved = false;
      const rect = viewport.getBoundingClientRect();
      if (e.touches.length === 1) {
        touchMode = 'pan';
        tStartX = e.touches[0].clientX;
        tStartY = e.touches[0].clientY;
        tOrigCx = view.cx;
        tOrigCy = view.cy;
        viewport.classList.add('is-dragging');
      } else if (e.touches.length === 2) {
        touchMode = 'pinch';
        const t0 = e.touches[0], t1 = e.touches[1];
        pinchDist0 = Math.max(12, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
        pinchTile0 = view.tilePx;
        const midX = (t0.clientX + t1.clientX) / 2 - rect.left;
        const midY = (t0.clientY + t1.clientY) / 2 - rect.top;
        const { w, h } = getViewportSize();
        pinchMidBx = view.cx + (midX - w / 2) / view.tilePx;
        pinchMidBy = view.cy + (midY - h / 2) / view.tilePx;
        updateTooltip(null);
      }
    }, { passive: true });

    addL(viewport, 'touchmove', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const rect = viewport.getBoundingClientRect();
      const { w, h } = getViewportSize();
      if (touchMode === 'pan' && e.touches.length === 1) {
        const dx = e.touches[0].clientX - tStartX;
        const dy = e.touches[0].clientY - tStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
          touchMoved = true;
          updateTooltip(null);
        }
        view.userNavigated = true;
        const clamped = clampCamera(tOrigCx - dx / view.tilePx, tOrigCy - dy / view.tilePx, view.tilePx, w, h);
        view.cx = view.targetCx = clamped.cx;
        view.cy = view.targetCy = clamped.cy;
        scheduleRedraw();
      } else if (e.touches.length === 2) {
        touchMode = 'pinch';
        touchMoved = true;
        const t0 = e.touches[0], t1 = e.touches[1];
        const dist = Math.max(12, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
        const midX = (t0.clientX + t1.clientX) / 2 - rect.left;
        const midY = (t0.clientY + t1.clientY) / 2 - rect.top;
        const minT = getMinTilePx(w, h);
        const ctx = buildMapContext();
        const defCam = ctx ? computeHeroRoomCamera(ctx, w, h) : { tilePx: minT * 3.5 };
        const maxT = getMaxTilePx(w, h, defCam.tilePx);
        const nextT = Math.max(minT, Math.min(maxT, pinchTile0 * (dist / pinchDist0)));
        const nextCx = pinchMidBx - (midX - w / 2) / nextT;
        const nextCy = pinchMidBy - (midY - h / 2) / nextT;
        view.userNavigated = true;
        const clamped = clampCamera(nextCx, nextCy, nextT, w, h);
        view.cx = view.targetCx = clamped.cx;
        view.cy = view.targetCy = clamped.cy;
        view.tilePx = view.targetTilePx = clamped.tilePx;
        scheduleRedraw();
      }
    }, { passive: false });

    addL(viewport, 'touchend', (e) => {
      e.stopPropagation();
      if (e.touches.length === 0) {
        viewport.classList.remove('is-dragging');
        if (!touchMoved && e.changedTouches.length === 1) {
          const now = Date.now();
          const rect = viewport.getBoundingClientRect();
          const lx = e.changedTouches[0].clientX - rect.left;
          const ly = e.changedTouches[0].clientY - rect.top;
          if (now - lastTapMs < 310) {
            // Double-tap toggles Hero Room 60% <-> Full Dungeon
            const { w, h } = getViewportSize();
            const minT = getMinTilePx(w, h);
            if (view.tilePx <= minT * 1.25) centerOnHero(false);
            else fitFullBoard(false);
            lastTapMs = 0;
          } else {
            lastTapMs = now;
            const hit = hitTestAt(lx, ly);
            updateTooltip(hit, lx, ly);
            triggerHitAction(hit);
          }
        }
        touchMode = null;
      } else if (e.touches.length === 1) {
        touchMode = 'pan';
        tStartX = e.touches[0].clientX;
        tStartY = e.touches[0].clientY;
        tOrigCx = view.cx;
        tOrigCy = view.cy;
      }
    }, { passive: true });

    addL(viewport, 'touchcancel', () => {
      touchMode = null;
      viewport.classList.remove('is-dragging');
    }, { passive: true });

    // Responsive ResizeObserver keeps canvas razor-sharp on window resize / orientation change
    if (typeof ResizeObserver !== 'undefined') {
      view.resizeObserver = new ResizeObserver(() => {
        if (!view.userNavigated) {
          const ctx = buildMapContext();
          if (ctx) {
            const { w, h } = getViewportSize();
            const cam = computeHeroRoomCamera(ctx, w, h);
            setCameraTarget(cam.cx, cam.cy, cam.tilePx, true);
            return;
          }
        }
        scheduleRedraw();
      });
      view.resizeObserver.observe(viewport);
    }

    // First draw immediately (preserve player's pan/zoom across live DM updates; auto-center on first mount or new quest)
    const curCtx = buildMapContext();
    const curMissionId = curCtx && curCtx.mission ? curCtx.mission.id : '';
    if (curMissionId && view.lastMissionId && curMissionId !== view.lastMissionId) {
      view.initializedCamera = false;
      view.userNavigated = false;
    }
    view.lastMissionId = curMissionId;
    scheduleRedraw();
  }

  // ==================== LIVE STORAGE & SYNC LISTENERS ====================
  function computeDataFingerprint() {
    const cbs = getActiveCallbacks();
    const cbLive = (typeof cbs.getLiveState === 'function' ? cbs.getLiveState() : null) || {};
    const initialCode = resolveCampaignCode(cbLive);
    const liveState = readNewestLiveState(cbLive, initialCode);
    const code = resolveCampaignCode(liveState) || initialCode;
    const rec = getBestCampaignRecord(code);
    const p = rec && rec.snapshot && rec.snapshot.payload;
    return JSON.stringify({
      code,
      q: (liveState && liveState.questId) || (p && p.currentMissionId) || '',
      upd: rec ? (rec.updatedAt || (rec.snapshot && rec.snapshot.savedAt)) : '',
      ms: liveState && liveState.mapState,
      mons: liveState && liveState.monsters,
      rev: p && p.revealedZones,
      hp: p && p.heroPositions,
      mp: p && p.monsterPositions,
      od: p && p.openedDoors,
      rsd: p && p.revealedSecretDoors,
      oc: p && p.openedChests,
      dm: p && p.defeatedMonsters,
      ts: p && p.trapStates,
      sm: p && p.spawnedMonsters,
      mbp: p && p.monsterBp,
      hbp: liveState && liveState.heroBp
    });
  }

  function notifyMapDataChanged(forceUiRefresh = false) {
    const fp = computeDataFingerprint();
    if (!forceUiRefresh && fp === syncStore.lastDataFingerprint) return;
    syncStore.lastDataFingerprint = fp;
    scheduleRedraw();
    const cbs = getActiveCallbacks();
    if (typeof cbs.onStateRefresh === 'function') {
      try { cbs.onStateRefresh(); } catch (_) {}
    }
  }

  function ensureSyncListeners() {
    if (syncStore.initialized) return;
    syncStore.initialized = true;

    global.addEventListener('storage', (ev) => {
      if (!ev || !ev.key) return;
      if (
        ev.key.startsWith('nightshadow_campaign_data_') ||
        ev.key === 'nightshadow_last_active_campaign' ||
        ev.key === 'nightshadow_campaigns_index_v1' ||
        ev.key.startsWith('nightshadow_live_state') ||
        ev.key === 'nightshadow_player_room' ||
        ev.key === 'hq_custom_quests'
      ) {
        notifyMapDataChanged();
      }
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && view.canvas && view.canvas.isConnected) {
          scheduleRedraw();
        }
      });
    }

    // Gentle local check every 1.2s while the map canvas is mounted (catches same-tab or IDB updates)
    syncStore.pollInterval = global.setInterval(() => {
      if (!view.canvas || !view.canvas.isConnected) return;
      const cbs = getActiveCallbacks();
      const cbLive = (typeof cbs.getLiveState === 'function' ? cbs.getLiveState() : null) || {};
      const liveState = readNewestLiveState(cbLive, resolveCampaignCode(cbLive));
      const code = resolveCampaignCode(liveState);
      if (code && code !== syncStore.campaignCode) {
        syncStore.campaignCode = code;
        refreshCampaignFromIDB(code);
        ensureRemoteCampaignStream(code);
      }
      notifyMapDataChanged();
    }, 1200);
  }

  // ==================== PUBLIC API ====================
  global.HeroDungeonMap = {
    configure(callbacks) {
      syncStore.callbacks = { ...(syncStore.callbacks || {}), ...(callbacks || {}) };
      ensureSyncListeners();
      ensureBoardImage();
      preloadPropSprites();
    },
    mount,
    unmount,
    isMounted() {
      return Boolean(view.canvas && view.canvas.isConnected);
    },
    refresh() {
      scheduleRedraw();
    },
    onLiveStateUpdated() {
      notifyMapDataChanged(false);
    },
    centerOnHero() {
      centerOnHero(false);
    },
    fitFullBoard() {
      fitFullBoard(false);
    },
    getLiveMapSummary,
    getMonsterLocationName,
    getZoneId,
    getZoneName,
    getBoardRooms() {
      return BOARD_ROOMS;
    }
  };
})(window);
