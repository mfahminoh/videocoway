/* Enjin bersama pakej "wp-semua-01" (semua penapis air Coway, 3 video setiap model).
   Satu video = videos/<ID>/index.html yang memanggil WP.start(cfg) dengan 5 babak (satu setiap baris VO).
   Muat selepas timing.js, engine.js dan mg.js. Semua lukisan fungsi tulen masa VO t (deterministik).

   Rujukan gaya (Pinterest, dipilih user 24 Nov 2026):
     D1 minuman sejuk: medan ais penuh skrin -> percikan putih -> produk terapung + ais berterbangan + tajuk bercahaya
     E3 callout: produk dengan garis label dilukis ke ciri
     F1 / dulu-sekarang: skrin dibelah, cara lama ditolak keluar
     G1 listicle (Pringles): latar warna bertukar setiap kad, nombor besar, bahan terbang, penutup barisan + lencana promo
     H1 reveal premium (Dyson): close-up gambar rasmi perlahan, teks nipis, akhirnya produk penuh

   cfg = { brand: 'ICON ICE', bg: '#hex', product: {src, h}, lineup: [{src, h}], scenes: [5 babak], fine: '...' }
   Jenis babak: hookIce, hero, words, stat, timer, callout, ring, card, split, photo, promo (lihat fungsi S.<jenis>). */
