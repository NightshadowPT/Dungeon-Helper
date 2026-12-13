/**
 * NightShadow's Dungeon Helper — Zero-Dependency ISO/IEC 18004 QR Code SVG Generator
 * & Unified Per-Device Session Memory Helper (`nightshadow_last_session`)
 *
 * Shared across index.html, dm.html, player.html, wizard.html, and hero-dashboard.js.
 * Generates genuine, camera-scannable QR Codes (Byte mode, Error Correction Level M,
 * Versions 1–10, full Reed-Solomon EC + optimal mask selection) with zero external CDNs.
 */
(function (global) {
  'use strict';

  const LAST_SESSION_KEY = 'nightshadow_last_session_v1';

  // ==================== GF(256) REED-SOLOMON TABLES ====================
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ==================== QR SPEC TABLES (EC LEVEL M, VERSIONS 1–10) ====================
  // [version]: { totalCodewords, ecPerBlock, blocks: [[count, dataCodewords], ...], align: [...] }
  const VERSION_SPEC_M = {
    1:  { total: 26,  ec: 10, blocks: [[1, 16]],          align: [] },
    2:  { total: 44,  ec: 16, blocks: [[1, 28]],          align: [6, 18] },
    3:  { total: 70,  ec: 26, blocks: [[1, 44]],          align: [6, 22] },
    4:  { total: 100, ec: 18, blocks: [[2, 32]],          align: [6, 26] },
    5:  { total: 134, ec: 24, blocks: [[2, 43]],          align: [6, 30] },
    6:  { total: 172, ec: 16, blocks: [[4, 27]],          align: [6, 34] },
    7:  { total: 196, ec: 18, blocks: [[4, 31]],          align: [6, 22, 38] },
    8:  { total: 242, ec: 22, blocks: [[2, 38], [2, 39]], align: [6, 24, 42] },
    9:  { total: 292, ec: 22, blocks: [[3, 36], [2, 37]], align: [6, 26, 46] },
    10: { total: 346, ec: 26, blocks: [[4, 43], [1, 44]], align: [6, 28, 50] }
  };

  // Precomputed 15-bit format info for EC Level M (00) + Masks 0..7 (with BCH + XOR 0x5412)
  const FORMAT_INFO_M = [
    0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0
  ];

  // 18-bit version info for Versions 7..10
  const VERSION_INFO = {
    7:  0x07c94,
    8:  0x085bc,
    9:  0x09a99,
    10: 0x0a4d3
  };

  function encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(String(str || '')));
    }
    const out = [];
    const s = unescape(encodeURIComponent(String(str || '')));
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }

  function selectVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const spec = VERSION_SPEC_M[v];
      const dataCap = spec.blocks.reduce((sum, [cnt, dc]) => sum + cnt * dc, 0);
      const countBits = v >= 10 ? 16 : 8;
      const neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= dataCap * 8) return v;
    }
    return 10;
  }

  function buildCodewords(bytes, version) {
    const spec = VERSION_SPEC_M[version];
    const dataCap = spec.blocks.reduce((sum, [cnt, dc]) => sum + cnt * dc, 0);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Byte mode indicator = 0100
    pushBits(0b0100, 4);
    pushBits(bytes.length, version >= 10 ? 16 : 8);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    // Terminator (up to 4 zero bits)
    const maxBits = dataCap * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    // Byte alignment
    while (bits.length % 8 !== 0) bits.push(0);

    // Convert to bytes and pad with 0xEC, 0x11
    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataBytes.push(b);
    }
    let padToggle = 0;
    while (dataBytes.length < dataCap) {
      dataBytes.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, dc] of spec.blocks) {
      for (let i = 0; i < count; i++) {
        const block = dataBytes.slice(offset, offset + dc);
        offset += dc;
        dataBlocks.push(block);
        ecBlocks.push(rsCompute(block, spec.ec));
      }
    }

    const result = [];
    const maxDataLen = Math.max(...dataBlocks.map(b => b.length));
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) result.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        result.push(ecBlocks[b][i]);
      }
    }
    return result;
  }

  function createBaseMatrix(version) {
    const size = version * 4 + 17;
    // -1 = unset, 0 = white, 1 = black; isFunc[r][c] = true if function pattern
    const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, val) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = val ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(top, left) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inCore) ? 1 : 0);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0 ? 1 : 0);
      setFunc(i, 6, i % 2 === 0 ? 1 : 0);
    }

    // Alignment patterns
    const align = VERSION_SPEC_M[version].align;
    for (let i = 0; i < align.length; i++) {
      for (let j = 0; j < align.length; j++) {
        const cr = align[i];
        const cc = align[j];
        if ((cr < 9 && cc < 9) || (cr < 9 && cc > size - 10) || (cr > size - 10 && cc < 9)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist === 2 || dist === 0 ? 1 : 0);
          }
        }
      }
    }

    // Reserve format information cells
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        setFunc(8, i, 0);
        setFunc(i, 8, 0);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, 0);
      if (i < 7) setFunc(size - 1 - i, 8, 0);
    }
    // Dark module
    setFunc(size - 8, 8, 1);

    // Version info for Version >= 7
    if (version >= 7 && VERSION_INFO[version]) {
      const vBits = VERSION_INFO[version];
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >>> i) & 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    return { size, mat, isFunc };
  }

  function placeDataBits(size, mat, isFunc, codewords) {
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--; // skip vertical timing column
      for (let step = 0; step < size; step++) {
        const r = upward ? (size - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (isFunc[r][c]) continue;
          let bit = 0;
          if (bitIdx < totalBits) {
            bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          mat[r][c] = bit;
        }
      }
      upward = !upward;
    }
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return ((r + c) % 2) === 0;
      case 1: return (r % 2) === 0;
      case 2: return (c % 3) === 0;
      case 3: return ((r + c) % 3) === 0;
      case 4: return ((Math.floor(r / 2) + Math.floor(c / 3)) % 2) === 0;
      case 5: return (((r * c) % 2) + ((r * c) % 3)) === 0;
      case 6: return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
      case 7: return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
      default: return false;
    }
  }

  function writeFormatInfo(size, mat, mask) {
    const bits = FORMAT_INFO_M[mask];
    const coords1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    for (let i = 0; i < 15; i++) {
      const bit = (bits >>> (14 - i)) & 1;
      mat[coords1[i][0]][coords1[i][1]] = bit;
      if (i < 7) {
        mat[size - 1 - i][8] = bit;
      } else {
        mat[8][size - 15 + i] = bit;
      }
    }
  }

  function scoreMatrix(size, mat) {
    let penalty = 0;
    // Rule 1: runs of 5+ same color
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (mat[r][c] === mat[r][c - 1]) run++;
        else { if (run >= 5) penalty += run - 2; run = 1; }
      }
      if (run >= 5) penalty += run - 2;
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (mat[r][c] === mat[r - 1][c]) run++;
        else { if (run >= 5) penalty += run - 2; run = 1; }
      }
      if (run >= 5) penalty += run - 2;
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) penalty += 3;
      }
    }
    // Rule 4: dark ratio balance
    let dark = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (mat[r][c]) dark++;
    const pct = (dark * 100) / (size * size);
    penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return penalty;
  }

  function generateMatrix(text) {
    const bytes = encodeUtf8(text);
    const version = selectVersion(bytes.length);
    const codewords = buildCodewords(bytes, version);
    const base = createBaseMatrix(version);
    placeDataBits(base.size, base.mat, base.isFunc, codewords);

    let bestMask = 0;
    let bestScore = Infinity;
    let bestMat = null;

    for (let m = 0; m < 8; m++) {
      const candidate = base.mat.map(row => Int8Array.from(row));
      for (let r = 0; r < base.size; r++) {
        for (let c = 0; c < base.size; c++) {
          if (!base.isFunc[r][c] && maskBit(m, r, c)) {
            candidate[r][c] ^= 1;
          }
        }
      }
      writeFormatInfo(base.size, candidate, m);
      const sc = scoreMatrix(base.size, candidate);
      if (sc < bestScore) {
        bestScore = sc;
        bestMask = m;
        bestMat = candidate;
      }
    }
    return { size: base.size, matrix: bestMat, version, mask: bestMask };
  }

  function toSvg(text, opts) {
    const options = opts || {};
    const fg = options.fg || '#140e0a';
    const bg = options.bg || '#fff8ea';
    const margin = typeof options.margin === 'number' ? options.margin : 2;
    const { size, matrix } = generateMatrix(text);
    const full = size + margin * 2;
    let d = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c]) {
          d += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges" role="img" aria-label="QR Code" style="width:100%;height:100%;display:block;"><rect width="${full}" height="${full}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
  }

  function normalizeCode(raw) {
    return String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function formatCode(code) {
    const c = normalizeCode(code);
    if (c.length === 6 && c.startsWith('HQ')) return c.slice(0, 2) + '-' + c.slice(2);
    if (c.length === 6) return c.slice(0, 3) + '-' + c.slice(3);
    return c;
  }

  function getInviteUrl(code) {
    const disp = formatCode(code);
    const rel = `index.html?join=${encodeURIComponent(disp)}`;
    try {
      if (global.location && global.location.protocol && global.location.protocol.startsWith('http')) {
        return new URL(rel, global.location.href).href;
      }
    } catch (e) {}
    return rel;
  }

  function extractCampaignCodeFromScan(rawText) {
    const txt = String(rawText || '').trim();
    if (!txt) return '';
    try {
      const u = new URL(txt);
      const q = u.searchParams.get('join') || u.searchParams.get('campaign') || u.searchParams.get('room');
      if (q) return normalizeCode(q);
    } catch (e) {}
    const m = txt.match(/(?:join|campaign|room)=([A-Za-z0-9-]{4,12})/i);
    if (m && m[1]) return normalizeCode(m[1]);
    const hq = txt.match(/\bHQ-?[A-Za-z0-9]{4}\b/i);
    if (hq) return normalizeCode(hq[0]);
    const clean = normalizeCode(txt);
    if (clean.length === 4) return 'HQ' + clean;
    if (clean.length >= 4 && clean.length <= 8) return clean;
    return '';
  }

  function saveLastSession(patch) {
    if (!patch || typeof patch !== 'object') return;
    try {
      let prev = {};
      try {
        const raw = localStorage.getItem(LAST_SESSION_KEY);
        if (raw) prev = JSON.parse(raw) || {};
      } catch (e) {}
      const merged = Object.assign({}, prev, patch, { updatedAt: Date.now() });
      if (merged.campaignCode) {
        merged.campaignCode = normalizeCode(merged.campaignCode);
        merged.displayCode = formatCode(merged.campaignCode);
      }
      localStorage.setItem(LAST_SESSION_KEY, JSON.stringify(merged));
    } catch (e) {}
  }

  function getLastSession() {
    try {
      const raw = localStorage.getItem(LAST_SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.role && parsed.campaignCode) return parsed;
      }
    } catch (e) {}
    return null;
  }

  global.HQ_QR = {
    generateMatrix,
    toSvg,
    getInviteUrl,
    extractCampaignCodeFromScan,
    normalizeCode,
    formatCode,
    saveLastSession,
    getLastSession
  };
})(typeof window !== 'undefined' ? window : globalThis);
