/* ==========================================================================
   INTER SUPER APP — Application Bootstrap & Interactive Controls
   - Card flip interactions ("KELVI" on card front & back)
   - Pointer-reactive elastic 3D tilt in Hero
   - Clickable Super App chapter selector
   - Interactive Seven IA confirmation & replay
   - Responsive Mobile Navigation Sheet
   - Interactive Card Showcase & App Download Modal (no credential collection)
   ========================================================================== */

(function (global) {
  'use strict';

  const Kelvi = (global.Kelvi = global.Kelvi || {});

  function initInteractions() {
    const state = Kelvi.state;

    // 1. Smooth Anchor Navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', ev => {
        const id = link.getAttribute('href').slice(1);
        const target = id === 'topo' ? null : document.getElementById(id);
        if (id !== 'topo' && !target) return;
        ev.preventDefault();
        closeMobileSheet();
        const y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
        Kelvi.ScrollEngine.scrollToY(y);
      });
    });

    // 2. Mobile Navigation Drawer Toggle
    const burger = document.querySelector('[data-burger]');
    const sheet = document.getElementById('mobile-nav-sheet');

    function closeMobileSheet() {
      if (!burger || !sheet) return;
      burger.setAttribute('aria-expanded', 'false');
      sheet.classList.remove('is-open');
      window.setTimeout(() => {
        if (!sheet.classList.contains('is-open')) sheet.hidden = true;
      }, 280);
    }

    if (burger && sheet) {
      burger.addEventListener('click', () => {
        const willOpen = !sheet.classList.contains('is-open');
        if (willOpen) {
          sheet.hidden = false;
          requestAnimationFrame(() => sheet.classList.add('is-open'));
          burger.setAttribute('aria-expanded', 'true');
        } else {
          closeMobileSheet();
        }
      });

      document.addEventListener('click', ev => {
        if (!sheet.classList.contains('is-open')) return;
        if (!ev.target.closest('[data-header]')) closeMobileSheet();
      });
    }

    // 3. Hero Card Pointer Elastic 3D Tilt & Click-to-Flip
    const heroStage = document.querySelector('[data-hero-stage]');
    const flipHeroBtn = document.querySelector('[data-flip-hero]');

    if (heroStage) {
      heroStage.addEventListener('pointermove', ev => {
        const r = heroStage.getBoundingClientRect();
        const nx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((ev.clientY - r.top) / r.height - 0.5) * 2;
        state.pointerTiltY = nx;
        state.pointerTiltX = -ny;
      });

      heroStage.addEventListener('pointerleave', () => {
        state.pointerTiltX = 0;
        state.pointerTiltY = 0;
      });
    }

    if (flipHeroBtn) {
      flipHeroBtn.addEventListener('click', () => {
        if (state.introActive) return;
        state.heroFlipped = !state.heroFlipped;
        const hint = flipHeroBtn.querySelector('.hero__card-hint');
        if (hint) {
          hint.textContent = state.heroFlipped ? 'Ver frente do cartão' : 'Clique para girar o cartão';
        }
      });
    }

    // 4. Cascade Cards Interactive Flip & Tier Legend Selection
    const cascadeSlots = [...document.querySelectorAll('.cascade__slot')];
    const tierBtns = [...document.querySelectorAll('[data-select-card]')];
    const flipAllBtn = document.querySelector('[data-flip-all]');
    let allFlipped = false;

    function toggleSlotFlip(slot) {
      const wrap = slot.querySelector('.kcard-wrap');
      if (!wrap) return;
      wrap.classList.toggle('is-flipped');
    }

    cascadeSlots.forEach((slot, idx) => {
      slot.addEventListener('click', () => {
        toggleSlotFlip(slot);
        selectTier(idx);
      });
      slot.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleSlotFlip(slot);
          selectTier(idx);
        }
      });
    });

    function selectTier(idx) {
      tierBtns.forEach((b, i) => b.classList.toggle('is-selected', i === idx));
      cascadeSlots.forEach((s, i) => s.classList.toggle('is-focused', i === idx));
    }

    tierBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.selectCard);
        selectTier(idx);
        const slot = cascadeSlots[idx];
        if (slot) toggleSlotFlip(slot);
      });
    });

    if (flipAllBtn) {
      flipAllBtn.addEventListener('click', () => {
        allFlipped = !allFlipped;
        cascadeSlots.forEach(slot => {
          const wrap = slot.querySelector('.kcard-wrap');
          if (wrap) wrap.classList.toggle('is-flipped', allFlipped);
        });
        const label = flipAllBtn.querySelector('span');
        if (label) label.textContent = allFlipped ? 'Ver frente' : 'Ver verso';
      });
    }

    // 5. Super App Clickable Chapter Pills
    document.querySelectorAll('[data-chapter-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.chapterJump);
        Kelvi.ScrollEngine.jumpToChapter(idx);
      });
    });

    // 6. Seven IA Interactive Chat Controls (Confirm / Cancel / Replay)
    const koraYes = document.querySelector('[data-kora-yes]');
    const koraNo = document.querySelector('[data-kora-no]');
    const koraReplay = document.querySelector('[data-kora-replay]');

    if (koraYes) {
      koraYes.addEventListener('click', () => {
        state.koraCancelled = false;
        state.koraManualStage = 6;
        window.setTimeout(() => {
          state.koraManualStage = 7;
        }, 320);
      });
    }

    if (koraNo) {
      koraNo.addEventListener('click', () => {
        state.koraCancelled = true;
        state.koraManualStage = 4;
      });
    }

    if (koraReplay) {
      koraReplay.addEventListener('click', () => {
        Kelvi.ScrollEngine.replayKoraDemo();
      });
    }

    // 7. Interactive Card Showcase & App Download Modal (Safe Concept Preview)
    const modal = document.getElementById('kelvi-modal');
    const dialog = document.getElementById('modal-dialog');
    let selectedCardIdx = 0;
    let modalCardFlipped = false;
    let lastFocused = null;

    function renderModal(mode, storeName) {
      const cards = Kelvi.DATA.cards;
      const card = cards[selectedCardIdx] || cards[0];

      if (mode === 'download') {
        dialog.innerHTML = `
          <div class="kelvi-modal__header">
            <div>
              <h3 class="kelvi-modal__title" id="modal-title">Baixe o Super App Inter</h3>
              <p class="kelvi-modal__subtitle">Disponível gratuitamente na ${storeName || 'App Store e Google Play'}.</p>
            </div>
            <button class="kelvi-modal__close" type="button" data-close-modal aria-label="Fechar janela">
              <svg aria-hidden="true"><use href="#ic-close"/></svg>
            </button>
          </div>
          <div class="kelvi-modal__qr-grid">
            <div class="kelvi-modal__qr" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="#161616">
                <rect x="4" y="4" width="28" height="28" rx="4" fill="none" stroke="#161616" stroke-width="6"/>
                <rect x="12" y="12" width="12" height="12" rx="2" fill="#FF7200"/>
                <rect x="68" y="4" width="28" height="28" rx="4" fill="none" stroke="#161616" stroke-width="6"/>
                <rect x="76" y="12" width="12" height="12" rx="2"/>
                <rect x="4" y="68" width="28" height="28" rx="4" fill="none" stroke="#161616" stroke-width="6"/>
                <rect x="12" y="76" width="12" height="12" rx="2"/>
                <rect x="40" y="8" width="8" height="8"/><rect x="52" y="8" width="8" height="8"/>
                <rect x="40" y="20" width="8" height="14"/><rect x="52" y="24" width="8" height="8"/>
                <rect x="8" y="42" width="10" height="8"/><rect x="24" y="42" width="12" height="8"/>
                <rect x="42" y="42" width="16" height="16" rx="3" fill="#FF7200"/>
                <rect x="64" y="42" width="10" height="8"/><rect x="80" y="42" width="14" height="8"/>
                <rect x="42" y="64" width="8" height="10"/><rect x="56" y="64" width="12" height="8"/>
                <rect x="74" y="64" width="8" height="16"/><rect x="86" y="64" width="8" height="8"/>
                <rect x="42" y="82" width="16" height="12"/><rect x="64" y="84" width="10" height="10"/>
                <rect x="82" y="80" width="12" height="14"/>
              </svg>
            </div>
            <div>
              <b style="display:block;font-size:17px;margin-bottom:6px">Tudo no seu celular</b>
              <p style="font-size:14.5px;color:var(--ink-secondary);line-height:1.5">
                Conta digital gratuita, cartão sem anuidade, Global Account, Inter Shop com cashback e a Seven no Super App.
              </p>
            </div>
          </div>
          <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap">
            <a class="btn-primary kelvi-modal__submit" href="https://inter.co/" target="_blank" rel="noopener noreferrer">
              <span class="btn-primary__label" data-label="Ir para inter.co"><span>Ir para inter.co</span></span>
              <svg class="btn-primary__arrow" aria-hidden="true"><use href="#ic-arrow"/></svg>
            </a>
          </div>
        `;
        return;
      }

      dialog.innerHTML = `
        <div class="kelvi-modal__header">
          <div>
            <h3 class="kelvi-modal__title" id="modal-title">Cartão Inter ${card.name}</h3>
            <p class="kelvi-modal__subtitle">${card.perk}</p>
          </div>
          <button class="kelvi-modal__close" type="button" data-close-modal aria-label="Fechar janela">
            <svg aria-hidden="true"><use href="#ic-close"/></svg>
          </button>
        </div>

        <div class="kelvi-modal__preview">
          <div class="kelvi-modal__card-wrap" id="modal-card-preview" title="Clique para girar e ver o verso">
            ${Kelvi.UI.renderCard(card, { flipped: modalCardFlipped })}
          </div>
        </div>

        <div class="kelvi-modal__tiers" role="radiogroup" aria-label="Categoria do cartão">
          ${cards.map((c, idx) => `
            <button class="kelvi-modal__tier${idx === selectedCardIdx ? ' is-selected' : ''}" type="button" data-modal-tier="${idx}">
              ${c.name}
            </button>
          `).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:16px;background:var(--surface-soft);margin-bottom:18px;font-size:14px">
          <span><strong>Loop:</strong> 1 ponto a cada ${card.rateLabel}</span>
          <button class="cards__flip-tip" type="button" data-modal-flip>
            <svg aria-hidden="true"><use href="#ic-flip"/></svg>
            <span>${modalCardFlipped ? 'Ver frente' : 'Ver verso (KELVI)'}</span>
          </button>
        </div>

        <a class="btn-primary kelvi-modal__submit" href="https://inter.co/" target="_blank" rel="noopener noreferrer">
          <span class="btn-primary__label" data-label="Conhecer no site oficial"><span>Conhecer no site oficial</span></span>
          <svg class="btn-primary__arrow" aria-hidden="true"><use href="#ic-arrow"/></svg>
        </a>
      `;

      const preview = dialog.querySelector('#modal-card-preview');
      const flipBtn = dialog.querySelector('[data-modal-flip]');
      const doFlip = () => {
        modalCardFlipped = !modalCardFlipped;
        const wrap = preview && preview.querySelector('.kcard-wrap');
        if (wrap) wrap.classList.toggle('is-flipped', modalCardFlipped);
        const span = flipBtn && flipBtn.querySelector('span');
        if (span) span.textContent = modalCardFlipped ? 'Ver frente' : 'Ver verso (KELVI)';
      };

      if (preview) {
        preview.style.cursor = 'pointer';
        preview.addEventListener('click', doFlip);
      }
      if (flipBtn) {
        flipBtn.addEventListener('click', doFlip);
      }

      dialog.querySelectorAll('[data-modal-tier]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedCardIdx = Number(btn.dataset.modalTier);
          renderModal('cards');
        });
      });
    }

    function openModal(mode, storeName) {
      if (!modal || !dialog) return;
      lastFocused = document.activeElement;
      modalCardFlipped = false;
      closeMobileSheet();
      renderModal(mode, storeName);
      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      const closeBtn = dialog.querySelector('[data-close-modal]');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!modal.classList.contains('is-open')) modal.hidden = true;
      }, 320);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.addEventListener('click', ev => {
      const opener = ev.target.closest('[data-open-modal]');
      if (opener) {
        ev.preventDefault();
        openModal(opener.dataset.openModal, opener.dataset.store);
        return;
      }
      if (ev.target.closest('[data-close-modal]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') {
        if (modal && modal.classList.contains('is-open')) closeModal();
        closeMobileSheet();
      }
    });
  }

  function bootstrap() {
    Kelvi.UI.mountAll();
    if (Kelvi.DbmSections) Kelvi.DbmSections.mount();
    if (Kelvi.SotyFinale) Kelvi.SotyFinale.mount();
    Kelvi.ScrollEngine.init();
    if (Kelvi.DbmSections) Kelvi.DbmSections.init();
    if (Kelvi.SotyFinale) Kelvi.SotyFinale.init();
    if (Kelvi.Canvas3D) Kelvi.Canvas3D.init(Kelvi.state);
    initInteractions();

    const fontWait = document.fonts && document.fonts.ready
      ? Promise.race([document.fonts.ready, new Promise(res => setTimeout(res, 900))])
      : Promise.resolve();

    fontWait.then(() => {
      requestAnimationFrame(() => {
        document.body.classList.add('is-ready');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})(window);
