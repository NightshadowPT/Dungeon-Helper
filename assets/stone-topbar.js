/* NightShadow's Dungeon Helper — Shared Stone-Dragon Banner & Layered Tabletop Props
 * Applies consistent iconography (LIVE SYNC, Sound gear, Fullscreen brackets) across all pages
 * and injects traced tabletop props strictly in z-index: 1 on Hero dashboards.
 */
(function () {
  'use strict';

  const ICON_GEAR = '<svg class="hq-stone-svg-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></svg>';
  const ICON_MUTE = '<svg class="hq-stone-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  const ICON_FULLSCREEN = '<svg class="hq-stone-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square" aria-hidden="true"><polyline points="4 9 4 4 9 4"/><polyline points="15 4 20 4 20 9"/><polyline points="20 15 20 20 15 20"/><polyline points="9 20 4 20 4 15"/></svg>';

  window.HQ_STONE_ICONS = {
    gear: ICON_GEAR,
    mute: ICON_MUTE,
    fullscreen: ICON_FULLSCREEN
  };

  function toggleFullscreenDoc() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  function enhanceHeroTablePropsAndTopbar() {
    // 1. Mount traced transparent tabletop props layer strictly in z-index: 1 on Hero Dashboards
    if (document.body && document.body.classList.contains('wiz-refreshed') && !document.querySelector('.hq-table-props')) {
      const layer = document.createElement('div');
      layer.className = 'hq-table-props';
      layer.setAttribute('aria-hidden', 'true');
      layer.innerHTML = `
        <img src="assets/wizard/table-left-parchments.webp?v=1" alt="" class="hq-prop-parchments" />
        <div class="hq-prop-candles-wrap">
          <div class="hq-prop-candles-glow"></div>
          <img src="assets/wizard/table-candles.webp?v=2" alt="" class="hq-prop-candles" />
        </div>
        <img src="assets/wizard/table-edge-book.webp?v=1" alt="" class="hq-prop-edge-book" />
      `;
      const bg = document.querySelector('.dungeon-bg');
      if (bg && bg.parentNode) {
        bg.parentNode.insertBefore(layer, bg.nextSibling);
      } else {
        document.body.insertBefore(layer, document.body.firstChild);
      }
    }

    // 2. Swap Hero topbar art to the new HD Carved Stone Beam + Twin-Dragon Crest
    const topArt = document.querySelector('.wiz-topbar .wiz-topbar-art');
    if (topArt) topArt.src = 'assets/wizard/topbar-stone-beam.webp?v=1';
    const topLogo = document.querySelector('.wiz-topbar .wiz-topbar-logo-hd');
    if (topLogo) topLogo.src = 'assets/wizard/topbar-dragon-crest.webp?v=2';

    // 3. Upgrade Fullscreen button SVG icon across hero pages
    const fsBtn = document.querySelector('.wiz-topbar #btn-fullscreen');
    if (fsBtn) fsBtn.innerHTML = ICON_FULLSCREEN;

    // 4. Upgrade Sound button SVG icon cleanly on initial paint
    const sndBtn = document.querySelector('.wiz-topbar #btn-sound-toggle');
    if (sndBtn && !sndBtn.querySelector('svg')) {
      const muted = sndBtn.dataset.soundState === 'muted' || /muted/i.test(sndBtn.textContent || '');
      sndBtn.innerHTML = `${muted ? ICON_MUTE : ICON_GEAR}<span class="hide-sm">${muted ? 'Muted' : 'Sound'}</span>`;
    }

    // 5. Wire standalone stone topbar fullscreen/sound buttons (index.html, dm.html, player.html)
    const stoneFs = document.getElementById('btn-stone-fullscreen');
    if (stoneFs) {
      stoneFs.addEventListener('click', toggleFullscreenDoc);
    }

    const stoneSound = document.getElementById('btn-stone-sound');
    if (stoneSound && stoneSound.dataset.dmDirectMute !== '1') {
      stoneSound.addEventListener('click', () => {
        // Delegate to DM audio mute if present, or player sound toggle, else toggle local sound pref
        const dmMute = document.getElementById('btn-toggle-audio') || document.getElementById('btn-master-mute');
        const plSound = document.getElementById('btn-sound-toggle');
        if (dmMute && dmMute !== stoneSound) {
          dmMute.click();
          setTimeout(() => {
            const isMuted = /muted/i.test(dmMute.textContent || '');
            stoneSound.innerHTML = `${isMuted ? ICON_MUTE : ICON_GEAR}<span>${isMuted ? 'Muted' : 'Sound'}</span>`;
          }, 30);
        } else if (plSound && plSound !== stoneSound) {
          plSound.click();
        } else {
          const muted = stoneSound.dataset.muted === '1';
          stoneSound.dataset.muted = muted ? '0' : '1';
          stoneSound.innerHTML = `${muted ? ICON_GEAR : ICON_MUTE}<span>${muted ? 'Sound' : 'Muted'}</span>`;
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceHeroTablePropsAndTopbar);
  } else {
    enhanceHeroTablePropsAndTopbar();
  }
})();
