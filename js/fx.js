/* ==========================================================================
   Pátio 67 — camada de animações
   Scrollytelling · texto cinético · Lottie · preenchimento em líquido
   Não altera a lógica dos outros arquivos: só acrescenta comportamento.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const html = document.documentElement;
  const LOT = window.lottie;
  const DATA = window.FX_LOTTIE || {};
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const safe = (name, fn) => { try { fn(); } catch (e) { console.warn('[fx] ' + name, e); } };
  const onceInView = (els, cb, opts = { threshold: 0.2 }) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { cb(e.target); io.unobserve(e.target); }
    }), opts);
    els.forEach((el) => io.observe(el));
  };

  /* ------------------------------------------------------------------ *
   * Texto cinético: quebra em palavras e letras
   * ------------------------------------------------------------------ */
  function split(root) {
    let i = 0;
    const label = root.textContent.trim().replace(/\s+/g, ' ');
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            w.setAttribute('aria-hidden', 'true');
            [...tok].forEach((c) => {
              const s = document.createElement('span');
              s.className = 'ch';
              s.style.setProperty('--i', Math.min(i++, 40));
              s.textContent = c;
              w.appendChild(s);
            });
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(root);
    root.setAttribute('aria-label', label);
    root.classList.add('kt');
  }

  /* ------------------------------------------------------------------ *
   * Líquido: ondas em SVG
   * ------------------------------------------------------------------ */
  function wavePath(period, amp, totalW, depth, y0 = 0) {
    const halves = Math.ceil(totalW / (period / 2)) + 2;
    let d = `M0 ${y0} q${period / 4} ${-amp} ${period / 2} 0`;
    for (let k = 1; k < halves; k++) d += ` t${period / 2} 0`;
    return d + ` V${depth} H0 Z`;
  }

  let uid = 0;
  /* Texto contornado que se enche de líquido. set(0..1) controla o nível. */
  function liquidText(host, text, { vbW = 1000, vbH = 300, size = 200, base, amp = 10, lo } = {}) {
    const id = 'lq' + uid++;
    const b = base ?? vbH * 0.8;
    const P = vbW / 3;
    const depth = vbH + amp * 4;
    host.innerHTML =
      `<svg class="lqt" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="${text}" ${lo ? `style="--lo:${lo}"` : ''}>` +
      `<defs><clipPath id="${id}"><text class="lqt__t" x="${vbW / 2}" y="${b}" text-anchor="middle" font-size="${size}">${text}</text></clipPath></defs>` +
      `<text class="lqt__t lqt__o" x="${vbW / 2}" y="${b}" text-anchor="middle" font-size="${size}">${text}</text>` +
      `<g clip-path="url(#${id})"><g class="lvl" transform="translate(0 ${vbH + amp})">` +
      `<g class="lqt__w lqt__w--b" style="--p:${P}px"><path d="${wavePath(P, amp * 0.8, vbW + P * 2, depth, 6)}"/></g>` +
      `<g class="lqt__w" style="--p:${P}px"><path d="${wavePath(P, amp, vbW + P * 2, depth)}"/></g>` +
      `</g></g></svg>`;
    const lvl = host.querySelector('.lvl');
    return {
      set(p) {
        const y = (vbH + amp) + clamp(p) * -(vbH + amp * 3);
        lvl.setAttribute('transform', `translate(0 ${y.toFixed(1)})`);
      },
    };
  }

  /* ------------------------------------------------------------------ *
   * Lottie
   * ------------------------------------------------------------------ */
  const icons = new Map();
  function mountIcon(el, name) {
    if (!LOT || !DATA.icons || !DATA.icons[name]) return null;
    el.setAttribute('aria-hidden', 'true');
    const a = LOT.loadAnimation({
      container: el, renderer: 'svg', loop: false, autoplay: false,
      animationData: clone(DATA.icons[name]),
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
    });
    icons.set(el, a);
    if (reduce) a.addEventListener('DOMLoaded', () => a.goToAndStop(a.totalFrames - 1, true));
    return a;
  }
  const playIcon = (el) => {
    const a = icons.get(el);
    if (!a) return;
    if (reduce) { a.goToAndStop(a.totalFrames - 1, true); return; }
    a.goToAndPlay(0, true);
  };

  function confetti() {
    if (reduce || !LOT || !DATA.confetti) return;
    const host = document.createElement('div');
    host.className = 'confetti';
    host.setAttribute('aria-hidden', 'true');
    document.body.appendChild(host);
    const portrait = innerHeight > innerWidth;
    const a = LOT.loadAnimation({
      container: host, renderer: 'svg', loop: false, autoplay: true,
      animationData: clone(DATA.confetti),
      rendererSettings: { preserveAspectRatio: portrait ? 'xMidYMax slice' : 'xMidYMax meet' },
    });
    const end = () => { try { a.destroy(); } catch (e) { /* noop */ } host.remove(); };
    a.addEventListener('complete', end);
    setTimeout(end, 4500);
  }

  /* ================================================================== *
   * Inicialização
   * ================================================================== */
  const hero = $('hero');
  const heroH1 = hero.querySelector('h1');

  // 1) Quebra os títulos em letras (h1 do hero + h2 das seções + título da história)
  safe('split', () => {
    $$('.sec h2').forEach((h) => h.classList.remove('rv'));
    [heroH1, ...$$('.sec h2'), $('story-title')].forEach(split);
    html.classList.add('fx');
  });

  // 2) Ondas entre as seções
  safe('waves', () => {
    const mk = (alt) => {
      const d = document.createElement('div');
      d.className = 'wave' + (alt ? ' wave--alt' : '');
      d.setAttribute('aria-hidden', 'true');
      d.innerHTML =
        `<svg viewBox="0 0 2880 80" preserveAspectRatio="none">` +
        `<path class="b" d="${wavePath(720, 14, 2880, 80, 44)}"/>` +
        `<path class="f" d="${wavePath(480, 20, 2880, 80, 50)}"/></svg>`;
      return d;
    };
    $$('.sec').forEach((s) => s.prepend(mk(s.classList.contains('sec--alt'))));
  });

  // 3) Ícones Lottie nos cartões
  const EXP_ICONS = ['confra', 'rings', 'cake', 'bell', 'star', 'invite'];
  const ESP_ICONS = ['hall', 'garden', 'sun', 'bulb', 'parking', 'snow', 'people', 'cutlery'];
  safe('icons', () => {
    const add = (cards, names, where) => cards.forEach((card, i) => {
      const host = where === 'img' ? card.querySelector('.ph') : card.querySelector('.card__body');
      if (!host) return;
      const el = document.createElement('div');
      el.className = 'fx-icon';
      where === 'img' ? host.appendChild(el) : host.prepend(el);
      mountIcon(el, names[i % names.length]);
      card.addEventListener('pointerenter', () => { const a = icons.get(el); if (a && a.isPaused) playIcon(el); });
      onceInView([el], playIcon, { threshold: 0.6 });
    });
    add($$('#exp-list .card'), EXP_ICONS, 'img');
    add($$('#esp-list .card'), ESP_ICONS, 'body');
  });

  // 4) Brilhos Lottie no hero
  safe('sparks', () => {
    if (!LOT || !DATA.sparkle) return;
    const copy = hero.querySelector('.hero__copy');
    [['58%', '-26px', 1], ['92%', '24%', 1.3], ['2%', '78%', 0.8]].forEach(([l, t, s], k) => {
      const d = document.createElement('div');
      d.className = 'hero-spark';
      d.style.cssText = `left:${l};top:${t};scale:${s}`;
      d.setAttribute('aria-hidden', 'true');
      copy.appendChild(d);
      const a = LOT.loadAnimation({ container: d, renderer: 'svg', loop: !reduce, autoplay: !reduce, animationData: clone(DATA.sparkle) });
      if (reduce) a.addEventListener('DOMLoaded', () => a.goToAndStop(30, true));
      else a.addEventListener('DOMLoaded', () => a.goToAndPlay(k * 27, true));
    });
  });

  // 5) Revelações em cascata
  safe('reveals', () => {
    const stagger = (els) => {
      const parent = els[0] && els[0].parentElement;
      if (!parent) return;
      const cols = Math.max(1, getComputedStyle(parent).gridTemplateColumns.split(' ').length);
      els.forEach((el, i) => el.style.setProperty('--d', i % cols));
    };
    stagger($$('#exp-list .card'));
    stagger($$('#esp-list .card'));
    stagger($$('#gas-list > div'));
    const gal = $$('#gal-list .ph');
    gal.forEach((el, i) => el.style.setProperty('--d', i % 3));
    onceInView(gal, (el) => el.classList.add('in'), { threshold: 0.12 });
    const pkg = $('pkg');
    $$('tbody tr', pkg).forEach((tr, i) => tr.style.setProperty('--d', i));
    onceInView([pkg], (el) => el.classList.add('in'), { threshold: 0.15 });
    // títulos cinéticos
    onceInView($$('.sec h2, #story-title'), (el) => el.classList.add('in'), { threshold: 0.35 });
  });

  // 6) Contagem animada nos números do "espaço"
  safe('count', () => {
    $$('#esp-list .card p').forEach((p) => {
      const m = p.textContent.match(/\d[\d.]*/);
      if (!m) return;
      const to = parseInt(m[0].replace(/\./g, ''), 10);
      const fin = to.toLocaleString('pt-BR');
      p.innerHTML = p.textContent.replace(m[0], `<span class="num" data-to="${to}" style="min-width:${(fin.replace(/\D/g, '').length + (fin.length - fin.replace(/\D/g, '').length) * 0.45).toFixed(2)}ch">${reduce ? fin : '0'}</span>`);
    });
    if (reduce) return;
    onceInView($$('#esp-list .num'), (el) => {
      const to = +el.dataset.to, t0 = performance.now(), dur = 1500;
      const step = (t) => {
        const k = clamp((t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString('pt-BR');
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.8 });
  });

  // 7) Frase de abertura: palavras acendem com a rolagem
  const stmt = $('statement');
  let words = [];
  safe('statement', () => {
    const txt = stmt.textContent.trim();
    stmt.setAttribute('aria-label', txt);
    stmt.innerHTML = txt.split(/\s+/).map((w) => `<span class="sw" aria-hidden="true">${w}</span>`).join(' ');
    words = $$('.sw', stmt);
  });
  function updateStatement() {
    if (!words.length) return;
    const r = stmt.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp((innerHeight * 0.88 - r.top) / (innerHeight * 0.88 - innerHeight * 0.3 + r.height * 0.6));
    const n = words.length;
    words.forEach((w, i) => w.style.setProperty('--o', (0.16 + 0.84 * clamp(p * (n + 4) - i)).toFixed(2)));
  }

  // 8) Cartões: brilho que segue o cursor
  safe('spot', () => {
    if (!fine) return;
    $$('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const i = c.firstElementChild;
      i.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      i.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
  });

  // 9) Simulador de montagem: trilho cheio + "pop" ao trocar opções
  safe('mount', () => {
    const n = $('m-n'), svg = $('m-svg');
    const pct = () => n.style.setProperty('--pct', ((n.value - n.min) / (n.max - n.min) * 100) + '%');
    n.addEventListener('input', pct); pct();
    let to;
    const pop = () => {
      if (reduce) return;
      [...svg.children].forEach((c, i) => { c.style.animationDelay = Math.min(i * 7, 500) + 'ms'; });
      svg.classList.remove('pop'); void svg.getBoundingClientRect(); svg.classList.add('pop');
      clearTimeout(to); to = setTimeout(() => svg.classList.remove('pop'), 1300);
    };
    ['m-lay', 'm-deco', 'm-n'].forEach((id) => $(id).addEventListener('change', pop));
    onceInView([svg], () => pop(), { threshold: 0.4 });
  });

  // 10) Confete nos envios
  safe('confetti', () => {
    ['quote', 'wiz', 'visit'].forEach((id) => $(id).addEventListener('submit', () => confetti()));
    $('m-send').addEventListener('click', () => confetti());
  });

  // 11) Texto de fundo "Pátio 67" que se enche de líquido (história)
  let storyLiquid = null;
  safe('storyLiquid', () => {
    storyLiquid = liquidText($('story-liquid'), 'Pátio 67', { vbW: 640, vbH: 130, size: 118, base: 104, amp: 6 });
    storyLiquid.set(0);
  });

  // 12) Botão "topo" com líquido
  let topLiquid = null;
  const totop = $('totop');
  safe('totop', () => {
    const P = 58;
    totop.innerHTML =
      `<svg viewBox="0 0 58 58"><defs><clipPath id="tpc"><circle cx="29" cy="29" r="27.5"/></clipPath></defs>` +
      `<circle class="ring" cx="29" cy="29" r="27.5"/>` +
      `<g clip-path="url(#tpc)"><g class="lvl" transform="translate(0 62)">` +
      `<g class="lqt__w lqt__w--b" style="--p:${P}px"><path class="lqw lqw--b" d="${wavePath(P, 3, P * 3, 80, 2)}"/></g>` +
      `<g class="lqt__w" style="--p:${P}px"><path class="lqw" d="${wavePath(P, 3.5, P * 3, 80)}"/></g>` +
      `</g></g><path class="arr" d="M29 38V20M21 27.5l8-8 8 8"/></svg>`;
    const lvl = totop.querySelector('.lvl');
    topLiquid = (p) => lvl.setAttribute('transform', `translate(0 ${(62 - clamp(p) * 68).toFixed(1)})`);
    totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  });

  /* ------------------------------------------------------------------ *
   * Scrollytelling: "Uma noite no Pátio"
   * ------------------------------------------------------------------ */
  const story = $('historia');
  const chaps = $$('.chap', story);
  const shots = $$('.shot', story);
  const railLi = $$('.rail li', story);
  const railFill = $('rail-fill');
  const clkH = $('clk-h'), clkM = $('clk-m'), clkT = $('clk-t');
  let curChap = -1;
  safe('chapIcons', () => chaps.forEach((c) => mountIcon(c.querySelector('.fx-icon'), c.dataset.icon)));
  function updateStory() {
    const r = story.getBoundingClientRect();
    if (r.bottom < -50 || r.top > innerHeight + 50) return;
    const total = r.height - innerHeight;
    const p = clamp(-r.top / total);
    const s = p * 4;
    if (storyLiquid) storyLiquid.set(p);
    railFill.style.transform = `scaleX(${p.toFixed(3)})`;
    // imagens: cada uma "abre" em círculo a partir do canto inferior direito
    shots.forEach((sh, k) => {
      const rv = k === 0 ? 1 : clamp((s - (k - 0.55)) / 0.55);
      sh.style.clipPath = k === 0 ? 'none' : `circle(${(rv * 150).toFixed(1)}% at 85% 100%)`;
      sh.style.visibility = rv === 0 ? 'hidden' : 'visible';
      const im = sh.firstElementChild;
      const z = k === 0 ? 1.18 - 0.18 * clamp(s / 0.6) : 1.2 - 0.2 * rv;
      im.style.transform = `scale(${z.toFixed(3)}) translate3d(0,${((1 - rv) * 3).toFixed(2)}%,0)`;
    });
    // relógio
    const t = 17 + p * 6.5;
    const hh = Math.floor(t), mm = Math.floor((t - hh) * 60);
    clkT.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    clkH.style.transform = `rotate(${((t % 12) * 30).toFixed(1)}deg)`;
    clkM.style.transform = `rotate(${((t % 1) * 360).toFixed(1)}deg)`;
    // capítulo ativo
    const idx = clamp(Math.floor(s + 0.2), 0, 3);
    if (idx !== curChap) {
      curChap = idx;
      chaps.forEach((c, i) => c.classList.toggle('on', i === idx));
      railLi.forEach((l, i) => l.classList.toggle('on', i <= idx));
      playIcon(chaps[idx].querySelector('.fx-icon'));
    }
  }

  /* ------------------------------------------------------------------ *
   * Rolagem: hero, progresso, nav, topo
   * ------------------------------------------------------------------ */
  const progress = $('progress');
  const nav = document.querySelector('.nav');
  const heroPh = $$('.hero .ph');
  const heroCopy = hero.querySelector('.hero__copy');
  const SPEEDS = [40, 90, 150, 230];
  let lastY = scrollY, vel = 0, queued = false;

  function frame() {
    queued = false;
    const y = scrollY;
    vel += (y - lastY);
    lastY = y;
    const vh = innerHeight;
    const doc = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${doc > 0 ? clamp(y / doc).toFixed(4) : 0})`;
    // hero
    if (y < vh * 1.1 && !reduce) {
      const p = clamp(y / vh);
      heroPh.forEach((el, i) => { el.style.transform = `translate3d(0,${(p * SPEEDS[i % 4]).toFixed(1)}px,0) scale(${(1 + p * 0.07).toFixed(3)})`; });
      heroCopy.style.transform = `translate3d(0,${(-p * 80).toFixed(1)}px,0)`;
      heroCopy.style.opacity = (1 - p * 1.35).toFixed(3);
    }
    // nav some ao descer e volta ao subir
    if (!nav.classList.contains('open')) {
      if (y > 260 && y - (frame.prevY || 0) > 4) nav.classList.add('hide');
      else if (y - (frame.prevY || 0) < -4 || y <= 260) nav.classList.remove('hide');
    }
    frame.prevY = y;
    // botão topo
    const sr = story.getBoundingClientRect();
    const inStory = sr.top <= 0 && sr.bottom >= vh;
    totop.classList.toggle('show', y > 520 && !inStory);
    if (topLiquid) topLiquid(doc > 0 ? y / doc : 0);
    updateStatement();
    updateStory();
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);

  /* ------------------------------------------------------------------ *
   * Faixa cinética: velocidade e inclinação acompanham a rolagem
   * ------------------------------------------------------------------ */
  safe('marquee', () => {
    if (reduce) return;
    const rows = $$('.marquee__row').map((row) => {
      const track = row.firstElementChild;
      const unit = track.innerHTML;
      const w0 = track.scrollWidth;
      const copies = Math.max(2, Math.ceil((innerWidth * 2) / Math.max(w0, 1)) + 1);
      track.innerHTML = unit.repeat(copies);
      return { row, track, dir: +row.dataset.dir, unit: w0, x: +row.dataset.dir > 0 ? -w0 : 0 };
    });
    let sv = 0, visible = false, running = false;
    const tick = () => {
      if (!visible) { running = false; return; }
      sv += (vel - sv) * 0.12;
      vel *= 0.8;
      const skew = clamp(-sv * 0.45, -14, 14);
      rows.forEach((r) => {
        r.x += r.dir * (0.7 + Math.abs(sv) * 0.55);
        if (r.dir < 0 && r.x <= -r.unit) r.x += r.unit;
        if (r.dir > 0 && r.x >= 0) r.x -= r.unit;
        r.track.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
        r.row.style.transform = `skewX(${skew.toFixed(2)}deg)`;
      });
      requestAnimationFrame(tick);
    };
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }).observe(document.querySelector('.marquee'));
  });

  /* ------------------------------------------------------------------ *
   * Letras do título reagem ao cursor
   * ------------------------------------------------------------------ */
  safe('cursorLetters', () => {
    if (!fine || reduce) return;
    const chars = $$('.ch', heroH1);
    let pos = null, raf = null, mx = -999, my = -999;
    const measure = () => {
      pos = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2 + scrollX, r.top + r.height / 2 + scrollY]; });
    };
    const react = () => {
      raf = null;
      if (!pos) measure();
      chars.forEach((c, i) => {
        const d = Math.hypot(mx + scrollX - pos[i][0], my + scrollY - pos[i][1]);
        c.style.setProperty('--t', clamp(1 - d / 150).toFixed(3));
      });
    };
    hero.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(react); });
    hero.addEventListener('pointerleave', () => { mx = my = -999; if (!raf) raf = requestAnimationFrame(react); });
    addEventListener('resize', () => { pos = null; });
  });

  /* ------------------------------------------------------------------ *
   * Entrada: preloader líquido → hero
   * ------------------------------------------------------------------ */
  function enterHero() {
    hero.classList.add('go');
    heroH1.classList.add('in');
    queue();
  }
  const loader = $('loader');
  if (reduce || !loader) {
    html.classList.add('loaded');
    enterHero();
    $$('.kt').forEach((k) => k.classList.add('in'));
  } else {
    const lq = liquidText($('loader-in'), 'Pátio 67', { vbW: 520, vbH: 140, size: 104, base: 108, amp: 6 });
    const pct = $('loader-pct');
    document.body.style.overflow = 'hidden';
    let loaded = document.readyState === 'complete';
    addEventListener('load', () => { loaded = true; });
    const t0 = performance.now(), MIN = 1700, MAX = 5000;
    let finished = false;
    const go = (t) => {
      const el = t - t0;
      let p = clamp(el / MIN);
      p = 1 - Math.pow(1 - p, 2.2);
      if (!loaded && el < MAX) p = Math.min(p, 0.92);
      lq.set(p);
      pct.textContent = Math.round(p * 100);
      if (p < 1 && !finished) return requestAnimationFrame(go);
      finished = true;
      setTimeout(() => {
        loader.classList.add('out');
        document.body.style.overflow = '';
        setTimeout(enterHero, 380);
        setTimeout(() => html.classList.add('loaded'), 1000);
      }, 260);
    };
    requestAnimationFrame(go);
  }
  queue();
})();
