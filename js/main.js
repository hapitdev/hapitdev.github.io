/**
 * MHR Studio — Script Utama Landing Page
 * - Render dinamis seluruh section dari js/data.js
 * - Toggle tema terang & gelap (tersimpan di localStorage)
 * - Tumpukan kartu hero (auto 3 detik, 450 ms ease-in-out, miring 8°, swipe jari, indikator)
 * - Scroll reveal section (IntersectionObserver, sekali saja, 500 ms)
 * - Akordeon FAQ halus (250 ms)
 * - Navigasi mobile & highlight section aktif
 * - Menonaktifkan animasi otomatis bila prefers-reduced-motion aktif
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
     UTILITAS KEAMANAN TEKS & TOAST PLACEHOLDER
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
     RENDER SELURUH SECTION DARI DATA.JS
     ------------------------------------------------------------------------ */
  function renderHero() {
    const eyebrowEl = document.getElementById('hero-eyebrow');
    const titleEl = document.getElementById('hero-title');
    const subtitleEl = document.getElementById('hero-subtitle');
    const statsEl = document.getElementById('hero-stats');

    if (eyebrowEl) {
      eyebrowEl.innerHTML =
        '<span class="eyebrow__dot" aria-hidden="true"></span>' +
        '<span>' + escapeHtml(DATA.hero.eyebrow) + '</span>';
    }

    const avatarEl = document.getElementById('hero-avatar');
    if (avatarEl) {
      const avatarSrc = DATA.about && DATA.about.photo ? DATA.about.photo : '';
      if (avatarSrc) {
        avatarEl.style.backgroundImage = "url('" + avatarSrc.replace(/'/g, '%27') + "')";
        if (DATA.about.name) {
          avatarEl.setAttribute('aria-label', 'Foto profil ' + DATA.about.name);
        }
      } else {
        avatarEl.remove();
      }
    }
    if (titleEl) titleEl.textContent = DATA.hero.title;
    if (subtitleEl) subtitleEl.textContent = DATA.hero.subtitle;

    if (statsEl) {
      statsEl.innerHTML = DATA.hero.stats
        .map(function (stat) {
          const mobileText = stat.mobileLabel || stat.label;
          return (
            '<li class="stat-item">' +
              '<span class="stat-item__value">' + escapeHtml(stat.value) + '</span>' +
              '<span class="stat-item__label stat-item__label--desktop">' + escapeHtml(stat.label) + '</span>' +
              '<span class="stat-item__label stat-item__label--mobile">' + escapeHtml(mobileText) + '</span>' +
            '</li>'
          );
        })
        .join('');
    }
  }

  function renderHeroDeck() {
    const stageEl = document.getElementById('hero-deck-stage');
    const dotsEl = document.getElementById('hero-deck-dots');
    if (!stageEl || !dotsEl) return;

    const total = DATA.apps.length;

    stageEl.innerHTML = DATA.apps
      .map(function (app, index) {
        const badgeClass = app.statusType === 'live' ? 'badge--live' : 'badge--placeholder';
        const loadingAttr = index === 0 ? 'eager' : 'lazy';
        const pos = index < 3 ? String(index) : 'hidden';
        return (
          '<article class="deck-card" data-card-index="' + index + '" data-stack-pos="' + pos + '" aria-label="' + escapeHtml(app.name) + '">' +
            '<div class="deck-card__top">' +
              '<img class="deck-card__icon" src="' + escapeHtml(app.icon) + '" alt="' + escapeHtml(app.iconAlt) + '" width="64" height="64" loading="' + loadingAttr + '" decoding="async" draggable="false">' +
              '<span class="badge ' + badgeClass + '">' + escapeHtml(app.status) + '</span>' +
            '</div>' +
            '<div class="deck-card__body">' +
              '<h2 class="deck-card__name">' + escapeHtml(app.name) + '</h2>' +
              '<p class="deck-card__desc">' + escapeHtml(app.description) + '</p>' +
            '</div>' +
            '<div class="deck-card__footer">' +
              '<a class="deck-card__cta" href="#app-' + escapeHtml(app.id) + '" draggable="false">' +
                '<span>Lihat di katalog</span>' +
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
        return (
          '<button type="button" class="deck-dot" role="tab" ' +
          'aria-selected="' + (index === 0 ? 'true' : 'false') + '" ' +
          'aria-label="Tampilkan ' + escapeHtml(app.name) + '" ' +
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

  function renderApps() {
    const gridEl = document.getElementById('apps-grid');
    if (!gridEl) return;

    gridEl.innerHTML = DATA.apps
      .map(function (app) {
        const badgeClass = app.statusType === 'live' ? 'badge--live' : 'badge--placeholder';
        const hasUrl = Boolean(app.playStoreUrl && app.playStoreUrl.trim());
        const actionHtml = hasUrl
          ? '<a class="btn btn--primary btn--full" href="' +
              escapeHtml(app.playStoreUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              ICONS.playStore +
              '<span>Buka di Play Store</span>' +
            '</a>'
          : '<button type="button" class="btn btn--placeholder btn--full" data-placeholder-msg="Aplikasi ' +
              escapeHtml(app.name) +
              ' akan segera hadir di Google Play Store.">' +
              ICONS.playStore +
              '<span>Play Store</span>' +
            '</button>';

        return (
          '<article class="app-card" id="app-' + escapeHtml(app.id) + '">' +
            '<div class="app-card__header">' +
              '<img class="app-card__icon" src="' + escapeHtml(app.icon) + '" alt="' + escapeHtml(app.iconAlt) + '" width="60" height="60" loading="lazy" decoding="async">' +
              '<span class="badge ' + badgeClass + '">' + escapeHtml(app.status) + '</span>' +
            '</div>' +
            '<div class="app-card__body">' +
              '<h3 class="app-card__title">' + escapeHtml(app.name) + '</h3>' +
              '<p class="app-card__desc">' + escapeHtml(app.description) + '</p>' +
            '</div>' +
            '<div class="app-card__footer">' + actionHtml + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderSkills() {
    const gridEl = document.getElementById('skills-grid');
    if (!gridEl) return;

    gridEl.innerHTML = DATA.skills
      .map(function (group) {
        const iconSvg = ICONS[group.icon] || ICONS.mobile;
        const tagsHtml = group.items
          .map(function (item) {
            return '<li class="skill-tag">' + escapeHtml(item) + '</li>';
          })
          .join('');

        return (
          '<article class="skill-card">' +
            '<div class="skill-card__head">' +
              '<div class="skill-card__icon">' + iconSvg + '</div>' +
              '<h3 class="skill-card__title">' + escapeHtml(group.category) + '</h3>' +
            '</div>' +
            '<ul class="skill-card__tags">' + tagsHtml + '</ul>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderAbout() {
    const aboutEl = document.getElementById('about-content');
    if (!aboutEl) return;

    const about = DATA.about;
    const bioHtml = about.bio
      .map(function (paragraph) {
        return '<p>' + escapeHtml(paragraph) + '</p>';
      })
      .join('');

    const noteHtml =
      about.isPlaceholder && about.placeholderNote
        ? '<p class="about-body__note">' + escapeHtml(about.placeholderNote) + '</p>'
        : '';

    aboutEl.innerHTML =
      '<div class="about-media">' +
        '<div class="about-media__frame">' +
          '<img class="about-media__img" src="' + escapeHtml(about.photo) + '" alt="' + escapeHtml(about.photoAlt) + '" width="640" height="720" loading="lazy" decoding="async">' +
        '</div>' +
      '</div>' +
      '<div class="about-body">' +
        '<span class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span>' + escapeHtml(about.eyebrow) + '</span>' +
        '<h2 class="about-body__name" id="about-heading">' + escapeHtml(about.name) + '</h2>' +
        '<p class="about-body__role">' + escapeHtml(about.role) + '</p>' +
        '<div class="about-body__bio">' + bioHtml + '</div>' +
        noteHtml +
        '<div class="about-body__actions">' +
          '<a class="btn btn--primary" href="#kontak">Hubungi Saya</a>' +
          '<a class="btn btn--secondary" href="#apps">Lihat Katalog Apps</a>' +
        '</div>' +
      '</div>';
  }

  function renderFaq() {
    const listEl = document.getElementById('faq-list');
    if (!listEl) return;

    listEl.innerHTML = DATA.faqs
      .map(function (item, index) {
        const triggerId = 'faq-trigger-' + index;
        const panelId = 'faq-panel-' + index;
        return (
          '<div class="faq-item">' +
            '<h3 class="faq-heading">' +
              '<button type="button" class="faq-trigger" id="' + triggerId + '" aria-expanded="false" aria-controls="' + panelId + '">' +
                '<span>' + escapeHtml(item.question) + '</span>' +
                '<span class="faq-trigger__icon">' + ICONS.chevronDown + '</span>' +
              '</button>' +
            '</h3>' +
            '<div class="faq-panel" id="' + panelId + '" role="region" aria-labelledby="' + triggerId + '">' +
              '<div class="faq-panel__inner">' +
                '<p class="faq-panel__content">' + escapeHtml(item.answer) + '</p>' +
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
    const waHref = hasWa
      ? 'https://wa.me/' +
        encodeURIComponent(waIntl) +
        '?text=' +
        encodeURIComponent(contact.whatsappMessage || '')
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

  function renderCtaAndFooter() {
    const ctaEl = document.getElementById('cta-card');
    const footerGridEl = document.getElementById('footer-grid');
    const footerBottomEl = document.getElementById('footer-bottom');
    const contact = DATA.contact;
    const links = buildContactLinks();

    if (ctaEl) {
      const emailBtn = links.hasEmail
        ? '<a class="btn btn--primary" href="' + escapeHtml(links.emailHref) + '">' + ICONS.mail + '<span>Kirim Email</span></a>'
        : '<button type="button" class="btn btn--placeholder" data-placeholder-msg="Alamat email belum diisi. Lengkapi contact.email di js/data.js.">' + ICONS.mail + '<span>' + escapeHtml(links.emailText) + '</span></button>';

      const waBtn = links.hasWa
        ? '<a class="btn btn--secondary" href="' + escapeHtml(links.waHref) + '" target="_blank" rel="noopener noreferrer">' + ICONS.chat + '<span>Chat WhatsApp</span></a>'
        : '<button type="button" class="btn btn--placeholder" data-placeholder-msg="Nomor WhatsApp belum diisi. Lengkapi contact.whatsappNumber di js/data.js.">' + ICONS.chat + '<span>' + escapeHtml(links.waText) + '</span></button>';

      const storeBtn = links.hasDevStore
        ? '<a class="btn btn--secondary" href="' + escapeHtml(links.devStoreHref) + '" target="_blank" rel="noopener noreferrer">' + ICONS.playStore + '<span>Buka Play Store</span></a>'
        : '<a class="btn btn--secondary" href="#apps">' + ICONS.playStore + '<span>Lihat Katalog Apps</span></a>';

      ctaEl.innerHTML =
        '<span class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span>' + escapeHtml(contact.eyebrow) + '</span>' +
        '<h2 class="cta-card__title" id="cta-heading">' + escapeHtml(contact.title) + '</h2>' +
        '<p class="cta-card__subtitle">' + escapeHtml(contact.subtitle) + '</p>' +
        '<div class="cta-card__actions">' + emailBtn + waBtn + storeBtn + '</div>';
    }

    if (footerGridEl) {
      const privacyLinksHtml = DATA.apps
        .map(function (app) {
          const hasPrivacy = Boolean(app.privacyPolicyUrl && app.privacyPolicyUrl.trim());
          if (hasPrivacy) {
            return (
              '<li><a class="footer-link" href="' +
              escapeHtml(app.privacyPolicyUrl) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(app.name) +
              '</a></li>'
            );
          }
          return (
            '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="Kebijakan privasi untuk ' +
            escapeHtml(app.name) +
            ' akan segera tersedia.">' +
            escapeHtml(app.name) +
            '</button></li>'
          );
        })
        .join('');

      const footerEmailHtml = links.hasEmail
        ? '<li><a class="footer-link" href="' + escapeHtml(links.emailHref) + '">' + escapeHtml(links.emailText) + '</a></li>'
        : '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="Alamat email belum diisi di js/data.js.">' + escapeHtml(links.emailText) + '</button></li>';

      const footerWaHtml = links.hasWa
        ? '<li><a class="footer-link" href="' + escapeHtml(links.waHref) + '" target="_blank" rel="noopener noreferrer">WhatsApp · ' + escapeHtml(links.waShort) + '</a></li>'
        : '<li><button type="button" class="footer-link footer-link--placeholder" data-placeholder-msg="Nomor WhatsApp belum diisi di js/data.js.">' + escapeHtml(links.waText) + '</button></li>';

      const footerStoreHtml = links.hasDevStore
        ? '<li><a class="footer-link" href="' + escapeHtml(links.devStoreHref) + '" target="_blank" rel="noopener noreferrer">Google Play Store</a></li>'
        : '<li><a class="footer-link" href="#apps">Katalog Apps</a></li>';

      footerGridEl.innerHTML =
        '<div class="footer-brand">' +
          '<a class="brand" href="#top">' +
            '<img class="brand__logo" src="' + escapeHtml(DATA.site.logoPath) + '" alt="Logo ' + escapeHtml(DATA.site.brandName) + '" width="36" height="36" loading="lazy">' +
            '<span class="brand__name">' + escapeHtml(DATA.site.brandName) + '</span>' +
          '</a>' +
          '<p class="footer-brand__tagline">' + escapeHtml(DATA.site.tagline) + '</p>' +
          '<p class="footer-brand__domain">' + escapeHtml(DATA.site.domain) + '</p>' +
        '</div>' +

        '<div class="footer-col">' +
          '<h3 class="footer-col__title">Navigasi</h3>' +
          '<ul class="footer-links">' +
            '<li><a class="footer-link" href="#apps">Apps</a></li>' +
            '<li><a class="footer-link" href="#skills">Skills</a></li>' +
            '<li><a class="footer-link" href="#tentang">Tentang</a></li>' +
            '<li><a class="footer-link" href="#faq">FAQ</a></li>' +
            '<li><a class="footer-link" href="#kontak">Kontak</a></li>' +
          '</ul>' +
        '</div>' +

        '<div class="footer-col">' +
          '<h3 class="footer-col__title">Kontak &amp; Tautan</h3>' +
          '<ul class="footer-links">' +
            footerEmailHtml +
            footerWaHtml +
            footerStoreHtml +
          '</ul>' +
        '</div>' +

        '<div class="footer-col">' +
          '<h3 class="footer-col__title">Kebijakan Privasi</h3>' +
          '<ul class="footer-links">' +
            privacyLinksHtml +
          '</ul>' +
        '</div>';
    }

    if (footerBottomEl) {
      footerBottomEl.innerHTML =
        '<p>&copy; ' + escapeHtml(DATA.site.year) + ' ' + escapeHtml(DATA.site.brandName) + '. Seluruh hak cipta dilindungi.</p>' +
        '<p>' + escapeHtml(DATA.site.domain) + '</p>';
    }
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
      document.documentElement.setAttribute('data-theme', theme);
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'
      );
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#0b1120' : '#1877d2');
      }
    }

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
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute(
        'aria-label',
        open ? 'Tutup menu navigasi' : 'Buka menu navigasi'
      );
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      mobileNav.inert = !open;
      if (mobileBackdrop) {
        mobileBackdrop.classList.toggle('is-open', open);
      }
    }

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
     - 1 kartu depan, 2 kartu belakang mengintip kanan & sedikit miring
     - Ganti otomatis tiap ~3 detik
     - Kartu depan bergeser ke kanan, miring ~8 deg, memudar (450 ms, ease-in-out)
     - Bisa digeser dengan jari + titik indikator ikut berpindah
     - Hanya transform & opacity; mati jika prefers-reduced-motion aktif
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

      // Tanpa animasi gerak jika pengguna meminta pengurangan gerak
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
        // Biarkan keluar langsung dari posisi drag terakhir dengan akhiran cepat
        exitingCard.classList.remove('is-dragging');
        void exitingCard.offsetWidth;
        exitingCard.classList.add(exitClass);
        exitingCard.style.transform = '';
        exitingCard.style.opacity = '';
      } else {
        exitingCard.classList.remove('is-dragging');
        exitingCard.style.transform = '';
        exitingCard.style.opacity = '';
        // 1. Kartu depan keluar: Easy Ease lembut di awal, lalu akhiran geser cepat
        exitingCard.classList.add(exitClass);
      }

      // 2. Kartu berikutnya maju ke depan bersamaan
      activeIndex = targetIndex;
      applyStackPositions(activeIndex, exitingCard);

      // 3. Setelah animasi selesai, kembalikan kartu yang keluar ke belakang tumpukan tanpa melompat
      window.setTimeout(function () {
        const backOffset = (cards.indexOf(exitingCard) - activeIndex + total) % total;
        const backPos = backOffset < 3 ? String(backOffset) : 'hidden';

        exitingCard.classList.add('no-transition');
        exitingCard.classList.remove(exitClass);
        exitingCard.classList.add('is-entering-back');
        exitingCard.setAttribute('data-stack-pos', backPos);
        exitingCard.setAttribute('aria-hidden', String(backOffset !== 0));

        // Paksa reflow lalu tampilkan halus ke posisi belakangnya
        void exitingCard.offsetWidth;
        exitingCard.classList.remove('no-transition');
        exitingCard.classList.remove('is-entering-back');

        isAnimating = false;
      }, durationMs);
    }

    // Inisialisasi posisi awal
    applyStackPositions(0, null);
    startAuto();

    // Klik titik indikator
    dotsEl.addEventListener('click', function (event) {
      const dot = event.target.closest('.deck-dot');
      if (!dot) return;
      const targetIndex = Number(dot.getAttribute('data-dot-index'));
      if (Number.isNaN(targetIndex)) return;
      stopAuto();
      transitionTo(targetIndex, 'right');
      startAuto();
    });

    // Navigasi keyboard saat fokus pada dek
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

    // Jeda otomatis saat hover atau fokus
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
      // Biarkan tautan di dalam kartu tetap bisa diklik normal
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
        // Beberapa browser tidak memerlukan capture eksplisit
      }
    });

    stageEl.addEventListener('pointermove', function (event) {
      if (pointerId === null || event.pointerId !== pointerId || !draggedCard) return;

      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (!isHorizontalDrag) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          // Scroll vertikal halaman — batalkan drag kartu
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
          // Kembalikan kartu ke posisi semula dengan halus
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

    // Jeda saat tab tidak aktif & tanggapi perubahan prefers-reduced-motion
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
     INTERAKSI 4: SCROLL FADE-IN HALUS UNTUK SEMUA TEKS & ELEMEN (SEKALI SAJA)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const BASE_DELAY_MS = 300; // jeda 0,3 detik sebelum mulai fade-in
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

    // Strip tools: fade-in opacity halus tanpa pergeseran posisi (tetap diam)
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

    // Header setiap section (eyebrow, judul, subjudul)
    document.querySelectorAll('.section-header').forEach(function (header) {
      registerGroup(header.children, { stepMs: 85 });
    });

    // Katalog Apps & Skills
    registerGroup(document.querySelectorAll('#apps-grid .app-card'), {
      stepMs: 85,
      mod: 3
    });
    registerGroup(document.querySelectorAll('#skills-grid .skill-card'), {
      stepMs: 90,
      mod: 2
    });

    // Bagian Tentang: foto + setiap teks/paragraf bio berurutan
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

    // Akordeon FAQ
    registerGroup(document.querySelectorAll('#faq-list .faq-item'), {
      stepMs: 65
    });

    // CTA Penutup
    const ctaCard = document.getElementById('cta-card');
    if (ctaCard) {
      registerGroup(ctaCard.children, { stepMs: 85 });
    }

    // Footer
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
          // Muncul sekali saja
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

      // Tutup item lain agar akordeon tetap ringkas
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

    function measureHeights() {
      if (window.innerWidth >= 600) {
        wrapEl.style.removeProperty('--tools-collapsed-h');
        wrapEl.style.removeProperty('--tools-expanded-h');
        return;
      }

      // Hitung tinggi 2 baris pertama (8 item) + sedikit intipan baris ke-3 untuk efek gradient dissolve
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

    measureHeights();
    window.addEventListener('resize', measureHeights);

    toggleBtn.addEventListener('click', function () {
      measureHeights();
      const willExpand = !wrapEl.classList.contains('is-expanded');
      wrapEl.classList.toggle('is-expanded', willExpand);
      toggleBtn.setAttribute('aria-expanded', String(willExpand));

      if (textEl) {
        textEl.textContent = willExpand
          ? 'Sembunyikan'
          : 'Tampilkan tool yang lain';
      }

      // Pastikan semua item yang sebelumnya tersembunyi langsung tampil halus
      if (willExpand) {
        items.forEach(function (item) {
          item.classList.add('is-visible', 'is-settled');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     DELEGASI KLIK TOMBOL PLACEHOLDER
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
    renderHeroDeck();
    renderTools();
    renderApps();
    renderSkills();
    renderAbout();
    renderFaq();
    renderCtaAndFooter();

    initThemeToggle();
    initNavigation();
    initHeroDeck();
    initScrollReveal();
    initToolsToggle();
    initFaqAccordion();
    bindPlaceholderNotices();
  });
})();
