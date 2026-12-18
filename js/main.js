/**
 * MHR Studio — Script Utama Landing Page
 * - Dwibahasa EN (default) / ID tersimpan di localStorage
 * - Render dinamis seluruh section dari js/data.js
 * - Toggle tema terang (default) & gelap dengan animasi lingkaran membesar
 * - Tumpukan kartu hero (auto 3 detik, smooth di awal -> cepat ke tepi canvas, swipe jari, morph dot)
 * - Scroll fade-in halus bertahap (jeda 0,3 detik, IntersectionObserver sekali saja)
 * - Strip tools mobile 4 kolom (8 item + gradient dissolve + toggle)
 * - Akordeon FAQ halus (250 ms)
 * - Dropdown mobile floating glass & highlight section aktif
 * - Menghormati prefers-reduced-motion
 */

(function () {
  'use strict';

  const DATA = window.MHR_DATA;
  if (!DATA) return;

  const REDUCED_MOTION_QUERY = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return Boolean(REDUCED_MOTION_QUERY && REDUCED_MOTION_QUERY.matches);
  }

  /* ------------------------------------------------------------------------
     STATE BAHASA (DEFAULT: EN / INGGRIS)
     ------------------------------------------------------------------------ */
  function readSavedLang() {
    try {
      const saved = localStorage.getItem('mhr-lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      // Abaikan jika penyimpanan diblokir browser
    }
    return DATA.defaultLang === 'id' ? 'id' : 'en';
  }

  let currentLang = readSavedLang();
  let syncThemeLabelsFn = null;
  let syncMenuLabelsFn = null;
  let syncToolsToggleFn = null;

  function ui() {
    return (DATA.ui && DATA.ui[currentLang]) || DATA.ui.en;
  }

  function pick(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return String(val);
    if (Array.isArray(val)) return val;
    if (typeof val === 'object') {
      if (val[currentLang] !== undefined) return val[currentLang];
      if (val.en !== undefined) return val.en;
      if (val.id !== undefined) return val.id;
    }
    return '';
  }

  function getNested(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function formatMsg(template, vars) {
    return String(template || '').replace(/\{(\w+)\}/g, function (_, k) {
      return vars && vars[k] !== undefined ? vars[k] : '';
    });
  }

  /* ------------------------------------------------------------------------
     IKON SVG RINGAN (INLINE)
     ------------------------------------------------------------------------ */
  const ICONS = {
    playStore:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814 13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.49.24-.926.61-1.2ZM15.207 13.414l2.735 2.736-11.09 6.322 8.355-9.058Zm3.956-2.256c.74.422.74 1.262 0 1.684l-1.918 1.093-2.55-2.55 2.55-2.55 1.918 1.093v1.23ZM6.852 1.528l11.09 6.322-2.735 2.736L6.852 1.528Z"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    chat:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
    mobile:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>',
    web:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
    design:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect width="15" height="14" x="1" y="5" rx="2" ry="2"></rect></svg>',
    network:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>'
  };

  /* Ikon monokrom khusus Strip Tools (ikon di atas, teks di bawah) */
  const TOOL_ICONS = {
    flutter:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.314 0 2.3 12 6 15.7 21.684.013h-7.37Zm.014 11.072L7.857 17.53 14.327 24H21.7l-6.46-6.468 6.46-6.46h-7.372Z"/></svg>',
    dart:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.105 4.105S9.158 1.58 11.684.316a3.08 3.08 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895Zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784Zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105h10.498Z"/></svg>',
    android:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.523 15.341a.99.99 0 0 1-.99-.99c0-.547.444-.99.99-.99s.99.443.99.99a.99.99 0 0 1-.99.99m-11.046 0a.99.99 0 0 1-.99-.99c0-.547.444-.99.99-.99s.99.443.99.99a.99.99 0 0 1-.99.99m11.404-6.02 1.973-3.417a.41.41 0 0 0-.15-.56.41.41 0 0 0-.56.15l-1.997 3.459A12.14 12.14 0 0 0 12 7.81a12.14 12.14 0 0 0-5.147 1.143L4.856 5.494a.41.41 0 0 0-.56-.15.41.41 0 0 0-.15.56l1.973 3.417C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.119-9.44"/></svg>',
    admob:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4.2A7.8 7.8 0 1 0 19.8 12v4.8a2.7 2.7 0 0 1-5.4 0"/><circle cx="11.8" cy="12" r="3.4"/><circle cx="17.1" cy="6.6" r="1.4" fill="currentColor" stroke="none"/></svg>',
    iap:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><circle cx="12" cy="14" r="2.2"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814 13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.49.24-.926.61-1.2ZM15.207 13.414l2.735 2.736-11.09 6.322 8.355-9.058Zm3.956-2.256c.74.422.74 1.262 0 1.684l-1.918 1.093-2.55-2.55 2.55-2.55 1.918 1.093v1.23ZM6.852 1.528l11.09 6.322-2.735 2.736L6.852 1.528Z"/></svg>',
    wordpress:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2Zm-8.5 10c0-1.267.279-2.468.774-3.549l4.265 11.689A8.506 8.506 0 0 1 3.5 12Zm8.5 8.5c-.834 0-1.64-.122-2.402-.346l2.551-7.41 2.613 7.16c.017.042.038.08.061.116A8.458 8.458 0 0 1 12 20.5Zm1.169-12.482c.512-.027.973-.081.973-.081.458-.054.404-.727-.054-.7 0 0-1.377.108-2.266.108-.835 0-2.239-.108-2.239-.108-.458-.027-.512.673-.054.7 0 0 .434.054.892.081l1.324 3.63-1.86 5.578-3.094-9.208c.512-.027.973-.081.973-.081.458-.054.404-.727-.054-.7 0 0-1.377.108-2.266.108-.159 0-.347-.004-.547-.011A8.493 8.493 0 0 1 12 3.5c2.212 0 4.225.847 5.736 2.232-.037-.002-.072-.007-.11-.007-.835 0-1.427.727-1.427 1.508 0 .7.404 1.292.835 1.992.323.566.7 1.292.7 2.342 0 .727-.28 1.571-.646 2.747l-.848 2.833-3.071-9.129Zm3.943 10.678 2.601-7.523c.485-1.213.646-2.182.646-3.044 0-.313-.021-.603-.057-.874A8.452 8.452 0 0 1 20.5 12a8.494 8.494 0 0 1-3.388 6.696Z"/></svg>',
    hermes:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17.5C6.2 11 11.4 6.5 20 5.5c-1.8 4.2-4.8 7-9.2 8.2"/><path d="M7.5 17c3.2-.5 6.4-2 9-4.5"/><path d="M5.5 20c3.4-.3 6.2-1.3 8.5-3"/></svg>',
    nineRouter:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="16.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="10.5" cy="16.5" r="0.9" fill="currentColor" stroke="none"/><path d="M15 16.5h2.5"/><path d="M12 13V8.5"/><path d="M8.5 7.5a5 5 0 0 1 7 0"/><path d="M6 5a8.5 8.5 0 0 1 12 0"/></svg>',
    vps:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3.5" width="18" height="7" rx="2"/><rect x="3" y="13.5" width="18" height="7" rx="2"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="7" cy="17" r="1" fill="currentColor" stroke="none"/><path d="M11 7h6"/><path d="M11 17h6"/></svg>',
    tailscale:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="5.5" r="2.2" opacity="0.32"/><circle cx="12" cy="5.5" r="2.2" opacity="0.32"/><circle cx="18.5" cy="5.5" r="2.2" opacity="0.32"/><circle cx="5.5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="18.5" cy="12" r="2.2"/><circle cx="5.5" cy="18.5" r="2.2" opacity="0.32"/><circle cx="12" cy="18.5" r="2.2"/><circle cx="18.5" cy="18.5" r="2.2" opacity="0.32"/></svg>',
    firebase:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.1 17.8 7.6 2.9c.1-.6.94-.72 1.22-.16l2.62 5.18L5.1 17.8Z" opacity="0.82"/><path d="m12.8 9.2 1.66-3.16c.3-.56 1.1-.48 1.28.14l.56 1.94-3.5 1.08Z" opacity="0.65"/><path d="M5.2 18.4 16.4 7.2a.62.62 0 0 1 1.05.34l1.55 10.82-6.12 3.44a1.75 1.75 0 0 1-1.72 0L5.2 18.4Z"/></svg>',
    truenas:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2Zm0 2.3 5.9 3.4-2.8 1.6L12 7.5 8.9 9.3 6.1 7.7 12 4.3ZM5.5 9.6l5.5 3.2v6.1l-5.5-3.2V9.6Zm7.5 9.3v-6.1l5.5-3.2v6.1L13 18.9Z"/></svg>',
    coreldraw:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 5.5 13l4.2 3.2L11 21.5h2l1.3-5.3 4.2-3.2L12 2.5Z"/><path d="M12 2.5v8.2"/><circle cx="12" cy="12.3" r="1.6" fill="currentColor" stroke="none"/></svg>',
    aftereffects:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.85"/><text x="12" y="15.3" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.4" font-weight="700" letter-spacing="-0.03em" fill="currentColor">Ae</text></svg>',
    premiere:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.85"/><text x="12" y="15.3" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.4" font-weight="700" letter-spacing="-0.03em" fill="currentColor">Pr</text></svg>',
    network:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="15.5" width="5.5" height="5.5" rx="1.2"/><rect x="2.5" y="15.5" width="5.5" height="5.5" rx="1.2"/><rect x="9.25" y="3" width="5.5" height="5.5" rx="1.2"/><path d="M5.25 15.5v-2.75a1 1 0 0 1 1-1h11.5a1 1 0 0 1 1 1v2.75"/><path d="M12 11.75V8.5"/></svg>'
  };

  /* ------------------------------------------------------------------------
     UTILITAS KEAMANAN TEKS & TOAST
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () {
        if (!toast.classList.contains('is-visible')) {
          toast.hidden = true;
        }
      }, 240);
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     TERAPKAN TEKS STATIS & META SESUAI BAHASA AKTIF
     ------------------------------------------------------------------------ */
  function applyStaticI18n() {
    const dict = ui();

    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('data-lang', currentLang);
    document.title = dict.pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.pageDescription);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = getNested(dict, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const val = getNested(dict, key);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('#lang-switch .lang-switch__btn').forEach(function (btn) {
      btn.setAttribute(
        'aria-pressed',
        String(btn.getAttribute('data-lang') === currentLang)
      );
    });

    if (syncThemeLabelsFn) syncThemeLabelsFn();
    if (syncMenuLabelsFn) syncMenuLabelsFn();
    if (syncToolsToggleFn) syncToolsToggleFn();
  }

  /* ------------------------------------------------------------------------
     RENDER SELURUH SECTION DARI DATA.JS
     ------------------------------------------------------------------------ */
  function renderHero() {
    const eyebrowEl = document.getElementById('hero-eyebrow');
    const titleEl = document.getElementById('hero-title');
    const subtitleEl = document.getElementById('hero-subtitle');
    const primaryCtaText = document.getElementById('hero-primary-cta-text');
    const secondaryCtaText = document.getElementById('hero-secondary-cta-text');
    const statsEl = document.getElementById('hero-stats');

    if (eyebrowEl) {
      eyebrowEl.innerHTML =
        '<span class="eyebrow__dot" aria-hidden="true"></span>' +
        '<span>' + escapeHtml(pick(DATA.hero.eyebrow)) + '</span>';
    }

    const avatarEl = document.getElementById('hero-avatar');
    if (avatarEl) {
      const avatarSrc = DATA.about && DATA.about.photo ? DATA.about.photo : '';
      if (avatarSrc) {
        avatarEl.style.backgroundImage = "url('" + avatarSrc.replace(/'/g, '%27') + "')";
        avatarEl.setAttribute('aria-label', pick(DATA.about.photoAlt));
      } else {
        avatarEl.remove();
      }
    }

    if (titleEl) titleEl.textContent = pick(DATA.hero.title);
    if (subtitleEl) subtitleEl.textContent = pick(DATA.hero.subtitle);
    if (primaryCtaText) primaryCtaText.textContent = pick(DATA.hero.primaryCta.label);
    if (secondaryCtaText) secondaryCtaText.textContent = pick(DATA.hero.secondaryCta.label);

    if (statsEl) {
      statsEl.innerHTML = DATA.hero.stats
        .map(function (stat) {
          const desktopText = pick(stat.label);
          const mobileText = stat.mobileLabel ? pick(stat.mobileLabel) : desktopText;
          return (
            '<li class="stat-item">' +
              '<span class="stat-item__value">' + escapeHtml(stat.value) + '</span>' +
              '<span class="stat-item__label stat-item__label--desktop">' + escapeHtml(desktopText) + '</span>' +
              '<span class="stat-item__label stat-item__label--mobile">' + escapeHtml(mobileText) + '</span>' +
            '</li>'
          );
        })
        .join('');
    }
  }

  function renderHeroDeck(updateInPlace) {
    const stageEl = document.getElementById('hero-deck-stage');
    const dotsEl = document.getElementById('hero-deck-dots');
    if (!stageEl || !dotsEl) return;

    const dict = ui();
    const total = DATA.apps.length;

    // Saat ganti bahasa live, perbarui teks kartu yang sudah ada tanpa mereset posisi/timer dek
    if (updateInPlace && stageEl.children.length === total) {
      const cardEls = stageEl.querySelectorAll('.deck-card');
      const dotEls = dotsEl.querySelectorAll('.deck-dot');

      DATA.apps.forEach(function (app, index) {
        const card = cardEls[index];
        const appName = pick(app.name);
        const appDesc = pick(app.description);
        const appStatus = pick(app.status);
        const appAlt = pick(app.iconAlt);

        if (card) {
          card.setAttribute('aria-label', appName);
          const img = card.querySelector('.deck-card__icon');
          const badge = card.querySelector('.badge');
          const nameEl = card.querySelector('.deck-card__name');
          const descEl = card.querySelector('.deck-card__desc');
          const ctaSpan = card.querySelector('.deck-card__cta span');
          if (img) img.setAttribute('alt', appAlt);
          if (badge) badge.textContent = appStatus;
          if (nameEl) nameEl.textContent = appName;
          if (descEl) descEl.textContent = appDesc;
          if (ctaSpan) ctaSpan.textContent = dict.heroDeckViewCatalog;
        }

        if (dotEls[index]) {
          dotEls[index].setAttribute(
            'aria-label',
            formatMsg(dict.heroDeckShowApp, { name: appName })
          );
        }
      });
      return;
    }

    stageEl.innerHTML = DATA.apps
      .map(function (app, index) {
        const appName = pick(app.name);
        const appDesc = pick(app.description);
        const appStatus = pick(app.status);
        const appAlt = pick(app.iconAlt);
        const badgeClass = app.statusType === 'live' ? 'badge--live' : 'badge--placeholder';
        const loadingAttr = index === 0 ? 'eager' : 'lazy';
        const pos = index < 3 ? String(index) : 'hidden';

        return (
          '<article class="deck-card" data-card-index="' + index + '" data-stack-pos="' + pos + '" aria-label="' + escapeHtml(appName) + '">' +
            '<div class="deck-card__top">' +
              '<img class="deck-card__icon" src="' + escapeHtml(app.icon) + '" alt="' + escapeHtml(appAlt) + '" width="64" height="64" loading="' + loadingAttr + '" decoding="async" draggable="false">' +
              '<span class="badge ' + badgeClass + '">' + escapeHtml(appStatus) + '</span>' +
            '</div>' +
            '<div class="deck-card__body">' +
              '<h2 class="deck-card__name">' + escapeHtml(appName) + '</h2>' +
              '<p class="deck-card__desc">' + escapeHtml(appDesc) + '</p>' +
            '</div>' +
            '<div class="deck-card__footer">' +
              '<a class="deck-card__cta" href="#app-' + escapeHtml(app.id) + '" draggable="false">' +
                '<span>' + escapeHtml(dict.heroDeckViewCatalog) + '</span>' +
                ICONS.arrowRight +
              '</a>' +
              '<span class="deck-card__index">' +
                String(index + 1).padStart(2, '0') +
                ' / ' +
                String(total).padStart(2, '0') +
              '</span>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    dotsEl.innerHTML = DATA.apps
      .map(function (app, index) {
        const appName = pick(app.name);
        return (
          '<button type="button" class="deck-dot" role="tab" ' +
          'aria-selected="' + (index === 0 ? 'true' : 'false') + '" ' +
          'aria-label="' + escapeHtml(formatMsg(dict.heroDeckShowApp, { name: appName })) + '" ' +
          'data-dot-index="' + index + '"></button>'
        );
      })
      .join('');
  }

  function renderTools() {
    const listEl = document.getElementById('tools-list');
    if (!listEl) return;

    listEl.innerHTML = DATA.tools
      .map(function (entry) {
        const name = typeof entry === 'string' ? entry : entry.name;
        const iconImg = typeof entry === 'string' ? '' : entry.iconImg;
        const iconKey = typeof entry === 'string' ? '' : entry.icon;
        const iconHtml = iconImg
          ? '<img class="tool-item__img" src="' +
              escapeHtml(iconImg) +
              '" alt="" width="30" height="30" loading="lazy" decoding="async" aria-hidden="true">'
          : TOOL_ICONS[iconKey] || ICONS.mobile;
        return (
          '<li class="tool-item">' +
            '<span class="tool-item__icon">' + iconHtml + '</span>' +
            '<span class="tool-item__name">' + escapeHtml(name) + '</span>' +
          '</li>'
        );
      })
      .join('');
  }

  function renderApps(preserveVisibility) {
    const gridEl = document.getElementById('apps-grid');
    if (!gridEl) return;

    const dict = ui();
    const settledClass = preserveVisibility ? ' scroll-fade is-visible is-settled' : '';

    gridEl.innerHTML = DATA.apps
      .map(function (app) {
        const appName = pick(app.name);
        const appDesc = pick(app.description);
        const appStatus = pick(app.status);
        const appAlt = pick(app.iconAlt);
        const badgeClass = app.statusType === 'live' ? 'badge--live' : 'badge--placeholder';
        const hasUrl = Boolean(app.playStoreUrl && app.playStoreUrl.trim());
        const soonToast = formatMsg(dict.appsPlayStoreSoonToast, { name: appName });

        const actionHtml = hasUrl
          ? '<a class="btn btn--primary btn--full" href="' +
              escapeHtml(app.playStoreUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              ICONS.playStore +
              '<span>' + escapeHtml(dict.appsOpenPlayStore) + '</span>' +
            '</a>'
          : '<button type="button" class="btn btn--placeholder btn--full" data-placeholder-msg="' +
              escapeHtml(soonToast) +
              '">' +
              ICONS.playStore +
              '<span>' + escapeHtml(dict.appsPlayStoreSoonBtn) + '</span>' +
            '</button>';

        const coverHtml = app.cover
          ? '<div class="app-card__cover" aria-hidden="true">' +
              '<img class="app-card__cover-img" src="' +
              escapeHtml(app.cover) +
              '" alt="" width="640" height="360" loading="lazy" decoding="async">' +
            '</div>'
          : '';

        return (
          '<article class="app-card' + settledClass + '" id="app-' + escapeHtml(app.id) + '">' +
            coverHtml +
            '<span class="badge app-card__badge ' + badgeClass + '">' + escapeHtml(appStatus) + '</span>' +
            '<div class="app-card__content">' +
              '<div class="app-card__header">' +
                '<img class="app-card__icon" src="' + escapeHtml(app.icon) + '" alt="' + escapeHtml(appAlt) + '" width="58" height="58" loading="lazy" decoding="async">' +
              '</div>' +
              '<div class="app-card__body">' +
                '<h3 class="app-card__title">' + escapeHtml(appName) + '</h3>' +
                '<p class="app-card__desc">' + escapeHtml(appDesc) + '</p>' +
              '</div>' +
              '<div class="app-card__footer">' + actionHtml + '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderSkills(preserveVisibility) {
    const gridEl = document.getElementById('skills-grid');
    if (!gridEl) return;

    const settledClass = preserveVisibility ? ' scroll-fade is-visible is-settled' : '';

    gridEl.innerHTML = DATA.skills
      .map(function (group) {
        const iconSvg = ICONS[group.icon] || ICONS.mobile;
        const category = pick(group.category);
        const items = pick(group.items);
        const list = Array.isArray(items) ? items : [];
        const tagsHtml = list
          .map(function (item) {
            return '<li class="skill-tag">' + escapeHtml(item) + '</li>';
          })
          .join('');

        return (
          '<article class="skill-card' + settledClass + '">' +
            '<div class="skill-card__head">' +
              '<div class="skill-card__icon">' + iconSvg + '</div>' +
              '<h3 class="skill-card__title">' + escapeHtml(category) + '</h3>' +
            '</div>' +
            '<ul class="skill-card__tags">' + tagsHtml + '</ul>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderAbout(preserveVisibility) {
    const aboutEl = document.getElementById('about-content');
    if (!aboutEl) return;

    const dict = ui();
    const about = DATA.about;
    const bioList = pick(about.bio);
    const paragraphs = Array.isArray(bioList) ? bioList : [];
    const settledClass = preserveVisibility ? ' scroll-fade is-visible is-settled' : '';

    const bioHtml = paragraphs
      .map(function (paragraph) {
        return '<p class="' + (preserveVisibility ? 'scroll-fade is-visible is-settled' : '') + '">' + escapeHtml(paragraph) + '</p>';
      })
      .join('');

    const noteHtml =
      about.isPlaceholder && about.placeholderNote
        ? '<p class="about-body__note' + settledClass + '">' + escapeHtml(pick(about.placeholderNote)) + '</p>'
        : '';

    aboutEl.innerHTML =
      '<div class="about-media' + settledClass + '">' +
        '<div class="about-media__frame">' +
          '<img class="about-media__img" src="' + escapeHtml(about.photo) + '" alt="' + escapeHtml(pick(about.photoAlt)) + '" width="640" height="720" loading="lazy" decoding="async">' +
        '</div>' +
      '</div>' +
      '<div class="about-body">' +
        '<span class="eyebrow' + settledClass + '"><span class="eyebrow__dot" aria-hidden="true"></span>' + escapeHtml(pick(about.eyebrow)) + '</span>' +
        '<h2 class="about-body__name' + settledClass + '" id="about-heading">' + escapeHtml(about.name) + '</h2>' +
        '<p class="about-body__role' + settledClass + '">' + escapeHtml(pick(about.role)) + '</p>' +
        '<div class="about-body__bio">' + bioHtml + '</div>' +
        noteHtml +
        '<div class="about-body__actions' + settledClass + '">' +
          '<a class="btn btn--primary" href="#kontak">' + escapeHtml(dict.aboutContactBtn) + '</a>' +
          '<a class="btn btn--secondary" href="#apps">' + escapeHtml(dict.aboutCatalogBtn) + '</a>' +
        '</div>' +
      '</div>';
  }

  function renderFaq(preserveVisibility) {
    const listEl = document.getElementById('faq-list');
    if (!listEl) return;

    // Simpan item FAQ yang sedang terbuka saat berganti bahasa
    let openIndex = -1;
    if (preserveVisibility) {
      const items = Array.from(listEl.querySelectorAll('.faq-item'));
      openIndex = items.findIndex(function (el) {
        return el.classList.contains('is-open');
      });
    }

    const settledClass = preserveVisibility ? ' scroll-fade is-visible is-settled' : '';

    listEl.innerHTML = DATA.faqs
      .map(function (item, index) {
        const triggerId = 'faq-trigger-' + index;
        const panelId = 'faq-panel-' + index;
        const isOpen = index === openIndex;
        return (
          '<div class="faq-item' + (isOpen ? ' is-open' : '') + settledClass + '">' +
            '<h3 class="faq-heading">' +
              '<button type="button" class="faq-trigger" id="' + triggerId + '" aria-expanded="' + String(isOpen) + '" aria-controls="' + panelId + '">' +
                '<span>' + escapeHtml(pick(item.question)) + '</span>' +
                '<span class="faq-trigger__icon">' + ICONS.chevronDown + '</span>' +
              '</button>' +
            '</h3>' +
            '<div class="faq-panel" id="' + panelId + '" role="region" aria-labelledby="' + triggerId + '">' +
              '<div class="faq-panel__inner">' +
                '<p class="faq-panel__content">' + escapeHtml(pick(item.answer)) + '</p>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function buildContactLinks() {
    const contact = DATA.contact;
    const hasEmail = Boolean(contact.email && contact.email.trim());
    const hasWa = Boolean(contact.whatsappNumber && contact.whatsappNumber.trim());
    const hasDevStore = Boolean(
      contact.playStoreDeveloperUrl && contact.playStoreDeveloperUrl.trim()
    );

    const waDigits = hasWa ? contact.whatsappNumber.replace(/[^0-9]/g, '') : '';
    const waIntl = waDigits.startsWith('0') ? '62' + waDigits.slice(1) : waDigits;
    const waMessage = pick(contact.whatsappMessage);
    const waHref = hasWa
      ? 'https://wa.me/' +
        encodeURIComponent(waIntl) +
        '?text=' +
        encodeURIComponent(waMessage || '')
      : '';

    const waDisplay =
      hasWa && contact.whatsappDisplay
        ? contact.whatsappDisplay
        : hasWa
          ? contact.whatsappNumber.trim()
          : contact.whatsappDisplayPlaceholder;

    return {
      hasEmail: hasEmail,
      emailHref: hasEmail ? 'mailto:' + contact.email.trim() : '',
      emailText: hasEmail ? contact.email.trim() : contact.emailPlaceholder,
      hasWa: hasWa,
      waHref: waHref,
      waText: hasWa ? 'WhatsApp (' + waDisplay + ')' : 'WhatsApp · ' + waDisplay,
      waShort: hasWa ? waDisplay : contact.whatsappDisplayPlaceholder,
      hasDevStore: hasDevStore,
      devStoreHref: hasDevStore ? contact.playStoreDeveloperUrl.trim() : '#apps'
    };
  }

  function renderCtaAndFooter(preserveVisibility) {
    const ctaEl = document.getElementById('cta-card');
    const footerGridEl = document.getElementById('footer-grid');
    const footerBottomEl = document.getElementById('footer-bottom');
    const dict = ui();
    const contact = DATA.contact;
    const links = buildContactLinks();
    const settledClass = preserveVisibility ? ' scroll-fade is-visible is-settled' : '';

    if (ctaEl) {
      const emailBtn = links.hasEmail
        ? '<a class="btn btn--primary" href="' + escapeHtml(links.emailHref) + '">' + ICONS.mail + '<span>' + escapeHtml(dict.ctaSendEmail) + '</span></a>'
        : '<button type="button" class="btn btn--placeholder" data-placeholder-msg="' + escapeHtml(dict.footerEmailMissingToast) + '">' + ICONS.mail + '<span>' + escapeHtml(links.emailText) + '</span></button>';

      const waBtn = links.hasWa
        ? '<a class="btn btn--secondary" href="' + escapeHtml(links.waHref) + '" target="_blank" rel="noopener noreferrer">' + ICONS.chat + '<span>' + escapeHtml(dict.ctaChatWa) + '</span></a>'
        : '<button type="button" class="btn btn--placeholder" data-placeholder-msg="' + escapeHtml(dict.footerWaMissingToast) + '">' + ICONS.chat + '<span>' + escapeHtml(links.waText) + '</span></button>';

      const storeBtn = links.hasDevStore
        ? '<a class="btn btn--secondary" href="' + escapeHtml(links.devStoreHref) + '" target="_blank" rel="noopener noreferrer">' + ICONS.playStore + '<span>' + escapeHtml(dict.ctaOpenStore) + '</span></a>'
        : '<a class="btn btn--secondary" href="#apps">' + ICONS.playStore + '<span>' + escapeHtml(dict.ctaViewCatalog) + '</span></a>';

      ctaEl.innerHTML =
        '<span class="eyebrow' + settledClass + '"><span class="eyebrow__dot" aria-hidden="true"></span>' + escapeHtml(pick(contact.eyebrow)) + '</span>' +
        '<h2 class="cta-card__title' + settledClass + '" id="cta-heading">' + escapeHtml(pick(contact.title)) + '</h2>' +
        '<p class="cta-card__subtitle' + settledClass + '">' + escapeHtml(pick(contact.subtitle)) + '</p>' +
        '<div class="cta-card__actions' + settledClass + '">' + emailBtn + waBtn + storeBtn + '</div>';
    }

    if (footerGridEl) {
      const privacyLinksHtml = DATA.apps
        .map(function (app) {
          const appName = pick(app.name);
          const hasPrivacy = Boolean(app.privacyPolicyUrl && app.privacyPolicyUrl.trim());
          if (hasPrivacy) {
            return (
              '<li><a class="footer-link" href="' +
              escapeHtml(app.privacyPolicyUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(appName) +
              '</a></li>'
            );
          }
          const privacyToast = formatMsg(dict.footerPrivacySoonToast, { name: appName });
          return (
            '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="' +
            escapeHtml(privacyToast) +
            '">' +
            escapeHtml(appName) +
            '</button></li>'
          );
        })
        .join('');

      const footerEmailHtml = links.hasEmail
        ? '<li><a class="footer-link" href="' + escapeHtml(links.emailHref) + '">' + escapeHtml(links.emailText) + '</a></li>'
        : '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="' + escapeHtml(dict.footerEmailMissingToast) + '">' + escapeHtml(links.emailText) + '</button></li>';

      const footerWaHtml = links.hasWa
        ? '<li><a class="footer-link" href="' + escapeHtml(links.waHref) + '" target="_blank" rel="noopener noreferrer">WhatsApp · ' + escapeHtml(links.waShort) + '</a></li>'
        : '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="' + escapeHtml(dict.footerWaMissingToast) + '">' + escapeHtml(links.waText) + '</button></li>';

      const footerStoreHtml = links.hasDevStore
        ? '<li><a class="footer-link" href="' + escapeHtml(links.devStoreHref) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dict.footerPlayStore) + '</a></li>'
        : '<li><a class="footer-link" href="#apps">' + escapeHtml(dict.footerAppCatalog) + '</a></li>';

      footerGridEl.innerHTML =
        '<div class="footer-brand' + settledClass + '">' +
          '<a class="brand" href="#top">' +
            '<img class="brand__logo" src="' + escapeHtml(DATA.site.logoPath) + '" alt="' + escapeHtml(DATA.site.brandName) + ' Logo" width="36" height="36" loading="lazy">' +
            '<span class="brand__name">' + escapeHtml(DATA.site.brandName) + '</span>' +
          '</a>' +
          '<p class="footer-brand__tagline">' + escapeHtml(DATA.site.tagline) + '</p>' +
          '<p class="footer-brand__domain">' + escapeHtml(DATA.site.domain) + '</p>' +
        '</div>' +

        '<div class="footer-col' + settledClass + '">' +
          '<h3 class="footer-col__title">' + escapeHtml(dict.footerNavTitle) + '</h3>' +
          '<ul class="footer-links">' +
            '<li><a class="footer-link" href="#apps">' + escapeHtml(dict.nav.apps) + '</a></li>' +
            '<li><a class="footer-link" href="#skills">' + escapeHtml(dict.nav.skills) + '</a></li>' +
            '<li><a class="footer-link" href="#tentang">' + escapeHtml(dict.nav.about) + '</a></li>' +
            '<li><a class="footer-link" href="#faq">' + escapeHtml(dict.nav.faq) + '</a></li>' +
            '<li><a class="footer-link" href="#kontak">' + escapeHtml(dict.nav.contact) + '</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="footer-col' + settledClass + '">' +
          '<h3 class="footer-col__title">' + escapeHtml(dict.footerContactTitle) + '</h3>' +
          '<ul class="footer-links">' +
            footerEmailHtml +
            footerWaHtml +
            footerStoreHtml +
          '</ul>' +
        '</div>' +

        '<div class="footer-col' + settledClass + '">' +
          '<h3 class="footer-col__title">' + escapeHtml(dict.footerPrivacyTitle) + '</h3>' +
          '<ul class="footer-links">' +
            privacyLinksHtml +
          '</ul>' +
        '</div>';
    }

    if (footerBottomEl) {
      footerBottomEl.innerHTML =
        '<p>&copy; ' + escapeHtml(DATA.site.year) + ' ' + escapeHtml(DATA.site.brandName) + '. ' + escapeHtml(dict.footerCopyright) + '</p>' +
        '<p>' + escapeHtml(DATA.site.domain) + '</p>';
      if (preserveVisibility) {
        footerBottomEl.classList.add('scroll-fade', 'is-visible', 'is-settled');
      }
    }
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 0: PEMILIH BAHASA (EN DEFAULT / ID)
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    const nextLang = lang === 'id' ? 'id' : 'en';
    if (nextLang === currentLang) return;

    currentLang = nextLang;
    try {
      localStorage.setItem('mhr-lang', currentLang);
    } catch (e) {
      // Abaikan jika penyimpanan diblokir browser
    }

    applyStaticI18n();
    renderHero();
    renderHeroDeck(true);
    renderApps(true);
    renderSkills(true);
    renderAbout(true);
    renderFaq(true);
    renderCtaAndFooter(true);
  }

  function initLanguageSwitch() {
    const switchEl = document.getElementById('lang-switch');
    if (!switchEl) return;

    switchEl.addEventListener('click', function (event) {
      const btn = event.target.closest('.lang-switch__btn');
      if (!btn) return;
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang) {
        setLanguage(targetLang);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 1: TEMA TERANG & GELAP (TRANSISI LINGKARAN MEMBESAR)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    let isTransitioning = false;

    function syncThemeUi(theme) {
      const isDark = theme === 'dark';
      const dict = ui();
      document.documentElement.setAttribute('data-theme', theme);
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? dict.themeToLight : dict.themeToDark
      );
      toggleBtn.setAttribute('title', dict.themeToggleTitle);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#0b1120' : '#1877d2');
      }
    }

    syncThemeLabelsFn = function () {
      const active =
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      syncThemeUi(active);
    };

    function saveTheme(theme) {
      try {
        localStorage.setItem('mhr-theme', theme);
      } catch (e) {
        // Abaikan jika penyimpanan diblokir browser
      }
    }

    const current =
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    syncThemeUi(current);

    toggleBtn.addEventListener('click', function () {
      const active =
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = active === 'dark' ? 'light' : 'dark';

      // Tanpa animasi lingkaran jika pengguna mengaktifkan prefers-reduced-motion
      if (prefersReducedMotion()) {
        syncThemeUi(next);
        saveTheme(next);
        return;
      }

      const rect = toggleBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      // Jalur utama: View Transitions API (lingkaran asli membesar mengungkap tema baru)
      if (typeof document.startViewTransition === 'function' && !isTransitioning) {
        isTransitioning = true;
        document.documentElement.classList.add('is-theme-transitioning');

        const transition = document.startViewTransition(function () {
          syncThemeUi(next);
          saveTheme(next);
        });

        transition.ready
          .then(function () {
            document.documentElement.animate(
              {
                clipPath: [
                  'circle(0px at ' + x + 'px ' + y + 'px)',
                  'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)'
                ]
              },
              {
                duration: 600,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)'
              }
            );
          })
          .catch(function () {
            // Abaikan bila transisi dibatalkan browser
          });

        transition.finished
          .catch(function () {
            // Abaikan
          })
          .finally(function () {
            document.documentElement.classList.remove('is-theme-transitioning');
            isTransitioning = false;
          });
        return;
      }

      // Fallback untuk browser lama tanpa View Transitions API
      if (typeof document.createElement === 'function' && !isTransitioning) {
        isTransitioning = true;
        const overlay = document.createElement('div');
        overlay.className = 'theme-circle-fallback';
        overlay.style.backgroundColor = next === 'dark' ? '#0b1120' : '#fafbfc';
        overlay.style.clipPath = 'circle(0px at ' + x + 'px ' + y + 'px)';
        document.body.appendChild(overlay);

        const anim = overlay.animate(
          [
            { clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)', opacity: 0.92 },
            {
              clipPath: 'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)',
              opacity: 1
            }
          ],
          {
            duration: 420,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards'
          }
        );

        anim.onfinish = function () {
          syncThemeUi(next);
          saveTheme(next);
          const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 200,
            easing: 'ease-out',
            fill: 'forwards'
          });
          fadeOut.onfinish = function () {
            overlay.remove();
            isTransitioning = false;
          };
        };
        return;
      }

      syncThemeUi(next);
      saveTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 2: NAVBAR LENGKET, MENU MOBILE, & SECTION AKTIF
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    function isMobileOpen() {
      return Boolean(mobileNav && mobileNav.classList.contains('is-open'));
    }

    function setMobileOpen(open) {
      if (!menuBtn || !mobileNav) return;
      const dict = ui();
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? dict.menuClose : dict.menuOpen);
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      mobileNav.inert = !open;
      if (mobileBackdrop) {
        mobileBackdrop.classList.toggle('is-open', open);
      }
    }

    syncMenuLabelsFn = function () {
      if (!menuBtn) return;
      const dict = ui();
      menuBtn.setAttribute('aria-label', isMobileOpen() ? dict.menuClose : dict.menuOpen);
    };

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        setMobileOpen(!isMobileOpen());
      });

      mobileNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
          setMobileOpen(false);
        }
      });

      if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', function () {
          setMobileOpen(false);
        });
      }

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && isMobileOpen()) {
          setMobileOpen(false);
          menuBtn.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 768 && isMobileOpen()) {
          setMobileOpen(false);
        }
      });
    }

    if (header) {
      const updateScrollShadow = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      updateScrollShadow();
      window.addEventListener('scroll', updateScrollShadow, { passive: true });
    }

    // Highlight tautan navbar sesuai section yang terlihat
    if ('IntersectionObserver' in window && navLinks.length > 0) {
      const sectionIds = ['top', 'apps', 'skills', 'tentang', 'kontak'];
      const sections = sectionIds
        .map(function (id) {
          return document.getElementById(id);
        })
        .filter(Boolean);

      const navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach(function (link) {
              const matches = id !== 'top' && link.getAttribute('href') === '#' + id;
              link.classList.toggle('is-active', matches);
            });
          });
        },
        {
          rootMargin: '-25% 0px -60% 0px',
          threshold: 0
        }
      );

      sections.forEach(function (sec) {
        navObserver.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 3: ANIMASI UTAMA — TUMPUKAN KARTU DI HERO
     ------------------------------------------------------------------------ */
  function initHeroDeck() {
    const deckEl = document.getElementById('hero-deck');
    const stageEl = document.getElementById('hero-deck-stage');
    const dotsEl = document.getElementById('hero-deck-dots');
    if (!deckEl || !stageEl || !dotsEl) return;

    const cards = Array.from(stageEl.querySelectorAll('.deck-card'));
    const dots = Array.from(dotsEl.querySelectorAll('.deck-dot'));
    const total = cards.length;
    if (total <= 1) return;

    const AUTO_MS = 3000;
    const EXIT_MS = 635;
    const SWIPE_EXIT_MS = 395;
    const SWIPE_THRESHOLD = 48;

    let activeIndex = 0;
    let isAnimating = false;
    let autoTimer = null;
    let isPaused = false;

    function updateDots(index) {
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-selected', String(i === index));
      });
    }

    function applyStackPositions(centerIndex, skipCardEl) {
      cards.forEach(function (card, i) {
        if (card === skipCardEl) return;
        const offset = (i - centerIndex + total) % total;
        const pos = offset < 3 ? String(offset) : 'hidden';
        card.setAttribute('data-stack-pos', pos);
        card.setAttribute('aria-hidden', String(offset !== 0));
      });
      updateDots(centerIndex);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (prefersReducedMotion() || isPaused || document.hidden) return;
      autoTimer = window.setInterval(function () {
        transitionTo((activeIndex + 1) % total, 'right');
      }, AUTO_MS);
    }

    function transitionTo(targetIndex, direction, fromDrag) {
      if (targetIndex === activeIndex || isAnimating) return;

      if (prefersReducedMotion()) {
        activeIndex = targetIndex;
        applyStackPositions(activeIndex, null);
        return;
      }

      isAnimating = true;
      const exitingCard = cards[activeIndex];
      const exitClass = fromDrag
        ? direction === 'left'
          ? 'is-swiping-out-left'
          : 'is-swiping-out-right'
        : direction === 'left'
          ? 'is-exiting-left'
          : 'is-exiting-right';
      const durationMs = fromDrag ? SWIPE_EXIT_MS : EXIT_MS;

      if (fromDrag) {
        exitingCard.classList.remove('is-dragging');
        void exitingCard.offsetWidth;
        exitingCard.classList.add(exitClass);
        exitingCard.style.transform = '';
        exitingCard.style.opacity = '';
      } else {
        exitingCard.classList.remove('is-dragging');
        exitingCard.style.transform = '';
        exitingCard.style.opacity = '';
        exitingCard.classList.add(exitClass);
      }

      activeIndex = targetIndex;
      applyStackPositions(activeIndex, exitingCard);

      window.setTimeout(function () {
        const backOffset = (cards.indexOf(exitingCard) - activeIndex + total) % total;
        const backPos = backOffset < 3 ? String(backOffset) : 'hidden';

        exitingCard.classList.add('no-transition');
        exitingCard.classList.remove(exitClass);
        exitingCard.classList.add('is-entering-back');
        exitingCard.setAttribute('data-stack-pos', backPos);
        exitingCard.setAttribute('aria-hidden', String(backOffset !== 0));

        void exitingCard.offsetWidth;
        exitingCard.classList.remove('no-transition');
        exitingCard.classList.remove('is-entering-back');

        isAnimating = false;
      }, durationMs);
    }

    applyStackPositions(0, null);
    startAuto();

    dotsEl.addEventListener('click', function (event) {
      const dot = event.target.closest('.deck-dot');
      if (!dot) return;
      const targetIndex = Number(dot.getAttribute('data-dot-index'));
      if (Number.isNaN(targetIndex)) return;
      stopAuto();
      transitionTo(targetIndex, 'right');
      startAuto();
    });

    deckEl.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stopAuto();
        transitionTo((activeIndex + 1) % total, 'right');
        startAuto();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stopAuto();
        transitionTo((activeIndex - 1 + total) % total, 'left');
        startAuto();
      }
    });

    deckEl.addEventListener('mouseenter', function () {
      isPaused = true;
      stopAuto();
    });

    deckEl.addEventListener('mouseleave', function () {
      isPaused = false;
      startAuto();
    });

    deckEl.addEventListener('focusin', function () {
      isPaused = true;
      stopAuto();
    });

    deckEl.addEventListener('focusout', function (event) {
      if (!deckEl.contains(event.relatedTarget)) {
        isPaused = false;
        startAuto();
      }
    });

    // Geser dengan jari / pointer (Pointer Events)
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let isHorizontalDrag = false;
    let draggedCard = null;

    stageEl.addEventListener('pointerdown', function (event) {
      if (isAnimating) return;
      if (event.target.closest('a, button')) return;
      if (event.button !== undefined && event.button !== 0) return;

      draggedCard = cards[activeIndex];
      if (!draggedCard) return;

      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      deltaX = 0;
      isHorizontalDrag = false;
      isPaused = true;
      stopAuto();

      try {
        stageEl.setPointerCapture(pointerId);
      } catch (e) {
        // Abaikan jika browser tidak mendukung capture eksplisit
      }
    });

    stageEl.addEventListener('pointermove', function (event) {
      if (pointerId === null || event.pointerId !== pointerId || !draggedCard) return;

      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (!isHorizontalDrag) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          resetDragState(false);
          return;
        }
        isHorizontalDrag = true;
        if (!prefersReducedMotion()) {
          draggedCard.classList.add('is-dragging');
        }
      }

      deltaX = dx;
      if (!prefersReducedMotion()) {
        const clampedRotate = Math.max(-10, Math.min(10, dx * 0.065));
        const fade = Math.max(0.85, 1 - Math.abs(dx) / 900);
        draggedCard.style.transform =
          'translate3d(' + dx + 'px, 0, 0) rotate(' + clampedRotate + 'deg)';
        draggedCard.style.opacity = String(fade);
      }
    });

    function resetDragState(shouldEvaluateSwipe) {
      if (pointerId !== null) {
        try {
          stageEl.releasePointerCapture(pointerId);
        } catch (e) {
          // Abaikan
        }
      }

      const card = draggedCard;
      const finalDx = deltaX;
      const wasDragging = isHorizontalDrag;

      pointerId = null;
      draggedCard = null;
      deltaX = 0;
      isHorizontalDrag = false;

      if (card && wasDragging) {
        if (shouldEvaluateSwipe && Math.abs(finalDx) >= SWIPE_THRESHOLD) {
          const dir = finalDx > 0 ? 'right' : 'left';
          const nextIdx = (activeIndex + 1) % total;
          transitionTo(nextIdx, dir, true);
        } else {
          card.classList.remove('is-dragging');
          card.style.transform = '';
          card.style.opacity = '';
        }
      }

      isPaused = false;
      startAuto();
    }

    stageEl.addEventListener('pointerup', function (event) {
      if (pointerId === null || event.pointerId !== pointerId) return;
      resetDragState(true);
    });

    stageEl.addEventListener('pointercancel', function (event) {
      if (pointerId === null || event.pointerId !== pointerId) return;
      resetDragState(false);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    });

    if (REDUCED_MOTION_QUERY && REDUCED_MOTION_QUERY.addEventListener) {
      REDUCED_MOTION_QUERY.addEventListener('change', function () {
        if (prefersReducedMotion()) {
          stopAuto();
        } else {
          startAuto();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 4: SCROLL FADE-IN HALUS UNTUK SEMUA TEKS & ELEMEN (JEDA 0,3 DETIK)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const BASE_DELAY_MS = 300;
    const targets = [];

    function registerGroup(elements, options) {
      const opts = options || {};
      const stepMs = opts.stepMs !== undefined ? opts.stepMs : 80;
      const mod = opts.mod || 0;
      const still = Boolean(opts.still);

      Array.from(elements).forEach(function (el, index) {
        if (!el || el.classList.contains('scroll-fade')) return;
        const slot = mod > 0 ? index % mod : index;
        el.classList.add('scroll-fade');
        if (still) el.classList.add('scroll-fade--still');
        el.style.setProperty('--fade-delay', BASE_DELAY_MS + slot * stepMs + 'ms');
        targets.push(el);
      });
    }

    registerGroup(document.querySelectorAll('.tools-strip__label'), {
      stepMs: 0,
      still: true
    });
    registerGroup(document.querySelectorAll('#tools-list .tool-item'), {
      stepMs: 35,
      still: true
    });
    registerGroup(document.querySelectorAll('#tools-toggle'), {
      stepMs: 0,
      still: true
    });

    document.querySelectorAll('.section-header').forEach(function (header) {
      registerGroup(header.children, { stepMs: 85 });
    });

    registerGroup(document.querySelectorAll('#apps-grid .app-card'), {
      stepMs: 85,
      mod: 3
    });
    registerGroup(document.querySelectorAll('#skills-grid .skill-card'), {
      stepMs: 90,
      mod: 2
    });

    registerGroup(document.querySelectorAll('#about-content .about-media'), {
      stepMs: 0
    });
    const aboutTextBlocks = [];
    document
      .querySelectorAll(
        '#about-content .about-body > .eyebrow, ' +
          '#about-content .about-body__name, ' +
          '#about-content .about-body__role, ' +
          '#about-content .about-body__bio p, ' +
          '#about-content .about-body__note, ' +
          '#about-content .about-body__actions'
      )
      .forEach(function (el) {
        aboutTextBlocks.push(el);
      });
    registerGroup(aboutTextBlocks, { stepMs: 75 });

    registerGroup(document.querySelectorAll('#faq-list .faq-item'), {
      stepMs: 65
    });

    const ctaCard = document.getElementById('cta-card');
    if (ctaCard) {
      registerGroup(ctaCard.children, { stepMs: 85 });
    }

    registerGroup(document.querySelectorAll('#footer-grid > *'), {
      stepMs: 75
    });
    registerGroup(document.querySelectorAll('#footer-bottom'), {
      stepMs: 90
    });

    if (targets.length === 0) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible', 'is-settled');
      });
      return;
    }

    document.documentElement.classList.add('js-anim');

    function revealElement(el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      const delayStr = el.style.getPropertyValue('--fade-delay') || '0ms';
      const delayMs = parseInt(delayStr, 10) || 0;
      window.setTimeout(function () {
        el.classList.add('is-settled');
      }, 660 + delayMs);
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          revealElement(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 5: AKORDEON FAQ HALUS (250 MS)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const listEl = document.getElementById('faq-list');
    if (!listEl) return;

    listEl.addEventListener('click', function (event) {
      const trigger = event.target.closest('.faq-trigger');
      if (!trigger) return;

      const currentItem = trigger.closest('.faq-item');
      if (!currentItem) return;

      const isCurrentlyOpen = currentItem.classList.contains('is-open');

      listEl.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
        if (openItem === currentItem) return;
        openItem.classList.remove('is-open');
        const btn = openItem.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      const nextState = !isCurrentlyOpen;
      currentItem.classList.toggle('is-open', nextState);
      trigger.setAttribute('aria-expanded', String(nextState));
    });
  }

  /* ------------------------------------------------------------------------
     INTERAKSI 5B: TOGGLE TAMPILKAN TOOL LAIN DI MOBILE (8 ITEM + DISSOLVE)
     ------------------------------------------------------------------------ */
  function initToolsToggle() {
    const wrapEl = document.getElementById('tools-wrap');
    const listEl = document.getElementById('tools-list');
    const toggleBtn = document.getElementById('tools-toggle');
    if (!wrapEl || !listEl || !toggleBtn) return;

    const textEl = toggleBtn.querySelector('.tools-toggle__text');
    const items = Array.from(listEl.querySelectorAll('.tool-item'));
    const VISIBLE_MOBILE = 8;

    if (items.length <= VISIBLE_MOBILE) {
      toggleBtn.style.display = 'none';
      wrapEl.classList.add('is-expanded');
      return;
    }

    function updateLabel() {
      const isExpanded = wrapEl.classList.contains('is-expanded');
      const dict = ui();
      if (textEl) {
        textEl.textContent = isExpanded ? dict.toolsHide : dict.toolsShowMore;
      }
    }

    function measureHeights() {
      if (window.innerWidth >= 600) {
        wrapEl.style.removeProperty('--tools-collapsed-h');
        wrapEl.style.removeProperty('--tools-expanded-h');
        return;
      }

      const row2Last = items[VISIBLE_MOBILE - 1];
      const row2Top = row2Last.offsetTop;
      let row2Bottom = row2Top + row2Last.offsetHeight;
      for (let i = 4; i < VISIBLE_MOBILE; i++) {
        const b = items[i].offsetTop + items[i].offsetHeight;
        if (b > row2Bottom) row2Bottom = b;
      }

      const peekPx = 50;
      const collapsedH = Math.ceil(row2Bottom + peekPx);
      const expandedH = Math.ceil(listEl.scrollHeight + 8);

      wrapEl.style.setProperty('--tools-collapsed-h', collapsedH + 'px');
      wrapEl.style.setProperty('--tools-expanded-h', expandedH + 'px');
    }

    syncToolsToggleFn = function () {
      updateLabel();
      measureHeights();
    };

    updateLabel();
    measureHeights();
    window.addEventListener('resize', measureHeights);

    toggleBtn.addEventListener('click', function () {
      measureHeights();
      const willExpand = !wrapEl.classList.contains('is-expanded');
      wrapEl.classList.toggle('is-expanded', willExpand);
      toggleBtn.setAttribute('aria-expanded', String(willExpand));
      updateLabel();

      if (willExpand) {
        items.forEach(function (item) {
          item.classList.add('is-visible', 'is-settled');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     DELEGASI KLIK TOMBOL PLACEHOLDER / INFO SEGERA
     ------------------------------------------------------------------------ */
  function bindPlaceholderNotices() {
    document.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-placeholder-msg]');
      if (!btn) return;
      showToast(btn.getAttribute('data-placeholder-msg'));
    });
  }

  /* ------------------------------------------------------------------------
     INISIALISASI UTAMA
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    renderHero();
    renderHeroDeck(false);
    renderTools();
    renderApps(false);
    renderSkills(false);
    renderAbout(false);
    renderFaq(false);
    renderCtaAndFooter(false);

    initThemeToggle();
    initNavigation();
    initLanguageSwitch();
    initHeroDeck();
    initScrollReveal();
    initToolsToggle();
    initFaqAccordion();
    bindPlaceholderNotices();

    // Terapkan seluruh teks & aria statis sesuai bahasa aktif (default: EN)
    applyStaticI18n();
  });
})();
