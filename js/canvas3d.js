/* ==========================================================================
   INTER SUPER APP — Lightweight Native 3D Canvas Engines
   1. Super App Undulating Molten-Orange 3D Metallic Ribbon Wave
   2. Seven IA Twinkling Helical Starlight Particles (Magenta / Orange / Gold)
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});
  const Canvas3D = (Kelvi.Canvas3D = {});

  function createRoundedRectPoints(w, h, r, segments) {
    const pts = [];
    const hw = w / 2;
    const hh = h / 2;
    const corners = [
      { cx: hw - r, cy: -hh + r, a0: -Math.PI / 2, a1: 0 },
      { cx: hw - r, cy: hh - r, a0: 0, a1: Math.PI / 2 },
      { cx: -hw + r, cy: hh - r, a0: Math.PI / 2, a1: Math.PI },
      { cx: -hw + r, cy: -hh + r, a0: Math.PI, a1: Math.PI * 1.5 }
    ];
    for (let c = 0; c < corners.length; c++) {
      const cn = corners[c];
      for (let i = 0; i <= segments; i++) {
        const a = cn.a0 + ((cn.a1 - cn.a0) * i) / segments;
        pts.push([cn.cx + Math.cos(a) * r, cn.cy + Math.sin(a) * r]);
      }
    }
    return pts;
  }

  /**
   * 3D Projected Undulating Anodized Orange-Copper Metallic Ribbon Wave
   */
  function initRibbonTrail(state) {
    const canvas = document.getElementById('ribbon-canvas');
    const stage = document.querySelector('[data-app-stage]');
    const phone = document.querySelector('[data-app-phone]');
    if (!canvas || !stage || !phone) return function () {};

    const ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    const COUNT = 14;
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let centerX = 0;
    let centerY = 0;
    let pw = 280;
    let ph = 600;
    let outerPts = [];
    let trail = null;
    let lastTime = performance.now();

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);

      const sRect = stage.getBoundingClientRect();
      pw = phone.offsetWidth || 260;
      ph = phone.offsetHeight || 556;
      centerX = sRect.left + phone.offsetLeft + pw / 2 - rect.left;
      centerY = sRect.top + phone.offsetTop + ph / 2 - rect.top;
      outerPts = createRoundedRectPoints(pw, ph, pw * 0.15, 6);
      trail = null;
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    function projectPoint(px, py, pz, cx, cy, rx, ry, rz, sc, fov) {
      const sx = px * sc;
      const sy = py * sc;
      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      const x1 = sx * cz - sy * sz;
      const y1 = sx * sz + sy * cz;
      // Pitch X
      const cxr = Math.cos(rx);
      const sxr = Math.sin(rx);
      const y2 = y1 * cxr;
      const z1 = y1 * sxr;
      // Yaw Y
      const cyr = Math.cos(ry);
      const syr = Math.sin(ry);
      const x3 = x1 * cyr + z1 * syr;
      const z3 = -x1 * syr + z1 * cyr + pz;
      const perspective = fov / Math.max(220, fov - z3);
      return [cx + x3 * perspective, cy + y2 * perspective];
    }

    return function renderRibbon(now) {
      if (!state.appVisible) {
        trail = null;
        return;
      }
      if (!cw || !ch) resize();

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const tSec = now / 1000;
      lastTime = now;

      const pose = state.phonePose || { x: 0, y: 0, rx: 0, ry: 0, rz: 0, sc: 1 };
      const targetX = centerX + pose.x;
      const targetY = centerY + pose.y;
      const collapse = state.appCollapse || 0;
      const depthStep = pw * 0.205 * (1 - collapse);
      const fov = 1480;

      const sinY = Math.sin(pose.ry);
      const cosY = Math.cos(pose.ry);

      if (!trail) {
        trail = Array.from({ length: COUNT }, () => ({
          x: targetX,
          y: targetY,
          z: 0,
          rx: pose.rx || 0,
          ry: pose.ry,
          rz: pose.rz,
          sc: pose.sc
        }));
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const fade = 1 - collapse;
      if (fade <= 0.01) return;

      for (let i = COUNT - 1; i >= 0; i--) {
        const idx = i + 1;
        // Subtle living wave undulation along depth blades
        const waveY = Math.sin(tSec * 2.05 - i * 0.36) * (3.6 + i * 0.45) * fade;
        const goalX = targetX - sinY * idx * depthStep * 0.92;
        const goalY = targetY + idx * depthStep * 0.05 + waveY;
        const goalZ = -cosY * idx * depthStep;
        const speed = 1 - Math.exp(-dt * (14.5 / (1 + i * 0.22)));

        const node = trail[i];
        node.x += (goalX - node.x) * speed;
        node.y += (goalY - node.y) * speed;
        node.z += (goalZ - node.z) * speed;
        node.rx += ((pose.rx || 0) - node.rx) * speed;
        node.ry += (pose.ry - node.ry) * speed;
        node.rz += (pose.rz - node.rz) * speed;
        node.sc += (pose.sc - node.sc) * speed;

        const t = i / (COUNT - 1);
        const alpha = (0.88 - t * 0.65) * fade;
        if (alpha <= 0.01) continue;

        ctx.beginPath();
        for (let p = 0; p < outerPts.length; p++) {
          const [ux, uy] = outerPts[p];
          const [sx, sy] = projectPoint(ux, uy, node.z, node.x, node.y, node.rx, node.ry, node.rz, node.sc, fov);
          if (p === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();

        // Molten anodized Inter copper-orange metallic rim gradient
        const grad = ctx.createLinearGradient(
          node.x - pw * 0.5,
          node.y - ph * 0.5,
          node.x + pw * 0.5,
          node.y + ph * 0.5
        );
        grad.addColorStop(0, `rgba(255, 200, 146, ${(alpha * 0.96).toFixed(3)})`);
        grad.addColorStop(0.36, `rgba(255, 114, 0, ${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(0.72, `rgba(196, 76, 12, ${(alpha * 0.86).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 162, 88, ${(alpha * 0.82).toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(4, pw * 0.036 * (1 - t * 0.24));
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Warm champagne inner specular edge
        ctx.strokeStyle = `rgba(255, 238, 218, ${(alpha * 0.44).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.1, pw * 0.008);
        ctx.stroke();
      }
    };
  }

  /**
   * Seven IA Twinkling Helical Starlight Particles (Magenta / Orange / Gold)
   */
  function initSevenParticles(state) {
    const canvas = document.getElementById('kora-particles');
    if (!canvas) return function () {};
    const ctx = canvas.getContext('2d');
    if (!ctx) return function () {};

    const N = 76;
    const palette = [
      [232, 80, 154],  // Seven Magenta
      [255, 114, 0],   // Inter Orange
      [245, 192, 46],  // Warm Amber Gold
      [255, 236, 212]  // Warm Starlight White
    ];

    const particles = Array.from({ length: N }, (_, idx) => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.32 + Math.random() * 0.64,
      speed: 0.14 + Math.random() * 0.44,
      yPhase: Math.random(),
      twinkle: Math.random() * Math.PI * 2,
      size: 2.0 + Math.random() * 3.8,
      color: palette[idx % palette.length]
    }));

    let cw = 0;
    let ch = 0;
    let dpr = 1;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    return function renderParticles(now) {
      if (!state.koraVisible) return;
      if (!cw || !ch) resize();

      const t = now / 1000;
      const enter = state.koraEnter || 1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = 'lighter';

      const cx = cw * 0.5;
      const cy = ch * 0.5;
      const rx = Math.min(cw, ch) * 0.35;
      const ry = Math.min(cw, ch) * 0.45;

      for (let i = 0; i < N; i++) {
        const p = particles[i];
        const yNorm = (p.yPhase + t * p.speed * 0.06) % 1;
        const theta = p.angle + t * 0.22;
        const depth = (Math.sin(theta) + 1) * 0.5;
        const px = cx + Math.cos(theta) * p.radius * rx;
        const py = cy + (yNorm - 0.5) * ry * 1.68;
        const edgeFade = Math.sin(yNorm * Math.PI);
        const shimmer = 0.68 + 0.32 * Math.sin(t * 2.8 + p.twinkle);
        const alpha = edgeFade * shimmer * (0.28 + depth * 0.54) * enter;
        if (alpha <= 0.01) continue;

        const r = p.size * (0.68 + depth * 0.68);
        const [cr, cg, cb] = p.color;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, r * 2.5);
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${cr},${cg},${cb},${(alpha * 0.36).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
  }

  Canvas3D.init = function init(state) {
    if (document.documentElement.classList.contains('kelvi-static')) return;
    const renderRibbon = initRibbonTrail(state);
    const renderParticles = initSevenParticles(state);

    function tick(now) {
      renderRibbon(now);
      renderParticles(now);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };
})(window);
