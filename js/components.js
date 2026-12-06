/* ==========================================================================
   KELVI — Reusable UI Component Builders
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});
  const UI = (Kelvi.UI = {});

  function icon(id, cls) {
    return `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#${id}"/></svg>`;
  }

  /**
   * Reusable 3D Kelvi Card (Front + Back with prominent "KELVI")
   */
  UI.renderCard = function renderCard(card, options) {
    const opts = options || {};
    const holder = Kelvi.DATA.holderName;
    const edgeHtml = opts.extruded
      ? `<span class="kcard-edge" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i style="--ek:${i + 1}"></i>`).join('')}</span>`
      : '';

    return `
      <div class="kcard-wrap${opts.flipped ? ' is-flipped' : ''}" data-card-wrap="${card.id}">
        ${edgeHtml}
        <div class="kcard kcard--front">
          <div class="kcard__clip ${card.finish}">
            <span class="kcard__grain" aria-hidden="true"></span>
            <span class="kcard__sheen" aria-hidden="true"></span>
            <div class="kcard__inner">
              <div class="kcard__top">
                <span class="kcard__brand">${icon('kelvi-logo-card')}</span>
                ${card.tierTag ? `<span class="kcard__tier-tag">${card.tierTag}</span>` : ''}
              </div>
              <div class="kcard__mid">
                <span class="kcard__chip">${icon(card.chip)}</span>
                ${icon('ic-nfc', 'kcard__nfc')}
              </div>
              <div class="kcard__bottom">
                <span class="kcard__holder-front">${holder}</span>
                <span class="kcard__network">${icon('kelvi-network')}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="kcard kcard--back">
          <div class="kcard__clip ${card.finish}">
            <span class="kcard__grain" aria-hidden="true"></span>
            <span class="kcard__sheen" aria-hidden="true"></span>
            <div class="kcard__back-inner">
              <div class="kcard__magstripe" aria-hidden="true"></div>
              <div class="kcard__sig-row">
                <div class="kcard__sig-strip" aria-hidden="true">${card.cvv}</div>
              </div>
              <div class="kcard__back-body">
                <span class="kcard__back-logo">${icon('kelvi-logo-card')}</span>
                <span class="kcard__holder-back">${holder}</span>
                <span class="kcard__number">${card.number}</span>
                <div class="kcard__meta-row">
                  <span>VAL ${card.valid}</span>
                  <span>CRÉDITO · DÉBITO</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  };

  /**
   * Reusable 3D Extruded Smartphone Body Stack
   */
  UI.renderPhoneBody = function renderPhoneBody() {
    const layers = Array.from({ length: 14 }, (_, idx) => `<i style="--k:${idx + 1}"></i>`).join('');
    return `
      <span class="phone__body" aria-hidden="true">
        ${layers}
        <b class="phone__back">
          ${icon('kelvi-logo-card', 'phone__back-mark')}
        </b>
      </span>
    `;
  };

  /**
   * Super App Screen 1 — Pix (with animated yield sparkline SVG)
   */
  UI.renderScreenPix = function renderScreenPix(active) {
    return `
      <div class="app-screen${active ? ' is-active' : ''}" data-app-screen="0">
        <div class="app-head">
          ${icon('ic-back')}
          <b>Pix</b>
          ${icon('ic-help')}
        </div>
        <div class="app-search">${icon('ic-search')} O que você quer fazer?</div>
        <div class="app-shortcuts">
          <span><i>${icon('ic-pay')}</i>Pagar</span>
          <span><i>${icon('ic-receive')}</i>Receber</span>
          <span><i>${icon('ic-transfer')}</i>Transferir</span>
          <span><i>${icon('ic-key')}</i>Chave Pix</span>
        </div>
        <div class="app-metric-card">
          <div class="app-metric-card__left">
            <span class="app-metric-card__icon">${icon('ic-shield')}</span>
            <div>
              <small>Meus limites Pix</small>
              <b>R$ 5.000,00</b>
            </div>
          </div>
          <svg class="mini-spark" viewBox="0 0 88 36" aria-hidden="true">
            <path class="mini-spark__area" d="M2 30 C 16 28, 22 22, 34 23 C 46 24, 52 13, 66 11 C 74 10, 80 6, 86 4 L 86 35 L 2 35 Z"/>
            <path class="mini-spark__line" d="M2 30 C 16 28, 22 22, 34 23 C 46 24, 52 13, 66 11 C 74 10, 80 6, 86 4"/>
            <circle class="mini-spark__dot" cx="86" cy="4" r="3"/>
          </svg>
        </div>
        <p class="app-section-label">Últimas transações <em>Ver todas</em></p>
        <div class="app-tx">
          <i>${icon('ic-receive')}</i>
          <div><b>Pix recebido</b><small>João Silva</small></div>
          <strong class="is-positive">+ R$ 200,00</strong>
        </div>
        <div class="app-tx">
          <i>${icon('ic-pay')}</i>
          <div><b>Boleto pago</b><small>Conta de luz</small></div>
          <strong>- R$ 89,90</strong>
        </div>
        <div class="app-tx">
          <i>${icon('ic-transfer')}</i>
          <div><b>Pix enviado</b><small>Ana Costa</small></div>
          <strong>- R$ 45,00</strong>
        </div>
      </div>
    `;
  };

  /**
   * Super App Screen 2 — Global Account (with animated FX curve chart SVG)
   */
  UI.renderScreenGlobal = function renderScreenGlobal() {
    return `
      <div class="app-screen" data-app-screen="1">
        <div class="app-head">
          ${icon('ic-back')}
          <b>Global Account</b>
          ${icon('ic-help')}
        </div>
        <div class="global-balance">
          <div class="global-balance__top">
            <small><span class="flag-us" aria-hidden="true"></span>Saldo em dólar</small>
            <span class="global-balance__badge">USD +1,4%</span>
          </div>
          <b>US$ 1.250,00</b>
          <svg class="fx-chart" viewBox="0 0 180 38" aria-hidden="true">
            <path class="fx-chart__fill" d="M2 30 C 26 26, 40 31, 64 22 C 88 13, 108 20, 134 11 C 154 5, 166 8, 178 4 L 178 38 L 2 38 Z"/>
            <path class="fx-chart__path" d="M2 30 C 26 26, 40 31, 64 22 C 88 13, 108 20, 134 11 C 154 5, 166 8, 178 4"/>
          </svg>
        </div>
        <div class="app-pill-actions">
          <span>Converter</span>
          <span>Enviar</span>
          <span>Cartão</span>
        </div>
        <div class="mini-global-card">
          <span>Cartão de débito · KELVI</span>
          <b>Global Account</b>
          ${icon('kelvi-logo-card')}
        </div>
        <p class="app-section-label">Movimentações <em>Ver todas</em></p>
        <div class="app-tx">
          <i>${icon('ic-plane')}</i>
          <div><b>Passagem aérea</b><small>Viagens</small></div>
          <strong>- US$ 320,00</strong>
        </div>
        <div class="app-tx">
          <i>${icon('ic-bag')}</i>
          <div><b>Compra em Nova York</b><small>Loja de roupas</small></div>
          <strong>- US$ 42,00</strong>
        </div>
      </div>
    `;
  };

  /**
   * Super App Screen 3 — Inter Shop & Cashback (with discrete animated bar chart)
   */
  UI.renderScreenShop = function renderScreenShop(isStaticActive) {
    const bars = [
      { m: 'Jul', h: '34%', d: '0.05s' },
      { m: 'Ago', h: '52%', d: '0.10s' },
      { m: 'Set', h: '46%', d: '0.15s' },
      { m: 'Out', h: '68%', d: '0.20s' },
      { m: 'Nov', h: '78%', d: '0.25s' },
      { m: 'Dez', h: '100%', d: '0.30s', peak: true }
    ];

    return `
      <div class="app-screen${isStaticActive ? ' is-active' : ''}" data-app-screen="2">
        <div class="app-head">
          ${icon('ic-back')}
          <b>Inter Shop</b>
          ${icon('ic-cart')}
        </div>
        <div class="app-search">${icon('ic-search')} Buscar lojas e produtos</div>
        <div class="cashback-banner">
          <small>Seu cashback</small>
          <b>R$ 38,40</b>
          <span class="cashback-banner__cta">Resgatar</span>
        </div>
        <div class="cashback-bars" aria-hidden="true">
          ${bars.map(b => `
            <div class="cashback-bars__col${b.peak ? ' is-peak' : ''}">
              <div class="cashback-bars__bar" style="--h:${b.h};--bd:${b.d}"></div>
              <span>${b.m}</span>
            </div>
          `).join('')}
        </div>
        <p class="app-section-label">Categorias</p>
        <div class="app-cats">
          <span><i>${icon('ic-plane')}</i>Viagens</span>
          <span><i>${icon('ic-screen')}</i>Eletrônicos</span>
          <span><i>${icon('ic-fashion')}</i>Moda</span>
          <span><i>${icon('ic-cart')}</i>Mercado</span>
        </div>
        <p class="app-section-label">Mais cashback hoje <em>Ver todos</em></p>
        <div class="app-offers">
          <span><i></i><b>Fone sem fio</b><small>8% cashback</small></span>
          <span><i></i><b>Tênis de corrida</b><small>10% cashback</small></span>
        </div>
      </div>
    `;
  };

  UI.renderStatusRing = function renderStatusRing(state) {
    return `
      <span class="status-ring" data-state="${state || 'pending'}" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <circle class="status-ring__track" cx="12" cy="12" r="9"/>
          <circle class="status-ring__arc" cx="12" cy="12" r="9"/>
          <path class="status-ring__check" d="M8 12.4 10.8 15.2 16.5 9"/>
        </svg>
      </span>
    `;
  };

  /**
   * Seven IA Chat Screen (Live interactive or Static Bridge Variant)
   */
  UI.renderKoraChat = function renderKoraChat(mode) {
    const d = Kelvi.DATA.koraDemo;
    const isInteractive = mode === 'live';
    const isCompleted = mode === 'done';

    return `
      <div class="kora-chat">
        <div class="kora-chat__head">
          ${icon('ic-back', 'kora-chat__back')}
          <span class="kora-chat__avatar">${icon('ic-spark')}</span>
          <b>Seven</b>
          ${isInteractive ? '<button class="kora-chat__replay" type="button" data-kora-replay>Rever</button>' : ''}
        </div>
        <div class="kora-chat__body">
          <p class="kora-chat__hello">${d.greeting}</p>
          ${mode === 'intro' ? '' : `
            <p class="kora-chat__user${isInteractive ? ' is-empty' : ''}"${isInteractive ? ' data-kora-user' : ''}>
              <span class="kora-chat__typed"${isInteractive ? ' data-kora-typed' : ''}>${isCompleted ? d.prompt : ''}</span>${isInteractive ? '<span class="kora-chat__cursor" data-kora-cursor></span>' : ''}
            </p>
            <ul class="kora-chat__steps"${isInteractive ? ' data-kora-steps' : ''}>
              ${d.steps.map((step, idx) => `
                <li class="${isCompleted ? 'is-visible' : ''}" data-step-idx="${idx}">
                  ${UI.renderStatusRing(isCompleted ? 'done' : 'pending')}
                  <span>${step}</span>
                </li>
              `).join('')}
            </ul>
            <div class="kora-chat__confirm${isCompleted ? ' is-visible is-done' : ''}"${isInteractive ? ' data-kora-confirm' : ''}>
              <b>Você confirma os dados para o pagamento?</b>
              <p>Nome: ${d.recipient}<br>Instituição: ${d.institution}<br>Valor: ${d.amount}</p>
              <div class="kora-chat__btns">
                <button class="kora-chat__btn kora-chat__btn--yes" type="button"${isInteractive ? ' data-kora-yes' : ''}>Confirmar</button>
                <button class="kora-chat__btn kora-chat__btn--no" type="button"${isInteractive ? ' data-kora-no' : ''}>Cancelar</button>
              </div>
            </div>
            <div class="kora-chat__done${isCompleted ? ' is-visible' : ''}"${isInteractive ? ' data-kora-done' : ''}>
              <i>${icon('ic-check')}</i>
              <div>
                <b>Pix enviado</b>
                <small>${d.amount} para ${d.recipient}</small>
              </div>
            </div>
          `}
        </div>
        <div class="kora-chat__input">
          <span>Fale com a Seven...</span>
          ${icon('ic-mic')}
        </div>
      </div>
    `;
  };

  /**
   * Mount All Dynamic UI Sections into the Page
   */
  UI.mountAll = function mountAll() {
    const data = Kelvi.DATA;

    // 1. Marquee Rows
    document.querySelectorAll('[data-marquee-row]').forEach((row, rIdx) => {
      const track = row.querySelector('[data-marquee-track]');
      const words = data.marqueeRows[rIdx] || data.marqueeRows[0];
      const segHtml = words.map(w => `<span>${w}</span><span class="marquee__dot" aria-hidden="true">•</span>`).join('');
      track.innerHTML = Array.from({ length: 4 }, (_, i) =>
        `<div class="marquee__segment"${i > 0 ? ' aria-hidden="true"' : ''}>${segHtml}</div>`
      ).join('');
    });

    // 2. Global 3D Flying Card Stage (Hero flagship Inter Orange card + 9 translucent blades)
    const flightStage = document.getElementById('card-flight-stage');
    if (flightStage) {
      const ghostCount = 9;
      const ghosts = Array.from({ length: ghostCount }, (_, idx) => {
        const t = idx / (ghostCount - 1);
        const r = 255;
        const g = Math.round(244 - (244 - 186) * t);
        const b = Math.round(230 - (230 - 134) * t);
        return `<div class="flight-ghost" data-ghost="${idx}" style="z-index:${ghostCount - idx};background:linear-gradient(135deg, rgba(${r},${g},${b},0.68), rgba(255,${Math.min(255, g + 8)},${Math.min(255, b + 14)},0.34));opacity:0;"></div>`;
      }).join('');

      flightStage.innerHTML = `
        ${ghosts}
        <div class="flight-hero-card" id="flight-hero-card" style="z-index:20;">
          ${UI.renderCard(data.cards[0], { extruded: true })}
        </div>
      `;
    }

    // 3. Four Cards Cascade + Legend
    const cascadeStage = document.getElementById('cascade-stage');
    const cascadeLegend = document.getElementById('cascade-legend');
    if (cascadeStage && cascadeLegend) {
      cascadeStage.innerHTML = data.cards.map((card, idx) => `
        <figure class="cascade__slot" data-cc="${idx}" tabindex="0" role="button" aria-label="Cartão Inter ${card.name} — clique para girar e ver o verso">
          ${UI.renderCard(card)}
          ${idx === 0 ? `
            <span class="cascade__corner cascade__corner--tl"></span>
            <span class="cascade__corner cascade__corner--tr"></span>
            <span class="cascade__corner cascade__corner--bl"></span>
            <span class="cascade__corner cascade__corner--br"></span>
          ` : ''}
        </figure>
      `).join('');

      cascadeLegend.innerHTML = data.cards.map((card, idx) => `
        <li class="cascade__item" data-cc-legend="${idx}">
          <button class="cascade__tier-btn${idx === 0 ? ' is-selected' : ''}" type="button" data-select-card="${idx}">
            <b>${card.name}</b>
            <span class="cascade__rate">1 ponto a cada <strong data-counter-target="${card.rate}" data-counter-decimals="${card.decimals}">R$ 0</strong></span>
          </button>
        </li>
      `).join('');
    }

    // 4. Super App Chapter Slides + 3D Phone + Floating Pills
    const chapterSlides = document.getElementById('chapter-slides');
    if (chapterSlides) {
      chapterSlides.innerHTML = data.chapters.map((ch, idx) => `
        <div class="chapter__slide${idx === 0 ? ' is-active' : ''}" data-chapter-slide="${idx}">
          <h3 class="chapter__headline">
            <span>${ch.lines[0]}</span>
            <span><em>${ch.lines[1]}</em></span>
          </h3>
          <p class="chapter__copy">${ch.copy}</p>
        </div>
      `).join('');
    }

    const appPhoneMount = document.getElementById('superapp-phone-mount');
    if (appPhoneMount) {
      appPhoneMount.innerHTML = `
        <div class="phone" data-app-phone aria-label="Prévia interativa do Super App Inter">
          ${UI.renderPhoneBody()}
          <div class="phone__screen">
            <div class="app-status"><b>9:41</b><span class="app-status__bars"></span></div>
            ${UI.renderScreenPix(true)}
            ${UI.renderScreenGlobal()}
            ${UI.renderScreenShop(false)}
            <div class="app-tabbar" data-app-tabbar>
              <span class="is-active">Início</span>
              <span>Pix</span>
              <span>Global</span>
              <span>Shop</span>
            </div>
          </div>
        </div>
      `;
    }

    const floatingPills = document.getElementById('floating-pills');
    if (floatingPills) {
      floatingPills.innerHTML = data.floatingPills.map((p, idx) => `
        <div class="float-pill" data-pill-chapter="${p.chapter}" data-side="${p.side}" style="--fx:${p.fx}" data-pill-idx="${idx}">
          <i>${icon(p.icon)}</i>
          <div>
            <small>${p.label}</small>
            <b${p.positive ? ' class="is-positive"' : ''}>${p.value}</b>
          </div>
        </div>
      `).join('');
    }

    // 5. Kora IA Capability Cards + 3D Chat Phone
    const koraCards = document.getElementById('kora-cards');
    if (koraCards) {
      koraCards.innerHTML = data.koraCapabilities.map((cap, idx) => `
        <li class="kora-card" data-c="${idx}">
          <div class="kora-card__top">
            <span class="kora-card__icon">${icon(cap.icon)}</span>
            ${UI.renderStatusRing('pending')}
          </div>
          <span>${cap.title}</span>
        </li>
      `).join('');
    }

    const koraPhoneMount = document.getElementById('kora-phone-mount');
    if (koraPhoneMount) {
      koraPhoneMount.innerHTML = `
        <div class="phone phone--kora" data-kora-phone aria-label="Demonstração de conversa com a Seven">
          ${UI.renderPhoneBody()}
          <div class="phone__screen">
            <div class="app-status"><b>9:41</b><span class="app-status__bars"></span></div>
            ${UI.renderKoraChat('live')}
          </div>
        </div>
      `;
    }

    // 6. Seamless Spatial Phone Bridge (App -> Kora -> Final CTA)
    const bridgeStage = document.getElementById('bridge-stage');
    if (bridgeStage) {
      bridgeStage.innerHTML = `
        <div class="phone bridge-phone" data-bridge-phone data-face="app">
          ${UI.renderPhoneBody()}
          <div class="phone__screen">
            <div class="app-status"><b>9:41</b><span class="app-status__bars"></span></div>
            <div class="bridge-face bridge-face--app">
              ${UI.renderScreenShop(true)}
              <div class="app-tabbar">
                <span>Início</span><span>Pix</span><span>Global</span><span class="is-active">Shop</span>
              </div>
            </div>
            <div class="bridge-face bridge-face--kora">
              ${UI.renderKoraChat('intro')}
            </div>
            <div class="bridge-face bridge-face--koradone">
              ${UI.renderKoraChat('done')}
            </div>
            <div class="bridge-face bridge-face--final"></div>
          </div>
        </div>
      `;
    }
  };
})(window);
