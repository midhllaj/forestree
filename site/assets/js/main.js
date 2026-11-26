/* ==========================================================================
   Forestree: interactions & motion
   Progressive enhancement: everything works without this file; GSAP/Lenis
   are optional and skipped entirely for prefers-reduced-motion.
   ========================================================================== */
window.__ft = true;
// Boot after the first frame is painted, so none of this delays first paint.
const ftBoot = () => {
  'use strict';

  const d = document, html = d.documentElement, body = d.body;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const WA = '919449949772';
  const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const animOn = hasGSAP && !reduce && html.classList.contains('anim');
  if (!animOn) html.classList.remove('anim');

  const firstVisit = !html.classList.contains('seen');
  try { sessionStorage.setItem('ft-seen', '1'); } catch (e) { /* private mode */ }
  const introDelay = animOn && firstVisit && $('.preloader') ? 1.5 : 0.1;

  /* ── smooth scroll ─────────────────────────────────────────────────── */
  let lenis = null;
  if (!reduce && window.Lenis) {
    try {
      lenis = new window.Lenis({ lerp: 0.095, smoothWheel: true });
      if (hasGSAP) {
        lenis.on('scroll', window.ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    } catch (e) { lenis = null; }
  }
  const scrollToTarget = (target, opts = {}) => {
    if (lenis) return lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -72, duration: 1.5, ...opts });
    if (typeof target === 'number') window.scrollTo({ top: target, behavior: reduce || opts.immediate ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce || opts.immediate ? 'auto' : 'smooth', block: 'start' });
  };

  /* ── header, mobile bar ────────────────────────────────────────────── */
  const hdr = $('[data-hdr]');
  const mbar = $('.mbar');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-solid', y > 40);
      if (!body.classList.contains('menu-open')) hdr.classList.toggle('is-hidden', y > lastY + 2 && y > 480);
      if (y < lastY - 2) hdr.classList.remove('is-hidden');
    }
    if (mbar) mbar.classList.toggle('is-on', y > window.innerHeight * 0.55);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  hdr && hdr.addEventListener('focusin', () => hdr.classList.remove('is-hidden'));

  /* ── menu ──────────────────────────────────────────────────────────── */
  const menu = $('[data-menu]');
  const mbtn = $('[data-menu-btn]');
  const mbtnLabel = mbtn && $('.sr-only', mbtn);
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    mbtn.setAttribute('aria-expanded', 'true');
    if (mbtnLabel) mbtnLabel.textContent = 'Close menu';
    body.classList.add('menu-open');
    lenis && lenis.stop();
    const first = $('a', menu);
    first && setTimeout(() => first.focus(), 60);
  }
  function closeMenu(returnFocus) {
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    mbtn.setAttribute('aria-expanded', 'false');
    if (mbtnLabel) mbtnLabel.textContent = 'Open menu';
    body.classList.remove('menu-open');
    lenis && lenis.start();
    setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reduce ? 0 : 700);
    returnFocus && mbtn.focus();
  }
  mbtn && mbtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) closeMenu(true); });
  d.addEventListener('focusin', (e) => {
    if (!menu || !menu.classList.contains('is-open')) return;
    if (!menu.contains(e.target) && !(hdr && hdr.contains(e.target))) $('a', menu).focus();
  });
  matchMedia('(min-width: 1160px)').addEventListener('change', (m) => m.matches && closeMenu());

  /* ── in-page anchors (smooth, focus-managed) ───────────────────────── */
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || url.origin !== location.origin || !url.hash) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const el = id === 'top' ? null : d.getElementById(id);
    if (id !== 'top' && !el) return;
    e.preventDefault();
    closeMenu();
    scrollToTarget(el || 0);
    history.pushState(null, '', id === 'top' ? location.pathname : url.hash);
    if (el) { if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  });

  /* ── dates & WhatsApp forms ────────────────────────────────────────── */
  const iso = (dt) => new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = iso(new Date());
  const fmt = (v) => new Date(v + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  $$('form').forEach((f) => {
    const i = $('[data-date-in]', f), o = $('[data-date-out]', f);
    if (!i || !o) return;
    i.min = today; o.min = today;
    i.addEventListener('change', () => {
      if (!i.value) return;
      const n = new Date(i.value + 'T00:00'); n.setDate(n.getDate() + 1);
      const m = iso(n);
      o.min = m;
      if (!o.value || o.value < m) o.value = m;
    });
  });
  const labelOf = (el) => {
    const l = el.id && $(`label[for="${el.id}"]`);
    return (l ? l.textContent : el.name).replace(/\(.*\)/, '').trim().toLowerCase();
  };
  $$('form[data-wa-form]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('[data-form-err]', f);
    const fd = new FormData(f);
    const g = (k) => String(fd.get(k) || '').trim();
    $$('[aria-invalid]', f).forEach((x) => x.removeAttribute('aria-invalid'));
    let problem = '', bad = null;
    const flag = (el, msg) => { el.setAttribute('aria-invalid', 'true'); if (!problem) { problem = msg; bad = el; } };
    $$('[required]', f).forEach((el) => {
      const l = labelOf(el);
      if (!el.value.trim()) flag(el, `Please add ${l.startsWith('your') ? l : 'your ' + l}.`);
    });
    const ph = $('[name="phone"]', f);
    if (ph && ph.value.trim() && !/^[0-9+()\-\s]{7,}$/.test(ph.value.trim())) flag(ph, 'Please check your phone number.');
    const ci = $('[name="checkin"]', f), co = $('[name="checkout"]', f);
    if (ci && co && ci.value && co.value && co.value <= ci.value) flag(co, 'Check-out must be after check-in.');
    if (ci && ci.value && ci.value < today) flag(ci, 'Check-in can’t be in the past.');
    if (problem) {
      if (err) err.textContent = problem;
      bad && bad.focus();
      return;
    }
    if (err) err.textContent = '';
    const stay = g('stay') || 'a stay';
    const dates = g('checkin') && g('checkout') ? `${fmt(g('checkin'))} to ${fmt(g('checkout'))}` : g('checkin') ? `${fmt(g('checkin'))} (check-out [date])` : '[dates]';
    let msg = `Hi Forestree, I'd like to book ${stay} for ${dates}`;
    if (g('guests')) msg += `, ${g('guests')} guest${g('guests') === '1' ? '' : 's'}`;
    msg += '.';
    if (g('name')) msg += `\nName: ${g('name')}`;
    if (g('phone')) msg += `\nPhone: ${g('phone')}`;
    if (g('message')) msg += `\n${g('message')}`;
    const w = window.open(waLink(msg), '_blank', 'noopener');
    if (!w) location.href = waLink(msg);
  }));

  /* ── lightbox ──────────────────────────────────────────────────────── */
  const lb = $('[data-lb]');
  if (lb && typeof lb.showModal === 'function') {
    const im = $('[data-lb-img]', lb), cap = $('[data-lb-cap]', lb), cnt = $('[data-lb-count]', lb);
    let items = [], idx = 0, opener = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const b = items[idx];
      im.style.opacity = '0';
      im.onload = () => { im.style.transition = 'opacity .4s'; im.style.opacity = '1'; };
      im.src = b.dataset.full; im.alt = b.dataset.alt;
      cap.textContent = b.dataset.alt; cnt.textContent = `${idx + 1} / ${items.length}`;
      const nxt = items[(idx + 1) % items.length];
      if (nxt) (new Image()).src = nxt.dataset.full;
    };
    $$('[data-lb-open]').forEach((b) => b.addEventListener('click', () => {
      items = $$('[data-lb-open]', b.closest('[data-lb-group]') || d);
      opener = b; show(items.indexOf(b));
      lb.showModal(); lenis && lenis.stop();
    }));
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('close', () => { lenis && lenis.start(); opener && opener.focus(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
    });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb__fig')) lb.close(); });
    let sx = null;
    lb.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    lb.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ── review slider ─────────────────────────────────────────────────── */
  $$('[data-slider]').forEach((s) => {
    const tr = $('[data-slider-track]', s), slides = $$('[data-slide]', s), cur = $('[data-slider-cur]', s);
    const index = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
    const go = (i) => tr.scrollTo({ left: ((i + slides.length) % slides.length) * tr.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    $('[data-slider-prev]', s).addEventListener('click', () => go(index() - 1));
    $('[data-slider-next]', s).addEventListener('click', () => go(index() + 1));
    tr.addEventListener('scroll', () => { cur.textContent = index() + 1; }, { passive: true });
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
    });
  });

  /* ── map pins ↔ place cards ────────────────────────────────────────── */
  const pins = $$('[data-pin]'), places = $$('[data-place]');
  const act = (i) => {
    pins.forEach((p, j) => p.classList.toggle('is-active', j === i));
    places.forEach((p, j) => p.classList.toggle('is-active', j === i));
  };
  places.forEach((p, i) => {
    p.addEventListener('mouseenter', () => act(i));
    p.addEventListener('focus', () => act(i));
    p.addEventListener('mouseleave', () => act(-1));
    p.addEventListener('blur', () => act(-1));
  });
  pins.forEach((p, i) => {
    p.addEventListener('mouseenter', () => act(i));
    p.addEventListener('mouseleave', () => act(-1));
    p.addEventListener('click', () => { act(i); if (matchMedia('(max-width: 899px)').matches) scrollToTarget(places[i], { offset: -140 }); });
  });

  /* ── lazy Google Map (no cost until near) ──────────────────────────── */
  const mapFrame = $('[data-map] iframe');
  if (mapFrame && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { mapFrame.src = mapFrame.dataset.src; io.disconnect(); }
    }, { rootMargin: '600px' });
    io.observe(mapFrame);
  } else if (mapFrame) mapFrame.src = mapFrame.dataset.src;

  /* ── a day at forestree (palette shifts; works without GSAP) ───────── */
  const day = $('[data-day]');
  if (day) {
    const steps = $$('[data-day-step]', day), photos = $$('[data-day-photo]', day);
    const clock = $('[data-day-clock]', day), sun = $('[data-day-sun]', day), arc = $('[data-day-arc]', day);
    let active = -1;
    const setStep = (i) => {
      if (i === active) return;
      active = i;
      const s = steps[i].dataset;
      day.style.setProperty('--day-bg', s.bg);
      day.style.setProperty('--day-fg', s.fg);
      day.style.setProperty('--day-accent', s.accent);
      photos.forEach((p, j) => p.classList.toggle('is-active', j === i));
      steps.forEach((st, j) => st.classList.toggle('is-active', j === i));
      day.classList.toggle('is-night', i === steps.length - 1);
      if (clock) {
        if (animOn) gsap.fromTo(clock, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out' });
        clock.textContent = s.time;
      }
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => {
        en.forEach((x) => { if (x.isIntersecting) setStep(steps.indexOf(x.target)); });
      }, { rootMargin: '-48% 0px -48% 0px' });
      steps.forEach((s) => io.observe(s));
    }
    // phones: the timeline rail fills as the day goes by
    const line = $('[data-day-line]', day), list = line && line.closest('.day__list');
    if (line && list) {
      let tk = false;
      const fill = () => {
        tk = false;
        const r = list.getBoundingClientRect();
        line.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / Math.max(1, r.height - 64))).toFixed(3));
      };
      addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(fill); } }, { passive: true });
      fill();
    }
    if (arc && sun && arc.getTotalLength) {
      const len = arc.getTotalLength();
      let ticking = false;
      const place = () => {
        ticking = false;
        const r = day.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
        const pt = arc.getPointAtLength(len * p);
        sun.setAttribute('cx', pt.x.toFixed(1)); sun.setAttribute('cy', pt.y.toFixed(1));
      };
      addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(place); } }, { passive: true });
      place();
    }
  }

  /* ── ambient forest sound (synthesised with Web Audio, off by default) ─ */
  const sbtn = $('[data-sound]');
  if (sbtn) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) sbtn.hidden = true;
    let ctx = null, master = null, timers = [], on = false;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const chirp = (f0, f1, dur, t, vol) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.03);
    };
    const bird = () => {
      if (!on) return;
      const t = ctx.currentTime + 0.05, base = 2000 + Math.random() * 2200, n = 2 + Math.floor(Math.random() * 5);
      const up = Math.random() > 0.4;
      for (let i = 0; i < n; i++) {
        const f0 = base * (1 + Math.random() * 0.15);
        chirp(f0, up ? f0 * (1.25 + Math.random() * 0.4) : f0 * 0.7, 0.06 + Math.random() * 0.09, t + i * (0.1 + Math.random() * 0.09), 0.035 + Math.random() * 0.03);
      }
      later(bird, 1400 + Math.random() * 5200);
    };
    const cricket = () => {
      if (!on) return;
      const t = ctx.currentTime + 0.02;
      for (let i = 0; i < 3; i++) chirp(4700, 4550, 0.028, t + i * 0.045, 0.008);
      later(cricket, 500 + Math.random() * 1100);
    };
    const start = () => {
      if (!ctx) {
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination);
        const len = ctx.sampleRate * 6, buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; data[i] = last * 3.2; }
        const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520;
        const lfo = ctx.createOscillator(), lfoG = ctx.createGain(); lfo.frequency.value = 0.06; lfoG.gain.value = 260;
        lfo.connect(lfoG).connect(lp.frequency);
        const wg = ctx.createGain(); wg.gain.value = 0.5;
        src.connect(lp).connect(wg).connect(master); src.start(); lfo.start();
      }
      ctx.resume();
      on = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.6, ctx.currentTime + 2.5);
      bird(); cricket();
    };
    const stop = () => {
      on = false; timers.forEach(clearTimeout); timers = [];
      if (!ctx) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      setTimeout(() => { if (!on) ctx.suspend(); }, 900);
    };
    sbtn.addEventListener('click', () => {
      const next = sbtn.getAttribute('aria-pressed') !== 'true';
      sbtn.setAttribute('aria-pressed', String(next));
      const st = $('.sound__state', sbtn); if (st) st.textContent = next ? 'on' : 'off';
      next ? start() : stop();
    });
    d.addEventListener('visibilitychange', () => { if (ctx && on) d.hidden ? ctx.suspend() : ctx.resume(); });
  }

  /* ── custom cursor + magnetic buttons ──────────────────────────────── */
  if (finePointer && !reduce) {
    const cur = $('.cursor'), lab = $('.cursor__label');
    if (cur) {
      html.classList.add('has-cursor');
      let xTo, yTo;
      if (hasGSAP) {
        xTo = gsap.quickTo(cur, 'x', { duration: 0.45, ease: 'power3' });
        yTo = gsap.quickTo(cur, 'y', { duration: 0.45, ease: 'power3' });
      } else {
        xTo = (x) => { cur.style.translate = `${x}px ${cur._y || 0}px`; cur._x = x; };
        yTo = (y) => { cur.style.translate = `${cur._x || 0}px ${y}px`; cur._y = y; };
      }
      let placed = false;
      addEventListener('pointermove', (e) => {
        if (!placed && hasGSAP) { gsap.set(cur, { x: e.clientX, y: e.clientY }); placed = true; }
        xTo(e.clientX); yTo(e.clientY); cur.classList.remove('is-hidden');
      }, { passive: true });
      d.addEventListener('pointerover', (e) => {
        const t = e.target.closest('[data-cursor]');
        const h = e.target.closest('a, button, summary, select, input, textarea, label, [tabindex]');
        cur.classList.toggle('is-label', !!t);
        if (t) lab.textContent = t.dataset.cursor;
        cur.classList.toggle('is-hover', !t && !!h);
      });
      const hide = () => cur.classList.add('is-hidden');
      html.addEventListener('pointerleave', hide);
      d.addEventListener('pointerout', (e) => { if (!e.relatedTarget) hide(); });
      addEventListener('blur', hide);
      cur.classList.add('is-hidden'); // until the pointer actually moves
    }
    if (hasGSAP) {
      $$('[data-magnetic]').forEach((el) => {
        const xT = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, .45)' });
        const yT = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, .45)' });
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          xT((e.clientX - r.left - r.width / 2) * 0.28);
          yT((e.clientY - r.top - r.height / 2) * 0.4);
        });
        el.addEventListener('pointerleave', () => { xT(0); yT(0); });
      });
    }
  }

  /* ── stays on phones: counter, arrows and progress for the swipe row ─ */
  const stTrack = $('[data-stays-track]');
  if (stTrack) {
    const cards = $$('[data-stay-card]', stTrack), now = $('[data-stays-now]'), bar = $('[data-stays-bar]');
    const prev = $('[data-stays-prev]'), next = $('[data-stays-next]');
    const swipe = () => matchMedia('(max-width: 899px)').matches;
    let tk = false;
    const upd = () => {
      tk = false;
      if (!swipe()) return;
      const max = stTrack.scrollWidth - stTrack.clientWidth, x = stTrack.scrollLeft;
      const p = max > 0 ? x / max : 0;
      bar && bar.style.setProperty('--p', Math.max(0.2, p).toFixed(3));
      // the card nearest the left edge is the current one
      let i = 0, best = Infinity;
      cards.forEach((c, j) => { const d = Math.abs(c.offsetLeft - stTrack.offsetLeft - x - parseFloat(getComputedStyle(stTrack).paddingLeft || 0)); if (d < best) { best = d; i = j; } });
      if (x >= max - 4) i = cards.length - 1;
      if (now) now.textContent = String(i + 1).padStart(2, '0');
      cards.forEach((c, j) => c.classList.toggle('is-current', j === i));
      if (prev) prev.disabled = x <= 4;
      if (next) next.disabled = x >= max - 4;
    };
    const step = (dir) => {
      const c = cards[0]; if (!c) return;
      const gap = parseFloat(getComputedStyle(stTrack).columnGap) || 14;
      stTrack.scrollBy({ left: dir * (c.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' });
    };
    prev && prev.addEventListener('click', () => step(-1));
    next && next.addEventListener('click', () => step(1));
    stTrack.addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd, { passive: true });
    upd();
  }

  /* ── wildlife cards: progress bar + current card while swiping ────── */
  const ledger = $('[data-ledger]');
  if (ledger) {
    const rows = $$('[data-ledger-row]', ledger), bar = $('[data-ledger-bar]');
    let tk = false;
    const upd = () => {
      tk = false;
      const max = ledger.scrollWidth - ledger.clientWidth;
      if (max <= 0) { rows.forEach((r) => r.classList.remove('is-current')); return; }
      const p = ledger.scrollLeft / max;
      bar && bar.style.setProperty('--p', Math.max(1 / rows.length, p).toFixed(3));
      const i = Math.round(p * (rows.length - 1));
      rows.forEach((r, j) => r.classList.toggle('is-current', j === i));
    };
    ledger.addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd, { passive: true });
    upd();
  }

  /* ── footer scene: CSS animations run only while it is on screen ──── */
  const ftrScene = $('[data-ftr-scene]');
  if (ftrScene) {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => en.forEach((e) => ftrScene.classList.toggle('is-live', e.isIntersecting)), { rootMargin: '120px 0px' }).observe(ftrScene);
    } else ftrScene.classList.add('is-live');
  }

  /* ── idle-time helpers ─────────────────────────────────────────────── */
  const idle = (fn) => ('requestIdleCallback' in window ? requestIdleCallback(() => fn(), { timeout: 500 }) : setTimeout(fn, 100));
  const chain = (fns) => {
    const next = () => { const fn = fns.shift(); try { fn && fn(); } catch (e) { console.warn(e); } if (fns.length) idle(next); };
    idle(next);
  };
  // below-the-fold sections skip rendering for first paint (CSS
  // content-visibility); switch that off once the browser is idle
  const renderAll = () => html.classList.add('cv-done');

  /* ── GSAP motion ───────────────────────────────────────────────────── */
  if (!animOn) { chain([renderAll, revealHash]); return; }

  const ST = window.ScrollTrigger;
  const canSplit = !!window.SplitText;
  gsap.registerPlugin(ST);
  if (canSplit) gsap.registerPlugin(window.SplitText);


  // stays: pinned horizontal scroll (desktop)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const sec = $('[data-stays]');
    if (!sec) return;
    const track = $('[data-stays-track]', sec), vp = $('[data-stays-viewport]', sec), bar = $('[data-stays-bar]', sec);
    sec.classList.add('is-pinned');
    const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
      },
    });
    $$('.stay-card__media > img, .stay-card__media > .scene', sec).forEach((m) => {
      gsap.fromTo(m, { '--px': '-5%' }, {
        '--px': '5%', ease: 'none',
        scrollTrigger: { trigger: m.closest('.stay-card'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
      });
    });
    // keyboard: bring focused card into view
    const onFocus = (e) => {
      const card = e.target.closest('.stay-card, .stays__outro');
      vp.scrollLeft = 0;
      if (!card) return;
      const st = tween.scrollTrigger;
      const off = Math.min(dist(), Math.max(0, card.offsetLeft - window.innerWidth * 0.3));
      scrollToTarget(st.start + off, { immediate: true });
    };
    track.addEventListener('focusin', onFocus);
    return () => { sec.classList.remove('is-pinned'); track.removeEventListener('focusin', onFocus); };
  });

  // hero intro. Text is painted on first render (fast LCP), so we only run
  // the line-reveal when it can't flash: behind the preloader, or on stay
  // pages whose CSS holds the text back (data-intro="photo").
  (() => {
    const sec = $('.hero, .sp-hero');
    if (!sec) return;
    const mode = sec.dataset.intro || 'none';
    const pl = $('.preloader');
    const covering = mode === 'preloader' && firstVisit && pl && getComputedStyle(pl).display !== 'none' && performance.now() < 1150;
    const heroSplit = $('[data-hero-split]', sec);
    const fades = $$('[data-hero-fade]', sec);
    if (!(covering || mode === 'photo')) { gsap.set([heroSplit, ...fades].filter(Boolean), { autoAlpha: 1 }); return; }
    const delay = covering ? Math.max(0.05, introDelay - performance.now() / 1000) : 0.15;
    if (heroSplit) {
      gsap.set(heroSplit, { autoAlpha: 1 });
      if (canSplit) {
        SplitText.create(heroSplit, {
          type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 118, duration: 1.5, ease: 'expo.out', stagger: 0.11, delay }),
        });
      } else gsap.from(heroSplit, { y: 40, autoAlpha: 0, duration: 1.2, ease: 'expo.out', delay });
    }
    gsap.fromTo(fades, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: delay + 0.45 });
  })();

  // Everything below the hero is wired up in small idle-time chunks, so it
  // never competes with first paint. Headings are split lazily, just before
  // they scroll into view, and anything already on screen is left alone.
  const below = (el, f = 0.92) => el.getBoundingClientRect().top > window.innerHeight * f;

  chain([
  renderAll, // real layout first, so every trigger below measures true positions
  () => { // pin spacing in place, then honour #section links. Later refreshes
    // (web fonts, pin re-measure) can move the target, so re-aim after each one
    // until the visitor scrolls by themselves.
    let hashLock = location.hash.length > 1;
    const unlock = () => { hashLock = false; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => addEventListener(ev, unlock, { once: true, passive: true }));
    setTimeout(unlock, 6000);
    ST.addEventListener('refresh', () => { if (hashLock) revealHash(); });
    ST.refresh(); revealHash();
  },
  () => { // hero parallax
    const heroSec = $('.hero, .sp-hero');
    if (!heroSec) return;
    const stOpts = { trigger: heroSec, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to($('[data-hero-media]', heroSec), { yPercent: 16, ease: 'none', scrollTrigger: stOpts });
    const inner = $('.hero__inner, .sp-hero__inner', heroSec);
    inner && gsap.to(inner, { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { ...stOpts, end: 'bottom 20%' } });
    $$('[data-speed]', heroSec).forEach((el) => gsap.to(el, { yPercent: -60 * parseFloat(el.dataset.speed), ease: 'none', scrollTrigger: stOpts }));
  },

  () => { // headline line reveals, split on approach
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      if (!below(el, 0.9)) return;
      const st = { trigger: el, start: 'top 90%', once: true };
      if (canSplit) {
        SplitText.create(el, {
          type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.09, scrollTrigger: st }),
        });
      } else gsap.from(el, { y: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: st });
    }), { rootMargin: '0px 0px 60% 0px' });
    $$('[data-split]').forEach((h) => io.observe(h));
  },

  () => { // fade-up reveals
    const els = $$('[data-reveal]').filter((el) => below(el, 0.95));
    if (!els.length) return;
    gsap.set(els, { autoAlpha: 0, y: 36 });
    ST.batch(els, {
      start: 'top 92%', once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
    });
  },

  () => { // phones: the stay cards (a swipe row there) rise in, photos settle
    mm.add('(max-width: 899px)', () => {
      const row = $('[data-stays-track]');
      if (!row || !below(row, 0.9)) return;
      const cards = $$('.stay-card, .stays__outro', row), first = $('.stay-card', row);
      const nav = $$('.stays__count, .stays__swipe, .stays__btn', row);
      // the heading is split by the shared [data-split] reveal; here the row slides in under it
      row.style.scrollSnapType = 'none';
      const land = () => { row.scrollLeft = 0; row.style.scrollSnapType = ''; };
      const tl = gsap.timeline({ scrollTrigger: { trigger: first || row, start: 'top 90%', once: true }, onComplete: land });
      tl.fromTo(cards, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.3, ease: 'expo.out', stagger: 0.1, clearProps: 'transform,opacity,visibility' })
        .fromTo($$('.stay-card__media > img', row), { scale: 1.2 }, { scale: 1, duration: 1.8, ease: 'expo.out', stagger: 0.1, clearProps: 'transform' }, 0);
      if (nav.length) gsap.fromTo(nav, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07, clearProps: 'all', scrollTrigger: { trigger: '.stays__nav', start: 'top 92%', once: true } });
      const line = $('.stays__nav');
      if (line) gsap.fromTo(line, { '--bw': 0 }, { '--bw': 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: line, start: 'top 92%', once: true } });
    });
    // a day at Forestree: each photo opens from the bottom, then its words follow
    mm.add('(max-width: 899px)', () => {
      $$('[data-day-step]').filter((st) => below(st, 0.9)).forEach((st) => {
        const ph = $('[data-day-mphoto]', st), im = ph && $('img', ph);
        const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: 'top 82%', once: true } });
        tl.fromTo($('.day__dot', st), { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', clearProps: 'transform' })
          .fromTo([$('.day__time', st), $('.day__label', st)], { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.08, clearProps: 'all' }, 0.05);
        if (ph) {
          tl.fromTo(ph, { clipPath: 'inset(100% 0% 0% 0% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 1.4, ease: 'expo.inOut' }, 0.15);
          if (im) tl.fromTo(im, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.3);
        }
        tl.fromTo($('.day__text', st), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', clearProps: 'all' }, 0.6);
      });
    });
  },

  () => { // wildlife: animal tracks and safety cards
    const led = $('[data-ledger]');
    if (led && below(led, 0.9)) {
      mm.add('(max-width: 899px)', () => {
        const rows = $$('[data-ledger-row]', led);
        // snapping would follow the cards while they slide in; hold it until they land
        led.style.scrollSnapType = 'none';
        const land = () => { led.scrollLeft = 0; led.style.scrollSnapType = ''; };
        const tl = gsap.timeline({ scrollTrigger: { trigger: led, start: 'top 85%', once: true }, onComplete: land });
        tl.fromTo(rows, { x: 90, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out', stagger: 0.09, clearProps: 'transform,opacity,visibility' })
          .fromTo($$('.ledger__print', led), { rotate: -50, scale: 0.4 }, { rotate: 0, scale: 1, duration: 1, ease: 'back.out(2)', stagger: 0.09, clearProps: 'transform' }, 0.15);
      });
      mm.add('(min-width: 900px)', () => {
        ST.batch($$('[data-ledger-row]', led), {
          start: 'top 92%', once: true,
          onEnter: (b) => gsap.fromTo(b, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.07, clearProps: 'all' }),
        });
        $$('.ledger__print', led).forEach((pr) => gsap.fromTo(pr, { rotate: -40, scale: 0.5 }, { rotate: 0, scale: 1, duration: 1, ease: 'back.out(2)', clearProps: 'transform', scrollTrigger: { trigger: pr, start: 'top 92%', once: true } }));
      });
    }
    $$('[data-safety]').filter((c) => below(c, 0.92)).forEach((c, i) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 88%', once: true }, onStart: () => c.classList.add('is-in') });
      tl.fromTo(c, { x: i % 2 ? 50 : -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform,opacity,visibility' })
        .fromTo($('.safety__ic', c), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(2.2)', clearProps: 'transform' }, 0.25)
        .fromTo($('.safety__n', c), { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', clearProps: 'all' }, 0.15);
    });
    // cards already on screen (e.g. arriving by #safety) just show their accent line
    $$('[data-safety]').filter((c) => !below(c, 0.92)).forEach((c) => c.classList.add('is-in'));
  },

  () => { // menu card: ornament and drawings ink themselves in, prices follow
    const card = $('[data-menu-card]');
    if (!card || !below(card, 0.9)) return;
    gsap.fromTo($$('.menu-card__orn path', card), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.15, scrollTrigger: { trigger: card, start: 'top 80%', once: true } });
    $$('.menu-card__sec', card).forEach((sec) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 86%', once: true } });
      tl.fromTo($$('.menu-card__art path', sec), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.08 })
        .fromTo($$('li', sec), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.07, clearProps: 'all' }, 0.2)
        .fromTo($$('li i', sec), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.out', stagger: 0.07, clearProps: 'transform' }, 0.3);
    });
    const sp = $('.menu-card__sprig', card);
    sp && gsap.fromTo(sp, { rotate: -34, autoAlpha: 0, xPercent: 20 }, { rotate: -14, autoAlpha: 0.9, xPercent: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 80%', once: true } });
  },

  () => { // clip-path image wipes
    $$('[data-wipe]').filter((el) => below(el, 0.85)).forEach((el) => {
      const im = $('img', el);
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } });
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' });
      im && tl.fromTo(im, { scale: 1.35 }, { scale: 1, duration: 2, ease: 'expo.out' }, 0.2);
      im && gsap.to(im, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  },

  () => { // wildlife: pugmark trail walks in as you scroll
    const prints = $$('.wild__trail .print');
    if (prints.length) {
      gsap.set(prints, { opacity: 0 });
      gsap.to(prints, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: '.wild', start: 'top 75%', end: 'bottom 70%', scrub: true } });
    }
    $$('[data-sil]').forEach((s, i) => {
      gsap.fromTo(s, { xPercent: i ? 60 : -60, opacity: 0 }, {
        xPercent: 0, opacity: 1, ease: 'power2.out',
        scrollTrigger: { trigger: '.wild__sil', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
      });
    });
    $$('.animal__print').forEach((p) => gsap.from(p, { rotate: -30, scale: 0.6, duration: 1.2, ease: 'back.out(2)', scrollTrigger: { trigger: p, start: 'top 90%', once: true } }));
    const wildTrees = $('.wild__trees');
    wildTrees && $('.wild__sil') && gsap.from(wildTrees, { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.wild__sil', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  },

  () => { // experiences rise in; gallery drift; footer tree-line
    const rows = $('.exp__rows');
    rows && below(rows) && gsap.from('.exp-tile', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: rows, start: 'top 82%', once: true } });
    $$('.masonry__item img').forEach((im) => {
      gsap.fromTo(im, { scale: 1.12, yPercent: -4 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: im, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // footer night scene: back trees rise slower than the animals (depth)
    const scene = $('[data-ftr-scene]');
    if (scene) {
      const st = { trigger: scene, start: 'top bottom', end: 'bottom bottom', scrub: true };
      gsap.from($('.ftr__far', scene), { yPercent: 22, ease: 'none', scrollTrigger: st });
      gsap.from($('.ftr__glow', scene), { opacity: 0, ease: 'none', scrollTrigger: st });
    }
  },

  // web fonts arrive after first paint and can change line breaks: re-measure then
  () => { ST.refresh(); if (d.fonts) d.fonts.addEventListener('loadingdone', () => idle(() => ST.refresh())); },
  ]);

  // land on the right section when arriving with a #hash (pins shift layout)
  function revealHash() {
    if (!location.hash || location.hash.length < 2) return;
    const el = d.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) setTimeout(() => { if (lenis) lenis.resize(); scrollToTarget(el, { immediate: true }); }, 60);
  }
};
requestAnimationFrame(() => setTimeout(ftBoot, 0));
