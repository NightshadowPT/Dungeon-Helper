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
  // Warm tumbled antique bone-ivory + bold espresso-brown woodcut ink matching reference mockup,
  // plus deep polished Rosso Levanto red marble Movement d6 with recessed warm-ivory pips.
  // Icons are framed cleanly inside the flat inner face (0.82 scale) so rounded 3D bevels stay seamless!
  const faceTexCache = {};

  function createIvoryFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const sc = size / 256;
    // Creamy sunlit tumbled antique ivory-bone (seamless to edges so 3D rounded bevel has ZERO box seam!)
    const bg = ctx.createRadialGradient(size * 0.44, size * 0.40, size * 0.06, size * 0.5, size * 0.5, size * 0.78);
    bg.addColorStop(0, '#f8f0dc');
    bg.addColorStop(0.58, '#f0e3c6');
    bg.addColorStop(0.88, '#e3d0ab');
    bg.addColorStop(1, '#d6bf95');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Subtle organic bone mottling & warm tumbled patina
    let s = seed * 9301 + 49297;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };

    for (let i = 0; i < 95; i++) {
      const rx = rnd() * size, ry = rnd() * size;
      const rr = (1.6 + rnd() * 5.2) * sc;
      ctx.fillStyle = i % 3 === 0
        ? 'rgba(138, 110, 72, 0.06)'
        : (i % 3 === 1 ? 'rgba(166, 136, 94, 0.045)' : 'rgba(255, 251, 240, 0.075)');
      ctx.beginPath();
      ctx.ellipse(rx, ry, rr * (0.8 + rnd() * 0.6), rr, rnd() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle weathered antique scuffs & delicate hairline corner crack (signature organic detail from reference!)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(128, 98, 62, 0.34)';
    ctx.lineWidth = 1.25 * sc;
    ctx.beginPath();
    if (seed % 2 === 1) {
      // Lower-left antique hairline nick
      ctx.moveTo(size * 0.07, size * 0.64);
      ctx.lineTo(size * 0.16, size * 0.75);
      ctx.lineTo(size * 0.21, size * 0.84);
      ctx.moveTo(size * 0.16, size * 0.75);
      ctx.lineTo(size * 0.23, size * 0.78);
      // Soft upper-right wear arc
      ctx.moveTo(size * 0.84, size * 0.14);
      ctx.quadraticCurveTo(size * 0.87, size * 0.21, size * 0.82, size * 0.26);
    } else {
      // Upper-left delicate scuff + lower-right hairline
      ctx.moveTo(size * 0.15, size * 0.16);
      ctx.quadraticCurveTo(size * 0.21, size * 0.14, size * 0.25, size * 0.19);
      ctx.moveTo(size * 0.88, size * 0.68);
      ctx.lineTo(size * 0.81, size * 0.76);
      ctx.lineTo(size * 0.76, size * 0.82);
    }
    ctx.stroke();

    // Very soft warm aged smudges near corners (authentic tumbled dice wear)
    for (let i = 0; i < 4; i++) {
      const cx = (i % 2 === 0 ? 0.17 : 0.83) * size + (rnd() - 0.5) * 14 * sc;
      const cy = (i < 2 ? 0.17 : 0.83) * size + (rnd() - 0.5) * 14 * sc;
      const rad = (14 + rnd() * 14) * sc;
      const wg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      wg.addColorStop(0, 'rgba(136, 106, 68, 0.14)');
      wg.addColorStop(1, 'rgba(136, 106, 68, 0)');
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
    }

    return { c, ctx };
  }

  function createCrimsonFaceBase(size, seed) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Deep polished RED MARBLE base (Rosso Levanto crimson-oxblood stone — seamless over 3D rounded bevels!)
    const sc = size / 256;
    const bg = ctx.createRadialGradient(size * 0.44, size * 0.38, size * 0.06, size * 0.5, size * 0.5, size * 0.82);
    bg.addColorStop(0, '#c6271f');
    bg.addColorStop(0.52, '#9c1712');
    bg.addColorStop(0.84, '#730d0b');
    bg.addColorStop(1, '#580807');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    let s = seed * 7919 + 104729;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };

    // Cloudy natural marble mineral patches (deep oxblood & warm carnelian pockets)
    for (let i = 0; i < 26; i++) {
      const cx = rnd() * size, cy = rnd() * size;
      const rad = size * (0.10 + rnd() * 0.22);
      const mg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      if (i % 2 === 0) {
        mg.addColorStop(0, 'rgba(54, 4, 4, 0.26)');
        mg.addColorStop(1, 'rgba(54, 4, 4, 0)');
      } else {
        mg.addColorStop(0, 'rgba(218, 66, 52, 0.20)');
        mg.addColorStop(1, 'rgba(218, 66, 52, 0)');
      }
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
    }

    // Authentic flowing RED MARBLE mineral veins (ivory-rose quartz & dark burgundy fissures)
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
      drawVein(sx + 2 * sc, sy + 2 * sc, ang, 10, (2.0 + rnd() * 2.2) * sc, 'rgba(38, 2, 2, 0.42)');
      drawVein(sx, sy, ang, 10, (2.8 + rnd() * 2.0) * sc, 'rgba(228, 126, 114, 0.20)');
      drawVein(sx, sy, ang, 10, (0.85 + rnd() * 1.0) * sc, 'rgba(252, 228, 218, 0.40)');
    }

    // Subtle stone crystalline speckles
    for (let i = 0; i < 55; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 228, 216, 0.08)' : 'rgba(32, 2, 2, 0.13)';
      ctx.beginPath();
      ctx.arc(rnd() * size, rnd() * size, (0.8 + rnd() * 1.5) * sc, 0, Math.PI * 2);
      ctx.fill();
    }

    return { c, ctx };
  }

  function drawHeroQuestSkull(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.51);
    // Framed cleanly inside flat inner face (0.82 scale) so rounded 3D bevel never clips the icon
    const sc = (S / 256) * 0.82;
    ctx.scale(sc, sc);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Exact warm espresso-brown woodcut HeroQuest skull from reference image
    ctx.fillStyle = '#faf3e2';
    ctx.strokeStyle = '#25120a';
    ctx.lineWidth = 14.5;

    ctx.beginPath();
    ctx.moveTo(-40, 56);
    ctx.quadraticCurveTo(-45, 42, -52, 33);
    ctx.bezierCurveTo(-82, 24, -88, -12, -79, -42);
    ctx.bezierCurveTo(-70, -83, -36, -98, 0, -98);
    ctx.bezierCurveTo(36, -98, 70, -83, 79, -42);
    ctx.bezierCurveTo(88, -12, 82, 24, 52, 33);
    ctx.quadraticCurveTo(45, 42, 40, 56);
    ctx.quadraticCurveTo(37, 78, 20, 80);
    ctx.lineTo(-20, 80);
    ctx.quadraticCurveTo(-37, 78, -40, 56);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle inner cranium shadow & temple contour strokes (warm espresso ink)
    ctx.strokeStyle = 'rgba(54, 29, 16, 0.52)';
    ctx.lineWidth = 5.0;
    ctx.beginPath();
    ctx.moveTo(-61, -30); ctx.quadraticCurveTo(-59, -10, -50, 5);
    ctx.moveTo(61, -30); ctx.quadraticCurveTo(59, -10, 50, 5);
    ctx.stroke();

    // Expressive tilted espresso-brown oval eye sockets
    const drawEye = (ex, ey, rot) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(rot);
      const eg = ctx.createRadialGradient(-2, -2, 2, 0, 0, 23);
      eg.addColorStop(0, '#4a2b1a');
      eg.addColorStop(0.52, '#28130a');
      eg.addColorStop(1, '#190a05');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 22.5, 18.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#210f07';
      ctx.lineWidth = 4.2;
      ctx.stroke();
      ctx.restore();
    };
    drawEye(-30, -1, -0.18);
    drawEye(30, -1, 0.18);

    // Compact inverted-heart nasal cavity
    ctx.fillStyle = '#231008';
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.quadraticCurveTo(12, 28, 10.5, 39);
    ctx.quadraticCurveTo(4.5, 43, 0, 35.5);
    ctx.quadraticCurveTo(-4.5, 43, -10.5, 39);
    ctx.quadraticCurveTo(-12, 28, 0, 14);
    ctx.closePath();
    ctx.fill();

    // Crisp vertical jaw teeth notches
    ctx.strokeStyle = '#241109';
    ctx.lineWidth = 6.6;
    [-23, -8, 8, 23].forEach(tx => {
      ctx.beginPath();
      ctx.moveTo(tx, 57);
      ctx.lineTo(tx, 78);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawHeroQuestWhiteShield(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = (S / 256) * 0.82;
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

    // Bold warm espresso-maroon outer heater-shield rim matching reference die ink
    traceShield(0);
    ctx.fillStyle = '#29110d';
    ctx.fill();

    // Crisp cream-white band
    traceShield(0.115);
    ctx.fillStyle = '#fcf8ee';
    ctx.fill();

    // Inner double-border outline keeping the entire shield interior pure solid bright white
    traceShield(0.215);
    ctx.strokeStyle = '#29110d';
    ctx.lineWidth = 7.2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.restore();
  }

  function drawHeroQuestBlackShield(ctx, S) {
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = (S / 256) * 0.82;
    ctx.scale(sc, sc);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Deep espresso-maroon Zargon Monster Shield with horned crest (matching reference die side face!)
    ctx.beginPath();
    ctx.moveTo(0, -90);
    ctx.quadraticCurveTo(40, -72, 78, -77);
    ctx.bezierCurveTo(83, 8, 58, 64, 0, 96);
    ctx.bezierCurveTo(-58, 64, -83, 8, -78, -77);
    ctx.quadraticCurveTo(-40, -72, 0, -90);
    ctx.closePath();
    ctx.fillStyle = '#260f0d';
    ctx.fill();
    ctx.strokeStyle = '#180806';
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
    ctx.strokeStyle = '#f2e4c4';
    ctx.lineWidth = 5.8;
    ctx.stroke();

    // Iconic Zargon horned dread-helm emblem carved in bone-ivory
    ctx.strokeStyle = '#f8ecd0';
    ctx.fillStyle = '#f8ecd0';
    ctx.lineWidth = 6.8;
    ctx.beginPath();
    ctx.moveTo(-23, -18); ctx.quadraticCurveTo(-44, -39, -33, -54);
    ctx.moveTo(23, -18); ctx.quadraticCurveTo(44, -39, 33, -54);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-25, -18); ctx.lineTo(25, -18); ctx.lineTo(19, 23); ctx.lineTo(0, 40); ctx.lineTo(-19, 23); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#260f0d';
    ctx.fillRect(-16, -6, 32, 8.5);
    ctx.fillRect(-3.2, -6, 6.4, 35);
    ctx.restore();
  }

  function drawMovementPips(ctx, S, value) {
    // Framed cleanly inside flat inner face ([0.29..0.71]) so rounded 3D marble bevels stay unobstructed
    const pos = {
      1: [[0.5, 0.5]],
      2: [[0.30, 0.30], [0.70, 0.70]],
      3: [[0.29, 0.29], [0.5, 0.5], [0.71, 0.71]],
      4: [[0.30, 0.30], [0.70, 0.30], [0.30, 0.70], [0.70, 0.70]],
      5: [[0.29, 0.29], [0.71, 0.29], [0.5, 0.5], [0.29, 0.71], [0.71, 0.71]],
      6: [[0.30, 0.27], [0.70, 0.27], [0.30, 0.50], [0.70, 0.50], [0.30, 0.73], [0.70, 0.73]]
    }[value] || [[0.5, 0.5]];
    const r = S * (value === 1 ? 0.112 : 0.086);
    pos.forEach(([px, py]) => {
      const cx = px * S, cy = py * S;
      // Dark carved marble socket shadow
      ctx.fillStyle = 'rgba(38, 3, 2, 0.72)';
      ctx.beginPath(); ctx.arc(cx, cy + S * 0.005, r * 1.12, 0, Math.PI * 2); ctx.fill();
      // Cream-ivory inlaid pip
      const g = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.08, cx, cy, r);
      g.addColorStop(0, '#fffdf5');
      g.addColorStop(0.65, '#f6e7c4');
      g.addColorStop(1, '#d0b480');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  function createColoredStoneFaceBase(size, seed, variant) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const sc = size / 256;

    const bg = ctx.createRadialGradient(size * 0.42, size * 0.36, size * 0.06, size * 0.5, size * 0.5, size * 0.84);
    if (variant === 'black') {
      bg.addColorStop(0, '#3e3a38');
      bg.addColorStop(0.52, '#242120');
      bg.addColorStop(0.84, '#151313');
      bg.addColorStop(1, '#0c0a0a');
    } else {
      bg.addColorStop(0, '#368a54');
      bg.addColorStop(0.52, '#22643a');
      bg.addColorStop(0.84, '#154426');
      bg.addColorStop(1, '#0d2e19');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    let s = seed * 8191 + 7919;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };

    for (let i = 0; i < 28; i++) {
      const cx = rnd() * size, cy = rnd() * size;
      const rad = size * (0.08 + rnd() * 0.18);
      const mg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      if (variant === 'black') {
        mg.addColorStop(0, i % 2 === 0 ? 'rgba(92, 84, 76, 0.18)' : 'rgba(6, 5, 5, 0.34)');
        mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        mg.addColorStop(0, i % 2 === 0 ? 'rgba(98, 198, 134, 0.18)' : 'rgba(6, 28, 14, 0.30)');
        mg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
    }

    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = variant === 'black'
        ? (i % 2 === 0 ? 'rgba(232, 212, 168, 0.08)' : 'rgba(2, 2, 2, 0.20)')
        : (i % 2 === 0 ? 'rgba(218, 246, 224, 0.09)' : 'rgba(5, 24, 12, 0.18)');
      ctx.beginPath();
      ctx.arc(rnd() * size, rnd() * size, (0.9 + rnd() * 1.6) * sc, 0, Math.PI * 2);
      ctx.fill();
    }
    return { c, ctx };
  }

  function drawDarkDieBlackShieldHalo(ctx, S) {
    // Crisp warm-gold outer crest outline so the Black Shield pops unmistakably on Black & Green dice!
    ctx.save();
    ctx.translate(S * 0.5, S * 0.5);
    const sc = (S / 256) * 0.82;
    ctx.scale(sc, sc);
    ctx.beginPath();
    ctx.moveTo(0, -94);
    ctx.quadraticCurveTo(42, -75, 82, -80);
    ctx.bezierCurveTo(87, 10, 61, 67, 0, 100);
    ctx.bezierCurveTo(-61, 67, -87, 10, -82, -80);
    ctx.quadraticCurveTo(-42, -75, 0, -94);
    ctx.closePath();
    ctx.strokeStyle = '#e5c47a';
    ctx.lineWidth = 7.5;
    ctx.stroke();
    ctx.restore();
  }

  const COMBAT_FACE_LAYOUTS = {
    combat:       ['skull', 'skull', 'skull', 'white', 'white', 'black'], // Regular Dice: 3 Skulls, 2 White Shields, 1 Black Shield
    combat_black: ['skull', 'skull', 'skull', 'skull', 'white', 'black'], // Black Dice:   4 Skulls, 1 White Shield,  1 Black Shield
    combat_green: ['skull', 'skull', 'white', 'white', 'white', 'black']  // Green Dice:   2 Skulls, 3 White Shields, 1 Black Shield
  };

  function renderSingleFaceCanvas(kind, faceIdx, size) {
    const cf = CUBE_FACES[faceIdx];
    const seed = (faceIdx + 1) * 19 + (kind === 'move' ? 103 : (kind === 'combat_black' ? 41 : (kind === 'combat_green' ? 67 : 7)));
    if (kind === 'move') {
      const { c, ctx } = createCrimsonFaceBase(size, seed);
      drawMovementPips(ctx, size, cf.move);
      return c;
    }
    const layout = COMBAT_FACE_LAYOUTS[kind] || COMBAT_FACE_LAYOUTS.combat;
    const faceType = layout[faceIdx] || cf.combat;
    const isDark = kind === 'combat_black' || kind === 'combat_green';
    const { c, ctx } = isDark
      ? createColoredStoneFaceBase(size, seed, kind === 'combat_black' ? 'black' : 'green')
      : createIvoryFaceBase(size, seed);
    if (faceType === 'skull') {
      drawHeroQuestSkull(ctx, size);
    } else if (faceType === 'white') {
      drawHeroQuestWhiteShield(ctx, size);
    } else {
      if (isDark) drawDarkDieBlackShieldHalo(ctx, size);
      drawHeroQuestBlackShield(ctx, size);
    }
    return c;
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

  function buildDiceAtlasCanvas(kind) {
    const cacheKey = 'atlas_' + kind;
    if (faceTexCache[cacheKey]) return faceTexCache[cacheKey];
    // 4x2 power-of-two grid of 512x512 HD tiles (2048 x 1024) — enables hardware trilinear mipmaps + anisotropic filtering!
    const tile = 512;
    const atlas = document.createElement('canvas');
    atlas.width = tile * 4;
    atlas.height = tile * 2;
    const actx = atlas.getContext('2d');
    for (let fi = 0; fi < 6; fi++) {
      const col = fi % 4;
      const row = Math.floor(fi / 4);
      const faceCanvas = renderSingleFaceCanvas(kind, fi, tile);
      actx.drawImage(faceCanvas, col * tile, row * tile);
    }
    faceTexCache[cacheKey] = atlas;
    return atlas;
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
      const layout = COMBAT_FACE_LAYOUTS[kind] || COMBAT_FACE_LAYOUTS.combat;
      const matches = [];
      for (let i = 0; i < layout.length; i++) {
        if (layout[i] === faceVal) matches.push(i);
      }
      faceIndex = matches.length ? matches[Math.floor(Math.random() * matches.length)] : 0;
    }
    const qUp = FACE_UP_QUATS[faceIndex];
    const qYaw = qFromAxisAngle(0, 0, 1, yawRad);
    return qNormalize(qMul(qYaw, qUp));
  }

  // ==================== TRUE WEBGL 3D ROUNDED-BEVEL DICE ENGINE ====================
  // Renders plump, smoothly rounded 3D cubes matching the reference image with analytical rounded-corner normals,
  // warm overhead studio lighting, soft grounded felt shadows, and perspective-correct 512px HD face atlases!
  function buildRoundedCubeMesh(seg, bevelR) {
    const N = seg || 12;
    const r = typeof bevelR === 'number' ? bevelR : 0.235;
    const b = 1.0 - r;
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    let vCount = 0;

    // 4x2 power-of-two texture atlas (2048 x 1024) UV inset to eliminate any mipmap tile bleeding
    const padU = 4.0 / 2048.0;
    const padV = 4.0 / 1024.0;
    const tileW = (1.0 / 4.0) - padU * 2;
    const tileH = (1.0 / 2.0) - padV * 2;

    for (let fi = 0; fi < CUBE_FACES.length; fi++) {
      const cf = CUBE_FACES[fi];
      const v0 = CUBE_VERTS[cf.verts[0]];
      const v1 = CUBE_VERTS[cf.verts[1]];
      const v2 = CUBE_VERTS[cf.verts[2]];
      const v3 = CUBE_VERTS[cf.verts[3]];
      const fn = cf.normal;

      const col = fi % 4;
      const row = Math.floor(fi / 4);
      const uOrigin = col / 4.0 + padU;
      const vOrigin = row / 2.0 + padV;
      const baseIndex = vCount;

      for (let iy = 0; iy <= N; iy++) {
        const tv = iy / N;
        for (let ix = 0; ix <= N; ix++) {
          const tu = ix / N;
          const w00 = (1 - tu) * (1 - tv);
          const w10 = tu * (1 - tv);
          const w11 = tu * tv;
          const w01 = (1 - tu) * tv;
          const px = w00 * v0[0] + w10 * v1[0] + w11 * v2[0] + w01 * v3[0];
          const py = w00 * v0[1] + w10 * v1[1] + w11 * v2[1] + w01 * v3[1];
          const pz = w00 * v0[2] + w10 * v1[2] + w11 * v2[2] + w01 * v3[2];

          const cx = Math.max(-b, Math.min(b, px));
          const cy = Math.max(-b, Math.min(b, py));
          const cz = Math.max(-b, Math.min(b, pz));
          const dx = px - cx, dy = py - cy, dz = pz - cz;
          const len = Math.hypot(dx, dy, dz);

          let nx, ny, nz, rx, ry, rz;
          if (len > 1e-6) {
            nx = dx / len; ny = dy / len; nz = dz / len;
            rx = cx + nx * r; ry = cy + ny * r; rz = cz + nz * r;
          } else {
            nx = fn[0]; ny = fn[1]; nz = fn[2];
            rx = px; ry = py; rz = pz;
          }

          positions.push(rx, ry, rz);
          normals.push(nx, ny, nz);
          uvs.push(uOrigin + tu * tileW, vOrigin + tv * tileH);
          vCount++;
        }
      }

      const stride = N + 1;
      for (let iy = 0; iy < N; iy++) {
        for (let ix = 0; ix < N; ix++) {
          const a = baseIndex + iy * stride + ix;
          const bIdx = a + 1;
          const dIdx = a + stride;
          const cIdx = dIdx + 1;
          // CCW front-facing winding in NDC (accounting for canvas Y-down + camera Z-toward-viewer)
          indices.push(a, dIdx, bIdx, bIdx, dIdx, cIdx);
        }
      }
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      uvs: new Float32Array(uvs),
      indices: new Uint16Array(indices),
      count: indices.length
    };
  }

  function createWebGLDiceEngine(canvas) {
    let gl = null;
    try {
      const opts = { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, preserveDrawingBuffer: true };
      gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    } catch (_) {
      gl = null;
    }
    if (!gl) return null;

    function compileShader(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    function linkProgram(vsSrc, fsSrc) {
      const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return null;
      }
      return prog;
    }

    // 1. 3D Rounded-Bevel Die Shader Program
    const dieVS = `
      attribute vec3 aPos;
      attribute vec3 aNormal;
      attribute vec2 aUv;

      uniform vec3 uDiePos;
      uniform vec4 uDieQuat;
      uniform float uDieRadius;
      uniform vec2 uRes;
      uniform vec2 uShake;
      uniform float uCosP;
      uniform float uSinP;
      uniform float uCamDist;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec2 vUv;

      vec3 qRot(vec4 q, vec3 v) {
        vec3 t = 2.0 * cross(q.yzw, v);
        return v + q.x * t + cross(q.yzw, t);
      }

      void main() {
        vec3 wp = uDiePos + qRot(uDieQuat, aPos * uDieRadius);
        vec3 wn = normalize(qRot(uDieQuat, aNormal));
        vWorldPos = wp;
        vWorldNormal = wn;
        vUv = aUv;

        float yCam = wp.y * uCosP - wp.z * uSinP;
        float zCam = wp.y * uSinP + wp.z * uCosP;
        float denom = max(120.0, uCamDist - zCam);
        float persp = uCamDist / denom;

        float sx = uRes.x * 0.5 + wp.x * persp + uShake.x;
        float sy = uRes.y * 0.52 + yCam * persp + uShake.y;

        float ndcX = (sx / uRes.x) * 2.0 - 1.0;
        float ndcY = 1.0 - (sy / uRes.y) * 2.0;
        float ndcZ = clamp(-zCam / (uCamDist * 0.85), -0.98, 0.98);
        float clipW = denom / uCamDist;
        gl_Position = vec4(ndcX * clipW, ndcY * clipW, ndcZ * clipW, clipW);
      }
    `;

    const dieFS = `
      precision highp float;
      uniform sampler2D uAtlas;
      uniform float uDieRadius;
      uniform float uIsMarble;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec2 vUv;

      void main() {
        vec3 N = normalize(vWorldNormal);
        // Camera direction matching pitch 0.34 (+y toward viewer, +z up)
        vec3 V = normalize(vec3(0.0, 0.33, 0.94));
        // Warm overhead upper-left key light matching reference dice photo
        vec3 L1 = normalize(vec3(-0.32, -0.44, 0.84));
        // Subtle warm tabletop fill light
        vec3 L2 = normalize(vec3(0.56, 0.30, 0.44));

        vec3 baseCol = texture2D(uAtlas, vUv).rgb;
        float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));

        // Soft wrapped half-Lambert shading (creamy bone-ivory falloff matching image.png!)
        float ndl1 = dot(N, L1);
        float diff1 = clamp(ndl1 * 0.56 + 0.46, 0.0, 1.0);
        diff1 = pow(diff1, 1.12);
        float diff2 = max(dot(N, L2), 0.0) * 0.15;

        // Subtle warm emerald-felt bounce on lower/side faces
        float feltBounce = clamp(-N.z * 0.45 + 0.24, 0.0, 0.34) * (1.0 - max(N.z, 0.0));

        // Ground ambient occlusion near the felt floor for authentic physical weight
        float heightFrac = clamp(vWorldPos.z / max(1.0, uDieRadius * 1.18), 0.0, 1.0);
        float floorAO = mix(0.70, 1.0, smoothstep(0.0, 0.88, heightFrac));

        // Soft creamy satin highlight strictly along curved bevel ridges (NO plastic/gelatine layer!)
        vec3 H = normalize(L1 + V);
        float specPow = mix(20.0, 34.0, uIsMarble);
        float specAmt = mix(0.13, 0.22, uIsMarble);
        float spec = pow(max(dot(N, H), 0.0), specPow) * specAmt;
        // Keep dark carved woodcut ink matte & recessed
        float inkMask = smoothstep(0.22, 0.62, luma);
        spec *= mix(0.18, 1.0, inkMask);

        vec3 litCol = baseCol * (vec3(1.03, 1.00, 0.95) * diff1 + vec3(0.96, 0.88, 0.74) * diff2);
        litCol += baseCol * vec3(0.08, 0.16, 0.10) * feltBounce;
        litCol *= floorAO;
        litCol += mix(vec3(1.0, 0.98, 0.90), vec3(1.0, 0.90, 0.86), uIsMarble) * spec;

        gl_FragColor = vec4(clamp(litCol, 0.0, 1.0), 1.0);
      }
    `;

    // 2. Soft Grounded Felt Shadow & Impact Spark Shader Program
    const quadVS = `
      attribute vec2 aQuad;
      uniform vec3 uWorldCenter;
      uniform float uScaleX;
      uniform float uScaleY;
      uniform float uRot;
      uniform vec2 uRes;
      uniform vec2 uShake;
      uniform float uCosP;
      uniform float uSinP;
      uniform float uCamDist;

      varying vec2 vLocal;

      void main() {
        vLocal = aQuad;
        float ca = cos(uRot), sa = sin(uRot);
        vec2 lx = vec2(aQuad.x * uScaleX, aQuad.y * uScaleY);
        vec2 rot = vec2(lx.x * ca - lx.y * sa, lx.x * sa + lx.y * ca);
        vec3 wp = vec3(uWorldCenter.x + rot.x, uWorldCenter.y + rot.y, uWorldCenter.z);

        float yCam = wp.y * uCosP - wp.z * uSinP;
        float zCam = wp.y * uSinP + wp.z * uCosP;
        float denom = max(120.0, uCamDist - zCam);
        float persp = uCamDist / denom;

        float sx = uRes.x * 0.5 + wp.x * persp + uShake.x;
        float sy = uRes.y * 0.52 + yCam * persp + uShake.y;

        float ndcX = (sx / uRes.x) * 2.0 - 1.0;
        float ndcY = 1.0 - (sy / uRes.y) * 2.0;
        float ndcZ = clamp(-zCam / (uCamDist * 0.85), -0.98, 0.98);
        float clipW = denom / uCamDist;
        gl_Position = vec4(ndcX * clipW, ndcY * clipW, ndcZ * clipW, clipW);
      }
    `;

    const quadFS = `
      precision highp float;
      uniform vec4 uColor;
      uniform float uMode; // 0 = rounded-box felt shadow, 1 = soft radial circle glow/spark
      varying vec2 vLocal;

      void main() {
        float a = 0.0;
        if (uMode < 0.5) {
          // Soft rounded-square ambient occlusion shadow matching die footprint on felt
          vec2 q = abs(vLocal) - vec2(0.46);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
          a = 1.0 - smoothstep(-0.18, 0.52, d);
          a = pow(a, 1.45);
        } else {
          float r = length(vLocal);
          a = 1.0 - smoothstep(0.15, 1.0, r);
          a = a * a;
        }
        float outA = a * uColor.a;
        gl_FragColor = vec4(uColor.rgb * outA, outA);
      }
    `;

    const dieProg = linkProgram(dieVS, dieFS);
    const quadProg = linkProgram(quadVS, quadFS);
    if (!dieProg || !quadProg) return null;

    // Upload smooth rounded-cube geometry once
    const mesh = buildRoundedCubeMesh(12, 0.235);
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);

    const normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);

    const uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.uvs, gl.STATIC_DRAW);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

    // Upload unit quad buffer for shadows & particles
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Upload 512px HD 6-face atlases with mipmaps + anisotropic filtering
    const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic') ||
                     gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
                     gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    const maxAniso = anisoExt ? Math.min(8, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4) : 1;

    function createAtlasTexture(kind) {
      const srcCanvas = buildDiceAtlasCanvas(kind);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, srcCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      if (anisoExt && maxAniso > 1) {
        gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
      }
      return tex;
    }

    const atlasTextures = {
      combat: createAtlasTexture('combat'),
      move: createAtlasTexture('move')
    };
    function getAtlasTexture(kind) {
      const k = kind || 'combat';
      if (!atlasTextures[k]) {
        atlasTextures[k] = createAtlasTexture(k);
      }
      return atlasTextures[k];
    }

    const dieLoc = {
      aPos: gl.getAttribLocation(dieProg, 'aPos'),
      aNormal: gl.getAttribLocation(dieProg, 'aNormal'),
      aUv: gl.getAttribLocation(dieProg, 'aUv'),
      uDiePos: gl.getUniformLocation(dieProg, 'uDiePos'),
      uDieQuat: gl.getUniformLocation(dieProg, 'uDieQuat'),
      uDieRadius: gl.getUniformLocation(dieProg, 'uDieRadius'),
      uRes: gl.getUniformLocation(dieProg, 'uRes'),
      uShake: gl.getUniformLocation(dieProg, 'uShake'),
      uCosP: gl.getUniformLocation(dieProg, 'uCosP'),
      uSinP: gl.getUniformLocation(dieProg, 'uSinP'),
      uCamDist: gl.getUniformLocation(dieProg, 'uCamDist'),
      uAtlas: gl.getUniformLocation(dieProg, 'uAtlas'),
      uIsMarble: gl.getUniformLocation(dieProg, 'uIsMarble')
    };

    const quadLoc = {
      aQuad: gl.getAttribLocation(quadProg, 'aQuad'),
      uWorldCenter: gl.getUniformLocation(quadProg, 'uWorldCenter'),
      uScaleX: gl.getUniformLocation(quadProg, 'uScaleX'),
      uScaleY: gl.getUniformLocation(quadProg, 'uScaleY'),
      uRot: gl.getUniformLocation(quadProg, 'uRot'),
      uRes: gl.getUniformLocation(quadProg, 'uRes'),
      uShake: gl.getUniformLocation(quadProg, 'uShake'),
      uCosP: gl.getUniformLocation(quadProg, 'uCosP'),
      uSinP: gl.getUniformLocation(quadProg, 'uSinP'),
      uCamDist: gl.getUniformLocation(quadProg, 'uCamDist'),
      uColor: gl.getUniformLocation(quadProg, 'uColor'),
      uMode: gl.getUniformLocation(quadProg, 'uMode')
    };

    return {
      render(w, h, tw, th, diceList, particles, shakeX, shakeY) {
        gl.viewport(0, 0, tw, th);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const pitch = 0.34;
        const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
        const camDist = Math.max(w, h) * 2.15;

        // Pass 1: Soft Grounded Felt Shadows + Contact AO + Subtle Winning Glow
        gl.useProgram(quadProg);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(quadLoc.aQuad);
        gl.vertexAttribPointer(quadLoc.aQuad, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(quadLoc.uRes, w, h);
        gl.uniform2f(quadLoc.uShake, shakeX, shakeY);
        gl.uniform1f(quadLoc.uCosP, cosP);
        gl.uniform1f(quadLoc.uSinP, sinP);
        gl.uniform1f(quadLoc.uCamDist, camDist);

        for (let i = 0; i < diceList.length; i++) {
          const d = diceList[i];
          const hAbove = Math.max(0, d.z - d.r);
          // Estimate horizontal yaw of the die so its cast shadow matches its rotated footprint
          const rxVec = qRotateVec(d.q, 1, 0, 0);
          const yaw = Math.atan2(rxVec[1], rxVec[0]);

          // Soft directional cast shadow on felt (shifted slightly down-right from upper-left key light)
          const shiftX = 3.5 + hAbove * 0.24;
          const shiftY = 6.5 + hAbove * 0.28;
          const spread = 1.48 + hAbove * 0.0085;
          const shAlpha = Math.max(0.16, 0.62 - hAbove * 0.0036);
          gl.uniform3f(quadLoc.uWorldCenter, d.x + shiftX, d.y + shiftY, 0.05);
          gl.uniform1f(quadLoc.uScaleX, d.r * spread);
          gl.uniform1f(quadLoc.uScaleY, d.r * spread * 0.96);
          gl.uniform1f(quadLoc.uRot, yaw);
          gl.uniform4f(quadLoc.uColor, 0.01, 0.04, 0.02, shAlpha);
          gl.uniform1f(quadLoc.uMode, 0.0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

          // Tight grounded ambient-occlusion contact shadow directly under the die base when resting on felt!
          if (hAbove < d.r * 0.85) {
            const aoFade = 1.0 - (hAbove / (d.r * 0.85));
            gl.uniform3f(quadLoc.uWorldCenter, d.x + 1.0, d.y + 1.5, 0.04);
            gl.uniform1f(quadLoc.uScaleX, d.r * 1.18);
            gl.uniform1f(quadLoc.uScaleY, d.r * 1.14);
            gl.uniform1f(quadLoc.uRot, yaw);
            gl.uniform4f(quadLoc.uColor, 0.005, 0.02, 0.01, 0.56 * aoFade);
            gl.uniform1f(quadLoc.uMode, 0.0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }

          // Subtle warm golden aura on felt under winning settled dice
          if (d.settled && d.isHit && d.glowPhase > 0) {
            gl.uniform3f(quadLoc.uWorldCenter, d.x, d.y, 0.08);
            gl.uniform1f(quadLoc.uScaleX, d.r * 1.62);
            gl.uniform1f(quadLoc.uScaleY, d.r * 1.54);
            gl.uniform1f(quadLoc.uRot, 0.0);
            const gAlpha = 0.24 * d.glowPhase;
            gl.uniform4f(quadLoc.uColor, 1.0, d.kind === 'move' ? 0.78 : 0.88, 0.45, gAlpha);
            gl.uniform1f(quadLoc.uMode, 1.0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
        }
        gl.disableVertexAttribArray(quadLoc.aQuad);

        // Pass 2: True 3D Rounded-Bevel Dice with Hardware Depth Buffering & Smooth Lighting
        gl.useProgram(dieProg);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);
        gl.frontFace(gl.CCW);
        gl.disable(gl.BLEND);

        gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
        gl.enableVertexAttribArray(dieLoc.aPos);
        gl.vertexAttribPointer(dieLoc.aPos, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
        gl.enableVertexAttribArray(dieLoc.aNormal);
        gl.vertexAttribPointer(dieLoc.aNormal, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
        gl.enableVertexAttribArray(dieLoc.aUv);
        gl.vertexAttribPointer(dieLoc.aUv, 2, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);

        gl.uniform2f(dieLoc.uRes, w, h);
        gl.uniform2f(dieLoc.uShake, shakeX, shakeY);
        gl.uniform1f(dieLoc.uCosP, cosP);
        gl.uniform1f(dieLoc.uSinP, sinP);
        gl.uniform1f(dieLoc.uCamDist, camDist);
        gl.uniform1i(dieLoc.uAtlas, 0);
        gl.activeTexture(gl.TEXTURE0);

        for (let i = 0; i < diceList.length; i++) {
          const d = diceList[i];
          const isPolished = d.kind !== 'combat';
          gl.bindTexture(gl.TEXTURE_2D, getAtlasTexture(d.kind));
          gl.uniform3f(dieLoc.uDiePos, d.x, d.y, d.z);
          gl.uniform4f(dieLoc.uDieQuat, d.q[0], d.q[1], d.q[2], d.q[3]);
          gl.uniform1f(dieLoc.uDieRadius, d.r);
          gl.uniform1f(dieLoc.uIsMarble, isPolished ? 1.0 : 0.0);
          gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
        }

        gl.disableVertexAttribArray(dieLoc.aPos);
        gl.disableVertexAttribArray(dieLoc.aNormal);
        gl.disableVertexAttribArray(dieLoc.aUv);

        // Pass 3: Wood-wall impact dust / spark motes
        if (particles.length > 0) {
          gl.useProgram(quadProg);
          gl.disable(gl.DEPTH_TEST);
          gl.disable(gl.CULL_FACE);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
          gl.enableVertexAttribArray(quadLoc.aQuad);
          gl.vertexAttribPointer(quadLoc.aQuad, 2, gl.FLOAT, false, 0, 0);
          gl.uniform2f(quadLoc.uRes, w, h);
          gl.uniform2f(quadLoc.uShake, shakeX, shakeY);
          gl.uniform1f(quadLoc.uCosP, cosP);
          gl.uniform1f(quadLoc.uSinP, sinP);
          gl.uniform1f(quadLoc.uCamDist, camDist);
          gl.uniform1f(quadLoc.uRot, 0.0);
          gl.uniform1f(quadLoc.uMode, 1.0);

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const t = Math.max(0, 1 - p.life / p.maxLife);
            const sz = p.size * (0.4 + 0.6 * t);
            const isWood = p.color === '#f7d89c';
            gl.uniform3f(quadLoc.uWorldCenter, p.x, p.y, p.z);
            gl.uniform1f(quadLoc.uScaleX, sz);
            gl.uniform1f(quadLoc.uScaleY, sz);
            gl.uniform4f(quadLoc.uColor, isWood ? 0.97 : 0.78, isWood ? 0.85 : 0.71, isWood ? 0.61 : 0.58, t * 0.82);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
          gl.disableVertexAttribArray(quadLoc.aQuad);
        }
      }
    };
  }

  // ==================== CANVAS2D FALLBACK (SOFTLY ROUNDED BEVEL DICE) ====================
  function drawTexturedTriangle(ctx, img, x0, y0, u0, v0, x1, y1, u1, v1, x2, y2, u2, v2) {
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
    const cx = (p0[0] + p1[0] + p2[0] + p3[0]) * 0.25;
    const cy = (p0[1] + p1[1] + p2[1] + p3[1]) * 0.25;
    const insetPt = (p) => [cx + (p[0] - cx) * 0.94, cy + (p[1] - cy) * 0.94];
    const q0 = insetPt(p0), q1 = insetPt(p1), q2 = insetPt(p2), q3 = insetPt(p3);

    const lerpP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const N = 3;
    const g = [];
    for (let r = 0; r <= N; r++) {
      const ty = r / N;
      const left = lerpP(q0, q3, ty);
      const right = lerpP(q1, q2, ty);
      const row = [];
      for (let c = 0; c <= N; c++) {
        const tx = c / N;
        const pt = lerpP(left, right, tx);
        row.push([pt[0], pt[1], tx * W, ty * H]);
      }
      g.push(row);
    }

    ctx.save();
    traceRoundedQuad(ctx, q0, q1, q2, q3, 0.14);
    ctx.clip();
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const tl = g[r][c], tr = g[r][c + 1], br = g[r + 1][c + 1], bl = g[r + 1][c];
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], tr[0], tr[1], tr[2], tr[3], br[0], br[1], br[2], br[3]);
        drawTexturedTriangle(ctx, img, tl[0], tl[1], tl[2], tl[3], br[0], br[1], br[2], br[3], bl[0], bl[1], bl[2], bl[3]);
      }
    }
    if (shadeAlpha > 0.015) {
      ctx.fillStyle = isMove
        ? `rgba(28, 3, 2, ${Math.min(0.46, shadeAlpha).toFixed(3)})`
        : `rgba(38, 26, 14, ${Math.min(0.40, shadeAlpha).toFixed(3)})`;
      ctx.fillRect(cx - 240, cy - 240, 480, 480);
    }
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
    // Clean, natural slightly-organic scatter across the open felt below the result banner
    const usableW = w * 0.74;
    const cols = Math.min(count, count <= 4 ? count : Math.ceil(count / 2));
    const rows = Math.ceil(count / cols);
    const spacingX = Math.min(dieR * 2.95, usableW / Math.max(1, cols));
    const spacingY = Math.min(dieR * 2.35, (h * 0.42) / Math.max(1, rows));
    const baseYOffset = dock.isInline ? h * 0.05 : h * 0.13;
    const pts = [];
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const rowCols = (r === rows - 1) ? (count - r * cols) : cols;
      const cx = (c - (rowCols - 1) / 2) * spacingX + (Math.random() - 0.5) * dieR * 0.25;
      const cy = baseYOffset + (r - (rows - 1) / 2) * spacingY + (Math.random() - 0.5) * dieR * 0.18;
      pts.push([cx, cy]);
    }
    return pts;
  }

  function computeDieRadius(count, w, h) {
    const countDiv = count <= 3 ? 9.0 : Math.max(9.6, count * 2.25);
    const hFactor = count >= 7 ? 0.118 : (count >= 5 ? 0.132 : (count >= 4 ? 0.155 : 0.18));
    return Math.max(13.5, Math.min(25, Math.min(w / countDiv, h * hFactor)));
  }

  // Exact perspective-safe top/bottom Y bounds so tumbling & settled 3D cubes NEVER clip canvas edges or tuck behind the Hero result scroll banner
  function computeSafeYBounds(r, z, h, halfH) {
    // On Hero Dashboard (!dock.isInline), the result scroll banner occupies the top ~21% of the arena canvas
    const topSafePx = dock.isInline ? 6 : Math.round(h * 0.235) + 5;
    // project3D: py = h * 0.52 + (y * 0.9428 - z * 0.3335) * persp; cube visual radius ~ 1.62 * r
    const projMinY = (-h * 0.52 + topSafePx + 0.37 * z + 1.66 * r) / 0.9428;
    const minY = Math.max(-halfH + r * 1.55, projMinY);
    const projMaxY = (h * 0.48 - 4 + 0.30 * Math.min(z, r * 1.5) - 1.48 * r) / 0.9428;
    const maxY = Math.max(minY + 4, Math.min(halfH + (dock.isInline ? 0 : h * 0.08) - r * 1.05, projMaxY));
    return [minY, maxY];
  }

  function resolveDiceKind(mode, dieStyle) {
    if (mode === 'move') return 'move';
    if (dieStyle === 'black') return 'combat_black';
    if (dieStyle === 'green') return 'combat_green';
    return 'combat';
  }

  function launch3DRoll(opts) {
    const { mode, count, results, onComplete, headline, detail, isMiss, potionNote, dieStyle } = opts;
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

    // Hide previous result banner while dice fly (or show rolling status in inline parchment box)
    if (dock.bannerEl) {
      dock.bannerEl.classList.remove('is-visible', 'is-miss', 'is-move');
      dock.bannerEl.innerHTML = dock.isInline
        ? '<span class="dm-dice-res-rolling">Rolling dice…</span>'
        : '';
    }
    updateTrayControlsUI();

    const { w, h } = getTrayArenaDims();
    const dieR = dock.isInline
      ? Math.max(16, Math.min(25, Math.min(w / Math.max(9.2, count * 2.15), h * 0.19)))
      : computeDieRadius(count, w, h);
    const kind = resolveDiceKind(mode, dieStyle);

    // Pre-warm 512px textures cleanly
    if (kind === 'move') {
      for (let v = 1; v <= 6; v++) getFaceTexture(String(v));
    } else {
      getFaceTexture('skull'); getFaceTexture('white'); getFaceTexture('black');
    }

    const halfW = w * 0.44;
    const halfH = dock.isInline ? h * 0.34 : h * 0.36;
    const dice = [];
    for (let i = 0; i < count; i++) {
      const targetFace = results[i];
      const finalYaw = (Math.random() - 0.5) * 0.65;
      const targetQ = getTargetQuatForFace(kind, targetFace, finalYaw);

      // Launch from front-left edge angled briskly toward the right/back wooden rim with guaranteed top headroom!
      const startX = -halfW * (0.84 + Math.random() * 0.14) - i * dieR * 0.38;
      const startZ = dock.isInline
        ? dieR * (1.45 + Math.random() * 0.65)
        : dieR * (1.55 + Math.random() * 0.72);
      const [safeMinY, safeMaxY] = computeSafeYBounds(dieR, startZ, h, halfH);
      const rawStartY = dock.isInline
        ? halfH * (0.38 + ((i % 3) - 1) * 0.22) + (Math.random() - 0.5) * 10
        : halfH * (0.34 + ((i % 3) - 1) * 0.20) + (Math.random() - 0.5) * 12;
      const startY = Math.max(safeMinY, Math.min(safeMaxY, rawStartY));

      // Aim briskly across the felt without ever shooting above the top canvas edge (even with 8-10 dice!)
      const vx = dock.isInline
        ? (w * (1.12 + Math.random() * 0.46))
        : (w * (1.18 + Math.random() * 0.52));
      const spreadY = Math.max(-42, Math.min(42, (i - (count - 1) * 0.5) * (count > 5 ? 11 : 16)));
      const vy = dock.isInline
        ? (-h * (0.36 + Math.random() * 0.42)) + spreadY
        : (-h * (0.36 + Math.random() * 0.40)) + spreadY;
      const vz = dock.isInline
        ? (105 + Math.random() * 90)
        : (115 + Math.random() * 95);

      // Energetic 3-axis tumble spin
      const wx = (Math.random() > 0.5 ? 1 : -1) * (11 + Math.random() * 10);
      const wy = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 11);
      const wz = (Math.random() - 0.5) * 14;

      const initQ = qNormalize([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]);
      const isHit = (mode === 'attack' && targetFace === 'skull') ||
                    (mode === 'defend' && targetFace === 'white') ||
                    (mode === 'dm_defend' && targetFace === 'black') ||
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

  function spawnIdlePreviewDice(mode, faces, dieStyle) {
    if (dock.rolling) return;
    const { w, h } = getTrayArenaDims();
    const list = (Array.isArray(faces) && faces.length) ? faces : ['skull', 'skull'];
    const kind = resolveDiceKind(mode, dieStyle);
    const dieR = dock.isInline
      ? Math.max(16, Math.min(25, Math.min(w / Math.max(9.2, list.length * 2.15), h * 0.19)))
      : computeDieRadius(list.length, w, h);
    const pts = computeFinalLandingPositions(list.length, w, h, dieR);
    // For wide Hero console trays, rest 1-3 idle dice neatly on the right; for compact inline DM trays, center them cleanly below TAP TO ROLL
    const xOffset = (w / Math.max(1, h) > 1.8 && list.length <= 3)
      ? Math.min(w * 0.24, w * 0.43 - dieR * (list.length * 1.15))
      : 0;
    const yOffset = dock.isInline ? Math.round(h * 0.08) : 0;
    const halfH = dock.isInline ? h * 0.34 : h * 0.36;
    const [safeMinY, safeMaxY] = computeSafeYBounds(dieR, dieR, h, halfH);

    dock.dice = list.map((f, i) => {
      const yaw = (i % 2 === 0 ? -0.18 : 0.22) + (Math.random() - 0.5) * 0.10;
      const isHit = (mode === 'attack' && f === 'skull') ||
                    (mode === 'defend' && f === 'white') ||
                    (mode === 'dm_defend' && f === 'black') ||
                    (mode === 'move');
      const rawY = pts[i][1] + yOffset + (i % 2 === 0 ? 5 : -6);
      return {
        id: i,
        kind,
        faceVal: f,
        isHit,
        r: dieR,
        delay: 0,
        x: Math.max(-w * 0.42 + dieR, Math.min(w * 0.42 - dieR, pts[i][0] + xOffset)),
        y: Math.max(safeMinY, Math.min(safeMaxY, rawY)),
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
    const halfH = dock.isInline ? h * 0.345 : h * 0.365;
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

      // Integrate 3D translational physics with altitude cap so dice never jump out of top camera view
      d.vz -= gravity * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      const maxZ = Math.max(d.r * 2.35, h * 0.34);
      if (d.z > maxZ) {
        d.z = maxZ;
        if (d.vz > 0) d.vz = -d.vz * 0.12;
      }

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

      // Raised Oak Tray Wall Collisions (Right, Left, Back, Front!) with perspective-safe top headroom
      const minX = -halfW + d.r;
      const maxX = halfW - d.r;
      const [minY, maxY] = computeSafeYBounds(d.r, d.z, h, halfH);
      let hitWall = false;
      let wallImpactSpeed = 0;

      if (d.x > maxX) {
        d.x = maxX;
        wallImpactSpeed = Math.max(wallImpactSpeed, Math.abs(d.vx));
        d.vx = -Math.abs(d.vx) * 0.66;
        d.vy += (Math.random() - 0.5) * 90;
        d.vz = Math.min(110, Math.max(d.vz, 30 + Math.random() * 34));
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
        d.vz = Math.min(100, Math.max(d.vz, 26 + Math.random() * 30));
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

    // Pairwise die-to-die elastic 3D collisions (prevents overlapping dice while respecting top/bottom clearance!)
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
          const [minYA, maxYA] = computeSafeYBounds(a.r, a.z, h, halfH);
          const [minYB, maxYB] = computeSafeYBounds(b.r, b.z, h, halfH);
          a.x = Math.max(-halfW + a.r, Math.min(halfW - a.r, a.x - nx * overlap));
          a.y = Math.max(minYA, Math.min(maxYA, a.y - ny * overlap));
          b.x = Math.max(-halfW + b.r, Math.min(halfW - b.r, b.x + nx * overlap));
          b.y = Math.max(minYB, Math.min(maxYB, b.y + ny * overlap));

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
    if (!dock.canvas || (!dock.glEngine && !dock.ctx)) return;
    const { w, h } = getTrayArenaDims();
    // Always supersample at >= 2x so 512px die icons & rounded bevels stay razor-sharp even on 1x monitors
    const dpr = Math.min(3, Math.max(2, global.devicePixelRatio || 1));
    const tw = Math.round(w * dpr), th = Math.round(h * dpr);
    if (dock.canvas.width !== tw || dock.canvas.height !== th) {
      dock.canvas.width = tw;
      dock.canvas.height = th;
    }

    // Sort dice back-to-front by world Y then Z
    const sorted = dock.dice
      .filter(d => d.delay <= 0)
      .slice()
      .sort((a, b) => (a.y - b.y) || (a.z - b.z));

    // Primary path: True WebGL 3D Rounded-Bevel Dice Engine (exact reference look & smooth 60fps rolls!)
    if (dock.glEngine) {
      dock.glEngine.render(w, h, tw, th, sorted, dock.particles, dock.shakeX, dock.shakeY);
      return;
    }

    // Fallback path: Canvas2D Softly Rounded Bevel Dice
    const ctx = dock.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, w, h);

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

    const lx = -0.34, ly = -0.40, lz = 0.85;
    sorted.forEach(d => {
      const [dcx, dcy, dPersp] = project3D(d.x, d.y, d.z, w, h);
      const projVerts = CUBE_VERTS.map(v => {
        const rv = qRotateVec(d.q, v[0] * d.r, v[1] * d.r, v[2] * d.r);
        return project3D(d.x + rv[0], d.y + rv[1], d.z + rv[2], w, h);
      });

      const hull = computeConvexHull2D(projVerts);
      if (hull.length >= 3) {
        const bevelW = Math.max(3.6, d.r * 0.18 * dPersp);
        const hullGrad = ctx.createLinearGradient(
          dcx - d.r * 1.12 * dPersp, dcy - d.r * 1.12 * dPersp,
          dcx + d.r * 1.12 * dPersp, dcy + d.r * 1.12 * dPersp
        );
        if (d.kind === 'move') {
          hullGrad.addColorStop(0, '#ce352b');
          hullGrad.addColorStop(0.55, '#911813');
          hullGrad.addColorStop(1, '#4b0907');
        } else {
          hullGrad.addColorStop(0, '#f8f0dc');
          hullGrad.addColorStop(0.48, '#d9c6a2');
          hullGrad.addColorStop(0.80, '#a6906d');
          hullGrad.addColorStop(1, '#756145');
        }
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(hull[0][0], hull[0][1]);
        for (let hi = 1; hi < hull.length; hi++) ctx.lineTo(hull[hi][0], hull[hi][1]);
        ctx.closePath();
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.fillStyle = hullGrad;
        ctx.strokeStyle = hullGrad;
        ctx.lineWidth = bevelW;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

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
      visibleFaces.forEach(({ cf, rn, pts }) => {
        const texKey = d.kind === 'move' ? String(cf.move) : cf.combat;
        const img = getFaceTexture(texKey);
        const ndl = Math.max(0, rn[0] * lx + rn[1] * ly + rn[2] * lz);
        const shadeAlpha = rn[2] > 0.86 ? 0 : Math.max(0, (0.90 - ndl) * 0.44);
        drawSubdividedTexturedQuad(ctx, img, pts[0], pts[1], pts[2], pts[3], shadeAlpha, d.kind === 'move');
      });
    });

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
    if (dock.logExpandedScrollEl) {
      requestAnimationFrame(() => {
        // Keep newest entry scrolled cleanly to top on both open and retract
        dock.logExpandedScrollEl.scrollTop = 0;
      });
    }
  }

  function syncHeroLog(entries) {
    const arr = Array.isArray(entries) ? entries : [];
    dock.lastEntries = arr.slice();
    // Reverse order: latest action always appears at the very top!
    const reversed = arr.slice().reverse();

    // 1. Legacy collapsed list fallback (kept synced)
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
    // 2. Unified HD Trapezoidal Hero Log: always shows ALL events newest-first (top peek when retracted, full scrollable ledger when extended!)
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
      dock.logExpandedScrollEl.classList.toggle('has-scroll', reversed.length > 10);
      dock.logExpandedScrollEl.scrollTop = 0;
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
      // Prefer true WebGL 3D rounded-bevel dice renderer; gracefully fall back to Canvas2D if WebGL unavailable
      dock.glEngine = createWebGLDiceEngine(dock.canvas);
      dock.ctx = dock.glEngine ? null : dock.canvas.getContext('2d');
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

    // 2. Mount Unified HD Retracting Trapezoidal Hero Log (exact twin of Dice Tray, faithful to Hero_Log_Mockup.webp!)
    const logEl = document.querySelector('.wiz-log-canvas');
    if (logEl && !logEl.querySelector('.wiz-log-drawer')) {
      dock.logCanvasEl = logEl;
      logEl.classList.add('has-hd-log');
      logEl.setAttribute('role', 'button');
      logEl.setAttribute('tabindex', '0');
      logEl.setAttribute('title', 'Click Hero Log to slide up and view full action history');

      const logDrawer = document.createElement('div');
      logDrawer.className = 'wiz-log-drawer';
      logDrawer.innerHTML = `
        <button type="button" class="wiz-dock-close-x wiz-log-close-x" id="btn-log-collapse" title="Close Hero Log (Esc)" aria-label="Close Hero Log">
          <img src="assets/wizard/openbook-close-x.webp" alt="Close" />
        </button>
        <div class="wiz-log-drawer-clip">
          <div class="wiz-log-tall-sheet">
            <img src="assets/wizard/hero-log-tall.webp?v=4" alt="" class="wiz-log-tall-art" aria-hidden="true" />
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

      // Immediately mirror any already-rendered log items so the retracted parchment peek is never blank!
      if (Array.isArray(dock.lastEntries) && dock.lastEntries.length) {
        syncHeroLog(dock.lastEntries);
      } else {
        const legacyList = document.getElementById('hero-log-list');
        if (legacyList && legacyList.children.length > 0) {
          Array.from(legacyList.children).forEach(li => {
            const clone = li.cloneNode(true);
            clone.classList.add('is-expanded-row');
            dock.logExpandedListEl.appendChild(clone);
          });
        }
      }

      // Capture-phase click handler IDENTICAL to Dice Tray: when retracted, ANY click smoothly slides Hero Log UP!
      logEl.addEventListener('click', (e) => {
        if (!dock.logExpanded) {
          e.stopPropagation();
          e.preventDefault();
          setLogExpanded(true);
        }
      }, true);

      logDrawer.querySelector('#btn-log-collapse').addEventListener('click', (e) => {
        e.stopPropagation();
        setLogExpanded(false);
      });

      logDrawer.querySelector('#wiz-log-drawer-head').addEventListener('click', (e) => {
        if (e.target.closest('#btn-log-collapse')) return;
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
    mountInlineTray(opts) {
      if (!opts || !opts.canvasEl) return false;
      dock.initialized = true;
      dock.isInline = true;
      dock.trayExpanded = true;
      dock.trayEl = opts.trayEl || opts.canvasEl.parentElement;
      dock.canvas = opts.canvasEl;
      dock.bannerEl = opts.bannerEl || null;
      dock.countBadgeEl = opts.countBadgeEl || null;
      dock.callbacks = { ...(dock.callbacks || {}), ...(opts.callbacks || {}) };
      if (!dock.glEngine && !dock.ctx) {
        dock.glEngine = createWebGLDiceEngine(dock.canvas);
        dock.ctx = dock.glEngine ? null : dock.canvas.getContext('2d');
      }
      if (!dock._inlineResizeWired) {
        dock._inlineResizeWired = true;
        window.addEventListener('resize', () => {
          if (dock.trayExpanded && dock.canvas && dock.canvas.offsetParent !== null) {
            renderDiceFrame();
          }
        });
      }
      updateTrayControlsUI();
      return true;
    },
    rollInline(opts) {
      if (!dock.canvas) return false;
      dock.trayExpanded = true;
      launch3DRoll(opts);
      return true;
    },
    renderIdleInline(mode, faces, dieStyle) {
      if (!dock.canvas) return false;
      dock.trayExpanded = true;
      if (!dock.rolling) {
        spawnIdlePreviewDice(mode || 'attack', faces || ['skull', 'skull', 'black'], dieStyle || 'regular');
      } else {
        renderDiceFrame();
      }
      return true;
    },
    refreshInline() {
      if (dock.canvas && dock.canvas.offsetParent !== null) {
        renderDiceFrame();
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
