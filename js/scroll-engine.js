/* ==========================================================================
   INTER SUPER APP — Refreshed Signature Scroll & Spatial Motion Engine
   - Silky spring-damped momentum wheel scroll
   - Hero 3D Orange Card: Lissajous figure-8 levitation, phase-rippling trail,
     sweeping parabolic S-arc flight & 360° "KELVI" back showcase
   - Radial Collector's Fan-Bloom 4-Card Cascade (Gold / Platinum / Prime / Win)
   - Pendulum-Pitch 3D Smartphone Choreography across 3 Chapters
   - Seamless Spatial Phone Bridge (App -> Seven -> Final CTA Portal Zoom)
   - Counter-Phase Seven Glass Ribbons & 4-Point Crystal Shimmer
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});
  const Engine = (Kelvi.ScrollEngine = {});

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const progress = (v, start, end) => clamp((v - start) / (end - start || 1), 0, 1);
  const ease = t => t * t * (3 - 2 * t);
  const easeOutQuart = t => 1 - Math.pow(1 - clamp(t, 0, 1), 4);
  const lerp = (a, b, t) => a + (b - a) * t;
  const isMobile = () => window.innerWidth <= 860;

  const state = (Kelvi.state = {
    y: 0,
    vw: window.innerWidth,
    vh: window.innerHeight,
    scrollVelocity: 0,
    introActive: false,
    introProgress: 1,
    heroFlipped: false,
    pointerTiltX: 0,
    pointerTiltY: 0,
    appVisible: false,
    appS: 0,
    appCollapse: 0,
    phonePose: { x: 0, y: 0, rx: 0, ry: 0, rz: 0, sc: 1 },
    chapter: 0,
    koraVisible: false,
    koraEnter: 0,
    koraManualStage: null,
    koraCancelled: false
  });

  // Pendulum-Orbit Phone Waypoints (Distinct Sculptural Pitch + Glide)
  const PHONE_WAYPOINTS = [
    { to: [0.22, -0.01], ctrl: [0.72, 0.14], spin: -1 },
    { to: [-0.06, 0.01], ctrl: [0.10, -0.11], spin: 1 },
    { to: [0.28, -0.01], ctrl: [0.14, 0.12], spin: -1 }
  ];
  const PHONE_ENTRY = [1.38, 0.30];

  function computePhonePose(s, w, h, mobile) {
    const scaleX = mobile ? 0.48 : 0.90;
    const scaleY = mobile ? 0.48 : 0.90;
    const seg = Math.min(Math.max(Math.ceil(s) - 1, 0), 2);
    const localT = clamp(s - seg, 0, 1);
    const from = seg === 0 ? PHONE_ENTRY : PHONE_WAYPOINTS[seg - 1].to;
    const { to, ctrl, spin } = PHONE_WAYPOINTS[seg];
    const inv = 1 - localT;

    const px = inv * inv * from[0] + 2 * inv * localT * ctrl[0] + localT * localT * to[0];
    const py = inv * inv * from[1] + 2 * inv * localT * ctrl[1] + localT * localT * to[1];
    const arc = seg === 0 ? 1 - ease(localT) : Math.sin(Math.PI * localT);
    const facing = s <= 1 ? 1 : s <= 2 ? 1 - 2 * ease(s - 1) : -1 + 2 * ease(s - 2);
    const baseRy = (mobile ? 0.25 : 0.35) * facing;
    const baseRz = (mobile ? 0.035 : 0.065) * facing;
    // Sculptural X-pitch lean during transitions
    const pitchX = (mobile ? -0.04 : -0.085) * arc;

    return {
      x: px * w * scaleX,
      y: py * h * scaleY,
      rx: pitchX,
      ry: baseRy + spin * 0.64 * arc,
      rz: baseRz + spin * 0.095 * arc,
      sc: 1 - 0.055 * arc
    };
  }

  let smoothTarget = window.scrollY;
  let smoothCurrent = window.scrollY;
  let isSmoothScrolling = false;

  Engine.scrollToY = function scrollToY(targetY) {
    if (state.introActive) return;
    const root = document.documentElement;
    const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
    const clamped = clamp(targetY, 0, maxScroll);
    const motion = root.classList.contains('kelvi-motion');
    const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (motion && fine) {
      smoothTarget = clamped;
      smoothCurrent = window.scrollY;
      isSmoothScrolling = true;
    } else {
      window.scrollTo({ top: clamped, behavior: motion ? 'smooth' : 'auto' });
    }
  };

  Engine.jumpToChapter = function jumpToChapter(chapterIdx) {
    const track = document.querySelector('[data-app-track]');
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(1, track.offsetHeight - window.innerHeight);
    const anchors = [0.10, 0.51, 0.89];
    Engine.scrollToY(top + range * (anchors[chapterIdx] || 0));
  };

  Engine.init = function init() {
    const root = document.documentElement;
    const motion = root.classList.contains('kelvi-motion');
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 0. Every-Load Scroll-Locked Card Descent Intro
    const INTRO_DURATION = 2.35; // seconds while card descends into Hero
    const heroMeterVal = document.getElementById('hero-meter-val');
    const heroElInit = document.querySelector('.hero');

    if (motion) {
      state.introActive = true;
      state.introProgress = 0;
      root.classList.add('intro-locked');
      window.scrollTo(0, 0);
      smoothTarget = smoothCurrent = 0;
    } else {
      state.introActive = false;
      state.introProgress = 1;
      root.classList.remove('intro-locked');
      document.body.classList.add('intro-done');
      if (heroElInit) heroElInit.classList.add('is-title-in');
    }

    // Strictly block wheel, touch, and keyboard scrolling while intro card descends
    const blockScrollKeys = new Set(['Space', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End']);
    window.addEventListener('touchmove', function (ev) {
      if (state.introActive) ev.preventDefault();
    }, { passive: false });

    window.addEventListener('keydown', function (ev) {
      if (state.introActive && blockScrollKeys.has(ev.code)) {
        ev.preventDefault();
      }
    });

    // 1. Silky Momentum Wheel Scroll (Fine Desktop Pointers) + Intro Lock
    window.addEventListener('wheel', function (ev) {
      if (state.introActive) {
        ev.preventDefault();
        return;
      }
      if (!motion || !finePointer) return;
      if (ev.ctrlKey) return;
      const modal = document.getElementById('kelvi-modal');
      const storyModal = document.getElementById('dbm-story-modal');
      if ((modal && modal.classList.contains('is-open')) || (storyModal && storyModal.classList.contains('is-open'))) return;
      ev.preventDefault();
      const delta =
        ev.deltaMode === 1 ? ev.deltaY * 34 :
        ev.deltaMode === 2 ? ev.deltaY * window.innerHeight :
        ev.deltaY;
      if (!isSmoothScrolling) {
        smoothTarget = smoothCurrent = window.scrollY;
      }
      const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
      smoothTarget = clamp(smoothTarget + delta, 0, maxScroll);
      isSmoothScrolling = true;
    }, { passive: false });

    // 2. Intersection Observer for Kinetic Masked Reveals
    const revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -15% 0px' });

    document.querySelectorAll('.reveal-target').forEach(el => revealObs.observe(el));

    // 3. Cache Scoped DOM References
    const header = document.querySelector('[data-header]');
    const topStrip = document.querySelector('.top-strip');
    const themedSections = [...document.querySelectorAll('[data-theme]')];
    const navLinks = [...document.querySelectorAll('[data-nav]')];

    const heroSection = document.querySelector('.hero');
    const heroStage = document.querySelector('[data-hero-stage]');
    const flightHeroCard = document.getElementById('flight-hero-card');
    const flightGhosts = [...document.querySelectorAll('[data-ghost]')];

    const cardsTrack = document.querySelector('[data-cards-track]');
    const cardsSticky = document.querySelector('[data-cards-sticky]');
    const cascadeStage = document.getElementById('cascade-stage');
    const cascadeSlots = [...document.querySelectorAll('.cascade__slot')];
    const cascadeLegends = [...document.querySelectorAll('[data-cc-legend]')];
    const counterEls = [...document.querySelectorAll('[data-counter-target]')];

    const appTrack = document.querySelector('[data-app-track]');
    const appSticky = document.querySelector('[data-app-sticky]');
    const appStage = document.querySelector('[data-app-stage]');
    const appPhone = document.querySelector('[data-app-phone]');
    const ribbonCanvas = document.getElementById('ribbon-canvas');
    const appScreens = appPhone ? [...appPhone.querySelectorAll('[data-app-screen]')] : [];
    const appTabs = appPhone ? [...appPhone.querySelectorAll('[data-app-tabbar] span')] : [];
    const chapterNumEl = document.getElementById('chapter-num');
    const chapterBarEl = document.getElementById('chapter-bar');
    const chapterPills = [...document.querySelectorAll('[data-chapter-jump]')];
    const chapterSlides = [...document.querySelectorAll('[data-chapter-slide]')];
    const floatPills = [...document.querySelectorAll('.float-pill')];

    const koraTrack = document.querySelector('[data-kora-track]');
    const koraSticky = document.querySelector('[data-kora-sticky]');
    const koraStage = document.querySelector('[data-kora-stage]');
    const koraCore = document.querySelector('[data-kora-core]');
    const koraRibbons = document.querySelector('[data-kora-ribbons]');
    const koraPrism = document.querySelector('[data-kora-prism]');
    const koraPaths = [...document.querySelectorAll('[data-kora-path]')];
    const sparkHalo = document.querySelector('[data-spark-halo]');
    const sparkCore = document.querySelector('[data-spark-core]');
    const koraCards = [...document.querySelectorAll('.kora-card')];
    const koraPhoneWrap = document.querySelector('[data-kora-phone-wrap]');
    const koraPhone = document.querySelector('[data-kora-phone]');

    const koraUserBubble = koraPhone ? koraPhone.querySelector('[data-kora-user]') : null;
    const koraTypedEl = koraPhone ? koraPhone.querySelector('[data-kora-typed]') : null;
    const koraCursorEl = koraPhone ? koraPhone.querySelector('[data-kora-cursor]') : null;
    const koraStepEls = koraPhone ? [...koraPhone.querySelectorAll('[data-kora-steps] li')] : [];
    const koraConfirmEl = koraPhone ? koraPhone.querySelector('[data-kora-confirm]') : null;
    const koraYesBtn = koraPhone ? koraPhone.querySelector('[data-kora-yes]') : null;
    const koraDoneEl = koraPhone ? koraPhone.querySelector('[data-kora-done]') : null;

    const finalSection = document.querySelector('.cta-final');
    const finalTrack = document.querySelector('[data-final-track]');
    const finalSticky = document.querySelector('[data-final-sticky]');
    const finalContent = document.querySelector('[data-final-content]');

    const bridgeStage = document.getElementById('bridge-stage');
    const bridgePhone = document.querySelector('[data-bridge-phone]');

    const stickyPairs = [
      [cardsTrack, cardsSticky],
      [appTrack, appSticky],
      [koraTrack, koraSticky],
      [finalTrack, finalSticky]
    ];

    // 4. Opposing Dual-Speed Velocity Marquee with Inertia Drag
    const marqueeRows = [...document.querySelectorAll('[data-marquee-row]')].map(row => {
      const track = row.querySelector('[data-marquee-track]');
      const firstSeg = track.querySelector('.marquee__segment');
      const baseSpeed = Number(row.dataset.speed) || 54;
      const item = {
        row,
        track,
        firstSeg,
        baseSpeed,
        offset: 0,
        segW: 1000,
        hovered: false,
        dragging: false,
        dragVel: 0,
        lastX: 0,
        lastT: 0,
        skew: 0,
        scaleY: 1
      };

      row.addEventListener('pointerenter', () => { item.hovered = true; });
      row.addEventListener('pointerleave', () => { item.hovered = false; });
      row.addEventListener('pointerdown', ev => {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        item.dragging = true;
        item.lastX = ev.clientX;
        item.lastT = ev.timeStamp;
        item.dragVel = 0;
        if (row.setPointerCapture) row.setPointerCapture(ev.pointerId);
      });
      row.addEventListener('pointermove', ev => {
        if (!item.dragging) return;
        const dx = ev.clientX - item.lastX;
        const dtMs = Math.max(ev.timeStamp - item.lastT, 1);
        item.lastX = ev.clientX;
        item.lastT = ev.timeStamp;
        item.offset += dx;
        item.dragVel += ((dx / dtMs) * 1000 - item.dragVel) * 0.35;
      });
      const endDrag = ev => {
        if (!item.dragging) return;
        item.dragging = false;
        item.dragVel = clamp(item.dragVel, -2800, 2800);
        if (row.hasPointerCapture && row.hasPointerCapture(ev.pointerId)) {
          row.releasePointerCapture(ev.pointerId);
        }
      };
      row.addEventListener('pointerup', endDrag);
      row.addEventListener('pointercancel', endDrag);
      return item;
    });

    // 5. Layout Measurements
    const metrics = {
      heroRect: { x: 0, y: 0, w: 480, h: 340 },
      heroEnd: 820,
      cardsStart: 1200,
      appStart: 3000,
      phoneScreen: { x: 0, yRel: 0, w: 240 },
      koraPersp: 1400,
      finalH: window.innerHeight
    };

    function measure() {
      state.vw = window.innerWidth;
      state.vh = window.innerHeight;

      if (heroStage && heroSection) {
        const hr = heroStage.getBoundingClientRect();
        metrics.heroRect = {
          x: hr.left + hr.width / 2,
          y: hr.top + window.scrollY + hr.height / 2,
          w: hr.width,
          h: hr.height
        };
        metrics.heroEnd = heroSection.offsetHeight;
      }

      if (cardsTrack) {
        metrics.cardsStart = cardsTrack.getBoundingClientRect().top + window.scrollY;
      }

      if (appTrack && appStage && appPhone) {
        metrics.appStart = appTrack.getBoundingClientRect().top + window.scrollY;
        const sr = appStage.getBoundingClientRect();
        const at = appTrack.getBoundingClientRect();
        metrics.phoneScreen = {
          x: sr.left + appPhone.offsetLeft + appPhone.offsetWidth / 2,
          yRel: sr.top - at.top + appPhone.offsetTop + appPhone.offsetHeight * 0.45,
          w: appPhone.offsetWidth * 0.88
        };
      }

      if (koraPhoneWrap) {
        metrics.koraPersp = parseFloat(getComputedStyle(koraPhoneWrap).perspective) || 1400;
      }

      if (finalSticky) {
        metrics.finalH = finalSticky.offsetHeight || state.vh;
      }

      marqueeRows.forEach(item => {
        if (item.firstSeg) {
          item.segW = item.firstSeg.offsetWidth || 1000;
        }
      });
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    // 6. Sculptural Collector's Fan-Bloom Card Cascade
    function cascadeTransform(idx, t, stageW) {
      const mob = isMobile();
      const spreadX = (mob ? 0.035 : 0.018) + idx * (mob ? 0.132 : 0.156);
      // Curved subtle radial arch so middle cards lift smoothly in a collector fan
      const fanArch = Math.sin((idx / 3) * Math.PI) * -0.022 * t;
      const spreadY = 0.135 - idx * (mob ? 0.048 : 0.052) + fanArch;
      const startX = mob ? 0.22 : 0.31;
      const startY = 0.165 + idx * 0.011;

      const x = lerp(startX, spreadX, t) * stageW;
      const y = lerp(startY, spreadY, t) * stageW;
      const rx = 44 - 38 * t;
      const ry = -8 - 17 * t + idx * 1.4 * t;
      const rz = -26 + 8.5 * t + (idx - 1.5) * 2.2 * t;
      const tz = (3 - idx) * (8 + 34 * t);

      return {
        css: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`,
        rx,
        ry,
        rz
      };
    }

    // 7. Smooth Numeric Counter Roll-In
    const animatedCounters = new Set();
    function triggerCounter(idx) {
      if (animatedCounters.has(idx)) return;
      animatedCounters.add(idx);
      const el = counterEls[idx];
      if (!el) return;
      const target = parseFloat(el.dataset.counterTarget) || 0;
      const decimals = parseInt(el.dataset.counterDecimals, 10) || 0;
      const fmt = new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });

      if (!motion) {
        el.textContent = 'R$ ' + fmt.format(target);
        return;
      }

      const startT = performance.now();
      const dur = 860;
      function step(now) {
        const k = easeOutQuart((now - startT) / dur);
        const val = target * k;
        el.textContent = 'R$ ' + fmt.format(k >= 1 ? target : val);
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    // 8. Seven Typing Engine
    const fullPrompt = Kelvi.DATA.koraDemo.prompt;
    let typingStarted = false;
    let typingTimer = 0;
    let typedChars = 0;

    function startTyping() {
      if (typingStarted) return;
      typingStarted = true;
      typedChars = 0;
      if (koraTypedEl) koraTypedEl.textContent = '';
      if (koraCursorEl) koraCursorEl.style.display = 'inline-block';

      if (!motion) {
        if (koraTypedEl) koraTypedEl.textContent = fullPrompt;
        if (koraCursorEl) koraCursorEl.style.display = 'none';
        return;
      }

      function nextChar() {
        typedChars++;
        if (koraTypedEl) koraTypedEl.textContent = fullPrompt.slice(0, typedChars);
        if (typedChars < fullPrompt.length) {
          typingTimer = window.setTimeout(nextChar, 32 + Math.random() * 22);
        } else if (koraCursorEl) {
          koraCursorEl.style.display = 'none';
        }
      }
      typingTimer = window.setTimeout(nextChar, 110);
    }

    function resetTyping() {
      typingStarted = false;
      window.clearTimeout(typingTimer);
      typedChars = 0;
      if (koraTypedEl) koraTypedEl.textContent = '';
      if (koraCursorEl) koraCursorEl.style.display = 'inline-block';
    }

    Engine.replayKoraDemo = function replayKoraDemo() {
      state.koraCancelled = false;
      state.koraManualStage = 0;
      resetTyping();
      const stages = [1, 2, 3, 4, 5, 6, 7];
      const delays = [180, 1380, 1980, 2580, 3220, 4120, 4620];
      stages.forEach((st, i) => {
        window.setTimeout(() => {
          if (state.koraManualStage !== null) {
            state.koraManualStage = st;
          }
        }, delays[i]);
      });
    };

    // 9. Update Active Super App Chapter
    let activeChapter = -1;
    function setChapter(idx) {
      if (idx === activeChapter) return;
      activeChapter = idx;
      state.chapter = idx;

      if (chapterNumEl) {
        chapterNumEl.textContent = String(idx + 1).padStart(2, '0');
        chapterNumEl.classList.remove('is-ticking');
        void chapterNumEl.offsetWidth;
        chapterNumEl.classList.add('is-ticking');
      }

      chapterSlides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === idx);
        slide.classList.toggle('is-past', i < idx);
      });

      chapterPills.forEach((pill, i) => {
        const on = i === idx;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      appScreens.forEach((scr, i) => {
        scr.classList.toggle('is-active', i === idx);
        scr.classList.toggle('is-past', i < idx);
      });

      const tabMap = [1, 2, 3];
      appTabs.forEach((tab, i) => {
        tab.classList.toggle('is-active', i === tabMap[idx]);
      });
    }
    setChapter(0);

    // 10. Seven Stage Renderer
    let lastKoraStage = -1;
    let lastCrystalPulseTime = -10;
    let lastPulseCount = 0;

    function updateKoraChat(stageVal) {
      if (stageVal === lastKoraStage) return;
      lastKoraStage = stageVal;

      if (koraUserBubble) {
        koraUserBubble.classList.toggle('is-empty', stageVal < 1);
      }
      if (stageVal >= 1) startTyping();
      else resetTyping();

      koraStepEls.forEach((li, i) => {
        li.classList.toggle('is-visible', stageVal >= i + 2);
        const ring = li.querySelector('.status-ring');
        if (ring) {
          const st = stageVal > i + 2 ? 'done' : stageVal === i + 2 ? 'running' : 'pending';
          ring.dataset.state = st;
        }
      });

      if (koraConfirmEl) {
        koraConfirmEl.classList.toggle('is-visible', stageVal >= 5 && !state.koraCancelled);
        koraConfirmEl.classList.toggle('is-done', stageVal >= 7 || state.koraCancelled);
      }

      if (koraYesBtn) {
        koraYesBtn.classList.toggle('is-pressed', stageVal === 6);
      }

      if (koraDoneEl) {
        koraDoneEl.classList.toggle('is-visible', stageVal >= 7 && !state.koraCancelled);
      }
    }

    // 11. Hero 3D Flight State & Spring Pointer Tilt
    const flightHistory = [];
    let smoothHeroFlip = 0;
    let smoothTiltX = 0;
    let smoothTiltY = 0;
    let cardReceived = false;
    let currentTheme = '';
    let currentNav = '';
    let bridgeActive = false;
    let lastFrameTime = performance.now();
    let prevScrollY = window.scrollY;
    const startClock = performance.now() / 1000;

    function placeBridgePhone(x, y, w, ryRad, rzRad, persp, ox, oy) {
      const h = (w * 19.3) / 9;
      bridgeStage.style.perspective = persp ? `${persp.toFixed(0)}px` : 'none';
      bridgeStage.style.perspectiveOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
      bridgePhone.style.width = `${w.toFixed(1)}px`;
      bridgePhone.style.transform =
        `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) rotateY(${ryRad.toFixed(4)}rad) rotateZ(${rzRad.toFixed(4)}rad)`;
    }

    let introTitleTriggered = !motion;
    let lastHeroMode = true;

    // Main 60fps Choreography Loop
    function tick(now) {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const elapsed = now / 1000 - startClock;

      // ---- 0. SCROLL-LOCKED CARD DESCENT INTRO TIMELINE ----
      if (state.introActive) {
        if (window.scrollY !== 0) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
        smoothTarget = smoothCurrent = 0;
        isSmoothScrolling = false;

        const u = clamp(elapsed / INTRO_DURATION, 0, 1);
        state.introProgress = u;

        if (heroMeterVal) {
          heroMeterVal.textContent = `${Math.round(easeOutQuart(u) * 100)}%`;
        }

        if (!introTitleTriggered && u >= 0.28) {
          introTitleTriggered = true;
          if (heroSection) heroSection.classList.add('is-title-in');
        }

        if (u >= 1) {
          state.introActive = false;
          state.introProgress = 1;
          root.classList.remove('intro-locked');
          document.body.classList.add('intro-done');
          if (heroSection) heroSection.classList.add('is-title-in');
          measure();
        }
      }

      // Momentum wheel interpolation
      if (!state.introActive && isSmoothScrolling) {
        smoothCurrent += (smoothTarget - smoothCurrent) * (1 - Math.pow(0.00075, dt));
        if (Math.abs(smoothTarget - smoothCurrent) < 0.35) {
          smoothCurrent = smoothTarget;
          isSmoothScrolling = false;
        }
        window.scrollTo({ top: smoothCurrent, behavior: 'instant' });
      }

      const scrollY = state.introActive ? 0 : window.scrollY;
      const rawVel = dt > 0 ? (scrollY - prevScrollY) / dt : 0;
      prevScrollY = scrollY;
      state.scrollVelocity += (rawVel - state.scrollVelocity) * Math.min(1, dt * 10);
      state.y = scrollY;

      const vh = state.vh;
      const vw = state.vw;
      const mob = isMobile();

      for (let i = 0; i < stickyPairs.length; i++) {
        const [tr, st] = stickyPairs[i];
        if (!tr || !st) continue;
        const shouldPin = motion && tr.getBoundingClientRect().top <= 0;
        if (shouldPin !== st.classList.contains('is-pinned')) {
          st.classList.toggle('is-pinned', shouldPin);
        }
      }

      // ---- A. OPPOSING DUAL-SPEED MARQUEE ----
      const velBoost = clamp(Math.abs(state.scrollVelocity) / 880, 0, 3.4);
      const skewTarget = motion ? clamp(-state.scrollVelocity / 2200, -5, 5) : 0;
      const scaleTarget = motion ? 1 + clamp(Math.abs(state.scrollVelocity) / 18000, 0, 0.045) : 1;

      for (let i = 0; i < marqueeRows.length; i++) {
        const m = marqueeRows[i];
        if (!m.segW) continue;
        const hoverFactor = m.hovered || m.dragging ? 0.16 : 1;
        let step = 0;
        if (motion && !m.dragging) {
          step = m.baseSpeed * (1 + velBoost) * hoverFactor * dt;
          if (Math.abs(m.dragVel) > 4) {
            step += m.dragVel * dt;
            m.dragVel *= Math.exp(-dt * 3.2);
          } else {
            m.dragVel = 0;
          }
          m.offset -= step;
        }
        m.offset = ((m.offset % m.segW) + m.segW) % m.segW - m.segW;
        m.skew += (skewTarget - m.skew) * Math.min(1, dt * 8);
        m.scaleY += (scaleTarget - m.scaleY) * Math.min(1, dt * 8);
        m.track.style.transform = `translate3d(${m.offset.toFixed(1)}px, 0, 0) skewX(${m.skew.toFixed(2)}deg) scaleY(${m.scaleY.toFixed(4)})`;
      }

      // ---- B. FOUR CARDS FAN-BLOOM CASCADE ----
      const cardsRect = cardsTrack ? cardsTrack.getBoundingClientRect() : null;
      let goldDock = { x: vw * 0.68, y: vh * 0.5, w: 300, rx: 14, ry: -24, rz: -20 };

      if (cardsRect && cardsRect.top < vh * 1.6 && cardsRect.bottom > -vh) {
        const cardsP = motion ? progress(-cardsRect.top, vh * 0.05, vh * 0.82) : 1;
        const stageW = cascadeStage ? cascadeStage.offsetWidth : 500;

        cascadeSlots.forEach((slot, idx) => {
          const k = easeOutQuart(progress(cardsP, 0.03 + idx * 0.11, 0.49 + idx * 0.11));
          const tf = cascadeTransform(idx, k, stageW);
          slot.style.transform = tf.css;
          slot.style.setProperty('--l', (0.94 - k * 0.7 + idx * 0.06).toFixed(3));
          if (idx === 0) {
            goldDock.rx = tf.rx;
            goldDock.ry = tf.ry;
            goldDock.rz = tf.rz;
          }
        });

        cascadeLegends.forEach((li, idx) => {
          const o = progress(cardsP, 0.4 + idx * 0.1, 0.57 + idx * 0.1);
          li.style.setProperty('--o', (motion ? o : 1).toFixed(3));
          if (o > 0.35 || !motion) triggerCounter(idx);
        });

        const slot0 = cascadeSlots[0];
        if (slot0) {
          const corners = slot0.querySelectorAll('.cascade__corner');
          let cx = 0;
          let cy = 0;
          corners.forEach(cn => {
            const cr = cn.getBoundingClientRect();
            cx += cr.left * 0.25;
            cy += cr.top * 0.25;
          });
          goldDock.x = cx || vw * 0.66;
          goldDock.y = cy || vh * 0.5;
          goldDock.w = slot0.offsetWidth || 280;
        }
      }

      // ---- C. DONTBOARDME-INSPIRED INTER SUPER APP SUITE ----
      if (Kelvi.DbmSections && Kelvi.DbmSections.update) {
        Kelvi.DbmSections.update(dt, vw, vh);
      }

      // ---- D. FLAGSHIP 3D ORANGE CARD (Descending Intro -> Centered Hero -> S-Arc "KELVI" Flight -> Cascade Dock) ----
      if (flightHeroCard) {
        const heroW = mob ? Math.min(metrics.heroRect.w * 0.78, 280) : Math.min(metrics.heroRect.w * 0.66, 376);

        // Smooth spring-damped pointer tilt & click-flip (active after intro settles)
        const flipGoal = !state.introActive && state.heroFlipped ? 180 : 0;
        smoothHeroFlip += (flipGoal - smoothHeroFlip) * Math.min(1, dt * 8.2);
        smoothTiltX += (state.introActive ? 0 : state.pointerTiltX - smoothTiltX) * Math.min(1, dt * 7.5);
        smoothTiltY += (state.introActive ? 0 : state.pointerTiltY - smoothTiltY) * Math.min(1, dt * 7.5);

        // Centered Hero Centerpiece Pose (overlapping base of giant "SUPER APP")
        const restX = metrics.heroRect.x;
        const restY = metrics.heroRect.y - scrollY * (mob ? 0.68 : 1);
        const restRx = 9 + smoothTiltX * 11;
        const restRy = -13 + smoothTiltY * 16 + smoothHeroFlip;
        const restRz = -7;

        let pHero = {
          x: restX,
          y: restY,
          w: heroW,
          rx: restRx,
          ry: restRy,
          rz: restRz
        };

        // Descending Cinematic Intro Trajectory (from high above screen -> 360° turn -> Hero centerpiece)
        const introU = state.introProgress;
        let introAlpha = 1;
        let introBladeBoost = 0;

        if (motion && introU < 1) {
          const dropEase = easeOutQuart(introU);
          const spinEase = ease(clamp(introU * 1.06, 0, 1));
          const startY = -vh * 0.34;
          const arcX = Math.sin(introU * Math.PI) * (mob ? 18 : 44);

          pHero = {
            x: restX + arcX,
            y: lerp(startY, restY, dropEase),
            w: lerp(heroW * 1.18, heroW, dropEase),
            rx: lerp(38, restRx, dropEase),
            ry: lerp(-373, restRy, spinEase),
            rz: lerp(-22, restRz, dropEase)
          };
          introAlpha = clamp(introU * 5, 0, 1);
          introBladeBoost = Math.sin(introU * Math.PI);
        }

        // Parabolic sweeping S-arc mid-flight over the Obsidian Marquee displaying "KELVI" back!
        const tMid = motion ? ease(progress(scrollY, mob ? 0 : metrics.heroEnd * 0.08, metrics.heroEnd * 0.96)) : 0;
        const sCurveX = Math.sin(tMid * Math.PI) * (mob ? -22 : -58);
        const pMid = {
          x: vw * 0.5 + sCurveX,
          y: vh * 0.48,
          w: mob ? Math.min(vw * 0.60, 270) : Math.min(vw * 0.27, 390),
          rx: 14,
          ry: 180,
          rz: -5
        };

        const dockY = metrics.cardsStart;
        const tDock = motion ? ease(progress(scrollY, metrics.heroEnd * (mob ? 0.72 : 0.92), dockY)) : 0;
        const pDock = {
          x: goldDock.x,
          y: goldDock.y,
          w: goldDock.w,
          rx: goldDock.rx,
          ry: 360 + goldDock.ry,
          rz: goldDock.rz
        };

        const cur = {};
        ['x', 'y', 'w', 'rx', 'ry', 'rz'].forEach(k => {
          cur[k] = lerp(lerp(pHero[k], pMid[k], tMid), pDock[k], tDock);
        });

        // Lissajous figure-8 orbital levitation once intro finishes
        const heroIdle = state.introActive ? 0 : (1 - progress(scrollY, 0, 150));
        const orbitX = motion ? Math.sin(elapsed * 0.78) * 6.5 * heroIdle : 0;
        const orbitY = motion ? Math.sin(elapsed * 1.56) * 5.2 * heroIdle : 0;
        const orbitRy = motion ? Math.cos(elapsed * 0.78) * 3.6 * heroIdle : 0;
        const orbitRz = motion ? Math.sin(elapsed * 0.92) * 1.5 * heroIdle : 0;

        const finalX = cur.x + orbitX;
        const finalY = cur.y + orbitY;
        const finalW = Math.max(40, cur.w);
        const finalH = finalW / 1.586;

        const isDockedInCascade = motion && !state.introActive && tDock >= 0.992;
        const cardVisibleAlpha = introAlpha;
        const showFlight = !isDockedInCascade && cardVisibleAlpha > 0.01;

        if (cascadeSlots[0]) {
          cascadeSlots[0].style.opacity = (!motion || isDockedInCascade) ? '1' : '0';
          cascadeSlots[0].style.pointerEvents = (!motion || isDockedInCascade) ? 'auto' : 'none';
        }

        flightHeroCard.style.visibility = showFlight ? 'visible' : 'hidden';
        flightHeroCard.style.opacity = showFlight && cardVisibleAlpha < 0.98 ? cardVisibleAlpha.toFixed(3) : '';
        flightHeroCard.style.width = `${finalW.toFixed(1)}px`;
        flightHeroCard.style.transform =
          `translate3d(${(finalX - finalW / 2).toFixed(1)}px, ${(finalY - finalH / 2).toFixed(1)}px, 0) ` +
          `rotateY(${(cur.ry + orbitRy).toFixed(2)}deg) rotateX(${cur.rx.toFixed(2)}deg) rotateZ(${(cur.rz + orbitRz).toFixed(2)}deg)`;

        const sheenCycle = (((cur.ry * 0.65 + elapsed * 38) % 360) + 360) % 360 / 360;
        flightHeroCard.style.setProperty('--l', sheenCycle.toFixed(3));

        flightHistory.push({
          t: elapsed,
          x: finalX,
          y: finalY,
          w: finalW,
          rx: cur.rx,
          ry: cur.ry + orbitRy,
          rz: cur.rz + orbitRz
        });
        while (flightHistory.length && flightHistory[0].t < elapsed - 0.55) {
          flightHistory.shift();
        }

        const fanPresence = (1 - tMid) * heroIdle;
        const trailVis = showFlight ? (1 - tDock) * cardVisibleAlpha : 0;

        flightGhosts.forEach((ghost, idx) => {
          const n = idx + 1;
          const lagT = elapsed - n * (state.introActive ? 0.028 : 0.036);
          let snap = flightHistory[0];
          for (let h = flightHistory.length - 1; h >= 0; h--) {
            if (flightHistory[h].t <= lagT) {
              snap = flightHistory[h];
              break;
            }
          }
          if (!snap || trailVis <= 0.01) {
            ghost.style.opacity = '0';
            return;
          }

          const ripple = motion ? Math.sin(elapsed * 2.1 - n * 0.42) * 3.0 * fanPresence : 0;
          const gx = snap.x + n * snap.w * 0.044 * fanPresence + ripple * 0.45;
          const gy = snap.y - n * snap.w * 0.030 * fanPresence + ripple;
          const gw = snap.w * (1 - n * 0.012);
          const gh = gw / 1.586;
          const strength = Math.max(0.28 + 0.72 * fanPresence, introBladeBoost * 0.92);
          const gAlpha = Math.pow(1 - idx / flightGhosts.length, 1.25) * 0.62 * trailVis * strength;

          ghost.style.width = `${gw.toFixed(1)}px`;
          ghost.style.opacity = gAlpha.toFixed(3);
          ghost.style.transform =
            `translate3d(${(gx - gw / 2).toFixed(1)}px, ${(gy - gh / 2).toFixed(1)}px, ${(-n * 14).toFixed(0)}px) ` +
            `rotateY(${(snap.ry + n * 1.15 * fanPresence).toFixed(2)}deg) rotateX(${snap.rx.toFixed(2)}deg) rotateZ(${(snap.rz + n * 1.05 * fanPresence).toFixed(2)}deg)`;
        });
      }

      // ---- E. AWWWARDS SOTY 2025 SEVEN IA & FINALE CURTAIN CHOREOGRAPHY ----
      if (Kelvi.SotyFinale && Kelvi.SotyFinale.update) {
        Kelvi.SotyFinale.update(dt, vw, vh);
      }

      // ---- G. ADAPTIVE HEADER (Editorial Bar on Hero -> Floating Capsule Below) & SCROLL SPY ----
      const inHeroBar = scrollY < metrics.heroEnd * 0.58;
      if (inHeroBar !== lastHeroMode && header) {
        lastHeroMode = inHeroBar;
        header.classList.toggle('is-hero-mode', inHeroBar);
      }

      let nextTheme = 'light';
      for (let i = 0; i < themedSections.length; i++) {
        const sr = themedSections[i].getBoundingClientRect();
        if (sr.top <= 48 && sr.bottom > 48) {
          nextTheme = themedSections[i].dataset.theme || 'light';
          break;
        }
      }
      if (nextTheme !== currentTheme && header) {
        currentTheme = nextTheme;
        header.classList.toggle('is-dark', nextTheme === 'dark');
        header.classList.toggle('is-accent', nextTheme === 'accent');
        if (topStrip) {
          topStrip.style.backgroundColor =
            nextTheme === 'dark' ? '#0D0D0F' :
            nextTheme === 'accent' || nextTheme === 'hero-orange' ? '#FF7200' : '#FFFFFF';
        }
      }

      let activeSec = '';
      ['cartoes', 'app', 'seven'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.48 && r.bottom > vh * 0.48) activeSec = id;
      });
      if (activeSec !== currentNav) {
        currentNav = activeSec;
        navLinks.forEach(a => {
          const on = a.dataset.nav === activeSec;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  };
})(window);
