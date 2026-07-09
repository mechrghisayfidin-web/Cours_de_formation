/**
 * مسارك — CSS Background Engine
 * Philosophy: Education as transformation from uncertainty to clarity
 * No icons. No symbols. Only living thought-streams.
 */

(function () {
  'use strict';

  const BG_ID   = 'css-bg-canvas';
  const GL_ID   = 'gl-bg';
  const BTN_ID  = 'btn-bg-toggle';
  const LS_KEY  = 'masarak_bg_mode'; // 'webgl' | 'css'

  /* ── detect preferred mode ── */
  function preferCSS() {
    try {
      if (localStorage.getItem(LS_KEY) === 'css') return true;
      if (localStorage.getItem(LS_KEY) === 'webgl') return false;
    } catch (_) {}
    const cores = navigator.hardwareConcurrency || 4;
    const mem   = navigator.deviceMemory       || 4;
    const mobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);
    return mobile && (cores < 4 || mem < 4);
  }

  /* ── inject CSS background element ── */
  function mountCSS() {
    if (document.getElementById(BG_ID)) return;

    const el = document.createElement('div');
    el.id = BG_ID;
    document.body.insertBefore(el, document.body.firstChild);

    /* inject keyframes + element styles once */
    if (!document.getElementById('css-bg-styles')) {
      const style = document.createElement('style');
      style.id = 'css-bg-styles';
      style.textContent = CSS_BG_STYLES;
      document.head.appendChild(style);
    }

    /* spawn thought-stream particles */
    spawnParticles(el);
  }

  function unmountCSS() {
    const el = document.getElementById(BG_ID);
    if (el) el.remove();
  }

  /* ── WebGL control ── */
  function showWebGL() {
    const gl = document.getElementById(GL_ID);
    if (gl) gl.style.opacity = '0.35';
  }

  function hideWebGL() {
    const gl = document.getElementById(GL_ID);
    if (gl) gl.style.opacity = '0';
  }

  /* ── Particle spawner ── */
  function spawnParticles(container) {
    /* Thought streams — flowing curves */
    const STREAMS = [
      { x: 8,  y: 15, w: 320, curve: 60,  dur: 28, delay: 0,   opacity: 0.07, thick: 1.2 },
      { x: 55, y: 5,  w: 280, curve: -45, dur: 34, delay: 3,   opacity: 0.05, thick: 0.8 },
      { x: 70, y: 40, w: 200, curve: 80,  dur: 22, delay: 7,   opacity: 0.08, thick: 1.5 },
      { x: 20, y: 70, w: 350, curve: -30, dur: 40, delay: 1,   opacity: 0.04, thick: 0.6 },
      { x: 3,  y: 50, w: 180, curve: 50,  dur: 18, delay: 12,  opacity: 0.06, thick: 1.0 },
      { x: 80, y: 80, w: 260, curve: -60, dur: 32, delay: 5,   opacity: 0.05, thick: 0.9 },
    ];

    STREAMS.forEach((s, i) => {
      const el = document.createElement('div');
      el.className = 'tbg-stream';
      el.style.cssText = `
        position:absolute;
        left:${s.x}%;top:${s.y}%;
        width:${s.w}px;height:${Math.abs(s.curve) * 0.6 + 20}px;
        opacity:${s.opacity};
        animation: streamFloat${i % 3} ${s.dur}s ease-in-out ${s.delay}s infinite;
        pointer-events:none;
      `;
      /* SVG path as the stream */
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', `0 0 ${s.w} ${Math.abs(s.curve) + 40}`);
      svg.setAttribute('width', s.w);
      svg.setAttribute('height', Math.abs(s.curve) + 40);
      svg.style.overflow = 'visible';

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const mid  = s.w * 0.5;
      const h    = Math.abs(s.curve) * 0.5 + 20;
      const cy   = s.curve > 0 ? h + s.curve : 20;
      path.setAttribute('d', `M0,${h} Q${mid},${cy} ${s.w},${h}`);
      path.setAttribute('stroke', 'url(#streamGrad)');
      path.setAttribute('stroke-width', s.thick);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');

      /* gradient definition */
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
      const uid  = `sg${i}`;
      grad.id = uid;
      grad.setAttribute('x1', '0%'); grad.setAttribute('x2', '100%');
      const stops = [
        { offset: '0%',   color: '#E8622A', opacity: 0 },
        { offset: '30%',  color: '#D4891A', opacity: 1 },
        { offset: '70%',  color: '#E8622A', opacity: 0.6 },
        { offset: '100%', color: '#F0B84A', opacity: 0 },
      ];
      stops.forEach(s => {
        const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop.setAttribute('offset', s.offset);
        stop.setAttribute('stop-color', s.color);
        stop.setAttribute('stop-opacity', s.opacity);
        grad.appendChild(stop);
      });
      defs.appendChild(grad);
      path.setAttribute('stroke', `url(#${uid})`);
      svg.appendChild(defs);
      svg.appendChild(path);
      el.appendChild(svg);
      container.appendChild(el);
    });

    /* Thought nodes — convergence points */
    const NODES = [
      { x: 22,  y: 30, r: 120, dur: 14, delay: 0  },
      { x: 65,  y: 18, r: 80,  dur: 20, delay: 4  },
      { x: 78,  y: 65, r: 150, dur: 18, delay: 2  },
      { x: 12,  y: 72, r: 90,  dur: 24, delay: 8  },
      { x: 45,  y: 88, r: 60,  dur: 16, delay: 6  },
    ];

    NODES.forEach((n, i) => {
      const el = document.createElement('div');
      el.className = 'tbg-node';
      el.style.cssText = `
        position:absolute;
        left:${n.x}%;top:${n.y}%;
        width:${n.r}px;height:${n.r}px;
        transform:translate(-50%,-50%);
        background: radial-gradient(circle at 40% 35%,
          rgba(232,98,42,0.09) 0%,
          rgba(212,137,26,0.05) 35%,
          transparent 70%);
        border-radius:50%;
        animation: nodePulse ${n.dur}s ease-in-out ${n.delay}s infinite;
        pointer-events:none;
      `;
      container.appendChild(el);
    });

    /* Micro-particles — dust of thought */
    const COUNT = 28;
    for (let i = 0; i < COUNT; i++) {
      const p  = document.createElement('div');
      const x  = Math.random() * 100;
      const y  = Math.random() * 100;
      const s  = 1 + Math.random() * 2.5;
      const op = 0.1 + Math.random() * 0.25;
      const dur = 8 + Math.random() * 18;
      const del = Math.random() * 12;
      const dx = (Math.random() - 0.5) * 60;
      const dy = -(20 + Math.random() * 60);

      p.style.cssText = `
        position:absolute;
        left:${x}%;top:${y}%;
        width:${s}px;height:${s}px;
        background:${Math.random() > 0.5 ? '#E8622A' : '#D4891A'};
        border-radius:50%;
        opacity:0;
        animation: particleDrift ${dur}s ease-in-out ${del}s infinite;
        --dx:${dx}px;--dy:${dy}px;
        pointer-events:none;
        will-change:transform,opacity;
      `;
      container.appendChild(p);
    }

    /* Invisible geometry — golden ratio arcs */
    const ARCS = [
      { cx: 85, cy: 10, r: 180, start: 200, end: 290, dur: 60, op: 0.04 },
      { cx: 10, cy: 90, r: 240, start: 10,  end: 100, dur: 80, op: 0.03 },
      { cx: 50, cy: 50, r: 320, start: 130, end: 220, dur: 50, op: 0.025 },
    ];

    ARCS.forEach((a, i) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.style.cssText = `
        position:absolute;left:0;top:0;
        width:100%;height:100%;
        pointer-events:none;
        opacity:${a.op};
        animation: arcBreath ${a.dur}s ease-in-out ${i * 8}s infinite;
      `;
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');

      const arc = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const r   = a.r / 10; /* normalize to viewBox 100 */
      const s   = toRad(a.start);
      const e   = toRad(a.end);
      const x1  = a.cx / 10 + r * Math.cos(s);
      const y1  = a.cy / 10 + r * Math.sin(s);
      const x2  = a.cx / 10 + r * Math.cos(e);
      const y2  = a.cy / 10 + r * Math.sin(e);
      arc.setAttribute('d', `M${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2}`);
      arc.setAttribute('stroke', '#D4891A');
      arc.setAttribute('stroke-width', '0.06');
      arc.setAttribute('fill', 'none');
      arc.setAttribute('stroke-linecap', 'round');

      svg.appendChild(arc);
      container.appendChild(svg);
    });
  }

  function toRad(deg) { return deg * Math.PI / 180; }

  /* ── CSS Keyframes + base styles ── */
  const CSS_BG_STYLES = `
    #${BG_ID} {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
      background:
        radial-gradient(ellipse 80% 60% at 15% 20%,
          rgba(232,98,42,0.06) 0%, transparent 60%),
        radial-gradient(ellipse 60% 80% at 85% 75%,
          rgba(212,137,26,0.05) 0%, transparent 55%),
        radial-gradient(ellipse 40% 40% at 55% 45%,
          rgba(240,184,74,0.03) 0%, transparent 50%),
        linear-gradient(165deg,
          rgba(13,10,8,1)   0%,
          rgba(20,14,10,1) 40%,
          rgba(13,10,8,1)  100%);
    }

    @keyframes streamFloat0 {
      0%,100% { transform: translateX(0)  translateY(0)   rotate(0deg); }
      33%      { transform: translateX(12px) translateY(-8px) rotate(0.5deg); }
      66%      { transform: translateX(-8px) translateY(5px)  rotate(-0.3deg); }
    }
    @keyframes streamFloat1 {
      0%,100% { transform: translateX(0)   translateY(0)    rotate(0deg); }
      40%      { transform: translateX(-15px) translateY(6px) rotate(-0.4deg); }
      75%      { transform: translateX(8px)  translateY(-4px) rotate(0.2deg); }
    }
    @keyframes streamFloat2 {
      0%,100% { transform: translateX(0)  translateY(0)   rotate(0deg); }
      50%      { transform: translateX(10px) translateY(10px) rotate(0.6deg); }
    }

    @keyframes nodePulse {
      0%,100% { transform: translate(-50%,-50%) scale(1);   opacity: 1; }
      50%      { transform: translate(-50%,-50%) scale(1.18); opacity: 0.7; }
    }

    @keyframes particleDrift {
      0%   { transform: translate(0,0);              opacity: 0; }
      10%  { opacity: 1; }
      80%  { opacity: 0.4; }
      100% { transform: translate(var(--dx),var(--dy)); opacity: 0; }
    }

    @keyframes arcBreath {
      0%,100% { opacity: var(--arc-op, 0.04); }
      50%      { opacity: calc(var(--arc-op, 0.04) * 1.8); }
    }
  `;

  /* ── toggle logic ── */
  let currentMode = preferCSS() ? 'css' : 'webgl';

  function applyMode(mode) {
    const btn   = document.getElementById(BTN_ID);
    const icoGL = btn ? btn.querySelector('.icon-webgl') : null;
    const icoCS = btn ? btn.querySelector('.icon-css')   : null;
    const lbl   = btn ? btn.querySelector('.btn-bg-label') : null;

    if (mode === 'css') {
      hideWebGL();
      mountCSS();
      if (icoGL) icoGL.style.display = 'none';
      if (icoCS) icoCS.style.display = 'inline';
      if (lbl)   lbl.textContent = 'مؤثر';
      try { localStorage.setItem(LS_KEY, 'css'); } catch (_) {}
    } else {
      showWebGL();
      unmountCSS();
      if (icoGL) icoGL.style.display = 'inline';
      if (icoCS) icoCS.style.display = 'none';
      if (lbl)   lbl.textContent = 'خفيف';
      try { localStorage.setItem(LS_KEY, 'webgl'); } catch (_) {}
    }
    currentMode = mode;
  }

  /* ── init ── */
  function init() {
    applyMode(currentMode);

    const btn = document.getElementById(BTN_ID);
    if (btn) {
      btn.addEventListener('click', () => {
        applyMode(currentMode === 'webgl' ? 'css' : 'webgl');
      });
    }

    /* Frame-time watchdog — if WebGL is lagging, auto-switch */
    if (currentMode === 'webgl') {
      let frames = 0;
      let slowFrames = 0;
      let last = performance.now();

      function watchdog(now) {
        const dt = now - last;
        last = now;
        frames++;
        if (dt > 50) slowFrames++; /* > 50ms = <20fps */
        if (frames >= 30) {
          /* after 30 frames: if >40% were slow, auto-switch */
          if (slowFrames / frames > 0.4) {
            applyMode('css');
            return; /* stop watching */
          }
          frames = 0;
          slowFrames = 0;
        }
        if (currentMode === 'webgl') requestAnimationFrame(watchdog);
      }
      requestAnimationFrame(watchdog);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