(function () {
  const IMG = '../../assets/img/wp-semua-01/';
  const ICE = IMG + 'ice-bullet.png';
  const inv = MG.inv, hump = MG.hump, T = MG.at;
  let ST, DEFS, LAYER = {}, fid = 0;

  /* ---------- asas DOM ---------- */
  function mk(html, layer = 'mid') {
    const d = document.createElement('div'); d.className = 'a'; d.innerHTML = html; LAYER[layer].appendChild(d);
    const id = 'mb' + (fid++);
    DEFS.insertAdjacentHTML('beforeend', `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0 0"/></filter>`);
    d._blur = DEFS.lastElementChild.firstElementChild; d._fid = id; return d;
  }
  function put(d, { x = 540, y = 960, s = 1, sx = 1, sy = 1, o = 1, bx = 0, by = 0, r = 0, ax = 50, ay = 50 } = {}) {
    if (o < .003 || s < .003) { d.style.visibility = 'hidden'; return; }
    d.style.visibility = 'visible'; d.style.opacity = Math.min(1, o);
    d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-${ax}%,-${ay}%) rotate(${r.toFixed(2)}deg) scale(${(s * sx).toFixed(4)},${(s * sy).toFixed(4)})`;
    if (bx > .4 && Math.abs(bx - by) < .01) { d.style.filter = `blur(${(bx * .5).toFixed(1)}px)`; return; }
    if (bx > .4 || by > .4) { d._blur.setAttribute('stdDeviation', `${bx.toFixed(1)} ${by.toFixed(1)}`); d.style.filter = `url(#${d._fid})`; }
    else d.style.filter = '';
  }
  const hide = (...ds) => ds.forEach(d => put(d, { o: 0 }));
  const txt = (s, size, { w = 800, color = '#fff', ls = '-.01em', extra = '', layer = 'top' } = {}) =>
    mk(`<div style="font:${w} ${size}px/1 Pop;letter-spacing:${ls};color:${color};text-align:center;${extra}">${s}</div>`, layer);
  const glow = (c = '#fff', g = 'rgba(255,255,255,.55)') => `color:${c};text-shadow:0 0 18px ${g},0 0 42px ${g},0 6px 0 rgba(0,0,0,.18)`;
  const img = (src, h, extra = '', layer = 'mid') => mk(`<img src="${src}" style="height:${h}px;display:block;${extra}">`, layer);

  /* masuk/keluar standard */
  const enterU = (t, a, d = .45) => E.outQt(inv(a, a + d, t));
  const exitU = (t, b, d = .28) => E.in(inv(b - .1, b - .1 + d, t));
  /* hentak masuk dari skala besar + kabur menegak (gaya kinetic) */
  function slam(d, t, t0, x, y, { from = 1.9, o = 1, r = 0, gx = 0, bx = 0 } = {}) {
    if (t < t0) return put(d, { o: 0 });
    const u = inv(t0, t0 + .2, t), s = mix(from, 1, E.outQt(u)) * (1 + .05 * hump(inv(t0 + .16, t0 + .36, t)));
    put(d, { x: x + gx, y, s, r, o: o * E.out(inv(t0, t0 + .08, t)), by: 22 * (1 - u), bx });
  }
  /* pop dengan squash */
  function popIn(d, t, t0, x, y, { s0 = 1, o = 1, r = 0, amt = .14, bx = 0 } = {}) {
    if (t < t0) return put(d, { o: 0 });
    const [s, k] = MG.squash(t, t0, { amt });
    put(d, { x, y, s: s * s0, sx: 1 - k * .5, sy: 1 + k, o, r, bx });
  }

  /* ---------- ais (gambar rasmi "bullet ice") ---------- */
  function iceField(n, seed, { size = [90, 190], area = [0, 0, 1080, 1920], blurNear = true, layer = 'fx' } = {}) {
    const R = MG.rng(seed);
    return Array.from({ length: n }, (_, i) => {
      const z = R(), sz = mix(size[0], size[1], z);
      const d = mk(`<img src="${ICE}" style="width:${sz}px;display:block;filter:drop-shadow(0 18px 20px rgba(0,40,90,.25))">`, layer);
      return { d, x: mix(area[0], area[2], R()), y: mix(area[1], area[3], R()), z, ph: R() * 6.28, r0: R() * 360, vr: (R() - .5) * 60,
        vy: -(20 + 50 * z), drift: 10 + 25 * R(), blur: blurNear && z > .82 ? 4 + 6 * (z - .82) / .18 : 0 };
    });
  }
  function drawIce(F, t, o, { t0 = 0, burst = 0, cx = 540, cy = 900, gx = 0 } = {}) {
    F.forEach(k => {
      const life = t - t0, b = burst ? E.outQt(inv(t0, t0 + .6, t)) : 1;
      const x = mix(cx, k.x, b) + k.drift * Math.sin(t * .9 + k.ph) + gx * (.6 + k.z);
      const y = mix(cy, k.y, b) + k.vy * life * .5 + 14 * Math.cos(t * 1.3 + k.ph);
      put(k.d, { x, y, o: o * (burst ? E.out(inv(t0, t0 + .15, t)) : 1), r: k.r0 + k.vr * t, bx: k.blur, by: k.blur, s: burst ? mix(.3, 1, b) : 1 });
    });
  }

  /* ---------- gelas (SVG) dengan ais yang jatuh masuk ---------- */
  function glassSVG(w = 300) {
    const h = w * 1.25;
    return `<svg width="${w}" height="${h}" viewBox="0 0 240 300" style="display:block;overflow:visible">
      <defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/>
      <stop offset=".8" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
      <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFEFFF" stop-opacity=".75"/><stop offset="1" stop-color="#4FC3F7" stop-opacity=".75"/></linearGradient></defs>
      <path class="water" d="M28 150 L212 150 L198 284 Q197 292 188 292 L52 292 Q43 292 42 284 Z" fill="url(#wt)"/>
      <path d="M18 8 L222 8 L200 286 Q198 298 186 298 L54 298 Q42 298 40 286 Z" fill="url(#gl)" stroke="rgba(255,255,255,.9)" stroke-width="5"/>
      <ellipse cx="120" cy="8" rx="102" ry="9" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="4"/>
      <path d="M44 30 L62 270" stroke="#fff" stroke-opacity=".7" stroke-width="10" stroke-linecap="round"/></svg>`;
  }
  function glass(w = 300) { const d = mk(glassSVG(w)); d.water = d.querySelector('.water'); return d; }
  const setWater = (g, u) => { g.water.setAttribute('transform', `translate(0 ${(1 - u) * 140}) `); g.water.style.opacity = u > .02 ? 1 : 0; };

  /* ---------- percikan putih (peralihan D1) ---------- */
  const SPLAT = 'M0-120C40-118 52-60 92-82 138-108 168-40 120-6 96 12 150 50 112 86 76 120 40 70 6 118-30 168-70 120-60 80-52 48-128 70-122 20-118-20-60-26-84-66-104-100-40-122 0-120Z';
  function splat(color = '#fff') { return mk(`<svg width="400" height="400" viewBox="-200 -200 400 400" style="display:block;overflow:visible"><path d="${SPLAT}" fill="${color}"/></svg>`, 'wipe'); }
  function drawSplat(d, t, t0) {
    if (t < t0 - .05 || t > t0 + .75) return put(d, { o: 0 });
    const u = E.outQt(inv(t0 - .05, t0 + .32, t));
    put(d, { x: 540, y: 900, s: mix(.05, 9, u), r: 40 * u, o: 1 - E.in(inv(t0 + .3, t0 + .7, t)) });
  }

  /* ---------- latar setiap babak ---------- */
  function bgLayer(c) {
    const [a, b] = Array.isArray(c) ? c : [c, c];
    const d = document.createElement('div'); d.className = 'bgl';
    d.style.background = `radial-gradient(110% 70% at 50% 42%, ${a} 0%, ${b} 100%)`;
    LAYER.bg.appendChild(d); return d;
  }

  /* ---------- butang WhatsApp & lencana promo ---------- */
  const WA = `<svg width="64" height="64" viewBox="0 0 32 32"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.8.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.3-.3-.4-.7-.6z"/></svg>`;
  const button = () => mk(`<div style="display:flex;align-items:center;gap:22px;background:#25D366;border-radius:70px;padding:24px 58px;box-shadow:0 10px 0 #128C4A,0 20px 40px rgba(0,0,0,.25)">${WA}<span style="font:800 62px/1 Pop;color:#fff">WhatsApp saya</span></div>`, 'top');

  /* ---------- tetapan per babak: fungsi pembina, setiap satu pulangkan draw(t, a, b) ---------- */
  const S = {};

  /* D1 pembuka: medan ais penuh skrin + tajuk hentak bercahaya */
  S.hookIce = (c, cfg) => {
    const bg = bgLayer(c.bg || ['#7FD7FF', '#1B8FE0']);
    const F = iceField(26, 7, { size: [150, 260], area: [-60, -80, 1140, 2000] });
    const lines = c.text.split('|').map((s, i) => txt(s, c.size || 150, { extra: glow() }));
    const sub = c.sub ? txt(c.sub, 58, { w: 700, extra: glow('#fff', 'rgba(0,80,160,.6)') }) : null;
    const band = mk(`<div style="width:1200px;height:${120 + 170 * lines.length}px;background:linear-gradient(90deg,rgba(4,80,170,.0),rgba(4,80,170,.55) 20%,rgba(4,80,170,.55) 80%,rgba(4,80,170,0))"></div>`, 'fx2');
    return (t, a, b) => {
      const o = 1 - exitU(t, b, .25); bg.style.opacity = t < b + .4 ? 1 : 0;
      drawIce(F, t, o, { gx: -60 * t });
      const s0 = Q('slam'); const u = E.outQt(inv(s0 - .25, s0 + .1, t));
      put(band, { x: 540, y: c.y || 880, sx: u, o: o * u });
      lines.forEach((d, i) => slam(d, t, s0 + i * .14, 540, (c.y || 880) - (lines.length - 1) * 85 + i * 170, { o }));
      if (sub) { const v = E.outQt(inv(s0 + .45, s0 + .8, t)); put(sub, { x: 540, y: (c.y || 880) + lines.length * 85 + 90 + 30 * (1 - v), o: v * o }); }
    };
  };

  /* D1 tengah: produk terapung, ais berterbangan dalam 3 lapis, tajuk bercahaya di bawah */
  S.hero = (c, cfg) => {
    const bg = bgLayer(c.bg || cfg.bg);
    const P = c.product || cfg.product;
    const prod = img(P.src, c.h || P.h, 'filter:drop-shadow(0 50px 50px rgba(0,30,80,.35))');
    const back = iceField(9, 11 + (c.seed || 0), { size: [70, 120], area: [80, 200, 1000, 1350], blurNear: false, layer: 'fx0' });
    const front = iceField(c.front ?? 4, 23 + (c.seed || 0), { size: [150, 230], area: [-40, 200, 1120, 1500] });
    front.forEach((k, i) => { k.x = c.tx && c.tx > 600 ? mix(-20, 160, k.z) : (i % 2 ? mix(860, 1080, k.z) : mix(0, 220, k.z)); k.y = Math.min(k.y, 1150); });
    const head = c.title ? c.title.split('|').map(s => txt(s, c.tsize || 104, { extra: glow() })) : [];
    const sub = c.sub ? txt(c.sub, 56, { w: 700, extra: glow('#fff', 'rgba(0,60,140,.5)') }) : null;
    return (t, a, b) => {
      const enter = enterU(t, a - .1, .6), go = exitU(t, b), gx = -1100 * go;
      bg.style.opacity = t > a - .2 && t < b + .35 ? E.out(inv(a - .2, a + .1, t)) : 0;
      const vis = t > a - .3 && t < b + .3;
      if (!vis) { hide(prod, ...head); if (sub) hide(sub); back.concat(front).forEach(k => hide(k.d)); return; }
      put(prod, { x: (c.x || 540) + gx, y: mix(1300, c.y || 680, enter) + 14 * Math.sin(t * 2.1), s: mix(.7, 1, enter), r: 3 * Math.sin(t * 1.4), o: E.out(inv(a - .1, a + .15, t)), bx: 60 * go });
      drawIce(back, t, 1 - go, { t0: a, burst: 1, cx: c.x || 540, cy: c.y || 680, gx });
      drawIce(front, t, 1 - go, { t0: a + .1, burst: 1, cx: c.x || 540, cy: c.y || 680, gx: gx * 1.3 });
      const ty = c.ty || 1330;
      head.forEach((d, i) => { const t0 = a + (c.tdelay ?? .35) + i * .16, u = E.outQt(inv(t0, t0 + .35, t));
        put(d, { x: (c.tx || 540) + gx, y: ty + i * 112 - (head.length - 1) * 112 + 40 * (1 - u), o: u * (1 - go), by: 16 * (1 - u), bx: 50 * go }); });
      if (sub) { const t0 = a + (c.tdelay ?? .35) + .35, u = E.outQt(inv(t0, t0 + .35, t));
        put(sub, { x: (c.tx || 540) + gx, y: ty + 105 + 30 * (1 - u), o: u * (1 - go), bx: 50 * go }); }
    };
  };

  /* kata besar muncul ikut rentak (contoh PANAS · SEJUK · BILIK), produk kecil di sisi */
  S.words = (c, cfg) => {
    const bg = bgLayer(c.bg || cfg.bg);
    const P = c.product || cfg.product;
    const prod = P ? img(P.src, c.h || P.h * .62, 'filter:drop-shadow(0 30px 30px rgba(0,30,80,.35))') : null;
    const W = c.words.map((w, i) => {
      const [s, col] = Array.isArray(w) ? w : [w, null];
      const chip = col ? `background:${col};padding:18px 44px 22px;border-radius:26px;box-shadow:0 10px 0 rgba(0,0,0,.15);color:#fff`
        : glow();
      return txt(s, c.size || 110, { extra: chip });
    });
    const at = c.at || W.map((_, i) => `@%${12 + i * Math.floor(70 / W.length)}`);
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go, segLen = b - a;
      bg.style.opacity = t > a - .2 && t < b + .35 ? E.out(inv(a - .2, a + .1, t)) : 0;
      if (t < a - .3 || t > b + .3) { if (prod) hide(prod); hide(...W); return; }
      if (prod) { const u = enterU(t, a - .05, .5);
        put(prod, { x: (c.px || 800) + gx + 400 * (1 - u), y: (c.py || 1030) + 10 * Math.sin(t * 2), o: u, bx: 40 * (1 - u) + 60 * go }); }
      const x0 = c.wx || (prod ? 390 : 540), y0 = c.wy || 560, gap = c.gap || 190;
      W.forEach((d, i) => {
        const t0 = typeof at[i] === 'number' ? at[i] : a + segLen * (+at[i].slice(2) / 100);
        slam(d, t, t0, x0, y0 + i * gap, { from: 1.7, o: 1 - go, gx, r: c.tilt ? (i % 2 ? 3 : -3) : 0, bx: 50 * go });
      });
    };
  };

  /* angka besar + baris ikon gelas yang pop satu demi satu */
  S.stat = (c, cfg) => {
    const bg = bgLayer(c.bg || cfg.bg);
    const big = txt(c.big, c.bsize || 250, { extra: glow() });
    const sub = txt(c.sub, 78, { w: 800, extra: glow('#fff', 'rgba(0,60,140,.5)') });
    const n = c.n || 15, cols = c.cols || 5;
    const G = Array.from({ length: n }, () => glass(120));
    const F = iceField(6, 31, { size: [90, 150], area: [40, 200, 1040, 1400] });
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go;
      bg.style.opacity = t > a - .2 && t < b + .35 ? E.out(inv(a - .2, a + .1, t)) : 0;
      if (t < a - .3 || t > b + .3) { hide(big, sub, ...G); F.forEach(k => hide(k.d)); return; }
      drawIce(F, t, .8 * (1 - go), { t0: a, burst: 1, gx });
      slam(big, t, a + .05, 540 + gx, c.by || 430, { o: 1 - go, bx: 50 * go });
      const v = E.outQt(inv(a + .3, a + .6, t)); put(sub, { x: 540 + gx, y: (c.by || 430) + 175 + 30 * (1 - v), o: v * (1 - go), bx: 50 * go });
      const span = Math.max(.6, (b - a) * .7);
      G.forEach((g, i) => { const t0 = a + .35 + span * i / n, col = i % cols, row = Math.floor(i / cols);
        popIn(g, t, t0, 540 + (col - (cols - 1) / 2) * 170 + gx, 830 + row * 190, { o: 1 - go, bx: 50 * go });
        setWater(g, E.outQt(inv(t0 + .1, t0 + .5, t)) * .85); });
    };
  };

  /* pemasa bulat: angka berpusing ke sasaran + cincin mengisi */
  S.timer = (c, cfg) => {
    const bg = bgLayer(c.bg || cfg.bg);
    const ring = mk(`<svg width="560" height="560" viewBox="-140 -140 280 280"><circle r="118" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.35)" stroke-width="14"/>
      <circle class="arc" r="118" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="741" stroke-dashoffset="741"/></svg>`);
    const arc = ring.querySelector('.arc');
    const num = txt('0', 170, { extra: glow() }), unit = txt(c.unit || 'MINIT', 56, { w: 700, extra: glow() });
    const head = txt(c.title, 92, { extra: glow() });
    const F = iceField(8, 41, { size: [80, 160], area: [40, 300, 1040, 1400] });
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go;
      bg.style.opacity = t > a - .2 && t < b + .35 ? E.out(inv(a - .2, a + .1, t)) : 0;
      if (t < a - .3 || t > b + .3) { hide(ring, num, unit, head); F.forEach(k => hide(k.d)); return; }
      drawIce(F, t, .9 * (1 - go), { t0: a, burst: 1, gx });
      const u = E.ioQ(inv(a + .2, b - .4, t));
      popIn(ring, t, a, 540 + gx, 860, { o: 1 - go, bx: 50 * go });
      arc.setAttribute('stroke-dashoffset', (741 * (1 - u)).toFixed(1));
      num.firstChild.textContent = (c.prefix || '') + Math.round(c.to * u);
      put(num, { x: 540 + gx, y: 820, o: E.out(inv(a + .1, a + .3, t)) * (1 - go), bx: 50 * go });
      put(unit, { x: 540 + gx, y: 945, o: E.out(inv(a + .2, a + .4, t)) * (1 - go), bx: 50 * go });
      slam(head, t, a + .1, 540 + gx, 420, { o: 1 - go, bx: 50 * go });
    };
  };

  /* E3 callout: produk di tengah, garis label dilukis ke titik pada produk */
  S.callout = (c, cfg) => {
    const bg = bgLayer(c.bg || cfg.bg);
    const P = c.product || cfg.product, H = c.h || P.h, px = c.x || 540, py = c.y || 820;
    const prod = img(P.src, H, 'filter:drop-shadow(0 50px 50px rgba(0,30,80,.35))');
    const lines = mk(`<svg width="1080" height="1920" style="display:block"></svg>`, 'fx2'); const L = lines.firstChild;
    const items = c.labels.map((l, i) => {
      const g = MG.svg('g', {}, L);
      const path = MG.svg('path', { fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
      const dot = MG.svg('circle', { r: 13, fill: '#fff' }, g), ring = MG.svg('circle', { r: 13, fill: 'none', stroke: '#fff', 'stroke-width': 4 }, g);
      const chip = txt(l.text, l.size || 58, { extra: `background:${l.col || 'rgba(255,255,255,.95)'};color:${l.ink || '#0B4DA2'};padding:16px 34px 20px;border-radius:999px;box-shadow:0 12px 30px rgba(0,30,80,.25)` });
      return { ...l, path, dot, ring, chip };
    });
    return (t, a, b) => {
      const go = c.stay ? (t > b ? 1 : 0) : exitU(t, b), gx = c.stay ? 0 : -1100 * go;
      bg.style.opacity = t > a - .2 && t < b + .35 ? (c.keep ? 1 : E.out(inv(a - .2, a + .1, t))) : 0;
      const vis = c.stay ? t >= a - (c.keep ? 0 : .3) && t < b : t > a - .3 && t < b + .3;
      L.style.opacity = vis ? 1 - go : 0;
      if (!vis) { hide(prod, lines, ...items.map(k => k.chip)); return; }
      put(lines, { x: 540 + gx, y: 960, bx: 40 * go });
      const enter = c.keep ? 1 : enterU(t, a - .1, .5);
      put(prod, { x: px + gx, y: py + 10 * Math.sin(t * 1.8) + 300 * (1 - enter), s: c.zoom ? mix(1, c.zoom, E.ioQ(inv(a, b, t))) : 1, o: c.keep ? 1 : E.out(inv(a - .1, a + .15, t)), bx: 60 * go });
      items.forEach((k, i) => {
        const t0 = a + (k.at ?? (.25 + i * Math.min(.5, (b - a - .6) / items.length)));
        const ax = px + k.ax * H, ay = py + k.ay * H, lx = k.lx, ly = k.ly;
        const mx = lx, my = ay;  // siku: mendatar dulu, kemudian menegak ke label
        const u = E.ioQ(inv(t0, t0 + .45, t));
        const len1 = Math.abs(mx - ax), len2 = Math.abs(ly - my), tot = len1 + len2 + 1, d = u * tot;
        const ex = d < len1 ? ax + Math.sign(mx - ax) * d : mx, ey = d < len1 ? ay : my + Math.sign(ly - my) * (d - len1);
        k.path.setAttribute('d', u > 0 ? `M${ax} ${ay} L${d < len1 ? ex : mx} ${ay} ${d >= len1 ? `L${ex} ${ey}` : ''}` : '');
        const pu = E.pop(inv(t0 - .05, t0 + .25, t));
        k.dot.setAttribute('cx', ax); k.dot.setAttribute('cy', ay); k.dot.setAttribute('r', 13 * pu);
        const ru = inv(t0, t0 + .9, t % 1.2 + Math.floor(t / 1.2) * 1.2);
        k.ring.setAttribute('cx', ax); k.ring.setAttribute('cy', ay); k.ring.setAttribute('r', 13 + 30 * ((t - t0) % 1.1) / 1.1); k.ring.setAttribute('opacity', t > t0 ? .8 * (1 - ((t - t0) % 1.1) / 1.1) : 0);
        popIn(k.chip, t, t0 + .4, lx + gx, ly + (ly < my ? -50 : 50), { o: 1 - go, bx: 50 * go });
      });
    };
  };

  /* C cincin warna: produk di tengah bertukar warna, latar ikut warna, nama warna ditaip */
  S.ring = (c, cfg) => {
    const bgs = c.colors.map(k => bgLayer(k.bg));
    const R = mk(`<svg width="900" height="900" viewBox="-450 -450 900 900"><circle r="380" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="70"/></svg>`, 'fx0');
    const P = c.colors.map(k => img(k.src, c.h || 720, 'filter:drop-shadow(0 50px 50px rgba(0,30,80,.3))'));
    const mini = c.colors.map(k => img(k.src, 180, 'filter:drop-shadow(0 14px 16px rgba(0,30,80,.3))', 'fx0'));
    const names = c.colors.map(k => txt(k.name, 96, { extra: `color:${k.ink || '#fff'}` }));
    const head = c.title ? c.title.split('|').map(s => txt(s, 112, { extra: glow() })) : [];
    const at = c.at.map(x => typeof x === 'string' ? T(x) : x);   // masa setiap tukar warna
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go;
      const vis = t > a - .3 && t < b + .3;
      let idx = 0; at.forEach((x, i) => { if (t >= x) idx = i; });
      bgs.forEach((d, i) => d.style.opacity = vis ? (i === idx ? 1 : (i === idx - 1 ? 1 - E.out(inv(at[idx], at[idx] + .3, t)) : 0)) : 0);
      if (!vis) { hide(R, ...P, ...mini, ...names, ...head); return; }
      const rot = -90 * idx - 90 * E.pop(inv(at[idx], at[idx] + .5, t)) + 90;
      put(R, { x: 540 + gx, y: 870, s: E.pop(inv(a - .1, a + .4, t)), r: rot * .3, o: 1 - go });
      P.forEach((d, i) => {
        const on = i === idx, u = on ? E.outQt(inv(at[i], at[i] + .4, t)) : 0, prev = i === idx - 1 ? 1 - E.in(inv(at[idx], at[idx] + .25, t)) : 0;
        if (on) put(d, { x: 540 + gx + 300 * (1 - u), y: 870 + 10 * Math.sin(t * 2), r: 8 * (1 - u), o: u * (1 - go), bx: 50 * (1 - u) + 60 * go });
        else if (prev > 0) put(d, { x: 540 - 400 * (1 - prev) + gx, y: 870, o: prev, bx: 40 * (1 - prev) });
        else hide(d);
      });
      mini.forEach((d, i) => { const ang = (i - idx) * 90 - 90 * (1 - E.pop(inv(at[idx], at[idx] + .5, t))) * (idx > 0);
        const rr = ang * Math.PI / 180; put(d, { x: 540 + 380 * Math.cos(rr + Math.PI / 2) + gx, y: 870 + 380 * Math.sin(rr + Math.PI / 2), o: (i !== idx) * E.out(inv(a, a + .4, t)) * (1 - go) * .95 }); });
      names.forEach((d, i) => { const on = i === idx, u = E.outQt(inv(at[i] + .1, at[i] + .4, t)); put(d, { x: 540 + gx, y: 1320 + 30 * (1 - u), o: on ? u * (1 - go) : 0, by: 14 * (1 - u) }); });
      head.forEach((d, i) => slam(d, t, a + .1 + i * .15, 540 + gx, 250 + i * 118, { o: (1 - go) * (1 - E.in(inv(at[1] - .3, at[1], t))) }));
    };
  };

  /* G1 kad listicle: latar warna penuh, nombor gergasi, produk + ais terbang, tajuk */
  S.card = (c, cfg) => {
    const bg = bgLayer(c.bg);
    const P = c.product || cfg.product;
    const num = c.n ? txt(c.n, 520, { w: 800, extra: `color:rgba(255,255,255,.32)` , layer: 'fx0'}) : null;
    const prod = img(P.src, c.h || P.h, 'filter:drop-shadow(0 50px 50px rgba(0,0,0,.3))');
    const F = iceField(c.ice ?? 7, 50 + (c.seed || 0), { size: [100, 180], area: [20, 220, 1060, 1100] });
    F.forEach((k, i) => { k.x = i % 2 ? mix(880, 1060, k.z) : mix(20, 200, k.z); });
    const tag = c.tag ? txt(c.tag, 54, { w: 800, extra: `background:#fff;color:${c.ink || '#0B4DA2'};padding:14px 34px 18px;border-radius:14px` }) : null;
    const head = c.title.split('|').map(s => txt(s, c.tsize || 112, { extra: glow() }));
    const chips = (c.chips || []).map(s => txt(s, 56, { w: 800, extra: `background:rgba(255,255,255,.95);color:${c.ink || '#0B4DA2'};padding:14px 30px 18px;border-radius:999px;box-shadow:0 10px 24px rgba(0,0,0,.2)` }));
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go;
      bg.style.opacity = t > a - .2 && t < b + .35 ? E.out(inv(a - .15, a + .1, t)) : 0;
      if (t < a - .3 || t > b + .3) { hide(prod, ...head, ...chips); if (num) hide(num); if (tag) hide(tag); F.forEach(k => hide(k.d)); return; }
      if (num) { const u = E.pop(inv(a, a + .45, t)); put(num, { x: (c.nx || 300) + gx * .6, y: 560, s: u, o: 1 - go, r: -6 }); }
      const u = E.pop(inv(a + .05, a + .55, t));
      put(prod, { x: (c.x || 640) + gx, y: mix(1500, c.y || 800, u) + 12 * Math.sin(t * 2.2), r: (c.r ?? 4) * Math.sin(t * 1.3), o: E.out(inv(a, a + .15, t)), bx: 60 * go, by: 20 * (1 - u) * (t < a + .35) });
      drawIce(F, t, 1 - go, { t0: a + .1, burst: 1, cx: c.x || 640, cy: c.y || 800, gx: gx * 1.2 });
      if (tag) popIn(tag, t, a + .15, 540 + gx, 250, { o: 1 - go, r: -3 });
      const ty = c.ty || 1300;
      head.forEach((d, i) => { const t0 = a + .3 + i * .14, v = E.outQt(inv(t0, t0 + .32, t));
        put(d, { x: 540 + gx, y: ty - (head.length - 1) * 118 + i * 118 + 36 * (1 - v), o: v * (1 - go), by: 14 * (1 - v), bx: 50 * go }); });
      chips.forEach((d, i) => { const t0 = a + (b - a) * (.35 + i * .16); popIn(d, t, t0, (c.cx || 230) + gx, (c.cy || 520) + i * 120, { o: 1 - go, bx: 50 * go }); });
    };
  };

  /* F dulu / sekarang: skrin dibelah dua, "dulu" ditolak keluar, produk masuk */
  S.split = (c, cfg) => {
    const bgL = mk(`<div style="width:1080px;height:1920px;background:linear-gradient(160deg,#8A97A8,#4E5B6E)"></div>`, 'fx0');
    const bgR = bgLayer(c.bg || cfg.bg);
    const P = c.product || cfg.product;
    const bag = mk(`<svg width="420" height="520" viewBox="0 0 420 520" style="display:block;overflow:visible">
      <path d="M150 40 Q210 10 270 40 L262 90 Q210 110 158 90 Z" fill="rgba(255,255,255,.75)"/>
      <path d="M150 85 Q60 160 52 330 Q48 470 210 490 Q372 470 368 330 Q360 160 270 85 Q210 112 150 85Z" fill="rgba(235,245,255,.55)" stroke="rgba(255,255,255,.9)" stroke-width="6"/>
      ${[[150, 300], [250, 280], [200, 380], [290, 390], [120, 400], [210, 220]].map(([x, y], i) => `<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="18" fill="rgba(255,255,255,.75)" stroke="#fff" stroke-width="4" transform="rotate(${i * 23} ${x} ${y})"/>`).join('')}
      <path d="M90 470 l-40 40 M330 470 l40 40" stroke="rgba(255,255,255,.7)" stroke-width="10" stroke-linecap="round"/></svg>`);
    const lab1 = txt(c.left || 'DULU', 120, { extra: 'color:#fff;opacity:.95' });
    const s1 = txt(c.leftSub || 'beli ais seplastik', 60, { w: 700 });
    const cross = mk(`<svg width="380" height="380" viewBox="0 0 100 100"><path d="M15 15 L85 85 M85 15 L15 85" stroke="#FF5A4E" stroke-width="12" stroke-linecap="round"/></svg>`, 'top');
    const prod = img(P.src, c.h || P.h, 'filter:drop-shadow(0 50px 50px rgba(0,30,80,.35))');
    const lab2 = txt(c.right || 'SEKARANG', 120, { extra: glow() });
    const s2 = txt(c.rightSub || 'tekan je', 70, { w: 800, extra: glow() });
    return (t, a, b) => {
      const go = exitU(t, b), gx = -1100 * go, mid = a + (b - a) * (c.split ?? .48);
      bgR.style.opacity = t > a - .2 && t < b + .35 ? 1 : 0;
      if (t < a - .3 || t > b + .3) { hide(bgL, bag, lab1, s1, cross, prod, lab2, s2); return; }
      // babak 1: DULU penuh skrin; pada "mid" ditolak keluar ke kiri, SEKARANG masuk dari kanan
      const push = E.ioQ(inv(mid - .1, mid + .35, t));
      put(bgL, { x: 540 - 1080 * push, y: 960, o: 1 });
      const bob = 8 * Math.sin(t * 2.4);
      popIn(bag, t, a + .1, 540 - 1080 * push, 860 + bob, { r: -4 });
      slam(lab1, t, a + .05, 540 - 1080 * push, 400);
      put(s1, { x: 540 - 1080 * push, y: 1260, o: E.out(inv(a + .35, a + .6, t)) });
      const cu = E.pop(inv(mid - .45, mid - .2, t)); put(cross, { x: 540 - 1080 * push, y: 860, s: cu, o: cu > 0 ? 1 : 0 });
      put(prod, { x: 540 + 1080 * (1 - push) + gx, y: (c.y || 820) + bob, o: push > 0 ? 1 - go : 0, bx: 60 * go });
      slam(lab2, t, mid + .2, 540 + gx, 300, { o: 1 - go });
      const v = E.outQt(inv(mid + .45, mid + .75, t)); put(s2, { x: 540 + gx, y: 1395 + 30 * (1 - v), o: v * (1 - go) });
    };
  };

  /* H1 close-up premium: gambar rasmi penuh skrin, Ken Burns perlahan, teks nipis */
  S.photo = (c, cfg) => {
    const ph = mk(`<div style="width:1080px;height:1920px;overflow:hidden;position:relative"><img src="${IMG + c.src}" style="position:absolute;left:50%;top:50%;height:${c.ph || 1920}px;transform:translate(-50%,-50%)"></div>`, 'fx0');
    const im = ph.querySelector('img');
    const shade = mk(`<div style="width:1080px;height:1920px;background:linear-gradient(180deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,0) 25%,rgba(0,0,0,0) 42%,rgba(0,0,0,.62) 62%,rgba(0,0,0,.8) 100%)"></div>`, 'fx0');
    const W = c.words.map((s, i) => txt(s, i ? (c.size2 || c.size || 92) : (c.size || 92), { w: c.w || 600, ls: '.06em', extra: 'text-shadow:0 4px 30px rgba(0,0,0,.5)' }));
    const [x0, y0, s0, x1, y1, s1] = c.kb || [0, 0, 1.1, 0, -40, 1.25];
    return (t, a, b) => {
      const vis = t > a - .35 && t < b + .35;
      if (!vis) { hide(ph, shade, ...W); return; }
      const o = E.out(inv(a - .35, a + .05, t)) * (1 - E.in(inv(b - .05, b + .3, t)));
      const u = E.ioQ(inv(a - .35, b + .35, t));
      im.style.transform = `translate(calc(-50% + ${mix(x0, x1, u)}px), calc(-50% + ${mix(y0, y1, u)}px)) scale(${mix(s0, s1, u)})`;
      put(ph, { x: 540, y: 960, o }); put(shade, { x: 540, y: 960, o });
      const at = c.at || W.map((_, i) => .2 + i * .28);
      W.forEach((d, i) => { const t0 = a + at[i] * (b - a), v = E.outQt(inv(t0, t0 + .5, t));
        put(d, { x: 540, y: (c.y || 1250) + i * (c.gap || 115) + 24 * (1 - v), o: v * o, by: 10 * (1 - v), s: mix(1.04, 1, v) }); });
    };
  };

  /* penutup: barisan produk + lencana promo RM20 + butang WhatsApp (gaya G1 "BELI 2 GRATIS 1") */
  S.promo = (c, cfg) => {
    const bg = bgLayer(c.bg || ['#2EB8EE', '#0B4DA2']);
    const rays = mk(`<svg width="1600" height="1600" viewBox="-800 -800 1600 1600">${Array.from({ length: 18 }, (_, i) =>
      `<path d="M0 0 L${800 * Math.cos(i * .349)} ${800 * Math.sin(i * .349)} L${800 * Math.cos(i * .349 + .17)} ${800 * Math.sin(i * .349 + .17)}Z" fill="rgba(255,255,255,.07)"/>`).join('')}</svg>`, 'fx0');
    const L = (c.lineup || cfg.lineup || [cfg.product]);
    const units = L.map(p => img(p.src, p.h, 'filter:drop-shadow(0 40px 40px rgba(0,20,60,.4))'));
    const F = iceField(c.ice ?? 7, 77, { size: [80, 140], area: [0, 700, 1080, 1400], layer: 'fx0', blurNear: false });
    const pre = txt(c.pre || 'PROMO BULAN NI', 58, { w: 800, extra: 'background:#FFD400;color:#0B2F6B;padding:14px 34px 18px;border-radius:14px;letter-spacing:.04em' });
    const rm = mk(`<div style="font:800 270px/1 Pop;letter-spacing:-.03em;color:#fff;text-shadow:0 12px 0 rgba(0,40,100,.35)">RM20<sup style="font-size:110px;vertical-align:top;position:relative;top:24px">*</sup></div>`, 'top');
    const bar = txt(c.sub || 'DAH BOLEH PASANG', 70, { w: 800, extra: 'background:#E6007E;color:#fff;padding:16px 40px 20px;border-radius:16px;box-shadow:0 10px 0 #9C0057' });
    const extra = c.extra ? txt(c.extra, 50, { w: 700, extra: glow() }) : null;
    const btn = button();
    return (t, a, b) => {
      const vis = t > a - .3;
      bg.style.opacity = vis ? E.out(inv(a - .2, a + .1, t)) : 0;
      if (!vis) { hide(rays, ...units, pre, rm, bar, btn); if (extra) hide(extra); F.forEach(k => hide(k.d)); return; }
      put(rays, { x: 540, y: 980, r: t * 8, o: E.out(inv(a, a + .5, t)) });
      const n = units.length, gap = c.gap || (n > 1 ? 225 : 0);
      units.forEach((d, i) => { const t0 = a + .05 + i * .07, u = E.pop(inv(t0, t0 + .5, t));
        const x = (c.ux || 540) + (i - (n - 1) / 2) * gap; put(d, { x, y: mix(1800, c.uy || 1040, u) + 6 * Math.sin(t * 2 + i), o: E.out(inv(t0, t0 + .15, t)), by: 20 * (1 - u) * (t < t0 + .3) }); });
      drawIce(F, t, .9, { t0: a + .2, burst: 1, cx: c.ux || 540, cy: 1050 });
      const p0 = Q('price'), tx = c.tx || 540, ts = c.ts || 1, ty = c.ty || 0;
      popIn(pre, t, p0 - .25, tx, 250 + ty, { r: -3, s0: ts });
      slam(rm, t, p0, tx, 250 + ty + 195 * ts, { from: 2.1, r: -3 }); if (t > p0) rm.style.transform += ` scale(${ts})`;
      popIn(bar, t, Q('badge'), tx, 250 + ty + 375 * ts, { r: -3, amt: .2, s0: ts });
      if (extra) { const v = E.outQt(inv(Q('badge') + .3, Q('badge') + .6, t)); put(extra, { x: tx, y: 250 + ty + 480 * ts, o: v }); }
      const bt = Q('btn');
      if (t < bt) put(btn, { o: 0 }); else { const [s] = MG.squash(t, bt, { amt: .18 });
        put(btn, { x: 540, y: 1405 + (t > bt + .6 ? 5 * Math.sin((t - bt) * 4) : 0), s: s * (1 + .03 * Math.sin((t - bt) * 5) * (t > bt + .6)) }); }
    };
  };

  let Q;
  async function start(cfg) {
    Q = MG.cue;
    ST = document.getElementById('stage'); DEFS = document.getElementById('defs');
    ['bg', 'fx0', 'mid', 'fx', 'fx2', 'top', 'wipe'].forEach(k => { const d = document.createElement('div'); d.className = 'layer'; ST.insertBefore(d, document.getElementById('chrome')); LAYER[k] = d; });
    const segs = ['01', '02', '03', '04', '05'].map(k => V.seg[k]);
    const start = segs.map(s => s[0]);
    let k = 0; const draws = cfg.scenes.map(c => { const i0 = k; k += c.span || 1; const f = S[c.type](c, cfg); return { f, i0, i1: k }; });
    const wipes = (cfg.splat || []).map(i => ({ d: splat(cfg.splatColor || '#fff'), i }));
    document.getElementById('fine').textContent = cfg.fine || '*Promo bulan ni. Tertakluk terma & syarat.';
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
    MG.run(t => {
      draws.forEach(({ f, i0, i1 }) => f(t, i0 === 0 ? -1 : start[i0], i1 < 5 ? start[i1] : 999));
      wipes.forEach(w => drawSplat(w.d, t, start[w.i]));
    }, { caption: true });
  }
  window.WP = { start, IMG, S, h: { mk, put, hide, txt, glow, img, enterU, exitU, slam, popIn, bgLayer, button, iceField, drawIce } };
})();
