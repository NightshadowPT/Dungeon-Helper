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

  // ==================== HEROQUEST 256x256 HAND-INKED DIE FACE TEXTURES ====================
  // Visual match for assets/wizard/die-skull.webp & die-white-shield.webp (aged ivory + woodcut ink)
  // Plus classic crimson hardwood HeroQuest Movement d6 with recessed gold-ivory pips.
  const faceTexCache = {};

  function createIvoryFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Warm antique bone/ivory gradient
    const bg = ctx.createRadialGradient(size * 0.34, size * 0.28, size * 0.08, size * 0.5, size * 0.5, size * 0.78);
    bg.addColorStop(0, '#fcf6e7');
    bg.addColorStop(0.55, '#ece0c5');
    bg.addColorStop(0.86, '#cfb994');
    bg.addColorStop(1, '#a98d66');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Subtle organic bone mottling & age grain
    let s = seed * 9301 + 49297;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = 0; i < 65; i++) {
      const rx = rnd() * size, ry = rnd() * size, rr = 1.5 + rnd() * 5.5;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(128, 98, 62, 0.065)' : 'rgba(255, 252, 240, 0.08)';
      ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill();
    }

    // Subtle hairline ivory crack on one corner (matches die-skull.webp!)
    ctx.strokeStyle = 'rgba(116, 86, 52, 0.26)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(size * 0.88, size * 0.64);
    ctx.lineTo(size * 0.81, size * 0.71);
    ctx.lineTo(size * 0.75, size * 0.70);
    ctx.moveTo(size * 0.81, size * 0.71);
    ctx.lineTo(size * 0.80, size * 0.79);
    ctx.stroke();

    // Chamfered recessed edge bezel
    const pad = size * 0.065;
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.58)';
    ctx.lineWidth = size * 0.032;
    ctx.beginPath();
    ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, size * 0.14);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(66, 46, 24, 0.42)';
    ctx.lineWidth = size * 0.038;
    ctx.strokeRect(0, 0, size, size);

    return { c, ctx };
  }

  function createCrimsonFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const bg = ctx.createRadialGradient(size * 0.34, size * 0.26, size * 0.06, size * 0.5, size * 0.5, size * 0.78);
    bg.addColorStop(0, '#e34136');
    bg.addColorStop(0.5, '#b6201a');
    bg.addColorStop(0.86, '#7d120e');
    bg.addColorStop(1, '#4f0806');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Subtle lacquered woodgrain sheen
    let s = seed * 7919 + 104729;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    ctx.strokeStyle = 'rgba(255, 190, 165, 0.06)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const yy = rnd() * size;
      ctx.beginPath(); ctx.moveTo(0, yy); ctx.bezierCurveTo(size * 0.33, yy - 6, size * 0.66, yy + 6, size, yy); ctx.stroke();
    }

    const pad = size * 0.07;
    ctx.strokeStyle = 'rgba(255, 178, 152, 0.36)';
    ctx.lineWidth = size * 0.028;
    ctx.beginPath();
    ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, size * 0.14);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(38, 4, 3, 0.55)';
    ctx.lineWidth = size * 0.038;
    ctx.strokeRect(0, 0, size, size);

    return { c, ctx };
  }

  function drawHeroQuestSkull(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = S / 256;
    ctx.scale(sc, sc);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Subtle warm ink drop-shadow for engraved look
    ctx.fillStyle = '#f8f0dc';
    ctx.strokeStyle = '#15100b';
    ctx.lineWidth = 11.5;

    // Cranium + cheekbones + jaw silhouette (authentic HeroQuest woodcut skull)
    ctx.beginPath();
    ctx.moveTo(-42, 66);
    ctx.lineTo(-42, 34);
    ctx.bezierCurveTo(-72, 22, -78, -14, -74, -36);
    ctx.bezierCurveTo(-70, -78, -36, -94, 0, -94);
    ctx.bezierCurveTo(36, -94, 70, -78, 74, -36);
    ctx.bezierCurveTo(78, -14, 72, 22, 42, 34);
    ctx.lineTo(42, 66);
    ctx.quadraticCurveTo(42, 82, 26, 82);
    ctx.lineTo(-26, 82);
    ctx.quadraticCurveTo(-42, 82, -42, 66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle brow & temple woodcut hatching lines
    ctx.strokeStyle = '#1d150e';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-54, -42); ctx.quadraticCurveTo(-56, -24, -46, -14);
    ctx.moveTo(54, -42); ctx.quadraticCurveTo(56, -24, 46, -14);
    ctx.stroke();

    // Deep shaded eye sockets
    ctx.fillStyle = '#16110c';
    ctx.beginPath();
    ctx.ellipse(-28, -8, 21, 18, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(28, -8, 21, 18, 0.22, 0, Math.PI * 2);
    ctx.fill();

    // Subtle inner socket graphite highlight
    ctx.fillStyle = 'rgba(105, 92, 74, 0.35)';
    ctx.beginPath(); ctx.ellipse(-24, -12, 7, 5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(24, -12, 7, 5, 0.2, 0, Math.PI * 2); ctx.fill();

    // Inverted heart nasal cavity
    ctx.fillStyle = '#16110c';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(12, 34);
    ctx.quadraticCurveTo(4, 40, 0, 32);
    ctx.quadraticCurveTo(-4, 40, -12, 34);
    ctx.closePath();
    ctx.fill();

    // Carved teeth slits along jaw
    ctx.strokeStyle = '#16110c';
    ctx.lineWidth = 6.5;
    [-24, -8, 8, 24].forEach(tx => {
      ctx.beginPath();
      ctx.moveTo(tx, 52);
      ctx.lineTo(tx, 78);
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
      ctx.moveTo(0, -86 * k);
      ctx.quadraticCurveTo(36 * k, -68 * k, 72 * k, -74 * k);
      ctx.bezierCurveTo(78 * k, 4 * k, 56 * k, 58 * k, 0, 92 * k);
      ctx.bezierCurveTo(-56 * k, 58 * k, -78 * k, 4 * k, -72 * k, -74 * k);
      ctx.quadraticCurveTo(-36 * k, -68 * k, 0, -86 * k);
      ctx.closePath();
    };

    // Outer dark ink frame
    traceShield(0);
    ctx.fillStyle = '#17110c';
    ctx.fill();

    // Crisp ivory inner border ring
    traceShield(0.11);
    ctx.fillStyle = '#f6edd9';
    ctx.fill();

    // Inner heraldic field
    traceShield(0.19);
    ctx.fillStyle = '#17110c';
    ctx.fill();

    traceShield(0.24);
    ctx.save();
    ctx.clip();
    // Left half warm ivory, right half woodcut diagonal hatched dark (matching die-white-shield.webp!)
    ctx.fillStyle = '#f2e5ca';
    ctx.fillRect(-90, -100, 90, 210);
    ctx.fillStyle = '#1b140e';
    ctx.fillRect(0, -100, 90, 210);
    ctx.strokeStyle = 'rgba(235, 220, 190, 0.22)';
    ctx.lineWidth = 3.5;
    for (let d = -120; d < 140; d += 12) {
      ctx.beginPath(); ctx.moveTo(0, d); ctx.lineTo(90, d - 65); ctx.stroke();
    }
    ctx.restore();

    // Crisp center dividing rib
    ctx.strokeStyle = '#17110c';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, 68); ctx.stroke();
    ctx.restore();
  }

  function drawHeroQuestBlackShield(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = S / 256;
    ctx.scale(sc, sc);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Menacing solid-black Zargon Monster Shield with horned crest!
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.quadraticCurveTo(38, -72, 74, -76);
    ctx.bezierCurveTo(80, 6, 56, 62, 0, 94);
    ctx.bezierCurveTo(-56, 62, -80, 6, -74, -76);
    ctx.quadraticCurveTo(-38, -72, 0, -88);
    ctx.closePath();
    ctx.fillStyle = '#15100c';
    ctx.fill();
    ctx.strokeStyle = '#090604';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Inner carved ivory double-trim
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.quadraticCurveTo(30, -58, 58, -61);
    ctx.bezierCurveTo(63, 4, 44, 48, 0, 76);
    ctx.bezierCurveTo(-44, 48, -63, 4, -58, -61);
    ctx.quadraticCurveTo(-30, -58, 0, -72);
    ctx.closePath();
    ctx.strokeStyle = '#e5d4b3';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Iconic Zargon horned dread-helm emblem carved in ivory
    ctx.strokeStyle = '#f3e5c6';
    ctx.fillStyle = '#f3e5c6';
    ctx.lineWidth = 6;
    // Horns
    ctx.beginPath();
    ctx.moveTo(-22, -18); ctx.quadraticCurveTo(-42, -38, -32, -52);
    ctx.moveTo(22, -18); ctx.quadraticCurveTo(42, -38, 32, -52);
    ctx.stroke();
    // Visor crown
    ctx.beginPath();
    ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.lineTo(18, 22); ctx.lineTo(0, 38); ctx.lineTo(-18, 22); ctx.closePath();
    ctx.fill();
    // Dark visor slit
    ctx.fillStyle = '#15100c';
    ctx.fillRect(-15, -6, 30, 8);
    ctx.fillRect(-3, -6, 6, 34);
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
    const r = S * (value === 1 ? 0.125 : 0.095);
    pos.forEach(([px, py]) => {
      const cx = px * S, cy = py * S;
      // Dark recessed socket rim
      ctx.fillStyle = 'rgba(42, 4, 2, 0.72)';
      ctx.beginPath(); ctx.arc(cx, cy + 1.5, r * 1.12, 0, Math.PI * 2); ctx.fill();
      // Cream-gold carved pip
      const g = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.1, cx, cy, r);
      g.addColorStop(0, '#fffdf4');
      g.addColorStop(0.65, '#f6e4bc');
      g.addColorStop(1, '#c9ab74');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  function getFaceTexture(key) {
    if (faceTexCache[key]) return faceTexCache[key];
    const S = 256;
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

  function drawSubdividedTexturedQuad(ctx, img, p0, p1, p2, p3, shadeAlpha, specAlpha) {
    const W = img.width, H = img.height;
    const lerpP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    // 2x2 bilinear grid
    const g = [];
    for (let r = 0; r <= 2; r++) {
      const ty = r * 0.5;
      const left = lerpP(p0, p3, ty);
      const right = lerpP(p1, p2, ty);
      const row = [];
      for (let c = 0; c <= 2; c++) {
        const tx = c * 0.5;
        const pt = lerpP(left, right, tx);
        row.push([pt[0], pt[1], tx * W, ty * H]);
      }
      g.push(row);
    }
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const tl = g[r][c], tr = g[r][c + 1], br = g[r + 1][c + 1], bl = g[r + 1][c];
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], tr[0], tr[1], tr[2], tr[3], br[0], br[1], br[2], br[3]);
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], br[0], br[1], br[2], br[3], bl[0], bl[1], bl[2], bl[3]);
      }
    }

    // Dynamic Lambertian shadow & warm Blinn-Phong specular sheen overlay on the face quad
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.lineTo(p3[0], p3[1]);
    ctx.closePath();
    if (shadeAlpha > 0.01) {
      ctx.fillStyle = `rgba(14, 8, 3, ${Math.min(0.66, shadeAlpha).toFixed(3)})`;
      ctx.fill();
    }
    if (specAlpha > 0.02) {
      ctx.fillStyle = `rgba(255, 246, 222, ${Math.min(0.28, specAlpha).toFixed(3)})`;
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(28, 16, 8, 0.42)';
    ctx.lineWidth = 1.25;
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

  function launch3DRoll(opts) {
    const { mode, count, results, onComplete, headline, detail, isMiss, potionNote } = opts;
    dock.lastMode = mode;
    dock.lastCount = count;
    dock.particles = [];
    dock.rolling = true;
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
    const dieR = Math.max(15, Math.min(25, Math.min(w / Math.max(10.5, count * 2.35), h * 0.165)));
    const kind = mode === 'move' ? 'move' : 'combat';

    // Pre-warm textures cleanly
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
    const list = (Array.isArray(faces) && faces.length) ? faces : ['white', 'white', 'skull'];
    const kind = mode === 'move' ? 'move' : 'combat';
    const dieR = Math.max(16, Math.min(25, Math.min(w / Math.max(10.5, list.length * 2.35), h * 0.165)));
    const pts = computeFinalLandingPositions(list.length, w, h, dieR);

    dock.dice = list.map((f, i) => {
      const yaw = (i % 2 === 0 ? -0.14 : 0.16) + (Math.random() - 0.5) * 0.12;
      const isHit = (mode === 'attack' && f === 'skull') || (mode === 'defend' && f === 'white') || (mode === 'move');
      return {
        id: i,
        kind,
        faceVal: f,
        isHit,
        r: dieR,
        delay: 0,
        x: pts[i][0],
        y: pts[i][1],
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
        d.vx = -Math.abs(d.vx) * 0.56;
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
      const roll = dock.activeRoll;
      if (dock.bannerEl) {
        dock.bannerEl.innerHTML = `
          <span class="wiz-d3-res-head">${roll.headline}</span>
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
    const dpr = Math.min(2.25, global.devicePixelRatio || 1);
    const tw = Math.round(w * dpr), th = Math.round(h * dpr);
    if (dock.canvas.width !== tw || dock.canvas.height !== th) {
      dock.canvas.width = tw;
      dock.canvas.height = th;
    }

    const ctx = dock.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Subtle tabletop overhead candle spotlight on the felt pit
    const spot = ctx.createRadialGradient(w * 0.5, h * 0.44, 12, w * 0.5, h * 0.5, Math.max(w, h) * 0.64);
    spot.addColorStop(0, 'rgba(245, 206, 130, 0.09)');
    spot.addColorStop(0.55, 'rgba(30, 38, 28, 0.04)');
    spot.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, w, h);

    // Sort dice back-to-front by world Y then Z
    const sorted = dock.dice
      .filter(d => d.delay <= 0)
      .slice()
      .sort((a, b) => (a.y - b.y) || (a.z - b.z));

    // Pass 1: Dynamic ground contact & height-aware cast shadows on the felt floor
    sorted.forEach(d => {
      const hAbove = Math.max(0, d.z - d.r);
      const shadowShiftX = 5 + hAbove * 0.24;
      const shadowShiftY = 6 + hAbove * 0.28;
      const [sx, sy, persp] = project3D(d.x + shadowShiftX, d.y + shadowShiftY, 0, w, h);
      const rx = d.r * (1.28 + hAbove * 0.008) * persp;
      const ry = d.r * (1.02 + hAbove * 0.007) * persp;
      const alpha = Math.max(0.16, 0.66 - hAbove * 0.0038);

      const sg = ctx.createRadialGradient(sx, sy, rx * 0.15, sx, sy, rx);
      sg.addColorStop(0, `rgba(4, 3, 2, ${alpha.toFixed(3)})`);
      sg.addColorStop(0.65, `rgba(4, 3, 2, ${(alpha * 0.52).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(4, 3, 2, 0)');
      ctx.save();
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Light direction (overhead warm tavern chandelier from upper-left)
    const lx = -0.34, ly = -0.42, lz = 0.84;
    const vx = 0, vy = 0.33, vz = 0.94; // camera view vector

    // Pass 2: True 3D Beveled Textured Cubes!
    sorted.forEach(d => {
      // Winning settle golden glow ring on the felt directly under hit dice
      if (d.settled && d.isHit && d.glowPhase > 0) {
        const [gx, gy, gp] = project3D(d.x, d.y, 1, w, h);
        const gr = d.r * 1.65 * gp;
        const gg = ctx.createRadialGradient(gx, gy, d.r * 0.4 * gp, gx, gy, gr);
        const glowColor = d.kind === 'move' ? '255, 198, 96' : '255, 222, 118';
        gg.addColorStop(0, `rgba(${glowColor}, ${(0.40 * d.glowPhase).toFixed(3)})`);
        gg.addColorStop(1, `rgba(${glowColor}, 0)`);
        ctx.fillStyle = gg;
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
      }

      // Compute all 8 world-space cube vertices
      const projVerts = CUBE_VERTS.map(v => {
        const rv = qRotateVec(d.q, v[0] * d.r, v[1] * d.r, v[2] * d.r);
        return project3D(d.x + rv[0], d.y + rv[1], d.z + rv[2], w, h);
      });

      // Collect visible front-facing cube faces
      const visibleFaces = [];
      for (let fi = 0; fi < CUBE_FACES.length; fi++) {
        const cf = CUBE_FACES[fi];
        const rn = qRotateVec(d.q, cf.normal[0], cf.normal[1], cf.normal[2]);
        const p0 = projVerts[cf.verts[0]];
        const p1 = projVerts[cf.verts[1]];
        const p2 = projVerts[cf.verts[2]];
        const p3 = projVerts[cf.verts[3]];
        // Screen-space 2D winding check (robust exact perspective backface culling!)
        const cross = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]);
        if (cross <= 0.5) continue;
        const avgDepth = (p0[3] + p1[3] + p2[3] + p3[3]) * 0.25;
        visibleFaces.push({ cf, rn, pts: [p0, p1, p2, p3], depth: avgDepth });
      }

      visibleFaces.sort((a, b) => a.depth - b.depth);

      // Draw each visible textured face with Lambert diffuse + Blinn-Phong specular lighting
      visibleFaces.forEach(({ cf, rn, pts }) => {
        const texKey = d.kind === 'move' ? String(cf.move) : cf.combat;
        const img = getFaceTexture(texKey);
        const ndl = Math.max(0, rn[0] * lx + rn[1] * ly + rn[2] * lz);
        const shadeAlpha = Math.max(0, (1 - ndl) * 0.62);
        // Half-vector specular
        const hx = lx + vx, hy = ly + vy, hz = lz + vz;
        const hl = Math.hypot(hx, hy, hz) || 1;
        const ndh = Math.max(0, (rn[0] * hx + rn[1] * hy + rn[2] * hz) / hl);
        const specAlpha = Math.pow(ndh, 14) * 0.34;
        drawSubdividedTexturedQuad(ctx, img, pts[0], pts[1], pts[2], pts[3], shadeAlpha, specAlpha);
      });

      // Subtle golden rim highlight on settled hit dice (muted darken on non-hit combat dice)
      if (d.settled && !d.isHit && d.kind === 'combat' && d.glowPhase > 0) {
        visibleFaces.forEach(({ pts }) => {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          ctx.lineTo(pts[1][0], pts[1][1]);
          ctx.lineTo(pts[2][0], pts[2][1]);
          ctx.lineTo(pts[3][0], pts[3][1]);
          ctx.closePath();
          ctx.fillStyle = `rgba(12, 8, 5, ${(0.24 * d.glowPhase).toFixed(3)})`;
          ctx.fill();
          ctx.restore();
        });
      }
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
      dock.countBadgeEl.textContent = `${count} ${count === 1 ? 'Die' : 'Dice'}`;
    }
    if (dock.modeTagEl) {
      dock.modeTagEl.textContent = mode === 'attack' ? '⚔️ ATTACK' : (mode === 'defend' ? '🛡️ DEFEND' : '🥾 MOVEMENT');
      dock.modeTagEl.className = 'wiz-d3-mode-tag mode-' + mode;
    }
  }

  function setTrayExpanded(expanded) {
    if (!dock.trayEl) return;
    const next = Boolean(expanded);
    dock.trayExpanded = next;
    dock.trayEl.classList.toggle('is-tray-expanded', next);
    if (next) {
      updateTrayControlsUI();
      // Render resting 3D dice if not currently mid-roll
      if (!dock.rolling && dock.dice.length === 0) {
        const cbs = dock.callbacks || {};
        const last = typeof cbs.getLastDockDice === 'function' ? cbs.getLastDockDice() : { mode: 'defend', faces: ['white', 'white', 'skull'] };
        setTimeout(() => spawnIdlePreviewDice(last.mode || 'defend', last.faces), 40);
      } else {
        setTimeout(() => renderDiceFrame(), 50);
      }
      setTimeout(() => renderDiceFrame(), 440);
    }
  }

  function setLogExpanded(expanded) {
    if (!dock.logCanvasEl) return;
    dock.logExpanded = Boolean(expanded);
    dock.logCanvasEl.classList.toggle('is-log-expanded', dock.logExpanded);
    if (dock.logExpanded && dock.logExpandedScrollEl) {
      requestAnimationFrame(() => {
        dock.logExpandedScrollEl.scrollTop = dock.logExpandedScrollEl.scrollHeight;
      });
    }
  }

  function syncHeroLog(entries) {
    const arr = Array.isArray(entries) ? entries : [];
    // 1. Collapsed Hero Log: strictly show ONLY the last 3 events cleanly aligned!
    const collapsedList = document.getElementById('hero-log-list');
    if (collapsedList) {
      collapsedList.innerHTML = '';
      arr.slice(-3).forEach(item => {
        const li = document.createElement('li');
        li.className = 'wiz-log-item';
        const timeStr = String(item.time || '').replace(/</g, '&lt;');
        li.innerHTML = `<span class="wiz-log-time">[${timeStr}]</span><span class="wiz-log-msg">${item.html || ''}</span>`;
        collapsedList.appendChild(li);
      });
    }
    // 2. Raised Parchment Drawer: reveal the last 15 lines!
    const last15 = arr.slice(-15);
    if (dock.logExpandedListEl) {
      dock.logExpandedListEl.innerHTML = '';
      last15.forEach(item => {
        const li = document.createElement('li');
        li.className = 'wiz-log-item is-expanded-row';
        const timeStr = String(item.time || '').replace(/</g, '&lt;');
        li.innerHTML = `<span class="wiz-log-time">[${timeStr}]</span><span class="wiz-log-msg">${item.html || ''}</span>`;
        dock.logExpandedListEl.appendChild(li);
      });
    }
    if (dock.logCountEl) {
      dock.logCountEl.textContent = `${last15.length} / 15`;
    }
    if (dock.logExpanded && dock.logExpandedScrollEl) {
      dock.logExpandedScrollEl.scrollTop = dock.logExpandedScrollEl.scrollHeight;
    }
  }

  function mountDomEnhancements() {
    if (dock.initialized) return;
    dock.initialized = true;

    // 1. Enhance Dice Tray (.wiz-dice-canvas) with 3x Rising Wooden Arena & 3D Canvas
    const trayEl = document.querySelector('.wiz-dice-canvas');
    if (trayEl && !trayEl.querySelector('.wiz-dice-drawer')) {
      dock.trayEl = trayEl;
      trayEl.setAttribute('title', 'Click Dice Tray to expand 3D rolling arena');

      const drawer = document.createElement('div');
      drawer.className = 'wiz-dice-drawer';
      drawer.innerHTML = `
        <div class="wiz-d3-top-rim" id="wiz-d3-top-rim">
          <div class="wiz-d3-plaque">DICE TRAY</div>
          <div class="wiz-d3-top-right">
            <span class="wiz-d3-mode-tag mode-defend" id="wiz-d3-mode-tag">🛡️ DEFEND</span>
            <div class="wiz-d3-stepper" title="Adjust number of dice">
              <button type="button" class="wiz-d3-step-btn" id="btn-d3-minus" aria-label="Remove die">−</button>
              <span class="wiz-d3-count" id="wiz-d3-count">2 Dice</span>
              <button type="button" class="wiz-d3-step-btn" id="btn-d3-plus" aria-label="Add die">+</button>
            </div>
            <button type="button" class="wiz-d3-close-btn" id="btn-d3-collapse" title="Lower Dice Tray">▼</button>
          </div>
        </div>
        <div class="wiz-dice-arena-pit" id="wiz-dice-arena-pit" title="Click felt to roll again">
          <canvas id="wiz-dice-3d-canvas" class="wiz-dice-3d-canvas"></canvas>
          <div id="wiz-dice-3d-banner" class="wiz-dice-3d-banner"></div>
          <div class="wiz-d3-tap-hint">Tap tray to roll</div>
        </div>
        <div class="wiz-d3-bottom-dock-spacer" aria-hidden="true"></div>
      `;
      trayEl.insertBefore(drawer, trayEl.firstChild);

      dock.drawerEl = drawer;
      dock.canvas = drawer.querySelector('#wiz-dice-3d-canvas');
      dock.ctx = dock.canvas.getContext('2d');
      dock.bannerEl = drawer.querySelector('#wiz-dice-3d-banner');
      dock.countBadgeEl = drawer.querySelector('#wiz-d3-count');
      dock.modeTagEl = drawer.querySelector('#wiz-d3-mode-tag');

      // Clicking the collapsed Dice Tray raises it 3x! Clicking the top bar collapses it.
      trayEl.addEventListener('click', (e) => {
        if (e.target.closest('.wiz-roll-btn') || e.target.closest('.wiz-d3-stepper') || e.target.closest('#btn-d3-collapse')) {
          return;
        }
        if (!dock.trayExpanded) {
          setTrayExpanded(true);
        }
      });

      drawer.querySelector('#btn-d3-collapse').addEventListener('click', (e) => {
        e.stopPropagation();
        setTrayExpanded(false);
      });

      drawer.querySelector('#wiz-d3-top-rim').addEventListener('click', (e) => {
        if (e.target.closest('.wiz-d3-stepper') || e.target.closest('#btn-d3-collapse')) return;
        e.stopPropagation();
        setTrayExpanded(false);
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

    // 2. Enhance Hero Log (.wiz-log-canvas) with Click-to-Raise 15-Line Parchment Scroll
    const logEl = document.querySelector('.wiz-log-canvas');
    if (logEl && !logEl.querySelector('.wiz-log-drawer')) {
      dock.logCanvasEl = logEl;
      logEl.setAttribute('role', 'button');
      logEl.setAttribute('tabindex', '0');
      logEl.setAttribute('title', 'Click Hero Log to raise parchment and view last 15 events');

      const cue = document.createElement('span');
      cue.className = 'wiz-log-expand-cue';
      cue.innerHTML = '▲ LOG (15)';
      logEl.appendChild(cue);

      const logDrawer = document.createElement('div');
      logDrawer.className = 'wiz-log-drawer';
      logDrawer.innerHTML = `
        <div class="wiz-log-drawer-head" id="wiz-log-drawer-head">
          <span class="wiz-log-drawer-title">HERO LOG — LAST 15 EVENTS</span>
          <span class="wiz-log-drawer-meta">
            <span id="wiz-log-drawer-count" class="wiz-log-drawer-count">0 / 15</span>
            <button type="button" class="wiz-log-drawer-close" id="btn-log-collapse" aria-label="Lower Hero Log">▼</button>
          </span>
        </div>
        <div class="wiz-log-drawer-parchment" id="wiz-log-drawer-scroll">
          <ul id="hero-log-expanded-list" class="wiz-log-expanded-list"></ul>
        </div>
      `;
      logEl.appendChild(logDrawer);

      dock.logExpandedListEl = logDrawer.querySelector('#hero-log-expanded-list');
      dock.logExpandedScrollEl = logDrawer.querySelector('#wiz-log-drawer-scroll');
      dock.logCountEl = logDrawer.querySelector('#wiz-log-drawer-count');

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
      if (dock.trayExpanded && dock.trayEl && !dock.trayEl.contains(e.target) && !e.target.closest('#btn-roll-attack, #btn-roll-defend, #btn-roll-move')) {
        setTrayExpanded(false);
      }
      if (dock.logExpanded && dock.logCanvasEl && !dock.logCanvasEl.contains(e.target)) {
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
