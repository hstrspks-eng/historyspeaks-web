/* ============================================================
   HISTORY SPEAKS — App (SPA Router + Renderer)
   ============================================================ */

(function () {
  'use strict';

  // ── STATE ───────────────────────────────────────────────
  const state = {
    lang: 'en',         // 'en' | 'ja'
    route: 'home',      // current route
    routeParam: null,   // e.g. episode id or personality id
  };

  // ── HELPERS ─────────────────────────────────────────────
  const t  = (en, ja) => state.lang === 'ja' ? ja : en;
  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function fmtDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString(state.lang === 'ja' ? 'ja-JP' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  function getPersonality(id) {
    return window.HS.PERSONALITIES.find(p => p.id === id) || null;
  }

  function getEpisode(id) {
    return window.HS.EPISODES.find(e => e.id === id) || null;
  }

  // ── SHARE ────────────────────────────────────────────────
  function getShareUrl(ep) {
    if (ep.youtubeUrl && ep.youtubeUrl !== '#') return ep.youtubeUrl;
    if (ep.podcastUrl && ep.podcastUrl !== '#') return ep.podcastUrl;
    return window.location.href;
  }

  function renderShareButtons(ep) {
    const url  = encodeURIComponent(getShareUrl(ep));
    const text = encodeURIComponent(t(ep.title, ep.title_ja) + ' | History Speaks');
    return `
      <div class="share-row" onclick="event.stopPropagation()">
        <span class="share-label">${t('Share','シェア')}</span>
        <a class="share-btn" href="https://twitter.com/intent/tweet?text=${text}&url=${url}&via=hstrspks"
           target="_blank" rel="noopener" title="Share on X" aria-label="Share on X">
          ${ICONS.xTwitter}
        </a>
        <a class="share-btn" href="https://social-plugins.line.me/lineit/share?url=${url}"
           target="_blank" rel="noopener" title="Share on LINE" aria-label="Share on LINE">
          ${ICONS.line}
        </a>
        <button class="share-btn share-copy" data-copy-url="${getShareUrl(ep)}" title="${t('Copy link','リンクをコピー')}" aria-label="${t('Copy link','リンクをコピー')}">
          ${ICONS.copyLink}
        </button>
      </div>`;
  }

  // ── SVG ICONS ────────────────────────────────────────────
  const ICONS = {
    play:      `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,
    youtube:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.4 12 20.4 12 20.4s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.8 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>`,
    podcast:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M6.5 6.5a7.1 7.1 0 0 0 0 11M17.5 6.5a7.1 7.1 0 0 1 0 11M3 3a14.2 14.2 0 0 0 0 18M21 3a14.2 14.2 0 0 1 0 18"/></svg>`,
    chevronR:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronL:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>`,
    search:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    external:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    xTwitter:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    line:      `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.365 9.863c.349 0 .63.285.63.63 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>`,
    copyLink:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    check:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  };

  // ── LANGUAGE TOGGLE ───────────────────────────────────────
  function initLangToggle() {
    $$('.lang-toggle button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        $$('.lang-toggle button').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
        render();
      });
    });
  }

  // ── HEADER SCROLL ────────────────────────────────────────
  function initHeaderScroll() {
    const header = $('#site-header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  // ── MOBILE NAV ────────────────────────────────────────────
  function initMobileNav() {
    const btn = $('#nav-hamburger');
    const nav = $('#mobile-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', () => nav.classList.toggle('open'));
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) nav.classList.remove('open');
    });
  }

  // ── ROUTING ───────────────────────────────────────────────
  function navigate(route, param) {
    state.route = route;
    state.routeParam = param || null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
    updateNavActive();
  }

  function updateNavActive() {
    $$('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === state.route);
    });
  }

  function initNavLinks() {
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-route]');
      if (!a) return;
      e.preventDefault();
      const route = a.dataset.route;
      const param = a.dataset.param;
      navigate(route, param);
    });
  }

  // ── RENDER DISPATCHER ────────────────────────────────────
  function render() {
    $$('.view').forEach(v => v.classList.remove('active'));
    const views = {
      home:               renderHome,
      episodes:           renderEpisodes,
      'episode-detail':   renderEpisodeDetail,
      personalities:      renderPersonalities,
      'personality-detail': renderPersonalityDetail,
      about:              renderAbout,
      search:             renderSearch,
    };
    const fn = views[state.route];
    if (fn) {
      const viewId = 'view-' + state.route;
      const el = document.getElementById(viewId);
      if (el) {
        el.classList.add('active');
        fn(el);
      }
    }
  }

  // ── HOME ──────────────────────────────────────────────────
  function renderHome(view) {
    const eps  = window.HS.EPISODES;
    const latest = eps[eps.length - 1];
    const latestP = getPersonality(latest.personalityId);

    // Hero
    const heroTitle = t(
      'History doesn\'t repeat itself. But it always has opinions about your news.',
      '歴史は繰り返さない。ただ、あなたのニュースに意見がある。'
    );
    const heroSub = t(
      'Every week, a figure from history sits down with today\'s headlines.',
      '毎週、歴史上の人物が今週のニュースをその人の目線で読み解く。'
    );
    const heroCta1 = t('Latest Episode', '最新エピソード');
    const heroCta2 = t('All Episodes', 'すべてのエピソード');

    $('#hero-content').innerHTML = `
      <p class="hero-eyebrow fade-in">History Speaks</p>
      <h1 class="fade-in fade-in-delay-1">${esc(heroTitle)}</h1>
      <p class="fade-in fade-in-delay-2">${esc(heroSub)}</p>
      <div class="hero-cta fade-in fade-in-delay-3">
        <button class="btn btn-primary" data-route="episode-detail" data-param="${latest.id}">
          ${ICONS.play} ${esc(heroCta1)}
        </button>
        <button class="btn btn-secondary" data-route="episodes">
          ${esc(heroCta2)} ${ICONS.chevronR}
        </button>
      </div>`;

    // Featured latest
    const featuredEl = $('#featured-episode');
    if (featuredEl) {
      const epTitle  = t(latest.title, latest.title_ja);
      const epSub    = t(latest.subtitle, latest.subtitle_ja);
      const weekLabel = t(latest.weekOf_en, latest.weekOf_ja) || fmtDate(latest.weekOf);
      const pName    = latestP ? t(latestP.name, latestP.name_ja) : '';
      featuredEl.innerHTML = `
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-label">${t('Latest Episode', '最新エピソード')}</p>
              <h2>${t('Now Available', '公開中')}</h2>
            </div>
          </div>
          <div class="featured-card" style="cursor:pointer" data-route="episode-detail" data-param="${latest.id}">
            <div class="featured-thumb">
              <img src="${latest.thumbnail}" alt="${esc(epTitle)}"
                   onerror="this.parentNode.innerHTML='<div class=\\'ep-card-thumb-placeholder\\'>🎙</div>'">
              <div class="featured-thumb-overlay"></div>
            </div>
            <div class="featured-body">
              <div>
                <p class="featured-eyebrow">#${latest.number} — ${esc(weekLabel)}</p>
                <h2 class="featured-title">${esc(epTitle)}</h2>
                <p class="featured-sub">${esc(epSub)}</p>
              </div>
              ${pName ? `<div class="tag">${t('Guest: ','ゲスト：')}${esc(pName)}</div>` : ''}
              <div class="featured-links">
                <a href="${latest.podcastUrl}" class="btn btn-primary" onclick="event.stopPropagation()">
                  ${ICONS.podcast} ${t('Listen','聴く')}
                </a>
                <a href="${latest.youtubeUrl}" class="btn btn-secondary" onclick="event.stopPropagation()">
                  ${ICONS.youtube} YouTube
                </a>
              </div>
            </div>
          </div>
        </div>`;
    }

    // Episodes grid (all episodes, newest first)
    const epGridEl = $('#home-episodes');
    if (epGridEl) {
      const reversed = [...eps].reverse();
      const skip = reversed[0].id === latest.id ? 1 : 0;
      const rest = reversed.slice(skip);
      epGridEl.innerHTML = `
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-label">${t('All Episodes','全エピソード')}</p>
              <h2>${t('Past Episodes','バックナンバー')}</h2>
            </div>
            <a href="#" class="view-all" data-route="episodes">${t('View all →','すべて見る →')}</a>
          </div>
          <div class="episode-grid">
            ${rest.map(ep => renderEpCard(ep)).join('')}
          </div>
        </div>`;
    }

    // Personalities strip
    const stripEl = $('#personalities-strip');
    if (stripEl) {
      stripEl.innerHTML = `
        <div class="container">
          <div class="section-header">
            <div>
              <p class="section-label">${t('Historical Guests','歴史上のゲスト')}</p>
              <h2>${t('Featured Figures','登場人物')}</h2>
            </div>
            <a href="#" class="view-all" data-route="personalities">${t('All guests →','全ゲスト →')}</a>
          </div>
          <div class="personalities-row">
            ${window.HS.PERSONALITIES.map(p => `
              <div class="personality-chip" data-route="personality-detail" data-param="${p.id}">
                <div class="personality-chip-dot" style="background:${p.color}"></div>
                <div>
                  <div class="personality-chip-name">${esc(t(p.name, p.name_ja))}</div>
                  <div class="personality-chip-sub">${esc(t(p.era, p.era_ja))}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
    }
  }

  function renderEpCard(ep) {
    const p = getPersonality(ep.personalityId);
    const title = t(ep.title, ep.title_ja);
    const sub   = t(ep.subtitle, ep.subtitle_ja);
    const week  = t(ep.weekOf_en, ep.weekOf_ja) || fmtDate(ep.weekOf);
    const pName = p ? t(p.name, p.name_ja) : '';
    return `
      <div class="ep-card" data-route="episode-detail" data-param="${ep.id}">
        <div class="ep-card-thumb">
          <img src="${ep.thumbnail}" alt="${esc(title)}"
               onerror="this.parentNode.innerHTML='<div class=\\'ep-card-thumb-placeholder\\'>🎙</div>'">
          <span class="ep-number-badge">#${ep.number}</span>
        </div>
        <div class="ep-card-body">
          <div class="ep-card-meta">
            <span>${esc(week)}</span>
            ${pName ? `<span class="dot"></span><span>${esc(pName)}</span>` : ''}
          </div>
          <div class="ep-card-title">${esc(title)}</div>
          <div class="ep-card-sub">${esc(sub)}</div>
          <div class="ep-card-links">
            <a href="${ep.podcastUrl}" class="ep-link" onclick="event.stopPropagation()" title="${t('Listen','聴く')}">
              ${ICONS.podcast} ${t('Podcast','ポッドキャスト')}
            </a>
            <a href="${ep.youtubeUrl}" class="ep-link" onclick="event.stopPropagation()" title="YouTube">
              ${ICONS.youtube} YouTube
            </a>
          </div>
          ${renderShareButtons(ep)}
        </div>
      </div>`;
  }

  // ── EPISODES PAGE ────────────────────────────────────────
  function renderEpisodes(view) {
    const eps = [...window.HS.EPISODES].reverse();
    view.innerHTML = `
      <div class="container">
        <div class="episodes-header">
          <p class="section-label">History Speaks</p>
          <h1>${t('All Episodes','全エピソード')}</h1>
          <p class="dim">${t('Every week, a figure from history analyzes today\'s news.','毎週、歴史上の人物が今週のニュースを解説する。')}</p>
        </div>
        <div class="ep-filter-bar">
          <button class="ep-filter-btn active" data-filter="all">${t('All','すべて')}</button>
          ${window.HS.PERSONALITIES.map(p =>
            `<button class="ep-filter-btn" data-filter="${p.id}">${esc(t(p.name, p.name_ja))}</button>`
          ).join('')}
        </div>
        <div class="episode-grid" id="episodes-grid">
          ${eps.map(ep => renderEpCard(ep)).join('')}
        </div>
      </div>`;

    // Filter logic
    $$('.ep-filter-btn', view).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.ep-filter-btn', view).forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        $$('#episodes-grid .ep-card', view).forEach(card => {
          if (filter === 'all') {
            card.classList.remove('hidden');
          } else {
            const ep = getEpisode(card.dataset.param);
            card.classList.toggle('hidden', !ep || ep.personalityId !== filter);
          }
        });
      });
    });
  }

  // ── EPISODE DETAIL ───────────────────────────────────────
  function renderEpisodeDetail(view) {
    const ep = getEpisode(state.routeParam);
    if (!ep) { view.innerHTML = `<div class="container"><p class="dim">${t('Episode not found.','エピソードが見つかりません。')}</p></div>`; return; }

    const p     = getPersonality(ep.personalityId);
    const title = t(ep.title, ep.title_ja);
    const sub   = t(ep.subtitle, ep.subtitle_ja);
    const week  = t(ep.weekOf_en, ep.weekOf_ja) || fmtDate(ep.weekOf);
    const pName = p ? t(p.name, p.name_ja) : '';
    const pEra  = p ? t(p.era, p.era_ja) : '';
    const pBio  = p ? t(p.bio_short, p.bio_short_ja) : '';
    const quote = p && p.quotes[0] ? t(p.quotes[0], (p.quotes_ja || [])[0] || p.quotes[0]) : '';

    const stories = (ep.stories || []).map((s, i) => renderStory(s, i + 1)).join('');

    view.innerHTML = `
      <div class="container">
        <div class="breadcrumb">
          <a href="#" data-route="episodes">${t('Episodes','エピソード')}</a>
          ${ICONS.chevronR}
          <span>#${ep.number} ${esc(title)}</span>
        </div>
        <div class="ep-detail-hero">
          <img src="${ep.thumbnail}" alt="${esc(title)}"
               onerror="this.style.display='none'">
          <div class="ep-detail-hero-overlay"></div>
          <div class="ep-detail-hero-content">
            <div class="ep-detail-meta">
              <span class="tag">#${ep.number}</span>
              <span>${esc(week)}</span>
              ${pName ? `<span class="sep">·</span><span>${esc(pName)}</span>` : ''}
            </div>
            <h1>${esc(title)}</h1>
            <p style="color:var(--text-mid);font-size:0.85rem;margin-top:0.5rem">${esc(sub)}</p>
          </div>
        </div>
        <div class="ep-detail-layout">
          <main>
            <div class="section-label" style="margin-bottom:1.5rem">${t('News Analysis','ニュース解説')}</div>
            ${stories}
          </main>
          <aside class="ep-sidebar">
            ${p ? `
            <div class="sidebar-card">
              <div class="section-label">${t('This Week\'s Guest','今週のゲスト')}</div>
              <div class="sidebar-personality-name" style="cursor:pointer" data-route="personality-detail" data-param="${p.id}">
                ${esc(pName)}
              </div>
              <div class="sidebar-personality-era">${esc(pEra)} · ${esc(p.years)}</div>
              <div class="sidebar-personality-bio">${esc(pBio)}</div>
              ${quote ? `<blockquote class="sidebar-quote">"${esc(quote)}"</blockquote>` : ''}
              <div style="margin-top:1rem">
                <button class="btn btn-secondary" style="width:100%;justify-content:center;font-size:0.8rem"
                  data-route="personality-detail" data-param="${p.id}">
                  ${t('Full Profile →','プロフィール詳細 →')}
                </button>
              </div>
            </div>` : ''}
            <div class="sidebar-card">
              <h4>${t('Listen & Watch','聴く・見る')}</h4>
              <div class="sidebar-listen-links">
                <a href="${ep.podcastUrl}" class="sidebar-listen-btn" target="_blank" rel="noopener">
                  ${ICONS.podcast}
                  <span>${t('Listen on Podcast','ポッドキャストで聴く')}</span>
                  ${ICONS.external}
                </a>
                <a href="${ep.youtubeUrl}" class="sidebar-listen-btn" target="_blank" rel="noopener">
                  ${ICONS.youtube}
                  <span>${t('Watch on YouTube','YouTubeで見る')}</span>
                  ${ICONS.external}
                </a>
              </div>
              <div style="margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border2)">
                <div class="section-label" style="margin-bottom:0.6rem">${t('Share','シェア')}</div>
                <div class="sidebar-share-row">
                  <a class="sidebar-share-btn" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(t(ep.title,ep.title_ja)+' | History Speaks')}&url=${encodeURIComponent(getShareUrl(ep))}&via=hstrspks"
                     target="_blank" rel="noopener" title="Share on X">
                    ${ICONS.xTwitter} X
                  </a>
                  <a class="sidebar-share-btn" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(getShareUrl(ep))}"
                     target="_blank" rel="noopener" title="Share on LINE">
                    ${ICONS.line} LINE
                  </a>
                  <button class="sidebar-share-btn share-copy" data-copy-url="${getShareUrl(ep)}" title="${t('Copy link','リンクをコピー')}">
                    ${ICONS.copyLink} ${t('Copy','コピー')}
                  </button>
                </div>
              </div>
            </div>
            <div class="sidebar-card">
              <h4>${t('All Episodes','全エピソード')}</h4>
              <div style="display:flex;flex-direction:column;gap:0.5rem">
                ${[...window.HS.EPISODES].reverse().map(e => `
                  <div class="personality-ep-link" data-route="episode-detail" data-param="${e.id}"
                       style="border-color:${e.id === ep.id ? 'var(--border)' : ''}">
                    <span class="personality-ep-num">#${e.number}</span>
                    <span class="personality-ep-title">${esc(t(e.title, e.title_ja))}</span>
                  </div>`).join('')}
              </div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function renderStory(s, num) {
    const headline   = t(s.headline, s.headline_ja);
    const summary    = t(s.summary, s.summary_ja);
    const commentary = t(s.commentary, s.commentary_ja);
    const infographic = s.infographic ? renderInfogaphic(s.infographic) : '';

    // Build news paragraphs (split on double-newline if present, else treat as one block)
    const summaryParas = summary.split('\n\n').filter(p => p.trim())
      .map(p => `<p class="ep-story-para">${esc(p.trim())}</p>`).join('');

    // Build commentary paragraphs — split on \n\n
    const commentaryParas = commentary.split('\n\n').filter(p => p.trim())
      .map((p, i) => {
        const text = p.trim();
        // Short punchy lines (< 60 chars) get emphasis treatment
        const isEmphatic = text.length < 70 && !text.includes('—') && i > 0;
        return isEmphatic
          ? `<p class="ep-commentary-emph">${esc(text)}</p>`
          : `<p class="ep-commentary-para">${esc(text)}</p>`;
      }).join('');

    return `
      <div class="ep-story fade-in">
        <div class="ep-story-header">
          <div class="ep-story-num">${num}</div>
          <div class="ep-story-headline">${esc(headline)}</div>
        </div>
        <div class="ep-story-news-body">
          <div class="ep-story-news-label">${t('News Summary','ニュースサマリー')}</div>
          ${summaryParas}
        </div>
        <div class="ep-story-commentary">
          <div class="commentary-label">${t('Historical Commentary','歴史的解説')}</div>
          <div class="ep-commentary-body">
            ${commentaryParas}
          </div>
        </div>
        ${infographic ? `<div class="ep-infographic">${infographic}</div>` : ''}
      </div>`;
  }

  function renderInfogaphic(info) {
    const title = t(info.title, info.title_ja || info.title);
    let body = '';

    if (info.type === 'chart' && info.data) {
      const max = Math.max(...info.data.map(d => d.value));
      body = info.data.map(d => `
        <div class="infographic-bar-item">
          <div class="infographic-bar-label">
            <span>${esc(d.label)}</span>
            <span>${d.value}${max <= 100 && d.value <= 100 ? '%' : ''}</span>
          </div>
          <div class="infographic-bar-track">
            <div class="infographic-bar-fill" style="width:${Math.round(d.value/max*100)}%;background:${d.color || 'var(--gold)'}"></div>
          </div>
        </div>`).join('');
    } else if (info.type === 'bar' && info.data) {
      const max = Math.max(...info.data.map(d => d.value));
      body = info.data.map(d => `
        <div class="infographic-bar-item">
          <div class="infographic-bar-label">
            <span>${esc(d.label)}</span>
            <span>${Number(d.value).toLocaleString()}</span>
          </div>
          <div class="infographic-bar-track">
            <div class="infographic-bar-fill" style="width:${max > 0 ? Math.round(d.value/max*100) : 0}%"></div>
          </div>
        </div>`).join('');
    } else if (info.type === 'comparison' && info.items) {
      body = info.items.map(item => `
        <div class="infographic-cmp-item ${item.highlight ? 'highlight' : ''}">
          <span class="infographic-cmp-label">${esc(item.label)}</span>
          <span class="infographic-cmp-value">${esc(item.value)}</span>
        </div>`).join('');
    } else if (info.type === 'timeline' && info.items) {
      body = `<div class="infographic-timeline">` +
        info.items.map(item => `
          <div class="infographic-tl-item">
            <div class="infographic-tl-year">${esc(item.year)}</div>
            <div class="infographic-tl-event">${esc(item.event)}</div>
          </div>`).join('') +
        `</div>`;
    } else if (info.type === 'map_highlight' && info.regions) {
      body = info.regions.map(r => `<span class="tag" style="margin:0.2rem">${esc(r)}</span>`).join('');
    }

    if (!body) return '';
    return `
      <div class="infographic-title">${esc(title)}</div>
      ${body}`;
  }

  // ── PERSONALITIES PAGE ───────────────────────────────────
  function renderPersonalities(view) {
    view.innerHTML = `
      <div class="container">
        <div class="episodes-header">
          <p class="section-label">${t('Historical Figures','歴史上の人物')}</p>
          <h1>${t('The Guests','登場した偉人たち')}</h1>
          <p class="dim">${t('The historical figures who have appeared on History Speaks.','History Speaksに登場した歴史上の人物。')}</p>
        </div>
        <div class="personalities-grid">
          ${window.HS.PERSONALITIES.map(p => renderPersonalityCard(p)).join('')}
        </div>
      </div>`;
  }

  function renderPersonalityCard(p) {
    const name   = t(p.name, p.name_ja);
    const era    = t(p.era, p.era_ja);
    const tl     = t(p.tagline, p.tagline_ja);
    const topics = (state.lang === 'ja' ? p.topics_ja : p.topics) || p.topics;
    return `
      <div class="personality-card" data-route="personality-detail" data-param="${p.id}"
           style="--accent:${p.color}">
        <div style="position:absolute;top:0;left:0;right:0;height:3px;background:${p.color}"></div>
        <div class="personality-card-era">${esc(era)}</div>
        <div class="personality-card-name">${esc(name)}</div>
        <div class="personality-card-years">${esc(p.years)}</div>
        <div class="personality-card-tagline">${esc(tl)}</div>
        <div class="personality-card-topics">
          ${topics.slice(0,3).map(tp => `<span class="tag">${esc(tp)}</span>`).join('')}
        </div>
      </div>`;
  }

  // ── PERSONALITY DETAIL ───────────────────────────────────
  function renderPersonalityDetail(view) {
    const p = getPersonality(state.routeParam);
    if (!p) { view.innerHTML = `<div class="container"><p class="dim">${t('Not found.','見つかりません。')}</p></div>`; return; }

    const name   = t(p.name, p.name_ja);
    const era    = t(p.era, p.era_ja);
    const bioS   = t(p.bio_short, p.bio_short_ja);
    const bioL   = t(p.bio_long, p.bio_long_ja);
    const topics = (state.lang === 'ja' ? p.topics_ja : p.topics) || p.topics;
    const quotes = (state.lang === 'ja' ? p.quotes_ja : p.quotes) || p.quotes;
    const pEps   = window.HS.EPISODES.filter(e => (p.episodes || []).includes(e.id));

    // Format bio paragraphs
    const bioParagraphs = bioL.split('\n\n').map(para => `<p>${esc(para)}</p>`).join('');

    view.innerHTML = `
      <div class="container">
        <div class="breadcrumb">
          <a href="#" data-route="personalities">${t('Historical Figures','歴史上の人物')}</a>
          ${ICONS.chevronR}
          <span>${esc(name)}</span>
        </div>
        <div class="personality-detail-layout">
          <aside class="personality-detail-sidebar">
            <div class="personality-detail-info" style="border-top:3px solid ${p.color}">
              <div class="personality-detail-era">${esc(era)}</div>
              <div class="personality-detail-name">${esc(name)}</div>
              <div class="personality-detail-years">${esc(p.years)}</div>
              <div class="personality-detail-bio-short">${esc(bioS)}</div>
              <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.4rem">
                ${topics.map(tp => `<span class="tag">${esc(tp)}</span>`).join('')}
              </div>
              ${quotes.length ? `
              <hr style="border:none;border-top:1px solid var(--border2);margin:1.5rem 0">
              <h4 style="font-size:0.72rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-dim);font-family:var(--font-sans);margin-bottom:0.75rem">
                ${t('Notable Quotes','名言')}
              </h4>
              <ul class="personality-quotes-list">
                ${quotes.slice(0,3).map(q => `<li>"${esc(q)}"</li>`).join('')}
              </ul>` : ''}
            </div>
            ${pEps.length ? `
            <div class="sidebar-card" style="margin-top:1.5rem">
              <h4>${t('Episodes','エピソード')}</h4>
              <div class="personality-episodes-list">
                ${pEps.map(ep => `
                  <div class="personality-ep-link" data-route="episode-detail" data-param="${ep.id}">
                    <span class="personality-ep-num">#${ep.number}</span>
                    <span class="personality-ep-title">${esc(t(ep.title, ep.title_ja))}</span>
                    ${ICONS.chevronR}
                  </div>`).join('')}
              </div>
            </div>` : ''}
          </aside>
          <main>
            <div class="section-label" style="margin-bottom:1rem">${t('Biography','経歴・人物')}</div>
            <h2 style="margin-bottom:2rem;color:var(--text)">${esc(t('About ','') + name + t('', 'について'))}</h2>
            <div class="personality-main-bio">${bioParagraphs}</div>
          </main>
        </div>
      </div>`;
  }

  // ── ABOUT PAGE ───────────────────────────────────────────
  function renderAbout(view) {
    view.innerHTML = `
      <div class="container">
        <div style="max-width:700px">
          <p class="section-label">History Speaks</p>
          <h1>${t('About the Show','このポッドキャストについて')}</h1>
          <p style="font-size:1.05rem;color:var(--text-mid);margin-top:1rem;line-height:1.8">
            ${t(
              'Every week, we bring a figure from the past into the present and ask them to make sense of the world we\'ve built. Because history doesn\'t repeat itself — but it always has opinions about your news.',
              '毎週、歴史上の人物を現代に迎え、私たちが作り上げた世界について語ってもらう。歴史は繰り返さない。ただ、あなたのニュースに意見がある。'
            )}
          </p>
        </div>
        <div class="about-grid">
          <div class="about-block">
            <h3>${t('The Format','フォーマット')}</h3>
            <p>${t(
              'Each episode pairs one historical figure with five news stories from the current week. The figure analyzes each story through the lens of their own era, drawing parallels and pointing out what history has already taught us — if we\'d been paying attention.',
              '各エピソードでは一人の歴史上の人物と今週の5つのニュースをペアリング。その人物が自らの時代のレンズを通じて各ニュースを分析し、歴史がすでに教えてくれていることを指摘する——もし注意を払っていれば。'
            )}</p>
          </div>
          <div class="about-block">
            <h3>${t('The Mission','ミッション')}</h3>
            <p>${t(
              'We believe that historical context makes the news more intelligible — and more humbling. The people who lived through the Roman Republic\'s collapse, the fall of Constantinople, or the Hundred Days of Napoleon had access to pattern recognition that we\'ve largely forgotten. History Speaks is an attempt to recover it.',
              '歴史的文脈がニュースをより理解しやすく、そして謙虚にさせると信じている。ローマ共和政の崩壊、コンスタンティノープルの陥落、ナポレオンの百日天下を生きた人々は、私たちがほぼ忘れてしまったパターン認識へのアクセスを持っていた。History Speaksはそれを取り戻す試みだ。'
            )}</p>
          </div>
          <div class="about-block">
            <h3>${t('Disclaimer','免責事項')}</h3>
            <p class="footer-disclaimer">${t(
              'This is an AI-generated entertainment and satire project. All statements attributed to historical figures are entirely fictional and do not represent historical fact. Historical figures\' views and voices are AI constructs informed by historical research, not direct quotation.',
              'このコンテンツはAI生成によるエンターテイメント・風刺作品です。歴史上の人物に帰属するすべての発言は完全に創作であり、歴史的事実を示すものではありません。歴史上の人物の見解と音声は歴史的研究に基づいたAI生成物であり、直接の引用ではありません。'
            )}</p>
          </div>
        </div>
      </div>`;
  }

  // ── SEARCH ──────────────────────────────────────────────
  function doSearch(query) {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    const results = [];

    window.HS.EPISODES.forEach(ep => {
      const title = (ep.title + ' ' + ep.title_ja + ' ' + ep.subtitle + ' ' + ep.subtitle_ja).toLowerCase();
      if (title.includes(q)) {
        results.push({ type: 'episode', label: t('Episode','エピソード') + ' #' + ep.number, title: t(ep.title, ep.title_ja), sub: t(ep.subtitle, ep.subtitle_ja), route: 'episode-detail', param: ep.id });
      }
      (ep.stories || []).forEach(s => {
        const h = (s.headline + ' ' + (s.headline_ja || '') + ' ' + s.summary + ' ' + (s.summary_ja || '') + ' ' + s.commentary + ' ' + (s.commentary_ja || '')).toLowerCase();
        if (h.includes(q)) {
          results.push({ type: 'story', label: t('Story in ','ストーリー in ') + '#' + ep.number, title: t(s.headline, s.headline_ja), sub: t(s.summary, s.summary_ja).slice(0, 100) + '...', route: 'episode-detail', param: ep.id });
        }
      });
    });

    window.HS.PERSONALITIES.forEach(p => {
      const text = (p.name + ' ' + p.name_ja + ' ' + p.era + ' ' + p.era_ja + ' ' + p.bio_short + ' ' + p.bio_short_ja).toLowerCase();
      if (text.includes(q)) {
        results.push({ type: 'personality', label: t('Historical Figure','歴史上の人物'), title: t(p.name, p.name_ja), sub: t(p.era, p.era_ja) + ' · ' + p.years, route: 'personality-detail', param: p.id });
      }
    });

    return results.slice(0, 20);
  }

  function renderSearch(view) {
    const query = state.routeParam || '';
    const results = doSearch(query);
    view.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:0.5rem">${t('Search Results','検索結果')}</h2>
        <p class="dim" style="margin-bottom:2rem">
          ${results.length} ${t('results for','件の結果：')} "${esc(query)}"
        </p>
        ${results.length === 0 ? `<p class="dim">${t('No results found.','結果が見つかりませんでした。')}</p>` :
          results.map(r => `
            <div class="search-result-item" data-route="${r.route}" data-param="${r.param}">
              <div class="search-result-label">${esc(r.label)}</div>
              <div class="search-result-title">${esc(r.title)}</div>
              <div class="search-result-sub">${esc(r.sub)}</div>
            </div>`).join('')}
      </div>`;
  }

  // ── SEARCH INPUT ─────────────────────────────────────────
  function initSearchInput() {
    const input = $('#search-input');
    if (!input) return;
    let timer;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = input.value.trim();
        if (q.length >= 2) {
          navigate('search', q);
        }
      }, 350);
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; input.blur(); }
      if (e.key === 'Enter') {
        const q = input.value.trim();
        if (q) navigate('search', q);
      }
    });
  }

  // ── FOOTER NAV ───────────────────────────────────────────
  function renderFooter() {
    const footerEl = $('#footer-nav-links');
    if (!footerEl) return;
    footerEl.innerHTML = `
      <li><a href="#" data-route="home">${t('Home','ホーム')}</a></li>
      <li><a href="#" data-route="episodes">${t('Episodes','エピソード')}</a></li>
      <li><a href="#" data-route="personalities">${t('Historical Figures','登場人物')}</a></li>
      <li><a href="#" data-route="about">${t('About','このポッドキャストについて')}</a></li>`;
  }

  // ── HERO IMAGE ───────────────────────────────────────────
  function initHeroBg() {
    const bg = $('#hero-bg');
    if (!bg) return;
    bg.style.backgroundImage = 'url(assets/img/hero_comp.jpg)';
    const img = new Image();
    img.onload = () => bg.classList.add('loaded');
    img.src = 'assets/img/hero_comp.jpg';
  }

  // ── INIT ─────────────────────────────────────────────────
  function initShareCopy() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.share-copy');
      if (!btn) return;
      e.stopPropagation();
      const url = btn.dataset.copyUrl;
      navigator.clipboard.writeText(url).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = ICONS.check;
        btn.style.color = 'var(--gold)';
        setTimeout(() => { btn.innerHTML = orig; btn.style.color = ''; }, 1800);
      });
    });
  }

  function init() {
    initLangToggle();
    initHeaderScroll();
    initMobileNav();
    initNavLinks();
    initSearchInput();
    initHeroBg();
    initShareCopy();
    renderFooter();
    navigate('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
