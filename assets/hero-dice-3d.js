/* NightShadow's Dungeon Helper — 3D Physics Dice Tray & Expandable Parchment Hero Log
 * Shared across all 12 Hero dashboards (wizard.html + assets/hero-dashboard.js).
 */
(function (global) {
  'use strict';

  // ==================== QUATERNION & 3D VECTOR MATH ====================
  function qNormalize(q) {
    const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
  }

  function qMul(a, b) {
    const [aw, ax, ay, az] = a;
    const [bw, bx, by, bz] = b;
    return [
      aw * bw - ax * bx - ay * by - az * bz,
      aw * bx + ax * bw + ay * bz - az * by,
      aw * by - ax * bz + ay * bw + az * bx,
      aw * bz + ax * by - ay * bx + az * bw
    ];
  }

  function qFromAxisAngle(ux, uy, uz, rad) {
    const half = rad * 0.5;
    const s = Math.sin(half);
    const l = Math.hypot(ux, uy, uz) || 1;
    return [Math.cos(half), (ux / l) * s, (uy / l) * s, (uz / l) * s];
  }

  function qIntegrate(q, wx, wy, wz, dt) {
    const speed = Math.hypot(wx, wy, wz);
    if (speed < 1e-5) return q;
    const dq = qFromAxisAngle(wx / speed, wy / speed, wz / speed, speed * dt);
    return qNormalize(qMul(dq, q));
  }

  function qSlerp(a, b, t) {
    let [aw, ax, ay, az] = a;
    let [bw, bx, by, bz] = b;
    let dot = aw * bw + ax * bx + ay * by + az * bz;
    if (dot < 0) {
      dot = -dot;
      bw = -bw; bx = -bx; by = -by; bz = -bz;
    }
    if (dot > 0.9995) {
      return qNormalize([
        aw + (bw - aw) * t,
        ax + (bx - ax) * t,
        ay + (by - ay) * t,
        az + (bz - az) * t
      ]);
    }
    const theta0 = Math.acos(Math.max(-1, Math.min(1, dot)));
    const theta = theta0 * t;
    const sinTheta = Math.sin(theta);
    const sinTheta0 = Math.sin(theta0) || 1;
    const s0 = Math.cos(theta) - dot * (sinTheta / sinTheta0);
    const s1 = sinTheta / sinTheta0;
    return qNormalize([
      s0 * aw + s1 * bw,
      s0 * ax + s1 * bx,
      s0 * ay + s1 * by,
      s0 * az + s1 * bz
    ]);
  }

  function qRotateVec(q, vx, vy, vz) {
    const [w, x, y, z] = q;
    const tx = 2 * (y * vz - z * vy);
    const ty = 2 * (z * vx - x * vz);
    const tz = 2 * (x * vy - y * vx);
    return [
      vx + w * tx + (y * tz - z * ty),
      vy + w * ty + (z * tx - x * tz),
      vz + w * tz + (x * ty - y * tx)
    ];
  }

  // ==================== HEROQUEST 512x512 HD HAND-INKED DIE FACE TEXTURES ====================
  // High-resolution matte aged bone-ivory + bold sepia-black woodcut ink matching Dice_Tray_Mockup.webp
  // Plus classic matte-lacquered crimson HeroQuest Movement d6 with crisp recessed cream-gold pips.
  const faceTexCache = {};

  function createIvoryFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Authentic solid carved aged BONE surface scaled for 512px HD (matte-satin organic bone — ZERO glossy gelatine wash!)
    const sc = size / 256;
    const bg = ctx.createRadialGradient(size * 0.42, size * 0.38, size * 0.08, size * 0.5, size * 0.5, size * 0.78);
    bg.addColorStop(0, '#f4ecd8');
    bg.addColorStop(0.55, '#e7d9be');
    bg.addColorStop(0.84, '#d1bf9c');
    bg.addColorStop(1, '#b19b74');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Organic carved bone striations & porous marrow grain
    let s = seed * 9301 + 49297;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };

    // Fine directional bone grain fibers
    ctx.lineCap = 'round';
    for (let i = 0; i < 42; i++) {
      const y = rnd() * size;
      const x1 = rnd() * size * 0.4;
      const x2 = x1 + size * (0.25 + rnd() * 0.55);
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(130, 104, 68, 0.085)' : 'rgba(255, 250, 236, 0.12)';
      ctx.lineWidth = (0.9 + rnd() * 1.5) * sc;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.quadraticCurveTo((x1 + x2) * 0.5, y + (rnd() - 0.5) * 8 * sc, x2, y + (rnd() - 0.5) * 4 * sc);
      ctx.stroke();
    }

    // Fine natural bone pores & aged mottling speckles
    for (let i = 0; i < 160; i++) {
      const rx = rnd() * size, ry = rnd() * size, rr = (0.7 + rnd() * 2.3) * sc;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(104, 80, 48, 0.11)' : (i % 3 === 1 ? 'rgba(146, 118, 78, 0.07)' : 'rgba(250, 244, 228, 0.10)');
      ctx.beginPath();
      ctx.ellipse(rx, ry, rr * (0.8 + rnd() * 0.7), rr, rnd() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle antique bone hairline fissures near opposite edges
    ctx.strokeStyle = 'rgba(104, 78, 46, 0.34)';
    ctx.lineWidth = 1.25 * sc;
    ctx.beginPath();
    ctx.moveTo(size * 0.95, size * 0.58);
    ctx.lineTo(size * 0.86, size * 0.67);
    ctx.lineTo(size * 0.79, size * 0.70);
    ctx.moveTo(size * 0.86, size * 0.67);
    ctx.lineTo(size * 0.87, size * 0.79);
    ctx.moveTo(size * 0.04, size * 0.70);
    ctx.lineTo(size * 0.12, size * 0.77);
    ctx.lineTo(size * 0.16, size * 0.86);
    ctx.stroke();

    // Crisp opaque carved bone edge wear (natural darkened bevel rim — no white ring!)
    ctx.strokeStyle = 'rgba(92, 70, 42, 0.34)';
    ctx.lineWidth = size * 0.038;
    ctx.strokeRect(0, 0, size, size);

    return { c, ctx };
  }

  function createCrimsonFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Deep polished RED MARBLE base scaled for 512px HD (Rosso Levanto crimson-oxblood stone — ZERO gelatine gloss!)
    const sc = size / 256;
    const bg = ctx.createRadialGradient(size * 0.42, size * 0.36, size * 0.06, size * 0.5, size * 0.5, size * 0.82);
    bg.addColorStop(0, '#b8201a');
    bg.addColorStop(0.50, '#8f1310');
    bg.addColorStop(0.84, '#650a09');
    bg.addColorStop(1, '#430505');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    let s = seed * 7919 + 104729;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };

    // Cloudy natural marble mineral patches (deep oxblood & warm carnelian pockets)
    for (let i = 0; i < 28; i++) {
      const cx = rnd() * size, cy = rnd() * size;
      const rad = size * (0.10 + rnd() * 0.22);
      const mg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      if (i % 2 === 0) {
        mg.addColorStop(0, 'rgba(54, 4, 4, 0.28)');
        mg.addColorStop(1, 'rgba(54, 4, 4, 0)');
      } else {
        mg.addColorStop(0, 'rgba(204, 58, 46, 0.22)');
        mg.addColorStop(1, 'rgba(204, 58, 46, 0)');
      }
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
    }

    // Authentic flowing RED MARBLE mineral veins (white-rose quartz & dark burgundy fissures)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const drawVein = (startX, startY, angle, steps, width, color) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      let vx = startX, vy = startY, a = angle;
      ctx.moveTo(vx, vy);
      for (let k = 0; k < steps; k++) {
        a += (rnd() - 0.5) * 0.85;
        vx += Math.cos(a) * (size / steps) * 1.15;
        vy += Math.sin(a) * (size / steps) * 1.15;
        ctx.lineTo(vx, vy);
      }
      ctx.stroke();
      ctx.restore();
    };

    for (let v = 0; v < 5; v++) {
      const sx = rnd() < 0.5 ? -8 * sc : rnd() * size;
      const sy = sx < 0 ? rnd() * size : -8 * sc;
      const ang = sx < 0 ? (rnd() - 0.45) * 0.9 : (Math.PI * 0.5 + (rnd() - 0.5) * 0.9);
      // Dark marble fissure shadow vein
      drawVein(sx + 2 * sc, sy + 2 * sc, ang, 10, (2.2 + rnd() * 2.4) * sc, 'rgba(38, 2, 2, 0.46)');
      // Soft rose-pink mineral aura along vein
      drawVein(sx, sy, ang, 10, (3.0 + rnd() * 2.2) * sc, 'rgba(222, 118, 108, 0.22)');
      // Crisp fine ivory-rose calcite vein thread
      drawVein(sx, sy, ang, 10, (0.9 + rnd() * 1.1) * sc, 'rgba(252, 224, 214, 0.44)');
    }

    // Subtle stone crystalline speckles
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 212, 0.08)' : 'rgba(32, 2, 2, 0.14)';
      ctx.beginPath();
      ctx.arc(rnd() * size, rnd() * size, (0.8 + rnd() * 1.6) * sc, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp opaque carved marble edge rim
    ctx.strokeStyle = 'rgba(42, 4, 4, 0.46)';
    ctx.lineWidth = size * 0.038;
    ctx.strokeRect(0, 0, size, size);

    return { c, ctx };
  }

  function drawHeroQuestSkull(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.51);
    const sc = S / 256;
    ctx.scale(sc, sc);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Crisp HeroQuest carved woodcut skull (bold sepia-black ink)
    ctx.fillStyle = '#f4ebd6';
    ctx.strokeStyle = '#170d08';
    ctx.lineWidth = 14.5;

    ctx.beginPath();
    ctx.moveTo(-42, 56);
    ctx.quadraticCurveTo(-46, 41, -51, 32);
    ctx.bezierCurveTo(-81, 23, -87, -12, -78, -40);
    ctx.bezierCurveTo(-69, -82, -35, -97, 0, -97);
    ctx.bezierCurveTo(35, -97, 69, -82, 78, -40);
    ctx.bezierCurveTo(87, -12, 81, 23, 51, 32);
    ctx.quadraticCurveTo(46, 41, 42, 56);
    ctx.quadraticCurveTo(39, 77, 21, 79);
    ctx.lineTo(-21, 79);
    ctx.quadraticCurveTo(-39, 77, -42, 56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Expressive brow / temple contour strokes
    ctx.strokeStyle = '#1b100a';
    ctx.lineWidth = 5.4;
    ctx.beginPath();
    ctx.moveTo(-60, -31); ctx.quadraticCurveTo(-58, -11, -49, 4);
    ctx.moveTo(60, -31); ctx.quadraticCurveTo(58, -11, 49, 4);
    ctx.stroke();

    // Deep dark-sepia oval eye sockets (bold & legible at any distance!)
    const drawEye = (ex, ey, rot) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(rot);
      const eg = ctx.createRadialGradient(-2, -2, 2, 0, 0, 23);
      eg.addColorStop(0, '#3a271c');
      eg.addColorStop(0.55, '#190e09');
      eg.addColorStop(1, '#0e0704');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 23, 18.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#120905';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    };
    drawEye(-30, -1, -0.18);
    drawEye(30, -1, 0.18);

    // Compact dark inverted-heart nasal cavity
    ctx.fillStyle = '#160c07';
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.quadraticCurveTo(12, 29, 10.5, 39);
    ctx.quadraticCurveTo(4.5, 43, 0, 35.5);
    ctx.quadraticCurveTo(-4.5, 43, -10.5, 39);
    ctx.quadraticCurveTo(-12, 29, 0, 15);
    ctx.closePath();
    ctx.fill();

    // Crisp lower-jaw teeth notches
    ctx.strokeStyle = '#160c07';
    ctx.lineWidth = 6.8;
    [-24, -8, 8, 24].forEach(tx => {
      ctx.beginPath();
      ctx.moveTo(tx, 56);
      ctx.lineTo(tx, 77);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawHeroQuestWhiteShield(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = S / 256;
    ctx.scale(sc, sc);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const traceShield = (inset) => {
      const k = 1 - inset;
      ctx.beginPath();
      ctx.moveTo(0, -90 * k);
      ctx.quadraticCurveTo(40 * k, -68 * k, 80 * k, -76 * k);
      ctx.bezierCurveTo(84 * k, 8 * k, 60 * k, 64 * k, 0, 96 * k);
      ctx.bezierCurveTo(-60 * k, 64 * k, -84 * k, 8 * k, -80 * k, -76 * k);
      ctx.quadraticCurveTo(-40 * k, -68 * k, 0, -90 * k);
      ctx.closePath();
    };

    // Bold dark sepia-black outer heater-shield rim
    traceShield(0);
    ctx.fillStyle = '#1a0d0a';
    ctx.fill();

    // Pure solid crisp WHITE shield interior (100% solid white inside — no black half!)
    traceShield(0.115);
    ctx.fillStyle = '#fcfaf4';
    ctx.fill();

    // Delicate inner heraldic double-border outline keeping the entire interior pure solid white
    traceShield(0.215);
    ctx.strokeStyle = '#1b1510';
    ctx.lineWidth = 6.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.restore();
  }

  function drawHeroQuestBlackShield(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = S / 256;
    ctx.scale(sc, sc);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Menacing solid dark-charcoal Zargon Monster Shield with horned crest
    ctx.beginPath();
    ctx.moveTo(0, -90);
    ctx.quadraticCurveTo(40, -72, 78, -77);
    ctx.bezierCurveTo(83, 8, 58, 64, 0, 96);
    ctx.bezierCurveTo(-58, 64, -83, 8, -78, -77);
    ctx.quadraticCurveTo(-40, -72, 0, -90);
    ctx.closePath();
    ctx.fillStyle = '#180d0a';
    ctx.fill();
    ctx.strokeStyle = '#0c0503';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Inner carved ivory double-trim
    ctx.beginPath();
    ctx.moveTo(0, -73);
    ctx.quadraticCurveTo(31, -59, 60, -62);
    ctx.bezierCurveTo(65, 5, 45, 50, 0, 77);
    ctx.bezierCurveTo(-45, 50, -65, 5, -60, -62);
    ctx.quadraticCurveTo(-31, -59, 0, -73);
    ctx.closePath();
    ctx.strokeStyle = '#ebd9b4';
    ctx.lineWidth = 5.5;
    ctx.stroke();

    // Iconic Zargon horned dread-helm emblem carved in bone-ivory
    ctx.strokeStyle = '#f4e6c6';
    ctx.fillStyle = '#f4e6c6';
    ctx.lineWidth = 6.8;
    ctx.beginPath();
    ctx.moveTo(-23, -18); ctx.quadraticCurveTo(-44, -39, -33, -54);
    ctx.moveTo(23, -18); ctx.quadraticCurveTo(44, -39, 33, -54);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-25, -18); ctx.lineTo(25, -18); ctx.lineTo(19, 23); ctx.lineTo(0, 40); ctx.lineTo(-19, 23); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#180d0a';
    ctx.fillRect(-16, -6, 32, 8.5);
    ctx.fillRect(-3.2, -6, 6.4, 35);
    ctx.restore();
  }

  function drawMovementPips(ctx, S, value) {
    const pos = {
      1: [[0.5, 0.5]],
      2: [[0.28, 0.28], [0.72, 0.72]],
      3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
      4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
      5: [[0.27, 0.27], [0.73, 0.27], [0.5, 0.5], [0.27, 0.73], [0.73, 0.73]],
      6: [[0.28, 0.25], [0.72, 0.25], [0.28, 0.5], [0.72, 0.5], [0.28, 0.75], [0.72, 0.75]]
    }[value] || [[0.5, 0.5]];
    const r = S * (value === 1 ? 0.125 : 0.096);
    pos.forEach(([px, py]) => {
      const cx = px * S, cy = py * S;
      // Dark recessed socket rim
      ctx.fillStyle = 'rgba(38, 3, 2, 0.76)';
      ctx.beginPath(); ctx.arc(cx, cy + S * 0.006, r * 1.13, 0, Math.PI * 2); ctx.fill();
      // Cream-gold carved pip
      const g = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.08, cx, cy, r);
      g.addColorStop(0, '#fffdf4');
      g.addColorStop(0.65, '#f6e4bc');
      g.addColorStop(1, '#c9ab74');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  function getFaceTexture(key) {
    if (faceTexCache[key]) return faceTexCache[key];
    const S = 512;
    let out;
    if (key === 'skull' || key === 'white' || key === 'black') {
      const seed = key === 'skull' ? 11 : (key === 'white' ? 23 : 37);
      const { c, ctx } = createIvoryFaceBase(S, seed);
      if (key === 'skull') drawHeroQuestSkull(ctx, S);
      else if (key === 'white') drawHeroQuestWhiteShield(ctx, S);
      else drawHeroQuestBlackShield(ctx, S);
      out = c;
    } else {
      const v = Number(key) || 1;
      const { c, ctx } = createCrimsonFaceBase(S, v * 17);
      drawMovementPips(ctx, S, v);
      out = c;
    }
    faceTexCache[key] = out;
    return out;
  }

  // ==================== 3D CUBE TOPOLOGY & TARGET FACE ORIENTATIONS ====================
  // Cube local faces:
  // 0: +Z (Top), 1: -Z (Bottom), 2: +X (Right), 3: -X (Left), 4: +Y (Front), 5: -Y (Back)
  // Combat Die layout (exact HeroQuest probabilities: 3 Skull, 2 White Shield, 1 Black Shield):
  //   0 (+Z): skull, 1 (-Z): skull, 2 (+X): skull, 3 (-X): white, 4 (+Y): white, 5 (-Y): black
  // Movement d6 layout (opposite faces sum to 7):
  //   0 (+Z): 1, 1 (-Z): 6, 2 (+X): 3, 3 (-X): 4, 4 (+Y): 2, 5 (-Y): 5
  const CUBE_VERTS = [
    [-1, -1,  1], [ 1, -1,  1], [ 1,  1,  1], [-1,  1,  1], // 0..3 (+Z)
    [-1, -1, -1], [ 1, -1, -1], [ 1,  1, -1], [-1,  1, -1]  // 4..7 (-Z)
  ];

  const CUBE_FACES = [
    { idx: 0, normal: [ 0,  0,  1], verts: [0, 1, 2, 3], combat: 'skull', move: 1 },
    { idx: 1, normal: [ 0,  0, -1], verts: [5, 4, 7, 6], combat: 'skull', move: 6 },
    { idx: 2, normal: [ 1,  0,  0], verts: [1, 5, 6, 2], combat: 'skull', move: 3 },
    { idx: 3, normal: [-1,  0,  0], verts: [4, 0, 3, 7], combat: 'white', move: 4 },
    { idx: 4, normal: [ 0,  1,  0], verts: [3, 2, 6, 7], combat: 'white', move: 2 },
    { idx: 5, normal: [ 0, -1,  0], verts: [4, 5, 1, 0], combat: 'black', move: 5 }
  ];

  // Base quaternion rotating each local face normal to world +Z (0, 0, 1)
  const FACE_UP_QUATS = {
    0: [1, 0, 0, 0],                                // +Z -> +Z
    1: qFromAxisAngle(1, 0, 0, Math.PI),            // -Z -> +Z
    2: qFromAxisAngle(0, 1, 0, -Math.PI * 0.5),     // +X -> +Z
    3: qFromAxisAngle(0, 1, 0,  Math.PI * 0.5),     // -X -> +Z
    4: qFromAxisAngle(1, 0, 0,  Math.PI * 0.5),     // +Y -> +Z
    5: qFromAxisAngle(1, 0, 0, -Math.PI * 0.5)      // -Y -> +Z
  };

  function getTargetQuatForFace(kind, faceVal, yawRad) {
    let faceIndex = 0;
    if (kind === 'move') {
      const f = CUBE_FACES.find(cf => cf.move === Number(faceVal));
      faceIndex = f ? f.idx : 0;
    } else {
      const matches = CUBE_FACES.filter(cf => cf.combat === faceVal);
      const chosen = matches[Math.floor(Math.random() * matches.length)] || CUBE_FACES[0];
      faceIndex = chosen.idx;
    }
    const qUp = FACE_UP_QUATS[faceIndex];
    const qYaw = qFromAxisAngle(0, 0, 1, yawRad);
    return qNormalize(qMul(qYaw, qUp));
  }

  // ==================== PERSPECTIVE-SUBDIVIDED TEXTURED QUAD RENDERER ====================
  // Drawing a 2x2 sub-grid of 8 affine triangles per visible face eliminates affine warp cleanly!
  function drawTexturedTriangle(ctx, img, x0, y0, u0, v0, x1, y1, u1, v1, x2, y2, u2, v2) {
    // Expand triangle slightly outward from centroid (~0.45px) to prevent hairline seam gaps
    const cx = (x0 + x1 + x2) / 3;
    const cy = (y0 + y1 + y2) / 3;
    const expand = (x, y) => {
      const dx = x - cx, dy = y - cy;
      const d = Math.hypot(dx, dy) || 1;
      return [x + (dx / d) * 0.45, y + (dy / d) * 0.45];
    };
    const [ex0, ey0] = expand(x0, y0);
    const [ex1, ey1] = expand(x1, y1);
    const [ex2, ey2] = expand(x2, y2);

    const denom = (u0 * (v1 - v2) + u1 * (v2 - v0) + u2 * (v0 - v1));
    if (Math.abs(denom) < 1e-4) return;
    const a = (x0 * (v1 - v2) + x1 * (v2 - v0) + x2 * (v0 - v1)) / denom;
    const b = (y0 * (v1 - v2) + y1 * (v2 - v0) + y2 * (v0 - v1)) / denom;
    const c = (x0 * (u2 - u1) + x1 * (u0 - u2) + x2 * (u1 - u0)) / denom;
    const d = (y0 * (u2 - u1) + y1 * (u0 - u2) + y2 * (u1 - u0)) / denom;
    const e = (x0 * (u1 * v2 - u2 * v1) + x1 * (u2 * v0 - u0 * v2) + x2 * (u0 * v1 - u1 * v0)) / denom;
    const f = (y0 * (u1 * v2 - u2 * v1) + y1 * (u2 * v0 - u0 * v2) + y2 * (u0 * v1 - u1 * v0)) / denom;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ex0, ey0);
    ctx.lineTo(ex1, ey1);
    ctx.lineTo(ex2, ey2);
    ctx.closePath();
    ctx.clip();
    ctx.transform(a, b, c, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  // Andrew's monotone chain 2D convex hull for softly rounded tumbled-die cushion silhouette
  function computeConvexHull2D(pts) {
    const arr = pts.map(p => [p[0], p[1]]).sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
    if (arr.length <= 3) return arr;
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (let i = 0; i < arr.length; i++) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], arr[i]) <= 0) lower.pop();
      lower.push(arr[i]);
    }
    const upper = [];
    for (let i = arr.length - 1; i >= 0; i--) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], arr[i]) <= 0) upper.pop();
      upper.push(arr[i]);
    }
    upper.pop();
    lower.pop();
    return lower.concat(upper);
  }

  function traceRoundedQuad(ctx, p0, p1, p2, p3, cornerFrac) {
    const pts = [p0, p1, p2, p3];
    const t = cornerFrac || 0.17;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const prev = pts[(i + 3) % 4];
      const curr = pts[i];
      const next = pts[(i + 1) % 4];
      const ax = curr[0] + (prev[0] - curr[0]) * t;
      const ay = curr[1] + (prev[1] - curr[1]) * t;
      const bx = curr[0] + (next[0] - curr[0]) * t;
      const by = curr[1] + (next[1] - curr[1]) * t;
      if (i === 0) ctx.moveTo(ax, ay);
      else ctx.lineTo(ax, ay);
      ctx.quadraticCurveTo(curr[0], curr[1], bx, by);
    }
    ctx.closePath();
  }

  function drawSubdividedTexturedQuad(ctx, img, p0, p1, p2, p3, shadeAlpha, isMove) {
    const W = img.width, H = img.height;
    const lerpP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    // 3x3 bilinear grid (18 triangles) edge-to-edge solid faces — crisp HD faces with ZERO translucent inset or gelatine coat!
    const N = 3;
    const g = [];
    for (let r = 0; r <= N; r++) {
      const ty = r / N;
      const left = lerpP(p0, p3, ty);
      const right = lerpP(p1, p2, ty);
      const row = [];
      for (let c = 0; c <= N; c++) {
        const tx = c / N;
        const pt = lerpP(left, right, tx);
        row.push([pt[0], pt[1], tx * W, ty * H]);
      }
      g.push(row);
    }

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const tl = g[r][c], tr = g[r][c + 1], br = g[r + 1][c + 1], bl = g[r + 1][c];
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], tr[0], tr[1], tr[2], tr[3], br[0], br[1], br[2], br[3]);
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], br[0], br[1], br[2], br[3], bl[0], bl[1], bl[2], bl[3]);
      }
    }

    // Pure opaque Lambertian directional shading & crisp solid carved edge seam (ZERO translucent white gelatine sheen!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.lineTo(p3[0], p3[1]);
    ctx.closePath();
    if (shadeAlpha > 0.015) {
      ctx.fillStyle = isMove
        ? `rgba(28, 3, 2, ${Math.min(0.52, shadeAlpha).toFixed(3)})`
        : `rgba(38, 26, 14, ${Math.min(0.44, shadeAlpha).toFixed(3)})`;
      ctx.fill();
    }
    ctx.strokeStyle = isMove ? 'rgba(34, 4, 3, 0.56)' : 'rgba(62, 44, 24, 0.42)';
    ctx.lineWidth = 1.1;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // ==================== SUBTLE WEB AUDIO WOODEN CLACK / FELT THUD ====================
  let sfxCtx = null;
  function playImpactSound(kind, intensity) {
    try {
      if (global.PlayerAudio && global.PlayerAudio.muted) return;
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      const now = sfxCtx.currentTime;
      const vol = Math.max(0.03, Math.min(0.24, intensity * 0.20));

      const osc = sfxCtx.createOscillator();
      const gain = sfxCtx.createGain();
      if (kind === 'wall') {
        // Crisp hollow oak-rim clack!
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340 + Math.random() * 140, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.055);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      } else if (kind === 'die') {
        // High ivory-on-ivory click!
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980 + Math.random() * 340, now);
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.035);
        gain.gain.setValueAtTime(vol * 0.72, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
      } else {
        // Warm damped velvet-felt thud!
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175 + Math.random() * 45, now);
        osc.frequency.exponentialRampToValueAtTime(62, now + 0.055);
        gain.gain.setValueAtTime(vol * 0.65, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      }
      osc.connect(gain);
      gain.connect(sfxCtx.destination);
      osc.start(now);
      osc.stop(now + 0.075);
    } catch (_) {}
  }

  // ==================== 3D DICE TRAY CONTROLLER & PHYSICS ENGINE ====================
  const dock = {
    initialized: false,
    callbacks: null,
    trayExpanded: false,
    logExpanded: false,
    trayEl: null,
    drawerEl: null,
    canvas: null,
    ctx: null,
    bannerEl: null,
    countBadgeEl: null,
    modeTagEl: null,
    logCanvasEl: null,
    logExpandedListEl: null,
    logExpandedScrollEl: null,
    logCountEl: null,
    dice: [],
    particles: [],
    rafId: 0,
    lastMs: 0,
    shakeMag: 0,
    shakeX: 0,
    shakeY: 0,
    rolling: false,
    activeRoll: null,
    lastMode: 'defend',
    lastCount: 2
  };

  function getTrayArenaDims() {
    if (!dock.canvas) return { w: 540, h: 165 };
    const r = dock.canvas.getBoundingClientRect();
    return { w: Math.max(240, r.width || 540), h: Math.max(96, r.height || 165) };
  }

  // Project 3D tray coordinates (x in [-W/2..W/2], y in [-H/2..H/2], z >= 0 height) -> 2D canvas px
  // Tilted 22° tabletop camera matching dice-tray-base.webp's real trapezoidal oak walls!
  function project3D(x, y, z, w, h) {
    const pitch = 0.34; // ~19.5° tilt
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const camDist = Math.max(w, h) * 2.15;
    // Rotate around X by camera pitch
    const yCam = y * cosP - z * sinP;
    const zCam = y * sinP + z * cosP;
    const persp = camDist / Math.max(120, camDist - zCam);
    return [
      w * 0.5 + x * persp + dock.shakeX,
      h * 0.52 + yCam * persp + dock.shakeY,
      persp,
      zCam
    ];
  }

  function spawnEdgeImpactParticles(x, y, z, isWoodWall) {
    const count = isWoodWall ? 9 : 4;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (isWoodWall ? 75 : 38) + Math.random() * 80;
      dock.particles.push({
        x, y, z: Math.max(4, z),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        vz: 40 + Math.random() * 95,
        life: 0,
        maxLife: 0.28 + Math.random() * 0.24,
        size: (isWoodWall ? 2.6 : 1.8) + Math.random() * 1.8,
        color: isWoodWall ? '#f7d89c' : '#c7b594'
      });
    }
  }

  function computeFinalLandingPositions(count, w, h, dieR) {
    // Clean, natural slightly-organic scatter across the middle/right of the felt tray
    const usableW = w * 0.72;
    const cols = Math.min(count, count <= 4 ? count : Math.ceil(count / 2));
    const rows = Math.ceil(count / cols);
    const spacingX = Math.min(dieR * 2.95, usableW / Math.max(1, cols));
    const spacingY = Math.min(dieR * 2.55, (h * 0.62) / Math.max(1, rows));
    const pts = [];
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const rowCols = (r === rows - 1) ? (count - r * cols) : cols;
      const cx = (c - (rowCols - 1) / 2) * spacingX + (Math.random() - 0.5) * dieR * 0.25;
      const cy = (r - (rows - 1) / 2) * spacingY + (Math.random() - 0.5) * dieR * 0.22;
      pts.push([cx, cy]);
    }
    return pts;
  }

  function computeDieRadius(count, w, h) {
    return Math.max(18, Math.min(29, Math.min(w / Math.max(9.0, count * 2.1), h * 0.22)));
  }

  function launch3DRoll(opts) {
    const { mode, count, results, onComplete, headline, detail, isMiss, potionNote } = opts;
    dock.lastMode = mode;
    dock.lastCount = count;
    dock.particles = [];
    dock.rolling = true;
    if (dock.trayEl) dock.trayEl.classList.add('is-rolling-now');
    dock.activeRoll = {
      mode,
      count,
      results,
      onComplete,
      headline,
      detail,
      isMiss,
      potionNote,
      completed: false,
      elapsed: 0
    };

    // Hide previous result banner while dice fly!
    if (dock.bannerEl) {
      dock.bannerEl.classList.remove('is-visible', 'is-miss', 'is-move');
      dock.bannerEl.innerHTML = '';
    }
    updateTrayControlsUI();

    const { w, h } = getTrayArenaDims();
    const dieR = computeDieRadius(count, w, h);
    const kind = mode === 'move' ? 'move' : 'combat';

    // Pre-warm 512px textures cleanly
    if (kind === 'move') {
      for (let v = 1; v <= 6; v++) getFaceTexture(String(v));
    } else {
      getFaceTexture('skull'); getFaceTexture('white'); getFaceTexture('black');
    }

    const halfW = w * 0.44;
    const halfH = h * 0.37;
    const dice = [];
    for (let i = 0; i < count; i++) {
      const targetFace = results[i];
      const finalYaw = (Math.random() - 0.5) * 0.65;
      const targetQ = getTargetQuatForFace(kind, targetFace, finalYaw);

      // Launch from front-left edge angled briskly toward the right/back raised wooden rim!
      const startX = -halfW * (0.86 + Math.random() * 0.14) - i * dieR * 0.45;
      const startY = halfH * (0.28 + ((i % 3) - 1) * 0.26) + (Math.random() - 0.5) * 14;
      const startZ = dieR * (2.2 + Math.random() * 1.4);

      // Aim strongly toward the right/top wooden tray wall so dice slam off the edge dramatically!
      const vx = (w * (1.28 + Math.random() * 0.58));
      const vy = (-h * (0.65 + Math.random() * 0.72)) + (i - (count - 1) * 0.5) * 24;
      const vz = 165 + Math.random() * 155;

      // Energetic 3-axis tumble spin
      const wx = (Math.random() > 0.5 ? 1 : -1) * (11 + Math.random() * 10);
      const wy = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 11);
      const wz = (Math.random() - 0.5) * 14;

      const initQ = qNormalize([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]);
      const isHit = (mode === 'attack' && targetFace === 'skull') ||
                    (mode === 'defend' && targetFace === 'white') ||
                    (mode === 'move');

      dice.push({
        id: i,
        kind,
        faceVal: targetFace,
        isHit,
        r: dieR,
        delay: i * 0.042,
        x: startX,
        y: startY,
        z: startZ,
        vx, vy, vz,
        q: initQ,
        wx, wy, wz,
        targetQ,
        bounces: 0,
        wallHits: 0,
        settling: false,
        settleT: 0,
        settleStartQ: initQ,
        settled: false,
        glowPhase: 0
      });
    }

    dock.dice = dice;
    dock.lastMs = 0;
    startDiceLoop();
  }

  function spawnIdlePreviewDice(mode, faces) {
    if (dock.rolling) return;
    const { w, h } = getTrayArenaDims();
    const list = (Array.isArray(faces) && faces.length) ? faces : ['skull', 'skull'];
    const kind = mode === 'move' ? 'move' : 'combat';
    const dieR = computeDieRadius(list.length, w, h);
    const pts = computeFinalLandingPositions(list.length, w, h, dieR);
    // For 1-3 idle dice, rest neatly on the right side of the felt just like Dice_Tray_Mockup.webp
    const xOffset = list.length <= 3 ? Math.min(w * 0.24, w * 0.43 - dieR * (list.length * 1.15)) : 0;

    dock.dice = list.map((f, i) => {
      const yaw = (i % 2 === 0 ? -0.18 : 0.22) + (Math.random() - 0.5) * 0.10;
      const isHit = (mode === 'attack' && f === 'skull') || (mode === 'defend' && f === 'white') || (mode === 'move');
      return {
        id: i,
        kind,
        faceVal: f,
        isHit,
        r: dieR,
        delay: 0,
        x: Math.max(-w * 0.42 + dieR, Math.min(w * 0.42 - dieR, pts[i][0] + xOffset)),
        y: pts[i][1] + (i % 2 === 0 ? 6 : -8),
        z: dieR,
        vx: 0, vy: 0, vz: 0,
        q: getTargetQuatForFace(kind, f, yaw),
        wx: 0, wy: 0, wz: 0,
        targetQ: getTargetQuatForFace(kind, f, yaw),
        bounces: 3,
        wallHits: 1,
        settling: false,
        settleT: 1,
        settled: true,
        glowPhase: 1
      };
    });
    renderDiceFrame();
  }

  function stepPhysics(dt) {
    const { w, h } = getTrayArenaDims();
    const halfW = w * 0.445;
    const halfH = h * 0.375;
    const gravity = 2350;

    if (dock.activeRoll) dock.activeRoll.elapsed += dt;

    // Decay micro-shake smoothly
    if (dock.shakeMag > 0.05) {
      dock.shakeMag *= Math.pow(0.001, dt);
      dock.shakeX = (Math.random() - 0.5) * 2 * dock.shakeMag;
      dock.shakeY = (Math.random() - 0.5) * 2 * dock.shakeMag;
    } else {
      dock.shakeMag = 0; dock.shakeX = 0; dock.shakeY = 0;
    }

    // Update impact dust particles
    for (let i = dock.particles.length - 1; i >= 0; i--) {
      const p = dock.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) { dock.particles.splice(i, 1); continue; }
      p.vz -= 680 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z = Math.max(1, p.z + p.vz * dt);
      p.vx *= Math.pow(0.18, dt);
      p.vy *= Math.pow(0.18, dt);
    }

    let allSettled = true;
    const activeElapsed = dock.activeRoll ? dock.activeRoll.elapsed : 99;

    for (let i = 0; i < dock.dice.length; i++) {
      const d = dock.dice[i];
      if (d.delay > 0) {
        d.delay = Math.max(0, d.delay - dt);
        allSettled = false;
        continue;
      }

      if (d.settled) {
        d.glowPhase = Math.min(1, d.glowPhase + dt * 2.8);
        continue;
      }
      allSettled = false;

      // Integrate 3D translational physics
      d.vz -= gravity * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;

      // Floor collision (felt pit)
      if (d.z <= d.r) {
        d.z = d.r;
        if (Math.abs(d.vz) > 48) {
          const impact = Math.min(1, Math.abs(d.vz) / 480);
          d.vz = -d.vz * 0.44;
          d.vx *= 0.80;
          d.vy *= 0.80;
          // Rolling torque transfer from felt friction
          d.wx = d.wx * 0.72 + (-d.vy / d.r) * 0.28;
          d.wy = d.wy * 0.72 + (d.vx / d.r) * 0.28;
          d.wz *= 0.76;
          d.bounces++;
          if (impact > 0.22) {
            playImpactSound('felt', impact);
            spawnEdgeImpactParticles(d.x, d.y, 2, false);
          }
        } else {
          d.vz = 0;
          // Felt sliding friction
          const drag = Math.pow(0.055, dt);
          d.vx *= drag;
          d.vy *= drag;
          d.wx *= Math.pow(0.04, dt);
          d.wy *= Math.pow(0.04, dt);
          d.wz *= Math.pow(0.04, dt);
        }
      }

      // Raised Oak Tray Wall Collisions (Right, Left, Back, Front!)
      const minX = -halfW + d.r;
      const maxX = halfW - d.r;
      const minY = -halfH + d.r;
      const maxY = halfH - d.r;
      let hitWall = false;
      let wallImpactSpeed = 0;

      if (d.x > maxX) {
        d.x = maxX;
        wallImpactSpeed = Math.max(wallImpactSpeed, Math.abs(d.vx));
        d.vx = -Math.abs(d.vx) * 0.66;
        d.vy += (Math.random() - 0.5) * 90;
        d.vz = Math.max(d.vz, 45 + Math.random() * 55);
        d.wy -= Math.abs(d.vx) / d.r * 0.45;
        d.wz += (Math.random() - 0.5) * 10;
        hitWall = true;
      } else if (d.x < minX && (d.wallHits > 0 || activeElapsed > 0.16)) {
        d.x = minX;
        wallImpactSpeed = Math.max(wallImpactSpeed, Math.abs(d.vx));
        d.vx = Math.abs(d.vx) * 0.54;
        d.wy += Math.abs(d.vx) / d.r * 0.35;
        hitWall = true;
      }

      if (d.y < minY) {
        d.y = minY;
        wallImpactSpeed = Math.max(wallImpactSpeed, Math.abs(d.vy));
        d.vy = Math.abs(d.vy) * 0.56;
        d.vx *= 0.88;
        d.vz = Math.max(d.vz, 42 + Math.random() * 50);
        d.wx += Math.abs(d.vy) / d.r * 0.45;
        hitWall = true;
      } else if (d.y > maxY) {
        d.y = maxY;
        wallImpactSpeed = Math.max(wallImpactSpeed, Math.abs(d.vy));
        d.vy = -Math.abs(d.vy) * 0.54;
        d.wx -= Math.abs(d.vy) / d.r * 0.35;
        hitWall = true;
      }

      if (hitWall) {
        d.wallHits++;
        const intensity = Math.min(1, wallImpactSpeed / 360);
        if (intensity > 0.14) {
          dock.shakeMag = Math.max(dock.shakeMag, 2.2 * intensity);
          playImpactSound('wall', intensity);
          spawnEdgeImpactParticles(d.x, d.y, d.z, true);
        }
      }

      // Orientation update: free 3D tumble -> smooth guided settle onto authoritative result face!
      const linSpeed = Math.hypot(d.vx, d.vy);
      const readyToSettle = (d.z <= d.r + 1.5 && d.bounces >= 1 && linSpeed < 165 && activeElapsed > 0.48) || activeElapsed > 1.05;

      if (!d.settling) {
        d.q = qIntegrate(d.q, d.wx, d.wy, d.wz, dt);
        if (readyToSettle) {
          d.settling = true;
          d.settleT = 0;
          d.settleStartQ = d.q.slice();
        }
      } else {
        d.settleT = Math.min(1, d.settleT + dt / 0.34);
        // Smooth ease-out with subtle micro-rock settle!
        const ease = 1 - Math.pow(1 - d.settleT, 3);
        const rock = Math.sin(d.settleT * Math.PI * 2.5) * (1 - d.settleT) * 0.08;
        const qBase = qSlerp(d.settleStartQ, d.targetQ, ease);
        d.q = rock !== 0 ? qNormalize(qMul(qFromAxisAngle(1, 0.5, 0, rock), qBase)) : qBase;

        // Damp remaining slide gently during settle
        d.vx *= Math.pow(0.02, dt);
        d.vy *= Math.pow(0.02, dt);
        d.z = d.r;

        if (d.settleT >= 1 && linSpeed < 14) {
          d.q = d.targetQ.slice();
          d.vx = 0; d.vy = 0; d.vz = 0;
          d.settled = true;
          d.glowPhase = 0.01;
        }
      }
    }

    // Pairwise die-to-die elastic 3D collisions (prevents overlapping dice cleanly!)
    for (let i = 0; i < dock.dice.length; i++) {
      const a = dock.dice[i];
      if (a.delay > 0) continue;
      for (let j = i + 1; j < dock.dice.length; j++) {
        const b = dock.dice[j];
        if (b.delay > 0) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const minDist = (a.r + b.r) * 1.18;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 0.001 && dist < minDist) {
          const nx = dx / dist, ny = dy / dist;
          const overlap = (minDist - dist) * 0.52;
          a.x = Math.max(-halfW + a.r, Math.min(halfW - a.r, a.x - nx * overlap));
          a.y = Math.max(-halfH + a.r, Math.min(halfH - a.r, a.y - ny * overlap));
          b.x = Math.max(-halfW + b.r, Math.min(halfW - b.r, b.x + nx * overlap));
          b.y = Math.max(-halfH + b.r, Math.min(halfH - b.r, b.y + ny * overlap));

          const relVn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (relVn < 0) {
            const imp = -relVn * 0.68;
            a.vx -= imp * nx; a.vy -= imp * ny;
            b.vx += imp * nx; b.vy += imp * ny;
            if (Math.abs(relVn) > 55) {
              playImpactSound('die', Math.min(1, Math.abs(relVn) / 320));
            }
          }
        }
      }
    }

    if (allSettled && dock.activeRoll && !dock.activeRoll.completed) {
      dock.activeRoll.completed = true;
      dock.rolling = false;
      if (dock.trayEl) dock.trayEl.classList.remove('is-rolling-now');
      const roll = dock.activeRoll;
      if (dock.bannerEl) {
        const cleanHead = String(roll.headline || '').replace(/^[^\wA-Za-z0-9]+\s*/, '').trim();
        dock.bannerEl.innerHTML = `
          <span class="wiz-d3-res-star" aria-hidden="true">★</span>
          <span class="wiz-d3-res-head">${cleanHead}</span>
          ${roll.detail ? `<span class="wiz-d3-res-sub">${roll.detail}</span>` : ''}
        `;
        dock.bannerEl.classList.toggle('is-miss', Boolean(roll.isMiss));
        dock.bannerEl.classList.toggle('is-move', roll.mode === 'move');
        dock.bannerEl.classList.add('is-visible');
      }
      if (typeof roll.onComplete === 'function') {
        try { roll.onComplete(); } catch (_) {}
      }
    }
  }

  function renderDiceFrame() {
    if (!dock.canvas || !dock.ctx) return;
    const { w, h } = getTrayArenaDims();
    // Always supersample at >= 2x so 512px die icons & cube edges stay razor-sharp even on 1x monitors
    const dpr = Math.min(3, Math.max(2, global.devicePixelRatio || 1));
    const tw = Math.round(w * dpr), th = Math.round(h * dpr);
    if (dock.canvas.width !== tw || dock.canvas.height !== th) {
      dock.canvas.width = tw;
      dock.canvas.height = th;
    }

    const ctx = dock.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, w, h);

    // Sort dice back-to-front by world Y then Z
    const sorted = dock.dice
      .filter(d => d.delay <= 0)
      .slice()
      .sort((a, b) => (a.y - b.y) || (a.z - b.z));

    // Pass 1: Dynamic ground contact & height-aware cast shadows directly on the emerald felt
    sorted.forEach(d => {
      const hAbove = Math.max(0, d.z - d.r);
      const shadowShiftX = 4 + hAbove * 0.22;
      const shadowShiftY = 6 + hAbove * 0.26;
      const [sx, sy, persp] = project3D(d.x + shadowShiftX, d.y + shadowShiftY, 0, w, h);
      const rx = d.r * (1.28 + hAbove * 0.008) * persp;
      const ry = d.r * (1.02 + hAbove * 0.007) * persp;
      const alpha = Math.max(0.18, 0.72 - hAbove * 0.0038);

      const sg = ctx.createRadialGradient(sx, sy, rx * 0.14, sx, sy, rx);
      sg.addColorStop(0, `rgba(2, 8, 4, ${alpha.toFixed(3)})`);
      sg.addColorStop(0.65, `rgba(2, 8, 4, ${(alpha * 0.50).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(2, 8, 4, 0)');
      ctx.save();
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Overhead warm light from upper-left matching mockup dice shading
    const lx = -0.34, ly = -0.40, lz = 0.85;

    // Pass 2: Crisp Tumbled Bone-Ivory 3D HeroQuest Dice (ZERO translucent film overlays!)
    sorted.forEach(d => {
      const [dcx, dcy, dPersp] = project3D(d.x, d.y, d.z, w, h);

      // Winning settle golden glow ring on the felt directly under hit dice
      if (d.settled && d.isHit && d.glowPhase > 0) {
        const [gx, gy, gp] = project3D(d.x, d.y, 1, w, h);
        const gr = d.r * 1.62 * gp;
        const gg = ctx.createRadialGradient(gx, gy, d.r * 0.36 * gp, gx, gy, gr);
        const glowColor = d.kind === 'move' ? '255, 198, 96' : '255, 224, 126';
        gg.addColorStop(0, `rgba(${glowColor}, ${(0.34 * d.glowPhase).toFixed(3)})`);
        gg.addColorStop(1, `rgba(${glowColor}, 0)`);
        ctx.fillStyle = gg;
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
      }

      // Compute all 8 world-space cube vertices at crisp full radius
      const projVerts = CUBE_VERTS.map(v => {
        const rv = qRotateVec(d.q, v[0] * d.r, v[1] * d.r, v[2] * d.r);
        return project3D(d.x + rv[0], d.y + rv[1], d.z + rv[2], w, h);
      });

      // Tight opaque solid backing silhouette (prevents sub-pixel seam leaks with ZERO inflated gelatine rim!)
      const hull = computeConvexHull2D(projVerts);
      if (hull.length >= 3) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(hull[0][0], hull[0][1]);
        for (let hi = 1; hi < hull.length; hi++) ctx.lineTo(hull[hi][0], hull[hi][1]);
        ctx.closePath();
        ctx.lineJoin = 'round';
        ctx.fillStyle = d.kind === 'move' ? '#580a08' : '#b7a17d';
        ctx.strokeStyle = d.kind === 'move' ? 'rgba(26, 3, 2, 0.82)' : 'rgba(38, 26, 14, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Collect visible front-facing cube faces
      const visibleFaces = [];
      for (let fi = 0; fi < CUBE_FACES.length; fi++) {
        const cf = CUBE_FACES[fi];
        const rn = qRotateVec(d.q, cf.normal[0], cf.normal[1], cf.normal[2]);
        const p0 = projVerts[cf.verts[0]];
        const p1 = projVerts[cf.verts[1]];
        const p2 = projVerts[cf.verts[2]];
        const p3 = projVerts[cf.verts[3]];
        const cross = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]);
        if (cross <= 0.5) continue;
        const avgDepth = (p0[3] + p1[3] + p2[3] + p3[3]) * 0.25;
        visibleFaces.push({ cf, rn, pts: [p0, p1, p2, p3], depth: avgDepth });
      }

      visibleFaces.sort((a, b) => a.depth - b.depth);

      // Draw each visible solid carved bone or veined red marble face:
      // Top-facing faces stay 100% crisp & unwashed; angled side faces receive clean opaque 3D depth shading
      visibleFaces.forEach(({ cf, rn, pts }) => {
        const texKey = d.kind === 'move' ? String(cf.move) : cf.combat;
        const img = getFaceTexture(texKey);
        const ndl = Math.max(0, rn[0] * lx + rn[1] * ly + rn[2] * lz);
        const shadeAlpha = rn[2] > 0.86 ? 0 : Math.max(0, (0.90 - ndl) * 0.46);
        drawSubdividedTexturedQuad(ctx, img, pts[0], pts[1], pts[2], pts[3], shadeAlpha, d.kind === 'move');
      });
    });

    // Pass 3: Wood-edge impact dust / spark motes!
    dock.particles.forEach(p => {
      const [px, py, persp] = project3D(p.x, p.y, p.z, w, h);
      const t = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, t * 0.85);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, p.size * persp * (0.4 + 0.6 * t), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function tickDice(nowMs) {
    dock.rafId = 0;
    if (!dock.trayExpanded && !dock.rolling) return;
    const now = typeof nowMs === 'number' ? nowMs : performance.now();
    const dt = dock.lastMs ? Math.min(0.036, Math.max(0.004, (now - dock.lastMs) / 1000)) : 0.016;
    dock.lastMs = now;

    stepPhysics(dt);
    renderDiceFrame();

    const stillMoving = dock.rolling || dock.particles.length > 0 || dock.shakeMag > 0.05 ||
      dock.dice.some(d => !d.settled || d.glowPhase < 1);
    if (stillMoving) {
      dock.rafId = global.requestAnimationFrame(tickDice);
    }
  }

  function startDiceLoop() {
    if (dock.rafId) return;
    dock.rafId = global.requestAnimationFrame(tickDice);
  }

  // ==================== TRAY & HERO LOG EXPAND / COLLAPSE UI ====================
  function updateTrayControlsUI() {
    const cbs = dock.callbacks || {};
    const mode = dock.lastMode || 'defend';
    const count = typeof cbs.getRollCount === 'function' ? cbs.getRollCount(mode) : dock.lastCount;
    if (dock.countBadgeEl) {
      dock.countBadgeEl.textContent = String(count);
    }
  }

  function setTrayExpanded(expanded) {
    if (!dock.trayEl) return;
    const next = Boolean(expanded);
    dock.trayExpanded = next;
    dock.trayEl.classList.toggle('is-tray-expanded', next);
    if (next) {
      updateTrayControlsUI();
      // Render resting 3D dice immediately if not currently mid-roll
      if (!dock.rolling && dock.dice.length === 0) {
        const cbs = dock.callbacks || {};
        const last = typeof cbs.getLastDockDice === 'function' ? cbs.getLastDockDice() : { mode: 'defend', faces: ['skull', 'skull'] };
        requestAnimationFrame(() => spawnIdlePreviewDice(last.mode || 'defend', last.faces));
      } else {
        requestAnimationFrame(() => renderDiceFrame());
      }
      setTimeout(() => renderDiceFrame(), 460);
    }
  }

  function setLogExpanded(expanded) {
    if (!dock.logCanvasEl) return;
    dock.logExpanded = Boolean(expanded);
    if (dock.logExpanded) {
      if (Array.isArray(dock.lastEntries) && dock.lastEntries.length) {
        syncHeroLog(dock.lastEntries);
      } else if (dock.logExpandedListEl && dock.logExpandedListEl.children.length === 0) {
        const collapsedList = document.getElementById('hero-log-list');
        if (collapsedList && collapsedList.children.length > 0) {
          Array.from(collapsedList.children).forEach(li => {
            const clone = li.cloneNode(true);
            clone.classList.add('is-expanded-row');
            dock.logExpandedListEl.appendChild(clone);
          });
        }
      }
    }
    dock.logCanvasEl.classList.toggle('is-log-expanded', dock.logExpanded);
    if (dock.logExpanded && dock.logExpandedScrollEl) {
      requestAnimationFrame(() => {
        // Newest entry is at the very top (reverse chronological order)
        dock.logExpandedScrollEl.scrollTop = 0;
      });
    }
  }

  function syncHeroLog(entries) {
    const arr = Array.isArray(entries) ? entries : [];
    dock.lastEntries = arr.slice();
    // Reverse order: latest action always appears at the very top!
    const reversed = arr.slice().reverse();

    // 1. Collapsed Hero Log: strictly show the 3 latest events (newest on top)
    const collapsedList = document.getElementById('hero-log-list');
    if (collapsedList) {
      collapsedList.innerHTML = '';
      reversed.slice(0, 3).forEach(item => {
        const li = document.createElement('li');
        li.className = 'wiz-log-item';
        const timeStr = String(item.time || '').replace(/</g, '&lt;');
        li.innerHTML = `<span class="wiz-log-time">[${timeStr}]</span><span class="wiz-log-msg">${item.html || ''}</span>`;
        collapsedList.appendChild(li);
      });
    }
    // 2. Sliding 1:1 Replica Hero Log: show ALL events in reverse order (scrollable whenever > 15 actions!)
    if (dock.logExpandedListEl) {
      dock.logExpandedListEl.innerHTML = '';
      reversed.forEach(item => {
        const li = document.createElement('li');
        li.className = 'wiz-log-item is-expanded-row';
        const timeStr = String(item.time || '').replace(/</g, '&lt;');
        li.innerHTML = `<span class="wiz-log-time">[${timeStr}]</span><span class="wiz-log-msg">${item.html || ''}</span>`;
        dock.logExpandedListEl.appendChild(li);
      });
    }
    if (dock.logExpandedScrollEl) {
      dock.logExpandedScrollEl.classList.toggle('has-scroll', reversed.length > 15);
      if (dock.logExpanded) dock.logExpandedScrollEl.scrollTop = 0;
    }
  }

  function mountDomEnhancements() {
    if (dock.initialized) return;
    dock.initialized = true;

    // 1. Mount Unified HD Sliding Walnut & Emerald-Felt Dice Tray (faithful to Dice_Tray_Mockup.webp) + book-style Crimson Close X
    const trayEl = document.querySelector('.wiz-dice-canvas');
    if (trayEl && !trayEl.querySelector('.wiz-dice-drawer')) {
      dock.trayEl = trayEl;
      trayEl.classList.add('has-hd-tray');
      trayEl.setAttribute('title', 'Click Dice Tray to slide up');

      const cueEl = document.createElement('span');
      cueEl.className = 'wiz-d3-retracted-cue';
      cueEl.textContent = '▲ TAP TO OPEN';
      trayEl.appendChild(cueEl);

      const drawer = document.createElement('div');
      drawer.className = 'wiz-dice-drawer';
      drawer.innerHTML = `
        <button type="button" class="wiz-dock-close-x wiz-d3-close-x" id="btn-d3-collapse" title="Close Dice Tray (Esc)" aria-label="Close Dice Tray">
          <img src="assets/wizard/openbook-close-x.webp" alt="Close" />
        </button>
        <div class="wiz-dice-drawer-clip">
          <div class="wiz-dice-tall-stage">
            <img src="assets/wizard/dice-tray-tall.webp?v=2" alt="" class="wiz-dice-tall-art" aria-hidden="true" />
            <div class="wiz-d3-top-rim" id="wiz-d3-top-rim" title="Click to lower Dice Tray"></div>
            <div id="wiz-dice-3d-banner" class="wiz-dice-3d-banner" aria-live="polite"></div>
            <div class="wiz-dice-arena-pit" id="wiz-dice-arena-pit" title="Tap felt to roll">
              <div class="wiz-d3-tap-hint">TAP TO ROLL</div>
              <canvas id="wiz-dice-3d-canvas" class="wiz-dice-3d-canvas"></canvas>
            </div>
            <div class="wiz-d3-btn-dock" id="wiz-d3-btn-dock"></div>
            <div class="wiz-d3-stepper-dock" title="Adjust number of dice">
              <span class="wiz-d3-dice-label">DICE:</span>
              <button type="button" class="wiz-d3-step-btn" id="btn-d3-minus" aria-label="Remove die">−</button>
              <span class="wiz-d3-count" id="wiz-d3-count">2</span>
              <button type="button" class="wiz-d3-step-btn" id="btn-d3-plus" aria-label="Add die">+</button>
            </div>
          </div>
        </div>
      `;
      trayEl.insertBefore(drawer, trayEl.firstChild);

      // Move existing interactive Attack / Defend / Movement dock buttons cleanly into the bottom wooden recess
      // so all hero page event listeners and active-mode highlights stay 100% wired!
      const btnDock = drawer.querySelector('#wiz-d3-btn-dock');
      const btnMap = [
        ['btn-dock-roll-attack', 'ATTACK'],
        ['btn-dock-roll-defend', 'DEFEND'],
        ['btn-dock-roll-move', 'MOVEMENT']
      ];
      btnMap.forEach(([id, label]) => {
        const btn = document.getElementById(id);
        if (btn && btnDock) {
          btn.textContent = label;
          btnDock.appendChild(btn);
        }
      });

      dock.drawerEl = drawer;
      dock.canvas = drawer.querySelector('#wiz-dice-3d-canvas');
      dock.ctx = dock.canvas.getContext('2d');
      dock.bannerEl = drawer.querySelector('#wiz-dice-3d-banner');
      dock.countBadgeEl = drawer.querySelector('#wiz-d3-count');
      updateTrayControlsUI();

      // Capture-phase click handler: when retracted, ANY click on the Dice Tray smoothly slides it UP!
      trayEl.addEventListener('click', (e) => {
        if (!dock.trayExpanded) {
          e.stopPropagation();
          e.preventDefault();
          setTrayExpanded(true);
        }
      }, true);

      drawer.querySelector('#btn-d3-collapse').addEventListener('click', (e) => {
        e.stopPropagation();
        setTrayExpanded(false);
      });

      drawer.querySelector('#wiz-d3-top-rim').addEventListener('click', (e) => {
        if (e.target.closest('#btn-d3-collapse')) return;
        e.stopPropagation();
        setTrayExpanded(!dock.trayExpanded);
      });

      drawer.querySelector('#wiz-dice-arena-pit').addEventListener('click', (e) => {
        e.stopPropagation();
        const cbs = dock.callbacks || {};
        if (typeof cbs.triggerRoll === 'function') {
          cbs.triggerRoll(dock.lastMode || 'defend');
        }
      });

      drawer.querySelector('#btn-d3-minus').addEventListener('click', (e) => {
        e.stopPropagation();
        const cbs = dock.callbacks || {};
        if (typeof cbs.adjustDiceCount === 'function') cbs.adjustDiceCount(dock.lastMode || 'defend', -1);
        updateTrayControlsUI();
      });

      drawer.querySelector('#btn-d3-plus').addEventListener('click', (e) => {
        e.stopPropagation();
        const cbs = dock.callbacks || {};
        if (typeof cbs.adjustDiceCount === 'function') cbs.adjustDiceCount(dock.lastMode || 'defend', 1);
        updateTrayControlsUI();
      });
    }

    // 2. Enhance Hero Log (.wiz-log-canvas) with 1:1 Replica Sliding Carved Walnut & Brass Ledger (hero-log-tall.webp)
    const logEl = document.querySelector('.wiz-log-canvas');
    if (logEl && !logEl.querySelector('.wiz-log-drawer')) {
      dock.logCanvasEl = logEl;
      logEl.setAttribute('role', 'button');
      logEl.setAttribute('tabindex', '0');
      logEl.setAttribute('title', 'Click Hero Log to slide open and view action history');

      const logDrawer = document.createElement('div');
      logDrawer.className = 'wiz-log-drawer';
      logDrawer.innerHTML = `
        <button type="button" class="wiz-dock-close-x wiz-log-close-x" id="btn-log-collapse" title="Close Hero Log (Esc)" aria-label="Close Hero Log">
          <img src="assets/wizard/openbook-close-x.webp" alt="Close" />
        </button>
        <div class="wiz-log-drawer-clip">
          <div class="wiz-log-tall-sheet">
            <img src="assets/wizard/hero-log-tall.webp?v=3" alt="" class="wiz-log-tall-art" aria-hidden="true" />
            <div class="wiz-log-drawer-head" id="wiz-log-drawer-head" title="Click top rail to lower Hero Log"></div>
            <div class="wiz-log-drawer-parchment" id="wiz-log-drawer-scroll">
              <ul id="hero-log-expanded-list" class="wiz-log-expanded-list"></ul>
            </div>
          </div>
        </div>
      `;
      logEl.appendChild(logDrawer);

      dock.logExpandedListEl = logDrawer.querySelector('#hero-log-expanded-list');
      dock.logExpandedScrollEl = logDrawer.querySelector('#wiz-log-drawer-scroll');
      dock.logCountEl = null;

      logEl.addEventListener('click', (e) => {
        if (e.target.closest('#btn-log-collapse') || e.target.closest('#wiz-log-drawer-head')) {
          e.stopPropagation();
          setLogExpanded(false);
          return;
        }
        if (dock.logExpanded && e.target.closest('.wiz-log-drawer-parchment')) {
          e.stopPropagation();
          return;
        }
        e.stopPropagation();
        setLogExpanded(!dock.logExpanded);
      });

      logEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setLogExpanded(!dock.logExpanded);
        }
      });
    }

    // Close raised drawers cleanly when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
      const insideTray = dock.trayEl && (dock.trayEl.contains(e.target) || path.includes(dock.trayEl));
      const insideLog = dock.logCanvasEl && (dock.logCanvasEl.contains(e.target) || path.includes(dock.logCanvasEl));
      if (dock.trayExpanded && !insideTray && !e.target.closest('#btn-roll-attack, #btn-roll-defend, #btn-roll-move')) {
        setTrayExpanded(false);
      }
      if (dock.logExpanded && !insideLog) {
        setLogExpanded(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (dock.trayExpanded) setTrayExpanded(false);
        if (dock.logExpanded) setLogExpanded(false);
      }
    });

    window.addEventListener('resize', () => {
      if (dock.trayExpanded) renderDiceFrame();
    });
  }

  global.HeroDockExperience = {
    configure(callbacks) {
      dock.callbacks = { ...(dock.callbacks || {}), ...(callbacks || {}) };
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountDomEnhancements, { once: true });
      } else {
        mountDomEnhancements();
      }
    },
    syncHeroLog,
    expandAndRoll(opts) {
      mountDomEnhancements();
      const wasExpanded = dock.trayExpanded;
      setTrayExpanded(true);
      // Allow a brief beat if raising from collapsed so canvas measures its full 3x dimensions!
      if (!wasExpanded) {
        setTimeout(() => launch3DRoll(opts), 90);
      } else {
        launch3DRoll(opts);
      }
    },
    toggleTray(force) {
      mountDomEnhancements();
      setTrayExpanded(typeof force === 'boolean' ? force : !dock.trayExpanded);
    },
    toggleLog(force) {
      mountDomEnhancements();
      setLogExpanded(typeof force === 'boolean' ? force : !dock.logExpanded);
    },
    isTrayExpanded() { return dock.trayExpanded; },
    isLogExpanded() { return dock.logExpanded; }
  };
})(window);
