/* ==========================================================================
   INTER SUPER APP — Awwwards Site of the Year 2025 (Lando Norris) Engine
   - Section 5 (#seven): Topographic Carbon + Orange Block-Wipe Reveal
     + Self-Drawing Signature + Live Seven Prompt Console
     + 4-Column Staggered Opposing-Parallax Notched Card Gallery
   - Section 6 (#baixar): Warm Cream 7-Card Spreading Radial Fan-Deck
     + Radiant Orange Horizon Glow + Sculpted Top-Notch Obsidian Curtain
     + Levitating 3D KELVI Card + OFF+BRAND Dual-Layer Rolling Nav Links
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});
  const Soty = (Kelvi.SotyFinale = {});

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  /* ------------------------------------------------------------------------
     Organic Topographic Contours SVG & Self-Drawing Inter Signature SVG
     ------------------------------------------------------------------------ */

  function renderTopographicSvg(extraClass) {
    return `
      <svg class="soty-topo ${extraClass || ''}" viewBox="0 0 1600 1000" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="currentColor" stroke-width="1.35">
          <path d="M-120 180 C 180 60, 420 260, 740 150 C 1020 55, 1280 280, 1720 140"/>
          <path d="M-100 320 C 210 190, 460 410, 810 290 C 1100 190, 1340 420, 1740 280"/>
          <path d="M-140 500 C 140 360, 490 590, 840 460 C 1160 340, 1390 580, 1760 440"/>
          <path d="M-90 690 C 240 560, 520 790, 880 650 C 1200 520, 1410 760, 1730 620"/>
          <path d="M-110 880 C 220 760, 560 950, 920 820 C 1240 700, 1460 920, 1750 810"/>
          <path d="M180 -80 C 110 190, 340 390, 210 680 C 120 870, 290 980, 240 1120"/>
          <path d="M1180 -90 C 1040 160, 1310 380, 1140 690 C 1030 890, 1270 980, 1210 1120"/>
          <ellipse cx="440" cy="480" rx="220" ry="130" transform="rotate(-14 440 480)"/>
          <ellipse cx="440" cy="480" rx="135" ry="74" transform="rotate(-14 440 480)"/>
          <ellipse cx="1220" cy="360" rx="240" ry="126" transform="rotate(16 1220 360)"/>
          <ellipse cx="1220" cy="360" rx="140" ry="68" transform="rotate(16 1220 360)"/>
        </g>
      </svg>
    `;
  }

  function renderSignatureSvg(cls) {
    return `
      <svg class="soty-sig ${cls || ''}" viewBox="0 0 180 54" fill="none" data-soty-sig aria-hidden="true">
        <path class="soty-sig__path"
          d="M12 40 C 24 14, 42 8, 36 32 C 32 46, 52 12, 66 24 C 76 32, 64 42, 82 26 C 98 12, 108 38, 124 22 C 136 10, 148 26, 168 18 M 20 46 C 68 38, 116 34, 162 36"/>
      </svg>
    `;
  }

  function renderRollLink(label, href, modalAttr) {
    if (modalAttr) {
      return `
        <button class="soty-roll-link" type="button" ${modalAttr}>
          <span class="soty-roll-link__inner">
            <span class="soty-roll-link__copy">${label}</span>
            <span class="soty-roll-link__copy soty-roll-link__copy--alt" aria-hidden="true">${label}</span>
          </span>
        </button>
      `;
    }
    return `
      <a class="soty-roll-link" href="${href}">
        <span class="soty-roll-link__inner">
          <span class="soty-roll-link__copy">${label}</span>
          <span class="soty-roll-link__copy soty-roll-link__copy--alt" aria-hidden="true">${label}</span>
        </span>
      </a>
    `;
  }

  /* 8 Custom Sculptural Dark-Mode Artworks for Notched Gallery Cards */
  function renderGridArt(id) {
    switch (id) {
      case 'pix':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <circle cx="90" cy="90" r="68" fill="url(#fxGrad)" opacity="0.24"/>
            <rect x="44" y="44" width="92" height="92" rx="24" transform="rotate(45 90 90)" fill="#1D1E1B" stroke="#FF7200" stroke-width="2.6"/>
            <path d="M62 90H118M104 76L118 90L104 104" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="52" cy="52" r="7" fill="#FF7200"/>
            <circle cx="132" cy="128" r="5" fill="#FFD000"/>
          </svg>
        `;
      case 'card':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <g transform="translate(18 46) rotate(-9)">
              <rect width="144" height="92" rx="14" fill="#FF7200"/>
              <text x="14" y="26" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800">inter</text>
              <rect x="14" y="39" width="24" height="18" rx="4" fill="#F2D79B"/>
              <text x="14" y="79" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800" letter-spacing="1.6">KELVI</text>
              <circle cx="114" cy="74" r="8" fill="#EB001B"/>
              <circle cx="124" cy="74" r="8" fill="#F79E1B" opacity="0.9"/>
            </g>
          </svg>
        `;
      case 'global':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <circle cx="90" cy="90" r="62" fill="#132533" stroke="#FF7200" stroke-width="2.2"/>
            <ellipse cx="90" cy="90" rx="30" ry="62" stroke="#62B2F5" stroke-width="1.6" opacity="0.65"/>
            <path d="M28 90H152M40 58H140M40 122H140" stroke="#62B2F5" stroke-width="1.5" opacity="0.45"/>
            <rect x="52" y="72" width="76" height="36" rx="18" fill="#FF7200"/>
            <text x="90" y="96" text-anchor="middle" fill="#0E0F0D" font-family="Anton, sans-serif" font-size="21">USD $</text>
          </svg>
        `;
      case 'shop':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <path d="M46 66H134L126 146H54L46 66Z" fill="#1F201D" stroke="#FF7200" stroke-width="2.6" stroke-linejoin="round"/>
            <path d="M68 66V52C68 39 78 30 90 30C102 30 112 39 112 52V66" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
            <rect x="56" y="88" width="68" height="34" rx="10" fill="#FF7200"/>
            <text x="90" y="111" text-anchor="middle" fill="#0E0F0D" font-family="Anton, sans-serif" font-size="20">+12%</text>
          </svg>
        `;
      case 'loop':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <path d="M40 90C40 62 68 52 90 90C112 128 140 118 140 90C140 62 112 52 90 90C68 128 40 118 40 90Z"
              stroke="#FF7200" stroke-width="10" stroke-linecap="round"/>
            <circle cx="90" cy="90" r="14" fill="#FFD000"/>
            <circle cx="40" cy="90" r="6" fill="#FFFFFF"/>
            <circle cx="140" cy="90" r="6" fill="#FFFFFF"/>
          </svg>
        `;
      case 'porquinho':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <ellipse cx="90" cy="126" rx="52" ry="16" fill="#FF7200"/>
            <ellipse cx="90" cy="108" rx="52" ry="16" fill="#FF9238"/>
            <ellipse cx="90" cy="90" rx="52" ry="16" fill="#FFD000"/>
            <path d="M90 30L98 54L122 62L98 70L90 94L82 70L58 62L82 54Z" fill="#FFFFFF"/>
          </svg>
        `;
      case 'invest':
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <rect x="32" y="108" width="22" height="40" rx="6" fill="#2A2B27"/>
            <rect x="64" y="88" width="22" height="60" rx="6" fill="#464840"/>
            <rect x="96" y="64" width="22" height="84" rx="6" fill="#FF8A2A"/>
            <rect x="128" y="38" width="22" height="110" rx="6" fill="#FF7200"/>
            <path d="M36 92L74 68L106 50L142 24" stroke="#FFD000" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="142" cy="24" r="6" fill="#FFD000"/>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <circle cx="90" cy="90" r="62" fill="url(#fxGrad)" opacity="0.28"/>
            <path d="M90 22C96 64 116 84 158 90C116 96 96 116 90 158C84 116 64 96 22 90C64 84 84 64 90 22Z"
              fill="#FF7200" stroke="#FFD000" stroke-width="2.5"/>
            <circle cx="90" cy="90" r="14" fill="#FFFFFF"/>
          </svg>
        `;
    }
  }

  function renderFanIcon(id) {
    const map = {
      pix: 'ic-transfer',
      global: 'ic-globe',
      shop: 'ic-bag',
      card: 'ic-card',
      loop: 'ic-spark',
      invest: 'ic-chart',
      seven: 'ic-chat'
    };
    return `<svg aria-hidden="true"><use href="#${map[id] || 'ic-spark'}"/></svg>`;
  }

  /* ------------------------------------------------------------------------
     Mount Section 5 (#seven) & Section 6 (#baixar)
     ------------------------------------------------------------------------ */

  Soty.mount = function mount() {
    const sevenEl = document.getElementById('seven');
    const finalEl = document.getElementById('baixar');
    const data = Kelvi.DATA;

    if (sevenEl) {
      const prompts = data.sotyPrompts;
      const cards = data.sotyGridCards;
      // Split 8 cards cleanly into 4 staggered columns (2 per column)
      const cols = [[], [], [], []];
      cards.forEach((c, idx) => cols[idx % 4].push(c));

      const wipeLines = [
        'Você fala com a Seven direto na busca do app.',
        'Ela executa Pix, organiza sua fatura,',
        'reinveste seu saldo e espera apenas o seu ok.'
      ];

      sevenEl.innerHTML = `
        ${renderTopographicSvg('soty-topo--dark')}

        <div class="soty-seven__inner">
          <div class="soty-seven__header">
            <h2 class="soty-seven__title reveal-target">
              <span class="reveal-line"><span>SEVEN IA.</span></span>
              <span class="reveal-line"><span>INTELIGÊNCIA <em class="soty-serif-accent">em</em></span></span>
              <span class="reveal-line"><span>CADA MOVIMENTO.</span></span>
            </h2>

            <div class="soty-manifesto" data-soty-wipe-zone>
              <p class="soty-wipe-quote">
                ${wipeLines.map((ln, idx) => `
                  <span class="soty-wipe-line" data-wipe-line="${idx}">
                    <span class="soty-wipe-text">${ln}</span>
                    <span class="soty-wipe-bar" aria-hidden="true"></span>
                  </span>
                `).join('')}
              </p>
              ${renderSignatureSvg('soty-seven__sig')}
            </div>
          </div>

          <!-- Interactive Live Seven Telemetry Console -->
          <div class="soty-console" aria-live="polite">
            <div class="soty-console__prompts" role="tablist" aria-label="Comandos de exemplo da Seven IA">
              ${prompts.map((pr, idx) => `
                <button class="soty-prompt-btn${idx === 0 ? ' is-active' : ''}" type="button" role="tab"
                  aria-selected="${idx === 0 ? 'true' : 'false'}" data-soty-prompt="${idx}">
                  <svg aria-hidden="true"><use href="#ic-spark"/></svg>
                  <span>${pr.label}</span>
                </button>
              `).join('')}
            </div>

            <div class="soty-console__readout">
              <div class="soty-console__info">
                <span class="soty-console__status">
                  <span class="soty-console__pulse" aria-hidden="true"></span>
                  <span id="soty-console-status">${prompts[0].status}</span>
                </span>
                <p class="soty-console__detail" id="soty-console-detail">${prompts[0].detail}</p>
              </div>
              <strong class="soty-console__metric" id="soty-console-metric">${prompts[0].metric}</strong>
            </div>
          </div>

          <!-- 4-Column Staggered Opposing-Parallax Notched Hall-of-Ecosystem Grid -->
          <div class="soty-grid" data-soty-grid>
            ${cols.map((colCards, colIdx) => `
              <div class="soty-grid__col${colIdx % 2 === 1 ? ' soty-grid__col--even' : ''}" data-soty-col="${colIdx}">
                ${colCards.map(card => `
                  <button class="soty-ncard" type="button" data-soty-ncard data-open-modal="cards" aria-label="${card.title} — ${card.desc}">
                    <svg class="soty-ncard__frame" viewBox="0 0 300 312" preserveAspectRatio="none" aria-hidden="true">
                      <path class="soty-ncard__path-bg"
                        d="M 16 1 H 284 Q 299 1 299 16 V 262 Q 299 276 285 276 H 178 Q 165 276 157 288 L 149 299 Q 141 311 128 311 H 16 Q 1 311 1 296 V 16 Q 1 1 16 1 Z"/>
                      <path class="soty-ncard__path-stroke"
                        d="M 16 1 H 284 Q 299 1 299 16 V 262 Q 299 276 285 276 H 178 Q 165 276 157 288 L 149 299 Q 141 311 128 311 H 16 Q 1 311 1 296 V 16 Q 1 1 16 1 Z"/>
                    </svg>
                    <span class="soty-ncard__glow" aria-hidden="true"></span>
                    <p class="soty-ncard__hover-desc">${card.desc}</p>
                    <div class="soty-ncard__art">
                      ${renderGridArt(card.id)}
                    </div>
                    <span class="soty-ncard__corner">
                      <span class="soty-ncard__name">${card.title}</span>
                      <span class="soty-ncard__tag">${card.tag}</span>
                    </span>
                  </button>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (finalEl) {
      const fanCards = data.sotyFanCards;

      finalEl.innerHTML = `
        <!-- PART 6A: WARM CREAM SPREADING 7-CARD RADIAL FAN-DECK -->
        <section class="soty-fan-sec" data-theme="light" data-soty-fan-sec>
          ${renderTopographicSvg('soty-topo--light')}

          <div class="soty-fan__head">
            <h2 class="soty-fan__title reveal-target">
              <span class="reveal-line"><span>TUDO NUM</span></span>
              <span class="reveal-line"><span class="soty-serif-italic">Super App.</span></span>
            </h2>
            <p class="soty-fan__sub">
              Conta gratuita, cartão de KELVI sem anuidade, dólar, investimentos, cashback e Seven IA integrados em uma só experiência.
            </p>
          </div>

          <div class="soty-fan__stage" data-soty-fan-stage>
            ${fanCards.map((fc, idx) => `
              <button class="soty-fcard soty-fcard--${fc.tone}" type="button"
                data-soty-fcard="${idx}" data-angle="${fc.angle}" data-lift="${fc.lift}"
                data-open-modal="cards" style="z-index:${10 - Math.abs(idx - 3)}">
                <div class="soty-fcard__top">
                  <span class="soty-fcard__badge">${renderFanIcon(fc.id)}</span>
                  <svg class="soty-fcard__logo" aria-hidden="true"><use href="#kelvi-logo-card"/></svg>
                </div>
                <div class="soty-fcard__mid">
                  <strong class="soty-fcard__metric">${fc.metric}</strong>
                  <span class="soty-fcard__name">${fc.title}</span>
                </div>
                <p class="soty-fcard__sub">${fc.sub}</p>
              </button>
            `).join('')}
          </div>
        </section>

        <!-- PART 6B: RADIANT ORANGE HORIZON GLOW + SCULPTED TOP-NOTCH OBSIDIAN CURTAIN -->
        <footer class="soty-curtain-zone" data-theme="dark" data-soty-curtain-zone>
          <div class="soty-curtain">
            <div class="soty-curtain__notch" aria-hidden="true">
              <svg viewBox="0 0 360 40" fill="currentColor" preserveAspectRatio="none">
                <path d="M0,40 C58,40 72,2 124,2 L236,2 C288,2 302,40 360,40 Z"/>
              </svg>
            </div>

            <div class="soty-curtain__bg-clip">
              ${renderTopographicSvg('soty-topo--dark')}
            </div>

            <div class="soty-curtain__top">
              ${renderSignatureSvg('soty-curtain__sig')}
              <h2 class="soty-curtain__title reveal-target">
                <span class="reveal-line"><span>SEU SUPER APP</span></span>
                <span class="reveal-line"><span class="soty-serif-orange">começa agora.</span></span>
              </h2>
            </div>

            <div class="soty-curtain__grid">
              <nav class="soty-curtain__navcol" aria-label="Navegação principal">
                ${renderRollLink('Início', '#topo')}
                ${renderRollLink('Cartões', '#cartoes')}
                ${renderRollLink('Super App', '#app')}
                ${renderRollLink('Seven IA', '#seven')}
              </nav>

              <div class="soty-curtain__center">
                <div class="soty-curtain__card-stage" id="soty-finale-card" role="button" tabindex="0"
                  aria-label="Girar cartão Inter Gold de KELVI">
                  <div class="soty-curtain__card-aura" aria-hidden="true"></div>
                  <div class="soty-curtain__card-tilt" id="soty-finale-card-tilt">
                    ${Kelvi.UI.renderCard(data.cards[0], { extruded: true })}
                  </div>
                </div>

                <div class="soty-curtain__stores">
                  <button class="soty-store-btn" type="button" data-open-modal="download" data-store="App Store">
                    <svg aria-hidden="true"><use href="#ic-apple"/></svg>
                    <span><small>Baixar na</small>App Store</span>
                  </button>
                  <button class="soty-store-btn" type="button" data-open-modal="download" data-store="Google Play">
                    <svg aria-hidden="true"><use href="#ic-play"/></svg>
                    <span><small>Disponível no</small>Google Play</span>
                  </button>
                </div>
              </div>

              <div class="soty-curtain__navcol" aria-label="Ações rápidas Inter">
                ${renderRollLink('Abrir conta', null, 'data-open-modal="cards"')}
                ${renderRollLink('Global Account', null, 'data-open-modal="cards"')}
                ${renderRollLink('Inter Shop', null, 'data-open-modal="download"')}
                ${renderRollLink('Baixar app', null, 'data-open-modal="download"')}
              </div>
            </div>

            <div class="soty-curtain__foot">
              <a class="soty-curtain__logo" href="#topo" aria-label="Inter, voltar ao topo">
                <svg><use href="#kelvi-logo"/></svg>
              </a>
              <span>© 2026 Inter · Super App Financeiro</span>
            </div>
          </div>
        </footer>
      `;
    }
  };

  /* ------------------------------------------------------------------------
     Interactions & 60fps Scroll Choreography
     ------------------------------------------------------------------------ */

  let ready = false;
  let motion = true;
  let dom = {};
  let hoveredFanIdx = -1;
  let finaleFlipped = false;

  Soty.init = function init() {
    if (ready) return;
    ready = true;
    motion = document.documentElement.classList.contains('kelvi-motion');

    dom = {
      sevenSec: document.getElementById('seven'),
      wipeZone: document.querySelector('[data-soty-wipe-zone]'),
      wipeLines: [...document.querySelectorAll('[data-wipe-line]')],
      sigs: [...document.querySelectorAll('[data-soty-sig]')],
      grid: document.querySelector('[data-soty-grid]'),
      gridCols: [...document.querySelectorAll('[data-soty-col]')],
      fanSec: document.querySelector('[data-soty-fan-sec]'),
      fanCards: [...document.querySelectorAll('[data-soty-fcard]')],
      topos: [...document.querySelectorAll('.soty-topo')],
      finaleCardStage: document.getElementById('soty-finale-card'),
      finaleCardTilt: document.getElementById('soty-finale-card-tilt')
    };

    // 1. Live Seven Prompt Console Tabs
    const promptBtns = [...document.querySelectorAll('[data-soty-prompt]')];
    const stEl = document.getElementById('soty-console-status');
    const detEl = document.getElementById('soty-console-detail');
    const metEl = document.getElementById('soty-console-metric');

    promptBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sotyPrompt);
        const item = Kelvi.DATA.sotyPrompts[idx];
        if (!item) return;
        promptBtns.forEach((b, i) => {
          const on = i === idx;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        if (stEl) stEl.textContent = item.status;
        if (detEl) detEl.textContent = item.detail;
        if (metEl) metEl.textContent = item.metric;
      });
    });

    // 2. Notched Card Cursor Spotlight Tracking
    document.querySelectorAll('[data-soty-ncard]').forEach(card => {
      card.addEventListener('pointermove', ev => {
        if (ev.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        const px = ((ev.clientX - r.left) / r.width) * 100;
        const py = ((ev.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', `${px.toFixed(1)}%`);
        card.style.setProperty('--my', `${py.toFixed(1)}%`);
      });
    });

    // 3. Spreading Fan-Deck Hover Index (raises card & gently parts neighbors)
    dom.fanCards.forEach((card, idx) => {
      card.addEventListener('pointerenter', () => { hoveredFanIdx = idx; });
      card.addEventListener('pointerleave', () => { hoveredFanIdx = -1; });
    });

    // 4. Interactive 3D Levitating Card in Finale Curtain (Pointer Tilt + Click Flip)
    if (dom.finaleCardStage && dom.finaleCardTilt) {
      dom.finaleCardStage.addEventListener('pointermove', ev => {
        if (ev.pointerType === 'touch') return;
        const r = dom.finaleCardStage.getBoundingClientRect();
        const nx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((ev.clientY - r.top) / r.height - 0.5) * 2;
        dom.finaleCardTilt.style.transform = `rotateX(${(-ny * 13).toFixed(2)}deg) rotateY(${(nx * 18).toFixed(2)}deg)`;
      });
      dom.finaleCardStage.addEventListener('pointerleave', () => {
        dom.finaleCardTilt.style.transform = '';
      });
      const toggleFinaleFlip = () => {
        finaleFlipped = !finaleFlipped;
        const wrap = dom.finaleCardStage.querySelector('.kcard-wrap');
        if (wrap) wrap.classList.toggle('is-flipped', finaleFlipped);
      };
      dom.finaleCardStage.addEventListener('click', toggleFinaleFlip);
      dom.finaleCardStage.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleFinaleFlip();
        }
      });
    }

    // 5. Observe Self-Drawing Signature SVGs
    const sigObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          sigObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    dom.sigs.forEach(s => sigObs.observe(s));
  };

  /* ------------------------------------------------------------------------
     Per-Frame 60fps Scroll Scrub Choreography
     ------------------------------------------------------------------------ */

  Soty.update = function update(dt, vw, vh) {
    if (!ready) return;
    const isDesk = vw > 860;

    // 1. Scroll-Scrubbed Orange Block-Wipe Manifesto Reveal (Exact Lando Norris SOTY 2025!)
    if (dom.wipeZone && dom.wipeLines.length) {
      const wr = dom.wipeZone.getBoundingClientRect();
      const totalP = motion ? clamp((vh * 0.92 - wr.top) / (vh * 0.54), 0, 1) : 1;

      dom.wipeLines.forEach((lineEl, idx) => {
        const start = idx * 0.22;
        const local = clamp((totalP - start) / 0.52, 0, 1);

        if (!motion || local >= 1) {
          lineEl.style.setProperty('--wt', '1');
          lineEl.style.setProperty('--wb', '0');
          lineEl.style.setProperty('--wo', 'right center');
        } else if (local <= 0) {
          lineEl.style.setProperty('--wt', '0');
          lineEl.style.setProperty('--wb', '0');
          lineEl.style.setProperty('--wo', 'left center');
        } else if (local < 0.5) {
          // Phase 1: Solid Inter Orange bar wipes across left -> right
          const t = easeOutCubic(local * 2);
          lineEl.style.setProperty('--wt', '0');
          lineEl.style.setProperty('--wo', 'left center');
          lineEl.style.setProperty('--wb', t.toFixed(3));
        } else {
          // Phase 2: Orange bar retracts right revealing crisp serif text!
          const t = easeOutCubic((local - 0.5) * 2);
          lineEl.style.setProperty('--wt', '1');
          lineEl.style.setProperty('--wo', 'right center');
          lineEl.style.setProperty('--wb', (1 - t).toFixed(3));
        }
      });
    }

    // 2. Opposing Vertical Column Parallax on Staggered 4-Column Notched Grid
    if (dom.grid && dom.gridCols.length && motion && isDesk) {
      const gr = dom.grid.getBoundingClientRect();
      if (gr.top < vh * 1.15 && gr.bottom > -vh * 0.2) {
        const centerNorm = clamp((vh * 0.5 - (gr.top + gr.height * 0.5)) / (vh * 0.9), -1, 1);
        dom.gridCols.forEach((col, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          const shift = centerNorm * dir * 34;
          col.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        });
      }
    }

    // 3. Spreading 7-Card Radial Fan-Deck (Scrubbed by Scroll on Desktop)
    if (dom.fanSec && dom.fanCards.length && isDesk) {
      const fr = dom.fanSec.getBoundingClientRect();
      if (fr.top < vh * 1.2 && fr.bottom > -vh * 0.2) {
        const fanP = motion ? easeOutCubic(clamp((vh * 0.95 - fr.top) / (vh * 0.72), 0, 1)) : 1;
        const spreadStep = Math.min(vw * 0.118, 174);

        dom.fanCards.forEach((card, idx) => {
          const rel = idx - 3; // -3..+3 centered at card 3 (KELVI)
          const targetAngle = parseFloat(card.dataset.angle) || 0;
          const targetLift = parseFloat(card.dataset.lift) || 0;

          let extraX = 0;
          let extraY = 0;
          let extraScale = 1;
          let extraRot = 0;

          if (hoveredFanIdx >= 0) {
            if (idx === hoveredFanIdx) {
              extraY = -30;
              extraScale = 1.07;
              extraRot = -targetAngle * 0.35;
            } else if (idx < hoveredFanIdx) {
              extraX = -18;
            } else {
              extraX = 18;
            }
          }

          const x = rel * spreadStep * fanP + extraX;
          const y = lerp(52, targetLift, fanP) + extraY;
          const rot = targetAngle * fanP + extraRot;

          card.style.transform =
            `translate3d(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${extraScale.toFixed(3)})`;
        });
      }
    }

    // 4. Subtle Vertical Topographic Contour Drift
    if (dom.topos.length && motion && isDesk) {
      for (let i = 0; i < dom.topos.length; i++) {
        const parent = dom.topos[i].parentElement;
        if (!parent) continue;
        const r = parent.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          const shift = ((r.top / vh) - 0.5) * -36;
          dom.topos[i].style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
        }
      }
    }
  };
})(window);
