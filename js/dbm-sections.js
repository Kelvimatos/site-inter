/* ==========================================================================
   INTER SUPER APP — DontBoardMe-Inspired Sections & 1:1 Choreography Engine
   - Section 4A: NOSSOS SERVIÇOS (Orbital Wheel +90°/-90°, Progress Bar, Magnetic Orb)
   - Section 4B: COMO FUNCIONA? (Sticky 4-Card Scrubbed Cascade + Parallax Badges)
   - Section 4C: O SUPER APP QUE VOCÊ MERECE! (Dual Circles, Timeline, Letter-Trail Cursor, Modal)
   - Section 4D: PRECISA DE AJUDA? & CONTA E BENEFÍCIOS (Parallax Orbs + Staggered Deck)
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});
  const Dbm = (Kelvi.DbmSections = {});

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ------------------------------------------------------------------------
     Shared Geometric Vector Builders (Inter Orbs, Arrows & Editorial Art)
     ------------------------------------------------------------------------ */

  function renderOrbSvg(variant) {
    if (variant === 'cream') {
      return `
        <svg viewBox="0 0 220 220" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="102" fill="#FFFBF6"/>
          <path d="M26 62C66 84 96 130 92 204" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
          <path d="M196 154C152 132 122 86 128 14" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
          <path d="M18 124C74 100 144 104 202 132" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
        </svg>
      `;
    }
    if (variant === 'gold') {
      return `
        <svg viewBox="0 0 90 90" fill="none" aria-hidden="true">
          <circle cx="45" cy="45" r="40" fill="#FFD000"/>
          <path d="M15 24C30 34 39 51 37 82" stroke="#FF7200" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M75 66C60 56 51 39 53 8" stroke="#FF7200" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M10 48C32 39 58 41 80 51" stroke="#FF7200" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 90 90" fill="none" aria-hidden="true">
        <circle cx="45" cy="45" r="40" fill="#FF7200"/>
        <path d="M15 24C30 34 39 51 37 82" stroke="#FFF4E8" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
        <path d="M75 66C60 56 51 39 53 8" stroke="#FFF4E8" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
        <path d="M10 48C32 39 58 41 80 51" stroke="#FFF4E8" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      </svg>
    `;
  }

  function renderDownArrowSvg() {
    return `
      <svg viewBox="0 0 24 30" fill="none" aria-hidden="true">
        <path d="M12 2V26M12 26C12 20.5 7 16.5 3 16.5M12 26C12 20.5 17 16.5 21 16.5"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function renderDbmButton(label, attrs, extraClass) {
    return `
      <button class="dbm-btn${extraClass ? ' ' + extraClass : ''}" type="button" ${attrs || ''}>
        <span class="dbm-btn__content">
          <span class="dbm-btn__dot-left" aria-hidden="true"></span>
          <span class="dbm-btn__text">${label}</span>
          <span class="dbm-btn__dot-right" aria-hidden="true"></span>
        </span>
      </button>
    `;
  }

  /* Centerpiece Editorial Illustrations for Section 4A (3 Services) */
  function renderServiceArt(idx) {
    if (idx === 0) {
      // Slide 01: Pix & Conta Digital
      return `
        <svg viewBox="0 0 460 460" fill="none" aria-hidden="true">
          <circle cx="230" cy="230" r="186" fill="#FFE8D4" opacity="0.55"/>
          <circle cx="230" cy="230" r="138" stroke="#FF7200" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.45"/>
          <!-- Rising Yield Ribbon -->
          <path d="M62 318C118 304 148 256 202 266C256 276 292 178 394 146" stroke="#FF7200" stroke-width="5" stroke-linecap="round"/>
          <circle cx="394" cy="146" r="10" fill="#FF7200"/>
          <circle cx="394" cy="146" r="20" fill="#FF7200" opacity="0.22"/>
          <!-- Floating Inter Pix Card -->
          <g transform="translate(88 128) rotate(-5)">
            <rect width="284" height="186" rx="26" fill="#FFFFFF" stroke="#2A1912" stroke-width="2.4"/>
            <rect x="22" y="22" width="46" height="46" rx="14" fill="#FF7200"/>
            <path d="M35 45H55M49 39L55 45L49 51" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="82" y="42" fill="#8A6A58" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">PIX INSTANTÂNEO</text>
            <text x="82" y="64" fill="#2A1912" font-family="Anton, sans-serif" font-size="24" letter-spacing="0.5">RECEBIDO EM 0,2S</text>
            <rect x="22" y="90" width="240" height="72" rx="16" fill="#FFF3E8"/>
            <text x="40" y="122" fill="#16A34A" font-family="Anton, sans-serif" font-size="34">+ R$ 1.250,00</text>
            <text x="40" y="146" fill="#5A3B2B" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Conta Inter · KELVI · R$ 0 tarifa</text>
          </g>
          <!-- Floating Coins & Sparkles -->
          <g transform="translate(332 282)">
            <circle cx="32" cy="32" r="30" fill="#FFD000" stroke="#2A1912" stroke-width="2.2"/>
            <text x="32" y="42" text-anchor="middle" fill="#2A1912" font-family="Anton, sans-serif" font-size="28">R$</text>
          </g>
          <path d="M92 92L98 108L114 114L98 120L92 136L86 120L70 114L86 108Z" fill="#FF7200"/>
          <path d="M376 74L380 84L390 88L380 92L376 102L372 92L362 88L372 84Z" fill="#FFD000"/>
        </svg>
      `;
    }
    if (idx === 1) {
      // Slide 02: Global Account
      return `
        <svg viewBox="0 0 460 460" fill="none" aria-hidden="true">
          <!-- Stylized Globe Backdrop -->
          <circle cx="230" cy="230" r="168" fill="#E3F0FB" stroke="#174260" stroke-width="2.2"/>
          <ellipse cx="230" cy="230" rx="88" ry="168" stroke="#174260" stroke-width="1.6" opacity="0.35"/>
          <path d="M62 230H398M84 148H376M84 312H376" stroke="#174260" stroke-width="1.6" opacity="0.32"/>
          <!-- Flight Trajectory Arc -->
          <path d="M98 318C144 176 266 112 372 126" stroke="#FF7200" stroke-width="3.5" stroke-dasharray="8 8" stroke-linecap="round"/>
          <!-- Sleek Global Card KELVI -->
          <g transform="translate(86 154) rotate(-8)">
            <rect width="276" height="174" rx="22" fill="#174260" stroke="#0F2E44" stroke-width="2.4"/>
            <rect x="0" y="0" width="276" height="174" rx="22" fill="url(#fxGrad)" opacity="0.32"/>
            <text x="24" y="42" fill="#FF7200" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800">inter</text>
            <text x="252" y="40" text-anchor="end" fill="#CBE4FA" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">GLOBAL ACCOUNT</text>
            <rect x="24" y="68" width="40" height="30" rx="6" fill="#E6CFA0"/>
            <text x="24" y="144" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" letter-spacing="2">KELVI</text>
            <circle cx="226" cy="138" r="14" fill="#EB001B"/>
            <circle cx="244" cy="138" r="14" fill="#F79E1B" opacity="0.92"/>
          </g>
          <!-- Live USD Pill -->
          <g transform="translate(228 292)">
            <rect width="176" height="64" rx="32" fill="#FFFFFF" stroke="#174260" stroke-width="2.2"/>
            <circle cx="32" cy="32" r="16" fill="#FF7200"/>
            <text x="32" y="38" text-anchor="middle" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="17">$</text>
            <text x="58" y="28" fill="#174260" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700">SALDO EM DÓLAR</text>
            <text x="58" y="48" fill="#174260" font-family="Anton, sans-serif" font-size="21">US$ 1.250,00</text>
          </g>
        </svg>
      `;
    }
    // Slide 03: Inter Shop & Loop
    return `
      <svg viewBox="0 0 460 460" fill="none" aria-hidden="true">
        <circle cx="230" cy="230" r="176" fill="#FFE6CF" opacity="0.72"/>
        <!-- Rising Cashback Columns -->
        <rect x="94" y="268" width="44" height="92" rx="12" fill="#FFD1AA"/>
        <rect x="154" y="232" width="44" height="128" rx="12" fill="#FFB375"/>
        <rect x="214" y="196" width="44" height="164" rx="12" fill="#FF9238"/>
        <rect x="274" y="144" width="44" height="216" rx="12" fill="#FF7200"/>
        <rect x="334" y="182" width="44" height="178" rx="12" fill="#2A1912"/>
        <!-- Cashback Voucher Card -->
        <g transform="translate(64 92) rotate(-6)">
          <rect width="298" height="134" rx="22" fill="#FFFFFF" stroke="#2A1912" stroke-width="2.4"/>
          <rect x="20" y="20" width="96" height="30" rx="15" fill="#FF7200"/>
          <text x="68" y="40" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800">INTER SHOP</text>
          <text x="20" y="90" fill="#2A1912" font-family="Anton, sans-serif" font-size="38">+12% CASHBACK</text>
          <text x="20" y="114" fill="#5A3B2B" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Direto na sua conta Inter</text>
        </g>
        <!-- Loop Points Badge -->
        <g transform="translate(264 268) rotate(7)">
          <rect width="144" height="72" rx="36" fill="#FFD000" stroke="#2A1912" stroke-width="2.2"/>
          <text x="72" y="34" text-anchor="middle" fill="#2A1912" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="800">PONTOS LOOP</text>
          <text x="72" y="56" text-anchor="middle" fill="#2A1912" font-family="Anton, sans-serif" font-size="24">4.850 PTS</text>
        </g>
      </svg>
    `;
  }

  /* 4 Bespoke Editorial Process Card Vector Illustrations (Section 4B) */
  function renderProcessArt(stepId) {
    if (stepId === 1) {
      return `
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
          <circle cx="160" cy="128" r="88" fill="#FFFFFF" opacity="0.65"/>
          <!-- Phone in hand -->
          <rect x="108" y="24" width="104" height="186" rx="20" fill="#2A1912"/>
          <rect x="115" y="33" width="90" height="168" rx="14" fill="#FFF9F2"/>
          <rect x="142" y="40" width="36" height="6" rx="3" fill="#2A1912"/>
          <circle cx="160" cy="96" r="28" fill="#FF7200"/>
          <path d="M148 96L156 104L174 86" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="132" y="138" width="56" height="10" rx="5" fill="#2A1912" opacity="0.8"/>
          <rect x="126" y="156" width="68" height="24" rx="12" fill="#FF7200"/>
          <text x="160" y="172" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="800">CONTA ATIVA</text>
          <!-- Editorial sparkles -->
          <path d="M62 72L68 86L82 92L68 98L62 112L56 98L42 92L56 86Z" fill="#FF7200"/>
          <circle cx="254" cy="76" r="14" fill="#FFD000" stroke="#2A1912" stroke-width="2"/>
          <path d="M238 158C252 146 270 152 276 168" stroke="#2A1912" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (stepId === 2) {
      return `
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
          <circle cx="164" cy="126" r="84" fill="#FFFFFF" opacity="0.6"/>
          <!-- Back shadow card -->
          <g transform="translate(58 58) rotate(-12)">
            <rect width="196" height="124" rx="18" fill="#2A1912"/>
          </g>
          <!-- Front Inter Gold Card KELVI -->
          <g transform="translate(68 54) rotate(4)">
            <rect width="204" height="128" rx="18" fill="#FF7200" stroke="#2A1912" stroke-width="2.4"/>
            <text x="18" y="34" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="800">inter</text>
            <rect x="18" y="52" width="32" height="24" rx="5" fill="#F2D79B" stroke="#2A1912" stroke-width="1.5"/>
            <path d="M64 58C68 62 68 66 64 70M70 54C76 60 76 68 70 74" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
            <text x="18" y="108" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="800" letter-spacing="1.8">KELVI</text>
            <circle cx="164" cy="102" r="11" fill="#EB001B"/>
            <circle cx="178" cy="102" r="11" fill="#F79E1B" opacity="0.92"/>
          </g>
          <path d="M268 42L272 52L282 56L272 60L268 70L264 60L254 56L264 52Z" fill="#FFD000" stroke="#2A1912" stroke-width="1.4"/>
        </svg>
      `;
    }
    if (stepId === 3) {
      return `
        <svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
          <circle cx="160" cy="126" r="88" fill="#FFFFFF" opacity="0.62"/>
          <!-- Orbit paths -->
          <ellipse cx="160" cy="126" rx="112" ry="52" transform="rotate(-14 160 126)" stroke="#FF7200" stroke-width="2.2" stroke-dasharray="5 6"/>
          <!-- Center Hub -->
          <circle cx="160" cy="122" r="46" fill="#FF7200" stroke="#2A1912" stroke-width="2.4"/>
          <text x="160" y="132" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800">inter</text>
          <!-- Orbiting Mini Modules -->
          <g transform="translate(36 44) rotate(-8)">
            <rect width="78" height="44" rx="12" fill="#FFFFFF" stroke="#2A1912" stroke-width="2"/>
            <text x="39" y="27" text-anchor="middle" fill="#FF7200" font-family="Anton, sans-serif" font-size="18">PIX 0S</text>
          </g>
          <g transform="translate(206 40) rotate(8)">
            <rect width="84" height="44" rx="12" fill="#174260" stroke="#2A1912" stroke-width="2"/>
            <text x="42" y="27" text-anchor="middle" fill="#FFFFFF" font-family="Anton, sans-serif" font-size="17">USD $</text>
          </g>
          <g transform="translate(188 158) rotate(-5)">
            <rect width="98" height="46" rx="12" fill="#FFD000" stroke="#2A1912" stroke-width="2"/>
            <text x="49" y="29" text-anchor="middle" fill="#2A1912" font-family="Anton, sans-serif" font-size="17">SHOP +10%</text>
          </g>
          <g transform="translate(38 156) rotate(6)">
            <rect width="82" height="44" rx="12" fill="#FFFFFF" stroke="#2A1912" stroke-width="2"/>
            <path d="M16 30L32 18L46 24L66 12" stroke="#16A34A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
        <circle cx="160" cy="126" r="88" fill="#FFFFFF" opacity="0.62"/>
        <!-- Loop Coins & Star Burst -->
        <g transform="translate(88 112)">
          <ellipse cx="72" cy="76" rx="64" ry="20" fill="#FF7200" stroke="#2A1912" stroke-width="2.2"/>
          <ellipse cx="72" cy="56" rx="64" ry="20" fill="#FF9238" stroke="#2A1912" stroke-width="2.2"/>
          <ellipse cx="72" cy="36" rx="64" ry="20" fill="#FFD000" stroke="#2A1912" stroke-width="2.2"/>
          <text x="72" y="42" text-anchor="middle" fill="#2A1912" font-family="Anton, sans-serif" font-size="18">LOOP +</text>
        </g>
        <!-- Celebratory Star Emblem -->
        <path d="M160 22L171 58L208 68L171 78L160 114L149 78L112 68L149 58Z" fill="#FF7200" stroke="#2A1912" stroke-width="2.2"/>
        <circle cx="72" cy="78" r="14" fill="#FFD000" stroke="#2A1912" stroke-width="2"/>
        <circle cx="248" cy="84" r="18" fill="#FFFFFF" stroke="#2A1912" stroke-width="2"/>
        <text x="248" y="91" text-anchor="middle" fill="#FF7200" font-family="Anton, sans-serif" font-size="17">%</text>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Mount All 4 DontBoardMe-Adapted Inter Sections inside #app
     ------------------------------------------------------------------------ */

  Dbm.mount = function mount() {
    const host = document.getElementById('app');
    if (!host) return;

    const data = Kelvi.DATA;
    const services = data.dbmServices;
    const steps = data.dbmProcess;
    const stories = data.dbmStories;
    const plans = data.dbmPlans;

    // 4 slots on the orbital wheel (left = active, bottom = next, top = prev, right = offscreen buffer)
    const wheelIcons = ['ic-transfer', 'ic-globe', 'ic-bag', 'ic-spark'];

    host.innerHTML = `
      <!-- SECTION 4A: NOSSOS SERVIÇOS (Concentric Circles + Orbital Wheel + Live Progress) -->
      <section class="dbm-services" data-theme="light">
        <div class="dbm-services__decor-orb" data-dbm-decor-orb aria-hidden="true">
          ${renderOrbSvg('gold')}
        </div>

        <div class="dbm-services__head">
          <h2 class="dbm-services__title reveal-target">
            <span class="reveal-line"><span>NOSSOS SERVIÇOS</span></span>
          </h2>
          <div class="dbm-services__arrow" aria-hidden="true">
            ${renderDownArrowSvg()}
          </div>
        </div>

        <div class="dbm-services__stage">
          <div class="dbm-services__big-circle" aria-hidden="true"></div>

          <div class="dbm-services__arena">
            <!-- Top-Left Animated Digit Roll "01 / 02 / 03" -->
            <div class="dbm-services__counter" aria-hidden="true">
              <span>0</span>
              <span class="dbm-services__digit-slot">
                ${services.map((s, i) => `
                  <span class="dbm-services__digit${i === 0 ? ' is-active' : ''}" data-dbm-digit="${i}">${s.num}</span>
                `).join('')}
              </span>
            </div>

            <!-- Centered Inner Soft Circle Stage -->
            <div class="dbm-services__circle">
              ${services.map((s, i) => `
                <div class="dbm-services__visual${i === 0 ? ' is-active' : ''}" data-dbm-visual="${i}" aria-label="${s.title}">
                  ${renderServiceArt(i)}
                </div>
              `).join('')}
            </div>

            <!-- Mobile Prev/Next Arrows -->
            <div class="dbm-services__mob-nav">
              <button class="dbm-services__mob-btn" type="button" data-dbm-svc-prev aria-label="Serviço anterior">
                <svg aria-hidden="true"><use href="#ic-back"/></svg>
              </button>
              <button class="dbm-services__mob-btn" type="button" data-dbm-svc-next aria-label="Próximo serviço">
                <svg aria-hidden="true"><use href="#ic-arrow"/></svg>
              </button>
            </div>

            <!-- Tilted Floating CTA Label -->
            <div class="dbm-services__cta-tilt">
              ${renderDbmButton('ABRIR CONTA', 'data-open-modal="cards"')}
            </div>

            <!-- Bottom-Left Live Progress Bar + Sliding Masked Title -->
            <div class="dbm-services__meta" aria-live="polite">
              <div class="dbm-progress" aria-hidden="true">
                <span class="dbm-progress__fill" id="dbm-progress-fill"></span>
              </div>
              <div class="dbm-services__titles-mask">
                ${services.map((s, i) => `
                  <h3 class="dbm-services__slide-title${i === 0 ? ' is-active' : ''}" data-dbm-stitle="${i}">${s.title}</h3>
                `).join('')}
              </div>
              <div class="dbm-services__desc-mask">
                ${services.map((s, i) => `
                  <p class="dbm-services__slide-desc${i === 0 ? ' is-active' : ''}" data-dbm-sdesc="${i}">${s.description}</p>
                `).join('')}
              </div>
            </div>

            <!-- Right-Edge 4-Slot Rotating Orbital Wheel (+90° / -90° counter-rotate) -->
            <div class="dbm-wheel" aria-label="Alternar serviço Inter">
              <div class="dbm-wheel__ring" aria-hidden="true"></div>
              <div class="dbm-wheel__rotor" id="dbm-wheel-rotor">
                <button class="dbm-wheel__slot dbm-wheel__slot--left" type="button" data-dbm-wheel-btn aria-label="Avançar serviço">
                  <span class="dbm-wheel__node" data-dbm-wheel-node><svg aria-hidden="true"><use href="#${wheelIcons[0]}"/></svg></span>
                </button>
                <button class="dbm-wheel__slot dbm-wheel__slot--bottom" type="button" data-dbm-wheel-btn aria-label="Avançar serviço">
                  <span class="dbm-wheel__node" data-dbm-wheel-node><svg aria-hidden="true"><use href="#${wheelIcons[1]}"/></svg></span>
                </button>
                <button class="dbm-wheel__slot dbm-wheel__slot--right" type="button" data-dbm-wheel-btn aria-label="Avançar serviço">
                  <span class="dbm-wheel__node" data-dbm-wheel-node><svg aria-hidden="true"><use href="#${wheelIcons[2]}"/></svg></span>
                </button>
                <button class="dbm-wheel__slot dbm-wheel__slot--top" type="button" data-dbm-wheel-btn aria-label="Avançar serviço">
                  <span class="dbm-wheel__node" data-dbm-wheel-node><svg aria-hidden="true"><use href="#${wheelIcons[3]}"/></svg></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 4B: COMO FUNCIONA? (Sticky 4-Card Rising Cascade + Parallax Step Badges) -->
      <section class="dbm-how" data-theme="light">
        <div class="dbm-how__desktop">
          <div class="dbm-how__sticky" data-dbm-how-sticky>
            <div class="dbm-how__wrap">
              <div class="dbm-how__big-circle" aria-hidden="true"></div>

              <!-- 4 Floating Mouse-Parallax Number Badges -->
              <div class="dbm-badge dbm-badge--1" data-dbm-badge="1" aria-hidden="true">1</div>
              <div class="dbm-badge dbm-badge--2" data-dbm-badge="2" aria-hidden="true">2</div>
              <div class="dbm-badge dbm-badge--3" data-dbm-badge="3" aria-hidden="true">3</div>
              <div class="dbm-badge dbm-badge--4" data-dbm-badge="4" aria-hidden="true">4</div>

              <!-- Centered Monumental Title & Summary -->
              <div class="dbm-how__backdrop">
                <h2 class="dbm-how__title reveal-target">
                  <span class="reveal-line"><span>COMO FUNCIONA?</span></span>
                </h2>
                <p class="dbm-how__desc">
                  Em poucos toques você abre sua conta digital gratuita e centraliza toda sua vida financeira no Super App Inter.
                </p>
              </div>

              <!-- 4 Rising Editorial Process Cards (Scrubbed 1:1 on Scroll) -->
              <div class="dbm-how__cards-layer">
                ${steps.map(st => `
                  <article class="dbm-pcard-wrap dbm-pcard-wrap--${st.id}" data-dbm-pcard="${st.id}" data-target-top="${st.top}" data-target-rot="${st.rotate}">
                    <div class="dbm-pcard">
                      <h3 class="dbm-pcard__title">${st.title}</h3>
                      <div class="dbm-pcard__body">
                        <p class="dbm-pcard__num">${st.number}</p>
                        <p class="dbm-pcard__desc">${st.description}</p>
                        <div class="dbm-pcard__art dbm-pcard__art--${st.tint}">
                          ${renderProcessArt(st.id)}
                        </div>
                      </div>
                    </div>
                  </article>
                `).join('')}
              </div>

              <div class="dbm-how__cta">
                ${renderDbmButton('ABRIR CONTA', 'data-open-modal="cards"')}
              </div>
            </div>
          </div>

          <div class="dbm-how__triggers" data-dbm-how-triggers aria-hidden="true"></div>
        </div>

        <!-- Dedicated Mobile Carousel for How It Works -->
        <div class="dbm-how__mobile">
          <div class="dbm-how__mob-circle" aria-hidden="true"></div>
          <h2 class="dbm-how__mob-title">COMO FUNCIONA?</h2>
          <div class="dbm-how__mob-track" id="dbm-mob-track">
            ${steps.map(st => `
              <article class="dbm-how__mob-slide">
                <div class="dbm-pcard">
                  <h3 class="dbm-pcard__title">${st.title}</h3>
                  <div class="dbm-pcard__body">
                    <p class="dbm-pcard__num">${st.number}</p>
                    <p class="dbm-pcard__desc">${st.description}</p>
                    <div class="dbm-pcard__art dbm-pcard__art--${st.tint}">
                      ${renderProcessArt(st.id)}
                    </div>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
          <div class="dbm-how__mob-dots" role="tablist" aria-label="Etapas do processo">
            ${steps.map((st, idx) => `
              <button class="dbm-how__mob-dot${idx === 0 ? ' is-active' : ''}" type="button" data-dbm-mob-dot="${idx}" aria-label="Ir para etapa ${st.id}"></button>
            `).join('')}
          </div>
          <p class="dbm-how__mob-desc">
            Em poucos toques você abre sua conta gratuita e centraliza toda sua vida financeira no Super App Inter.
          </p>
          <div class="dbm-how__mob-cta">
            ${renderDbmButton('ABRIR CONTA', 'data-open-modal="cards"')}
          </div>
        </div>
      </section>

      <!-- SECTION 4C: O SUPER APP QUE VOCÊ MERECE! + HISTÓRIAS REAIS (Dual Circles + Timeline + Trail Cursor) -->
      <section class="dbm-care" data-theme="light" data-dbm-care>
        <div class="dbm-care__wrap">
          <div class="dbm-care__sky-base" aria-hidden="true"></div>
          <div class="dbm-care__semicircle" data-dbm-semicircle aria-hidden="true"></div>
          <div class="dbm-care__circle-top" aria-hidden="true"></div>
          <div class="dbm-care__circle-ivory" aria-hidden="true"></div>

          <!-- Subtle Geometric Overlapping Spheres Band -->
          <svg class="dbm-care__arc-art" viewBox="0 0 1440 420" fill="none" aria-hidden="true">
            <circle cx="240" cy="210" r="190" stroke="#FFE2C9" stroke-width="3"/>
            <circle cx="580" cy="180" r="210" stroke="#FFE2C9" stroke-width="3"/>
            <circle cx="940" cy="200" r="200" stroke="#FFE2C9" stroke-width="3"/>
            <circle cx="1260" cy="190" r="185" stroke="#FFE2C9" stroke-width="3"/>
          </svg>

          <!-- Opposing Scroll-Scrubbed Giant Cream Orbs (+50% Y / -50% Y) -->
          <div class="dbm-care__orb-left" data-dbm-orb-left aria-hidden="true">
            ${renderOrbSvg('cream')}
          </div>
          <div class="dbm-care__orb-right" data-dbm-orb-right aria-hidden="true">
            ${renderOrbSvg('cream')}
          </div>

          <div class="dbm-care__content">
            <!-- Direct Monumental H2 — ZERO EYEBROW -->
            <h2 class="dbm-care__title reveal-target">
              <span class="reveal-line"><span>O SUPER APP QUE</span></span>
              <span class="reveal-line"><span>VOCÊ MERECE!</span></span>
            </h2>
            <p class="dbm-care__sub">
              Mais de 34 milhões de clientes simplificando Pix, investimentos, compras e viagens em um só lugar.
            </p>
            <div class="dbm-care__down-arrow" aria-hidden="true">
              ${renderDownArrowSvg()}
            </div>

            <!-- Interactive Horizontal Stories Timeline & Clickable Quote -->
            <div class="dbm-stories">
              <div class="dbm-stories__ruler-wrap">
                <div class="dbm-stories__ruler" role="tablist" aria-label="Histórias de clientes Inter">
                  ${stories.map((st, idx) => `
                    <button class="dbm-story-tab${idx === 0 ? ' is-active' : ''}" type="button" role="tab"
                      aria-selected="${idx === 0 ? 'true' : 'false'}" data-dbm-story-tab="${idx}">
                      <span class="dbm-story-tab__dot" aria-hidden="true"></span>
                      <span class="dbm-story-tab__num">${st.num}</span>
                      <span class="dbm-story-tab__name">${st.name}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="dbm-stories__quote-zone" id="dbm-quote-zone">
                <button class="dbm-stories__nav dbm-stories__nav--prev" type="button" data-dbm-story-prev aria-label="História anterior">
                  <svg aria-hidden="true"><use href="#ic-back"/></svg>
                </button>

                <button class="dbm-stories__quote-btn" type="button" id="dbm-open-story" aria-label="Ler história completa do cliente">
                  <span class="dbm-stories__quote-text" id="dbm-quote-text">${stories[0].excerpt}</span>
                  <span class="dbm-stories__read-hint">Ler história completa</span>
                </button>

                <button class="dbm-stories__nav dbm-stories__nav--next" type="button" data-dbm-story-next aria-label="Próxima história">
                  <svg aria-hidden="true"><use href="#ic-arrow"/></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Decorative Inter Orbs at Bottom Rim -->
          <div class="dbm-care__orb-mini dbm-care__orb-mini--1" data-dbm-parallax-orb aria-hidden="true">${renderOrbSvg('orange')}</div>
          <div class="dbm-care__orb-mini dbm-care__orb-mini--2" data-dbm-parallax-orb aria-hidden="true">${renderOrbSvg('gold')}</div>
          <div class="dbm-care__orb-mini dbm-care__orb-mini--3" data-dbm-parallax-orb aria-hidden="true">${renderOrbSvg('orange')}</div>
          <div class="dbm-care__orb-mini dbm-care__orb-mini--4" data-dbm-parallax-orb aria-hidden="true">${renderOrbSvg('gold')}</div>

          <!-- Curved Text Arc & Arrow Transitioning into Sky-Mist Section -->
          <div class="dbm-care__bottom-arc" aria-hidden="true">
            <svg class="dbm-care__arc-svg" viewBox="0 0 240 48">
              <defs>
                <path id="dbmCurvedArc" d="M18,12 Q120,44 222,12"/>
              </defs>
              <text>
                <textPath href="#dbmCurvedArc" startOffset="50%" text-anchor="middle">ATENDIMENTO 24 HORAS</textPath>
              </text>
            </svg>
            <div class="dbm-care__bottom-arrow" data-dbm-bottom-arrow>
              ${renderDownArrowSvg()}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 4D-1: PRECISA DE AJUDA? (Cool Inter Sky-Mist + 7 Parallax Orbs) -->
      <section class="dbm-help" data-theme="light">
        <div class="dbm-help__orbs" aria-hidden="true">
          <div class="dbm-float-orb dbm-float-orb--1" data-dbm-parallax-orb>${renderOrbSvg('orange')}</div>
          <div class="dbm-float-orb dbm-float-orb--2" data-dbm-parallax-orb>${renderOrbSvg('gold')}</div>
          <div class="dbm-float-orb dbm-float-orb--3" data-dbm-parallax-orb>${renderOrbSvg('orange')}</div>
          <div class="dbm-float-orb dbm-float-orb--4" data-dbm-parallax-orb>${renderOrbSvg('gold')}</div>
          <div class="dbm-float-orb dbm-float-orb--5" data-dbm-parallax-orb>${renderOrbSvg('orange')}</div>
          <div class="dbm-float-orb dbm-float-orb--6" data-dbm-parallax-orb>${renderOrbSvg('gold')}</div>
          <div class="dbm-float-orb dbm-float-orb--7" data-dbm-parallax-orb>${renderOrbSvg('orange')}</div>
        </div>

        <div class="dbm-help__inner">
          <h2 class="dbm-help__title reveal-target">
            <span class="reveal-line"><span>PRECISA DE</span></span>
            <span class="reveal-line"><span>AJUDA?</span></span>
          </h2>
          <p class="dbm-help__sub">
            FALE NO APP OU LIGUE <a class="dbm-help__link" href="#seven">3003-4070</a>.
          </p>
          <div class="dbm-help__cta">
            ${renderDbmButton('ABRIR CONTA', 'data-open-modal="cards"', 'dbm-btn--petrol')}
          </div>
        </div>
      </section>

      <!-- SECTION 4D-2: CONTA E BENEFÍCIOS (4-Column Staggered Deck + Sliding Arrow Card) -->
      <section class="dbm-plans" data-theme="light">
        <div class="dbm-plans__head">
          <svg class="dbm-plans__mark" viewBox="0 0 120 76" fill="currentColor" aria-hidden="true">
            <path d="M8 72h52l.3-1.4-51-10.4 1-5.6 51 10.8.4-2-48.2-20.5 2.1-5.7 48.3 20 1-1.4L22 24.4l4.4-6.9 42.5 31.3 1.3-1.7L36.7 5.3l8.2-6.6 33.2 39.9 1.4-1.3L60.2-11l11.7-4.9 18.2 47.4 1.4-.4V6h18.8v66H8Z"/>
          </svg>
          <h2 class="dbm-plans__title reveal-target">
            <span class="reveal-line"><span>CONTA E BENEFÍCIOS</span></span>
          </h2>
        </div>

        <div class="dbm-plans__grid reveal-target" id="dbm-plans-grid">
          ${plans.map((pl, idx) => `
            <div class="dbm-plan" style="--pi:${idx}">
              <div class="dbm-plan__card" data-open-modal="${pl.modal}">
                ${pl.popular ? `<span class="dbm-plan__badge">${pl.badge}</span>` : ''}
                <h3 class="dbm-plan__name">${pl.name}</h3>
                <div class="dbm-plan__metric-wrap">
                  <span class="dbm-plan__prefix">${pl.prefix}</span>
                  <strong class="dbm-plan__metric">${pl.metric}</strong>
                </div>
                <p class="dbm-plan__desc">${pl.description}</p>
                <span class="dbm-plan__saving">${pl.saving}</span>
              </div>
              <div class="dbm-plan__cta-wrap">
                ${renderDbmButton(pl.cta, `data-open-modal="${pl.modal}"`, 'dbm-btn--petrol dbm-btn--full')}
              </div>
            </div>
          `).join('')}

          <div class="dbm-plan" style="--pi:3">
            <button class="dbm-plan__explore" type="button" data-open-modal="cards">
              <span class="dbm-plan__explore-title">VER TODOS OS CARTÕES</span>
              <span class="dbm-plan__explore-circle" aria-hidden="true">
                <svg><use href="#ic-arrow"/></svg>
              </span>
            </button>
          </div>
        </div>
      </section>

      <!-- Per-Character Trailing Custom Cursor ("LER HISTÓRIA") -->
      <div class="dbm-cursor-trail" id="dbm-cursor-trail" aria-hidden="true">
        ${'LER HISTÓRIA'.split('').map((ch, idx) => `
          <span class="dbm-cursor-char" data-cidx="${idx}">${ch === ' ' ? '&nbsp;' : ch}</span>
        `).join('')}
      </div>

      <!-- Slide-Up Client Story Drawer Modal -->
      <div class="dbm-story-modal" id="dbm-story-modal" role="dialog" aria-modal="true" aria-labelledby="dbm-story-modal-author" hidden>
        <div class="dbm-story-modal__backdrop" data-dbm-close-story></div>
        <div class="dbm-story-modal__sheet">
          <div class="dbm-story-modal__head">
            <span class="dbm-story-modal__meta" id="dbm-story-modal-meta">HISTÓRIA 01 / 06</span>
            <button class="dbm-story-modal__close" type="button" data-dbm-close-story aria-label="Fechar história">
              <span></span><span></span>
            </button>
          </div>
          <div class="dbm-story-modal__body">
            <div class="dbm-story-modal__visual">
              <span class="dbm-story-modal__visual-num" id="dbm-story-modal-num">01</span>
              <span class="dbm-story-modal__visual-highlight" id="dbm-story-modal-highlight"></span>
            </div>
            <div class="dbm-story-modal__text">
              <div>
                <h3 class="dbm-story-modal__author" id="dbm-story-modal-author"></h3>
                <p class="dbm-story-modal__role" id="dbm-story-modal-role"></p>
              </div>
              <p class="dbm-story-modal__full" id="dbm-story-modal-full"></p>
              <div>
                ${renderDbmButton('ABRIR CONTA INTER', 'data-open-modal="cards" data-dbm-close-story')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     Interactive Controllers & 60fps Scroll / Pointer Choreography
     ------------------------------------------------------------------------ */

  let initialized = false;
  let motionEnabled = true;

  // Cached DOM refs for scroll/frame updates
  let dom = {};

  // Services Auto-Carousel & Wheel State
  let svcIdx = 0;
  let wheelAngle = 0;
  let svcTimer = 0;
  const SVC_DURATION = 5.0; // seconds per slide (matches dontboardme.com 5s)

  // Pointer parallax states
  let pointerX = 0;
  let pointerY = 0;
  let pointerActive = false;
  let decorX = 0;
  let decorY = 0;
  let badgePos = [];
  let orbPos = [];

  // Per-Character Trailing Cursor State ("LER HISTÓRIA")
  const CHAR_OFFSETS = [0, 10, 20, 31, 41, 51, 61, 69, 79, 89, 100, 110];
  let cursorActive = false;
  let cursorTargetX = 0;
  let cursorTargetY = 0;
  let charPos = [];

  // Stories State
  let activeStoryIdx = 0;

  function setService(nextIdx, direction) {
    const count = Kelvi.DATA.dbmServices.length;
    const prevIdx = svcIdx;
    svcIdx = ((nextIdx % count) + count) % count;
    svcTimer = 0;

    // Rotate orbital wheel +90° (or -90° on prev) & counter-rotate every inner icon!
    const stepDir = direction === -1 ? -1 : 1;
    wheelAngle += 90 * stepDir;
    if (dom.wheelRotor) {
      dom.wheelRotor.style.transform = `rotate(${wheelAngle}deg)`;
    }
    dom.wheelNodes.forEach(node => {
      node.style.transform = `rotate(${-wheelAngle}deg)`;
    });

    // Slot-roll digits
    dom.digits.forEach((el, i) => {
      el.classList.toggle('is-leaving', i === prevIdx && i !== svcIdx);
      el.classList.toggle('is-active', i === svcIdx);
    });

    // Vertical masked title swap
    dom.sTitles.forEach((el, i) => {
      el.classList.toggle('is-leaving', i === prevIdx && i !== svcIdx);
      el.classList.toggle('is-active', i === svcIdx);
    });

    // Descriptions & Center Visuals
    dom.sDescs.forEach((el, i) => el.classList.toggle('is-active', i === svcIdx));
    dom.sVisuals.forEach((el, i) => el.classList.toggle('is-active', i === svcIdx));
  }

  function setStory(idx) {
    const stories = Kelvi.DATA.dbmStories;
    activeStoryIdx = ((idx % stories.length) + stories.length) % stories.length;
    const st = stories[activeStoryIdx];

    dom.storyTabs.forEach((tab, i) => {
      const on = i === activeStoryIdx;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    if (dom.quoteText) {
      dom.quoteText.classList.add('is-switching');
      window.setTimeout(() => {
        dom.quoteText.textContent = st.excerpt;
        dom.quoteText.classList.remove('is-switching');
      }, 150);
    }
  }

  function openStoryModal() {
    const modal = dom.storyModal;
    if (!modal) return;
    const stories = Kelvi.DATA.dbmStories;
    const st = stories[activeStoryIdx];
    const total = String(stories.length).padStart(2, '0');

    const meta = document.getElementById('dbm-story-modal-meta');
    const num = document.getElementById('dbm-story-modal-num');
    const hl = document.getElementById('dbm-story-modal-highlight');
    const auth = document.getElementById('dbm-story-modal-author');
    const role = document.getElementById('dbm-story-modal-role');
    const full = document.getElementById('dbm-story-modal-full');

    if (meta) meta.textContent = `HISTÓRIA ${st.num} / ${total}`;
    if (num) num.textContent = st.num;
    if (hl) hl.textContent = st.highlight;
    if (auth) auth.textContent = st.name;
    if (role) role.textContent = st.role;
    if (full) full.textContent = st.fullText;

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeStoryModal() {
    const modal = dom.storyModal;
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
    }, 520);
  }

  Dbm.init = function init() {
    if (initialized) return;
    const host = document.getElementById('app');
    if (!host) return;
    initialized = true;
    motionEnabled = document.documentElement.classList.contains('kelvi-motion');

    dom = {
      servicesSec: host.querySelector('.dbm-services'),
      decorOrb: host.querySelector('[data-dbm-decor-orb]'),
      progressFill: document.getElementById('dbm-progress-fill'),
      wheelRotor: document.getElementById('dbm-wheel-rotor'),
      wheelNodes: [...host.querySelectorAll('[data-dbm-wheel-node]')],
      digits: [...host.querySelectorAll('[data-dbm-digit]')],
      sTitles: [...host.querySelectorAll('[data-dbm-stitle]')],
      sDescs: [...host.querySelectorAll('[data-dbm-sdesc]')],
      sVisuals: [...host.querySelectorAll('[data-dbm-visual]')],
      howTriggers: host.querySelector('[data-dbm-how-triggers]'),
      howSticky: host.querySelector('[data-dbm-how-sticky]'),
      pCards: [...host.querySelectorAll('[data-dbm-pcard]')],
      badges: [...host.querySelectorAll('[data-dbm-badge]')],
      careSec: host.querySelector('[data-dbm-care]'),
      orbLeft: host.querySelector('[data-dbm-orb-left]'),
      orbRight: host.querySelector('[data-dbm-orb-right]'),
      semicircle: host.querySelector('[data-dbm-semicircle]'),
      bottomArrow: host.querySelector('[data-dbm-bottom-arrow]'),
      parallaxOrbs: [...host.querySelectorAll('[data-dbm-parallax-orb]')],
      storyTabs: [...host.querySelectorAll('[data-dbm-story-tab]')],
      quoteZone: document.getElementById('dbm-quote-zone'),
      quoteText: document.getElementById('dbm-quote-text'),
      cursorTrail: document.getElementById('dbm-cursor-trail'),
      cursorChars: [...host.querySelectorAll('.dbm-cursor-char')],
      storyModal: document.getElementById('dbm-story-modal'),
      mobTrack: document.getElementById('dbm-mob-track'),
      mobDots: [...host.querySelectorAll('[data-dbm-mob-dot]')]
    };

    badgePos = dom.badges.map(() => ({ x: 0, y: 0 }));
    orbPos = dom.parallaxOrbs.map(() => ({ x: 0, y: 0 }));
    charPos = dom.cursorChars.map(() => ({ x: -200, y: -200 }));

    // Orbital wheel clicks + Mobile service prev/next
    host.querySelectorAll('[data-dbm-wheel-btn]').forEach(btn => {
      btn.addEventListener('click', () => setService(svcIdx + 1, 1));
    });
    const prevSvc = host.querySelector('[data-dbm-svc-prev]');
    const nextSvc = host.querySelector('[data-dbm-svc-next]');
    if (prevSvc) prevSvc.addEventListener('click', () => setService(svcIdx - 1, -1));
    if (nextSvc) nextSvc.addEventListener('click', () => setService(svcIdx + 1, 1));

    // Stories tabs & arrows
    dom.storyTabs.forEach(tab => {
      tab.addEventListener('click', () => setStory(Number(tab.dataset.dbmStoryTab)));
    });
    const prevStory = host.querySelector('[data-dbm-story-prev]');
    const nextStory = host.querySelector('[data-dbm-story-next]');
    if (prevStory) prevStory.addEventListener('click', () => setStory(activeStoryIdx - 1));
    if (nextStory) nextStory.addEventListener('click', () => setStory(activeStoryIdx + 1));

    // Story Modal open / close
    const openStoryBtn = document.getElementById('dbm-open-story');
    if (openStoryBtn) openStoryBtn.addEventListener('click', openStoryModal);
    host.querySelectorAll('[data-dbm-close-story]').forEach(el => {
      el.addEventListener('click', closeStoryModal);
    });
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') closeStoryModal();
    });

    // Per-Character Trailing Cursor on Quote Hover (Desktop)
    if (dom.quoteZone && dom.cursorTrail) {
      dom.quoteZone.addEventListener('pointerenter', ev => {
        if (window.innerWidth <= 860 || ev.pointerType === 'touch') return;
        cursorActive = true;
        cursorTargetX = ev.clientX;
        cursorTargetY = ev.clientY;
        charPos.forEach((cp, idx) => {
          cp.x = ev.clientX + (CHAR_OFFSETS[idx] || idx * 10) + 18;
          cp.y = ev.clientY - 12;
        });
        dom.cursorTrail.classList.add('is-visible');
      });

      dom.quoteZone.addEventListener('pointermove', ev => {
        if (!cursorActive) return;
        cursorTargetX = ev.clientX;
        cursorTargetY = ev.clientY;
      });

      dom.quoteZone.addEventListener('pointerleave', () => {
        cursorActive = false;
        dom.cursorTrail.classList.remove('is-visible');
      });
    }

    // Global desktop mouse tracker for magnetic orb, badges, and floating orbs
    window.addEventListener('pointermove', ev => {
      if (ev.pointerType === 'touch') return;
      pointerX = ev.clientX;
      pointerY = ev.clientY;
      pointerActive = true;
    }, { passive: true });

    // Mobile How It Works Carousel Dots Sync
    if (dom.mobTrack && dom.mobDots.length) {
      dom.mobTrack.addEventListener('scroll', () => {
        const slides = [...dom.mobTrack.children];
        if (!slides.length) return;
        const center = dom.mobTrack.scrollLeft + dom.mobTrack.clientWidth * 0.5;
        let best = 0;
        let bestDist = Infinity;
        slides.forEach((sl, idx) => {
          const mid = sl.offsetLeft + sl.offsetWidth * 0.5;
          const d = Math.abs(mid - center);
          if (d < bestDist) {
            bestDist = d;
            best = idx;
          }
        });
        dom.mobDots.forEach((dot, i) => dot.classList.toggle('is-active', i === best));
      }, { passive: true });

      dom.mobDots.forEach(dot => {
        dot.addEventListener('click', () => {
          const idx = Number(dot.dataset.dbmMobDot);
          const slide = dom.mobTrack.children[idx];
          if (slide) {
            dom.mobTrack.scrollTo({
              left: slide.offsetLeft - (dom.mobTrack.clientWidth - slide.offsetWidth) * 0.5,
              behavior: 'smooth'
            });
          }
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     Per-Frame 60fps Update (Called inside ScrollEngine tick)
     ------------------------------------------------------------------------ */

  Dbm.update = function update(dt, vw, vh) {
    if (!initialized) return;
    const isDesk = vw > 860;

    // 1. Services Auto-Advancing 5s Progress Bar + Magnetic Inter Orb
    if (dom.progressFill) {
      if (motionEnabled) {
        svcTimer += dt;
        if (svcTimer >= SVC_DURATION) {
          setService(svcIdx + 1, 1);
        }
        const pct = clamp(svcTimer / SVC_DURATION, 0, 1);
        dom.progressFill.style.transform = `scaleX(${pct.toFixed(4)})`;
      } else {
        dom.progressFill.style.transform = 'scaleX(1)';
      }
    }

    if (dom.decorOrb && dom.servicesSec && isDesk && motionEnabled && pointerActive) {
      const sr = dom.servicesSec.getBoundingClientRect();
      if (sr.top < vh && sr.bottom > 0) {
        const orbR = dom.decorOrb.getBoundingClientRect();
        const tx = clamp((pointerX - (orbR.left + orbR.width / 2)) / 24, -36, 36);
        const ty = clamp((pointerY - (orbR.top + orbR.height / 2)) / 24, -36, 36);
        decorX += (tx - decorX) * Math.min(1, dt * 4.5);
        decorY += (ty - decorY) * Math.min(1, dt * 4.5);
        dom.decorOrb.style.transform = `translate3d(${decorX.toFixed(1)}px, ${decorY.toFixed(1)}px, 0)`;
      }
    }

    // 2. How It Works: 1:1 Scroll-Scrubbed 4 Rising Tilted Cards + Active Badges
    if (dom.howTriggers && dom.howSticky && isDesk) {
      const trRect = dom.howTriggers.getBoundingClientRect();
      const totalH = Math.max(dom.howTriggers.offsetHeight, vh * 2);
      const segH = totalH / 4;
      const scrolledInto = vh - trRect.top; // 0 when triggers top touches bottom of viewport
      let highestActive = 0;

      dom.pCards.forEach((cardEl, idx) => {
        const targetTopPx = parseFloat(cardEl.dataset.targetTop) || 64;
        const targetRot = parseFloat(cardEl.dataset.targetRot) || 0;
        const p = motionEnabled
          ? clamp((scrolledInto - idx * segH) / (segH * 0.88), 0, 1)
          : 1;

        if (p > 0.06) highestActive = idx + 1;

        const stickyH = dom.howSticky.offsetHeight || vh;
        const startTopPx = stickyH + 28;
        const curTop = lerp(startTopPx, targetTopPx, p);
        const curRot = lerp(0, targetRot, p);

        cardEl.style.top = `${curTop.toFixed(1)}px`;
        cardEl.style.transform = `rotate(${curRot.toFixed(2)}deg)`;
      });

      // Light up current active badge + subtle opposing mouse parallax on all 4 badges
      const nx = pointerActive ? ((pointerX / Math.max(vw, 1)) * 100 - 50) * 0.48 : 0;
      const ny = pointerActive ? ((pointerY / Math.max(vh, 1)) * 100 - 50) * 0.48 : 0;

      dom.badges.forEach((badge, idx) => {
        const stepNum = Number(badge.dataset.dbmBadge);
        badge.classList.toggle('is-active', stepNum === highestActive);
        if (motionEnabled) {
          const sign = idx % 2 ? 1 : -1;
          const bp = badgePos[idx];
          bp.x += (nx * sign - bp.x) * Math.min(1, dt * 3.8);
          bp.y += (ny * sign - bp.y) * Math.min(1, dt * 3.8);
          badge.style.transform = `translate3d(${bp.x.toFixed(1)}%, ${bp.y.toFixed(1)}%, 0)`;
        }
      });
    }

    // 3. Care Section: Opposing Scroll-Scrubbed Giant Cream Orbs (+50% / -50% Y) & Semicircle
    if (dom.careSec && motionEnabled) {
      const cr = dom.careSec.getBoundingClientRect();
      if (cr.top < vh * 1.3 && cr.bottom > -vh * 0.3) {
        const orbP = clamp((vh - cr.top) / (vh * 1.15), 0, 1);
        if (dom.orbLeft) {
          dom.orbLeft.style.transform = `translate3d(0, ${(orbP * 50).toFixed(2)}%, 0)`;
        }
        if (dom.orbRight) {
          dom.orbRight.style.transform = `translate3d(0, ${(-orbP * 50).toFixed(2)}%, 0)`;
        }

        const semiP = clamp((vh - (cr.bottom - 380)) / (vh * 0.72), 0, 1);
        if (dom.semicircle) {
          const lift = lerp(120, 0, semiP);
          dom.semicircle.style.transform = `translate3d(-50%, ${lift.toFixed(1)}px, 0)`;
          dom.semicircle.style.opacity = lerp(0.06, 0.28, semiP).toFixed(3);
        }
        if (dom.bottomArrow) {
          const arrowY = lerp(-24, 14, semiP);
          dom.bottomArrow.style.transform = `translate3d(0, ${arrowY.toFixed(1)}px, 0)`;
        }
      }
    }

    // 4. Floating Inter Orbs Opposing Mouse Parallax (Care Rim + Help Section)
    if (isDesk && motionEnabled && pointerActive && dom.parallaxOrbs.length) {
      const vx = ((pointerX / Math.max(vw, 1)) * 100 - 50) / 5;
      const vy = ((pointerY / Math.max(vh, 1)) * 100 - 50) / 5;
      for (let i = 0; i < dom.parallaxOrbs.length; i++) {
        const sign = i % 2 ? 1 : -1;
        const tx = vx * sign + i * (sign * 1.8);
        const ty = vy * sign + i * (sign * 1.8);
        const st = orbPos[i];
        st.x += (tx - st.x) * Math.min(1, dt * 3.2);
        st.y += (ty - st.y) * Math.min(1, dt * 3.2);
        dom.parallaxOrbs[i].style.transform = `translate3d(${st.x.toFixed(1)}%, ${st.y.toFixed(1)}%, 0)`;
      }
    }

    // 5. Per-Character Trailing Cursor ("L E R   H I S T Ó R I A")
    if (cursorActive && isDesk && motionEnabled && dom.cursorChars.length) {
      for (let i = 0; i < dom.cursorChars.length; i++) {
        const cp = charPos[i];
        const goalX = cursorTargetX + (CHAR_OFFSETS[i] || i * 10) + 18;
        const goalY = cursorTargetY - 12;
        const speed = 1 - Math.exp(-dt * (16 / (1 + i * 0.22)));
        cp.x += (goalX - cp.x) * speed;
        cp.y += (goalY - cp.y) * speed;
        dom.cursorChars[i].style.transform = `translate3d(${cp.x.toFixed(1)}px, ${cp.y.toFixed(1)}px, 0)`;
      }
    }
  };
})(window);
