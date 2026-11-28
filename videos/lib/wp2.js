/* Bank motion graphic MG21–MG30: babak gaya baru untuk enjin wp.js (projek wp-semua-01).
   Muat selepas wp.js. Setiap gaya = satu jenis babak dengan span 4 (baris VO 01–04) + kad promo "end2".
   Semua lukisan fungsi tulen masa VO t (deterministik; rawak hanya MG.rng). Masa baris: T('@02'), T('@02%50').
   Sumber gaya: .claude/skills/coway-video/formats/bank-mg.md */
(function () {
  const S = WP.S, H = WP.h;
  const { mk, put, hide, txt, img, enterU, exitU, slam, popIn, button } = H;
  const T = MG.at, inv = MG.inv, Q = MG.cue;
  const IMG = WP.IMG;
  const BR = '../../brand-brain/coway/Other Brand Assets/water-purifier/';
  const at = x => typeof x === 'string' ? T(x) : x;
  const full = (css, layer = 'bg') => mk(`<div style="width:1080px;height:1920px;${css}"></div>`, layer);
  const font = (f, s, extra = '', layer = 'top') => mk(`<div style="font:${f};text-align:center;${extra}">${s}</div>`, layer);
  const draw = (el, u) => { el.style.strokeDasharray = '1'; el.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, u))); };
  const vis2 = (t, a, b) => t > a - .35 && t < b + .35;

  /* ===================== kad promo gaya (baris 05) =====================
     c.theme: bg (css), deco (html lapisan fx0), ink, rmFont, pill/pillInk/preCss, bar/barInk/barCss, tilt, shadow
     c.product {src,h} atau c.photo (html bingkai sendiri) */
  S.end2 = (c, cfg) => {
    const th = c.theme || {};
    const bg = full(`background:${th.bg || 'linear-gradient(#2EB8EE,#0B4DA2)'}`, 'bg');
    const deco = th.deco ? mk(th.deco, 'fx0') : null;
    const P = c.product || cfg.product;
    const prod = c.photo ? mk(c.photo, 'mid') : img(P.src, c.h || P.h || 640, `filter:${th.shadow || 'drop-shadow(0 40px 40px rgba(0,0,0,.28))'}`);
    const pre = font(th.preFont || '800 54px/1 Pop', 'PROMO BULAN NI', `background:${th.pill || '#FFD400'};color:${th.pillInk || '#0B2F6B'};padding:12px 32px 16px;border-radius:${th.r ?? 14}px;letter-spacing:.04em;${th.preCss || ''}`);
    const rm = font(th.rmFont || '800 260px/1 Pop', 'RM20<sup style="font-size:.42em;vertical-align:top;position:relative;top:.18em">*</sup>', `color:${th.ink || '#fff'};letter-spacing:-.03em;${th.rmCss || ''}`);
    const bar = font(th.barFont || '800 64px/1 Pop', 'DAH BOLEH PASANG', `background:${th.bar || '#E6007E'};color:${th.barInk || '#fff'};padding:14px 38px 18px;border-radius:${th.r ?? 14}px;${th.barCss || ''}`);
    const btn = button();
    const tilt = th.tilt ?? -3;
    return (t, a, b) => {
      if (t < a - .3) { put(bg, { o: 0 }); hide(prod, pre, rm, bar, btn); if (deco) hide(deco); return; }
      const u0 = E.out(inv(a - .25, a + .1, t));
      put(bg, { x: 540, y: 960, o: u0 }); if (deco) put(deco, { x: 540, y: 960, o: u0 });
      const pu = E.pop(inv(a + .05, a + .6, t));
      put(prod, { x: c.px || 540, y: mix(1950, c.py || 1030, pu) + 8 * Math.sin(t * 2), r: c.pr || 0, o: E.out(inv(a, a + .15, t)) });
      const p0 = Q('price');
      popIn(pre, t, p0 - .25, 540, 250, { r: tilt });
      slam(rm, t, p0, 540, 445, { from: 2.1, r: tilt });
      popIn(bar, t, Q('badge'), 540, 630, { r: tilt, amt: .2 });
      const bt = Q('btn');
      if (t < bt) put(btn, { o: 0 }); else { const [s] = MG.squash(t, bt, { amt: .18 }); put(btn, { x: 540, y: 1405, s: s * (1 + .03 * Math.sin((t - bt) * 5) * (t > bt + .6)) }); }
    };
  };

  /* ===================== MG21 bandul tukar teks (rujukan R1) =====================
     Produk tergantung pada tali dan berayun; setiap kali melintas tengah, teks besar di belakang & latar bertukar.
     c.swaps: masa lintasan (cue), c.words: html teks setiap keadaan, c.colors: latar setiap keadaan */
  S.bandul = (c, cfg) => {
    const sw = c.swaps.map(at);
    const bgs = c.colors.map(col => full(`background:${col}`));
    const words = c.words.map(w => font(`400 ${c.size || 230}px/.9 Anton`, w, `color:${c.ink || '#14213D'};text-transform:uppercase`, 'fx0'));
    const P = cfg.product, Hh = c.h || 600;
    const rope = mk(`<svg width="1080" height="1920" style="display:block;overflow:visible"><line stroke="${c.ink || '#14213D'}" stroke-width="5" stroke-linecap="round"/><circle r="12" fill="${c.ink || '#14213D'}"/></svg>`, 'mid');
    const ln = rope.querySelector('line'), knot = rope.querySelector('circle');
    const prod = img(P.src, Hh, 'filter:drop-shadow(0 34px 30px rgba(20,33,61,.28))');
    const shadow = mk(`<div style="width:420px;height:46px;border-radius:50%;background:radial-gradient(rgba(20,33,61,.28),rgba(20,33,61,0) 70%)"></div>`, 'fx0');
    const PX = 540, PY = -300, LEN = 1330, A = c.amp || 16;
    return (t, a, b) => {
      const end = b;
      if (t > end + .35) { bgs.forEach(d => d.style.opacity = 0); hide(rope, prod, shadow, ...words); return; }
      let k = 0; sw.forEach((s, i) => { if (t >= s) k = i; });
      const bounds = sw.concat([end]);
      let th = 0;
      if (t < sw[0]) th = -A * (1 - E.outQt(inv(sw[0] - .6, sw[0], t)));
      else { const s0 = bounds[k], s1 = bounds[k + 1]; th = A * Math.sin(Math.PI * inv(s0, s1, t)) * (k % 2 ? -1 : 1); }
      const drop = 1 - E.outQt(inv(-.4, .35, t));
      const r = th * Math.PI / 180, cx = PX + LEN * Math.sin(r), cy = PY + LEN * Math.cos(r) - 900 * drop;
      const go = exitU(t, end);
      bgs.forEach((d, i) => { d.style.opacity = i === k ? 1 : (i === k - 1 ? 1 - E.out(inv(sw[k], sw[k] + .18, t)) : 0); });
      const top = LEN - Hh / 2 + 6;
      ln.setAttribute('x1', PX); ln.setAttribute('y1', PY - 900 * drop);
      ln.setAttribute('x2', PX + top * Math.sin(r)); ln.setAttribute('y2', PY + top * Math.cos(r) - 900 * drop);
      knot.setAttribute('cx', PX + top * Math.sin(r)); knot.setAttribute('cy', PY + top * Math.cos(r) - 900 * drop);
      put(rope, { x: 540, y: 960, o: 1 - go });
      put(prod, { x: cx, y: cy, r: -th, o: 1 - go });
      put(shadow, { x: cx, y: 1450, sx: 1 - Math.abs(th) / 60, o: (1 - go) * (1 - drop) });
      words.forEach((d, i) => {
        if (i !== k) return hide(d);
        const u = E.outQt(inv(sw[i], sw[i] + .22, t));
        put(d, { x: 540, y: (c.wy || 520) + 60 * (1 - u), s: mix(.9, 1, u), o: u * (1 - go), by: 18 * (1 - u) });
      });
    };
  };

  /* ===================== MG22 teks 3D keluar dari muncung produk (rujukan R2) =====================
     c.items: [{s, col, deep, size, in, out, x, y}] teks keluar dari muncung (nx, ny) ke sasaran; percikan titis */
  const ext = (col, deep, n = 9) => Array.from({ length: n }, (_, i) => `0 ${(i + 1) * 3}px 0 ${deep}`).join(',') + `,0 ${n * 3 + 18}px 30px rgba(0,40,80,.28)`;
  S.pancut = (c, cfg) => {
    const bg = full(`background:${c.bg || 'radial-gradient(120% 80% at 50% 70%,#E9F8FF 0%,#9FDCF7 100%)'}`);
    const P = cfg.product, ph = c.h || 820, px = c.x || 540, py = c.y || 1100;
    const prod = img(P.src, ph, 'filter:drop-shadow(0 40px 40px rgba(0,50,90,.25))');
    const nx = px + (c.nx || 0) * ph, ny = py + (c.ny || 0) * ph;
    const R = MG.rng(7);
    const items = c.items.map(k => ({ ...k, t0: at(k.in), t1: at(k.out), d: font(`400 ${k.size || 160}px/1 Anton`, k.s, `color:${k.col};text-shadow:${ext(k.col, k.deep)};letter-spacing:.01em`) }));
    const drops = [];
    items.forEach((k, j) => { for (let i = 0; i < 9; i++) drops.push({ t0: k.t0 + R() * .25, vx: (R() - .5) * 900, vy: -(700 + R() * 700), s: 14 + R() * 22, col: k.col,
      d: mk(`<div style="width:40px;height:40px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:${j % 2 ? '#7FD3F7' : '#BDEBFF'};box-shadow:inset -6px -8px 0 rgba(0,90,160,.18)"></div>`, 'fx') }); });
    return (t, a, b) => {
      const end = b, on = t < end + .35;
      bg.style.opacity = 1; put(bg, { x: 540, y: 960, o: on ? 1 : 0 });
      if (!on) { hide(prod, ...items.map(k => k.d), ...drops.map(k => k.d)); return; }
      const go = exitU(t, end);
      put(prod, { x: px, y: py + 8 * Math.sin(t * 1.7) + 700 * (1 - E.outQt(inv(-.3, .45, t))), o: 1 - go });
      items.forEach(k => {
        if (t < k.t0) return hide(k.d);
        const u = E.outQt(inv(k.t0, k.t0 + .55, t)), out = E.in(inv(k.t1 - .1, k.t1 + .3, t));
        const bez = (p0, p1, p2) => (1 - u) * (1 - u) * p0 + 2 * (1 - u) * u * p1 + u * u * p2;
        const x = bez(nx, (nx + k.x) / 2 + (k.x > nx ? 120 : -120), k.x), y = bez(ny, Math.min(ny, k.y) - 260, k.y) - 500 * out;
        const s = mix(.08, 1, E.pop(inv(k.t0, k.t0 + .6, t)));
        put(k.d, { x, y: y + 6 * Math.sin(t * 2 + k.x), s, r: (1 - u) * (k.x > nx ? 14 : -14), o: (1 - out) * (1 - go), by: 16 * (1 - u) });
      });
      drops.forEach(k => {
        const life = t - k.t0;
        if (life < 0 || life > 1.1) return hide(k.d);
        put(k.d, { x: nx + k.vx * life * .6, y: ny + k.vy * life * .6 + 1400 * life * life * .5, s: k.s / 40 * (1 - life * .5), o: 1 - inv(.7, 1.1, life) });
      });
    };
  };

  /* ===================== MG23 ledakan reveal (rujukan R3, tanpa klip AI) =====================
     Baris 1: cerek bergegar + soalan. Baris 2: cerek meletup jadi serpihan, kilat putih, produk muncul. Baris 3–4: angka & cip. */
  const KETTLE = `<svg width="520" height="520" viewBox="0 0 260 260" style="display:block;overflow:visible">
    <path d="M60 210 Q40 120 80 90 L180 90 Q220 120 200 210 Z" fill="#C9D0D8" stroke="#2B2F36" stroke-width="6"/>
    <path d="M70 200 Q58 130 92 104 L110 104 Q86 140 92 200 Z" fill="#fff" opacity=".55"/>
    <path d="M200 130 Q250 110 252 70 L236 66 Q230 100 196 112" fill="#C9D0D8" stroke="#2B2F36" stroke-width="6"/>
    <path d="M84 90 Q130 30 176 90" fill="none" stroke="#2B2F36" stroke-width="10" stroke-linecap="round"/>
    <rect x="112" y="70" width="36" height="20" rx="6" fill="#E85D3F" stroke="#2B2F36" stroke-width="5"/>
    <rect x="52" y="206" width="156" height="16" rx="8" fill="#2B2F36"/></svg>`;
  S.ledakan = (c, cfg) => {
    const bgA = full('background:radial-gradient(110% 70% at 50% 45%,#7A3A22 0%,#24120B 100%)');
    const bgB = full(`background:${c.bg2 || 'radial-gradient(110% 70% at 50% 45%,#8FDBFF 0%,#0B5FB0 100%)'}`);
    const flash = full('background:#fff', 'wipe');
    const kettle = mk(KETTLE, 'mid');
    const steam = [0, 1, 2].map(i => mk(`<svg width="90" height="200" viewBox="0 0 90 200"><path d="M45 190 C10 150 80 120 45 80 C10 40 70 20 45 0" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="12" stroke-linecap="round"/></svg>`, 'fx'));
    const q1 = font('400 150px/.95 Anton', 'AIR PANAS', 'color:#FFE3C4');
    const q2 = font('400 190px/.95 Anton', 'TAK CUKUP?', 'color:#FF7A45');
    const P = cfg.product, ph = c.h || 860;
    const prod = img(P.src, ph, 'filter:drop-shadow(0 50px 50px rgba(0,20,60,.4))');
    const R = MG.rng(23), cols = ['#C9D0D8', '#AEB6C0', '#E85D3F', '#2B2F36', '#FFFFFF'];
    const shards = Array.from({ length: 34 }, (_, i) => {
      const n = 3 + (i % 3), pts = Array.from({ length: n }, (_, j) => { const an = j / n * 6.28 + R() * .8, rr = 18 + R() * 40; return `${(rr * Math.cos(an)).toFixed(1)},${(rr * Math.sin(an)).toFixed(1)}`; }).join(' ');
      return { d: mk(`<svg width="120" height="120" viewBox="-60 -60 120 120" style="overflow:visible"><polygon points="${pts}" fill="${cols[i % cols.length]}" stroke="#2B2F36" stroke-width="3"/></svg>`, 'fx'),
        an: R() * 6.28, sp: 900 + R() * 1500, vr: (R() - .5) * 900, s: .6 + R() * 1.2 };
    });
    const why = font('800 96px/1 Pop', 'SEBAB APA?', 'background:#FFD400;color:#14213D;padding:16px 40px 22px;border-radius:16px;box-shadow:0 12px 0 #C9A400');
    const big = font('400 300px/1 Anton', '0.0 L', 'color:#fff;text-shadow:0 10px 0 rgba(0,40,100,.35)');
    const lab = font('800 72px/1 Pop', 'AIR PANAS', 'background:#F0533F;color:#fff;padding:12px 34px 16px;border-radius:14px');
    const chips = [['SEJUK 2.3 L', '#1E88E5'], ['BILIK 7.8 L', '#12A89A']].map(([s, col]) => font('800 80px/1 Pop', s, `background:${col};color:#fff;padding:16px 40px 22px;border-radius:999px;box-shadow:0 10px 0 rgba(0,0,0,.18)`));
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end);
      const on = t < end + .35;
      put(bgA, { x: 540, y: 960, o: on && t < t2 + .1 ? 1 : 0 }); put(bgB, { x: 540, y: 960, o: on && t >= t2 ? 1 : 0 });
      put(flash, { x: 540, y: 960, o: t >= t2 - .05 && t < t2 + .5 ? 1 - E.out(inv(t2, t2 + .45, t)) : 0 });
      if (!on) { hide(kettle, prod, why, big, lab, ...chips, ...steam, q1, q2, ...shards.map(k => k.d)); return; }
      // baris 1: cerek bergegar makin kuat
      if (t < t2) {
        const shake = 2 + 14 * inv(.2, t2, t), sx = shake * Math.sin(t * 61), sr = shake * .4 * Math.sin(t * 47);
        put(kettle, { x: 540 + sx, y: 1080, r: sr, s: E.pop(inv(-.2, .4, t)) * (1 + .06 * inv(t2 - .5, t2, t)) });
        steam.forEach((d, i) => { const ph = (t * .9 + i / 3) % 1; put(d, { x: 470 + i * 70, y: 820 - ph * 220, o: Math.sin(ph * Math.PI) * .9, s: .7 + ph * .5 }); });
        slam(q1, t, .1, 540, 330); slam(q2, t, .45, 540, 500);
      } else { hide(kettle, ...steam); put(q1, { o: 0 }); put(q2, { o: 0 }); }
      // letupan
      shards.forEach(k => {
        const life = t - t2;
        if (life < 0 || life > 1.6) return hide(k.d);
        const u = 1 - Math.exp(-life * 2.4);
        put(k.d, { x: 540 + Math.cos(k.an) * k.sp * u * .55, y: 1060 + Math.sin(k.an) * k.sp * u * .55 + 520 * life * life, r: k.vr * life, s: k.s, o: 1 - inv(1, 1.6, life) });
      });
      if (t >= t2) {
        const u = E.pop(inv(t2 + .05, t2 + .7, t));
        put(prod, { x: 540, y: 1100 + 10 * Math.sin(t * 2), s: mix(.2, 1, u), o: E.out(inv(t2, t2 + .12, t)) * (1 - go), bx: 50 * go });
      } else hide(prod);
      popIn(why, t, T('@02%55'), 540, 330, { r: -3, o: 1 - E.in(inv(t3 - .1, t3 + .15, t)) });
      if (t >= t3) {
        const v = E.ioQ(inv(t3 + .1, t3 + 1.1, t)), n = (3.4 * v).toFixed(1);
        big.firstChild.textContent = n + ' L';
        const o = (1 - E.in(inv(t4 - .1, t4 + .15, t))) * (1 - go);
        put(big, { x: 540, y: 330, s: E.pop(inv(t3, t3 + .4, t)), o });
        popIn(lab, t, t3 + .3, 540, 530, { o, r: -2 });
      } else hide(big, lab);
      chips.forEach((d, i) => popIn(d, t, at(i ? '@04%45' : '@04%5'), 540, 300 + i * 170, { r: i ? 2 : -2, o: 1 - go }));
    };
  };

  /* ===================== MG24 kira kos: angka berpusing (rujukan I1) ===================== */
  S.kirakos = (c, cfg) => {
    const bg = full('background:radial-gradient(110% 70% at 50% 40%,#2E6BD9 0%,#0A1F4D 100%)');
    const grid = full('background-image:linear-gradient(rgba(255,255,255,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.06) 2px,transparent 2px);background-size:90px 90px', 'fx0');
    const P = cfg.product;
    const prod = img(P.src, c.h || 640, 'filter:drop-shadow(0 40px 40px rgba(0,0,0,.4))');
    const q1 = txt('3 SUHU,', 130, {}); const q2 = txt('BAJET KETAT?', 130, { extra: 'color:#FFD400' });
    const wallet = mk(`<svg width="260" height="200" viewBox="0 0 130 100"><rect x="5" y="20" width="120" height="75" rx="12" fill="#8B5E3C" stroke="#3B2414" stroke-width="5"/><rect x="80" y="44" width="45" height="28" rx="8" fill="#A87450" stroke="#3B2414" stroke-width="5"/><circle cx="96" cy="58" r="5" fill="#FFD400"/><path d="M20 20 L80 4 L92 20" fill="none" stroke="#3B2414" stroke-width="5"/></svg>`, 'mid');
    const DIG = '0123456789';
    const reel = d => `<div style="width:170px;height:240px;overflow:hidden;background:#fff;border-radius:22px;box-shadow:inset 0 14px 18px rgba(0,0,0,.25),inset 0 -14px 18px rgba(0,0,0,.25)"><div class="strip" style="font:400 230px/240px Anton;color:#0A1F4D;text-align:center">${(DIG + DIG + DIG).split('').map(x => `<div>${x}</div>`).join('')}</div></div>`;
    const box = mk(`<div style="display:flex;align-items:center;gap:18px;background:#FFD400;padding:26px 34px;border-radius:36px;box-shadow:0 16px 0 #C9A400,0 30px 50px rgba(0,0,0,.35)"><div style="font:400 170px/1 Anton;color:#0A1F4D;padding-right:8px">RM</div>${reel()}${reel()}</div>`, 'top');
    const strips = [...box.querySelectorAll('.strip')];
    const bar = txt('DAH BOLEH PASANG', 70, { extra: 'background:#E6007E;padding:16px 40px 20px;border-radius:16px;box-shadow:0 10px 0 #9C0057' });
    const chips = [['PANAS', '#F0533F'], ['SEJUK', '#1E88E5'], ['SUHU BILIK', '#12A89A'], ['PENAPIS RO', '#0B2F6B']].map(([s, col]) => txt(s, 66, { extra: `background:${col};padding:14px 34px 18px;border-radius:999px;border:5px solid #fff` }));
    const house = mk(`<svg width="300" height="280" viewBox="0 0 150 140"><path d="M10 70 L75 12 L140 70" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><rect x="28" y="62" width="94" height="70" rx="6" fill="#fff"/><rect x="62" y="90" width="26" height="42" rx="4" fill="#2E6BD9"/><path d="M75 52 c-6-10-22-4-14 8 l14 12 14-12 c8-12-8-18-14-8z" fill="#E6007E"/></svg>`, 'mid');
    const path = mk(`<svg width="1080" height="1920" style="display:block"><path d="M760 1060 C 700 760, 380 820, 300 700" fill="none" stroke="#FFD400" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 30" pathLength="1"/></svg>`, 'fx0');
    const pth = path.querySelector('path');
    const heartT = txt('SERVIS HEART', 84, { extra: 'color:#fff' }), heart2 = txt('kat rumah, ikut jadual', 54, { w: 600, extra: 'color:#BFE3FF' });
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 }); put(grid, { x: 540, y: 960 + (t * 20) % 90, o: on ? 1 : 0 });
      if (!on) { hide(prod, q1, q2, wallet, box, bar, ...chips, house, path, heartT, heart2); return; }
      // produk: kanan bawah, ke tengah pada baris 3
      const mv = E.ioQ(inv(t3 - .2, t3 + .4, t)), back = E.ioQ(inv(t4 - .2, t4 + .4, t));
      put(prod, { x: mix(mix(780, 540, mv), 780, back), y: mix(1180, 1060, mv * (1 - back)) + 10 * Math.sin(t * 2), s: E.pop(inv(-.1, .5, t)), o: 1 - go });
      const o1 = 1 - E.in(inv(t2 - .1, t2 + .15, t));
      slam(q1, t, .1, 400, 360, { o: o1 }); slam(q2, t, .5, 540, 520, { o: o1 });
      if (t < t2 + .2) { const sh = 6 * Math.sin(t * 40) * inv(.6, 1.2, t); popIn(wallet, t, .7, 300 + sh, 1050, { r: -8 + sh, o: o1 }); } else hide(wallet);
      // reel berpusing, berhenti pada 2 dan 0
      const o2 = 1 - E.in(inv(t3 - .1, t3 + .15, t));
      if (t >= t2 - .1) {
        popIn(box, t, t2 - .05, 540, 470, { o: o2, r: -2 });
        [[2, T('@02%35')], [0, T('@02%55')]].forEach(([dgt, stop], i) => {
          const y = t < stop ? 10 + ((t - t2) * 22 + i * 3) % 10
            : 10 + dgt - .35 * Math.exp(-(t - stop) * 9) * Math.cos((t - stop) * 28);
          strips[i].style.transform = `translateY(${(-y * 240).toFixed(1)}px)`;
        });
        popIn(bar, t, T('@02%62'), 540, 700, { o: o2, r: -2, amt: .2 });
      } else hide(box, bar);
      const pos = [[250, 380], [830, 380], [270, 1430], [810, 1430]];
      chips.forEach((d, i) => popIn(d, t, at(['@03%5', '@03%22', '@03%40', '@03%70'][i]), pos[i][0], pos[i][1], { o: (1 - E.in(inv(t4 - .1, t4 + .15, t))) * (1 - go), r: i % 2 ? 3 : -3 }));
      if (t >= t4 - .1) {
        popIn(house, t, t4, 280, 640, { o: 1 - go });
        pth.style.strokeDasharray = '.012 .02'; pth.style.strokeDashoffset = String(-t * .05);
        put(path, { x: 540, y: 960, o: E.out(inv(t4 + .2, t4 + .6, t)) * (1 - go) });
        slam(heartT, t, at('@04%20'), 540, 300, { o: 1 - go }); popIn(heart2, t, at('@04%45'), 540, 400, { o: 1 - go });
      } else hide(house, path, heartT, heart2);
    };
  };

  /* ===================== MG25 papan nota paperclip ===================== */
  const CLIP = (col = '#9AA4AE') => `<svg width="70" height="150" viewBox="0 0 35 75" style="display:block;overflow:visible"><path d="M10 60 V12 a8 8 0 0 1 16 0 V56 a5 5 0 0 1 -10 0 V18" fill="none" stroke="${col}" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  S.paperclip = (c, cfg) => {
    const bg = full('background:#F3EEE4;background-image:linear-gradient(rgba(60,90,140,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(60,90,140,.09) 2px,transparent 2px);background-size:60px 60px');
    const note = mk(`<div style="width:780px;padding:70px 60px 60px;background:#FFE98A;box-shadow:0 30px 40px rgba(60,40,0,.18);text-align:left">
      <div style="font:800 96px/1.05 Pop;color:#1C2A44">Rumah ramai<br>orang?</div><div style="font:64px/1.3 Pacifico;color:#D2402B;margin-top:18px">air cepat habis!</div></div>`, 'mid');
    const clip1 = mk(CLIP(), 'top');
    const ul = mk(`<svg width="560" height="60" viewBox="0 0 560 60"><path d="M10 40 C120 10 300 60 550 22" fill="none" stroke="#D2402B" stroke-width="10" stroke-linecap="round" pathLength="1"/></svg>`, 'top');
    const pol = mk(`<div style="background:#fff;padding:26px 26px 110px;box-shadow:0 30px 40px rgba(0,0,0,.2)"><div style="width:540px;height:540px;background:url(${c.photo}) center/cover"></div><div style="font:58px/1 Pacifico;color:#1C2A44;text-align:center;margin-top:24px">Coway Villaem 3</div></div>`, 'mid');
    const clip2 = mk(CLIP('#C0392B'), 'top');
    const stamp = mk(`<div style="width:360px;height:360px;border-radius:50%;border:12px solid #D2402B;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#D2402B;transform:rotate(-12deg)"><div style="font:400 140px/1 Anton">11.4 L</div><div style="font:800 40px/1 Pop;letter-spacing:.08em">JUMLAH TANGKI</div></div>`, 'top');
    const chart = mk(`<div style="width:860px;height:900px;background:#fff;box-shadow:0 30px 40px rgba(0,0,0,.18);background-image:linear-gradient(rgba(60,90,140,.12) 2px,transparent 2px);background-size:100% 70px;position:relative">
      <div style="position:absolute;left:60px;top:44px;font:800 64px/1 Pop;color:#1C2A44">Isi tangki (liter)</div>
      ${[['BILIK', 6.1, '#12A89A'], ['PANAS', 2.7, '#E4572E'], ['SEJUK', 2.6, '#2B7BD6']].map(([n, v, col], i) => `
        <div class="bar" data-v="${v}" style="position:absolute;bottom:150px;left:${90 + i * 260}px;width:180px;height:${v * 75}px;background:${col};transform-origin:bottom;border-radius:12px 12px 0 0"></div>
        <div class="val" style="position:absolute;bottom:${170 + v * 75}px;left:${90 + i * 260}px;width:180px;text-align:center;font:400 90px/1 Anton;color:${col}">${v}</div>
        <div style="position:absolute;bottom:70px;left:${70 + i * 260}px;width:220px;text-align:center;font:800 50px/1 Pop;color:#1C2A44">${n}</div>`).join('')}</div>`, 'mid');
    const bars = [...chart.querySelectorAll('.bar')], vals = [...chart.querySelectorAll('.val')];
    const clip3 = mk(CLIP(), 'top');
    const tags = [['RO', '#2B7BD6'], ['UV', '#7A4FD6']].map(([s, col]) => mk(`<div style="width:380px;padding:40px 0;background:#fff;border-left:22px solid ${col};box-shadow:0 20px 30px rgba(0,0,0,.18);font:800 150px/1 Pop;color:${col};text-align:center">${s}</div>`, 'mid'));
    const tclips = tags.map(() => mk(CLIP(), 'top'));
    const ticks = tags.map(() => mk(`<svg width="140" height="120" viewBox="0 0 140 120"><path d="M14 64 L52 100 L128 14" fill="none" stroke="#1FA35B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>`, 'top'));
    const note2 = mk(`<div style="font:60px/1.2 Pacifico;color:#1C2A44;text-align:center">penapis dalam<br>satu mesin</div>`, 'top');
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 });
      const all = [note, clip1, ul, pol, clip2, stamp, chart, clip3, ...tags, ...tclips, ...ticks, note2];
      if (!on) return hide(...all);
      const out = (tt) => -1300 * E.in(inv(tt - .15, tt + .25, t));
      // baris 1: nota kuning
      const s1 = E.outQt(inv(.05, .5, t)), x1 = 540 + 900 * (1 - s1) + out(t2);
      put(note, { x: x1, y: 760, r: -4 * s1 + 8 * (1 - s1) }); put(clip1, { x: x1 - 250, y: 470, r: -4, o: s1 });
      put(ul, { x: x1 - 60, y: 980, r: -4, o: t > .6 ? 1 : 0 }); ul.querySelector('path').style.strokeDasharray = '1'; ul.querySelector('path').style.strokeDashoffset = String(1 - E.ioQ(inv(.6, 1.2, t)));
      // baris 2: polaroid + cop 11.4 L
      if (t > t2 - .4) {
        const s2 = E.outQt(inv(t2 - .2, t2 + .35, t)), x2 = 540 - 900 * (1 - s2) + out(t3);
        put(pol, { x: x2, y: 760, r: 3 * s2 - 10 * (1 - s2) }); put(clip2, { x: x2 + 180, y: 400, r: 3 });
        const st = at('@02%62');
        if (t >= st) { const u = E.outQt(inv(st, st + .18, t)); put(stamp, { x: 790 + out(t3), y: 1290, s: mix(2.4, 1, u), o: u }); } else hide(stamp);
      } else hide(pol, clip2, stamp);
      // baris 3: carta bar
      if (t > t3 - .4) {
        const s3 = E.outQt(inv(t3 - .2, t3 + .35, t)), x3 = 540 + 900 * (1 - s3) + out(t4);
        put(chart, { x: x3, y: 820, r: -1.5 }); put(clip3, { x: x3 + 300, y: 380, r: -2 });
        bars.forEach((d, i) => { const st = at(['@03%5', '@03%38', '@03%68'][i]), u = E.pop(inv(st, st + .5, t)); d.style.transform = `scaleY(${u.toFixed(3)})`; vals[i].style.opacity = E.out(inv(st + .3, st + .5, t)); });
      } else hide(chart, clip3);
      // baris 4: tag RO / UV + tanda betul
      tags.forEach((d, i) => {
        const st = at(i ? '@04%45' : '@04%10');
        if (t < st - .1) return hide(d, tclips[i], ticks[i]);
        const u = E.outQt(inv(st - .1, st + .3, t)), x = (i ? 760 : 320) + (i ? 700 : -700) * (1 - u), y = 700 + i * 60;
        put(d, { x, y, r: i ? 4 : -4, o: 1 - go }); put(tclips[i], { x: x - 120, y: y - 150, r: i ? 4 : -4, o: 1 - go });
        put(ticks[i], { x: x + 120, y: y + 150, o: 1 - go }); const p = ticks[i].querySelector('path'); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = String(1 - E.ioQ(inv(st + .3, st + .6, t)));
      });
      if (t > t4) popIn(note2, t, at('@04%70'), 540, 1120, { o: 1 - go, r: -3 }); else hide(note2);
    };
  };

  /* ===================== MG26 objek dalam kata (rujukan R5) =====================
     Latar kelabu muda + grid; produk ganti huruf O dalam kata besar, atas tiang nipis; kamera masuk ke produk;
     senarai ciri muncul satu-satu dalam serif condong. c.items: [{at, a, b}] */
  S.objekkata = (c, cfg) => {
    const bg = full('background:#ECECEC;background-image:linear-gradient(rgba(0,0,0,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.05) 2px,transparent 2px);background-size:120px 120px');
    const sw = mk(`<svg width="1500" height="1700" viewBox="0 0 1500 1700"><path d="M1450 80 C 700 260, 260 900, 560 1660" fill="none" stroke="#fff" stroke-width="110" stroke-linecap="round" opacity=".85"/></svg>`, 'fx0');
    const P = cfg.product, ratio = c.ratio || .66;
    const prod = img(P.src, 1000, 'filter:drop-shadow(0 40px 40px rgba(0,0,0,.22))');
    const stick = mk(`<svg width="40" height="1100" viewBox="0 0 40 1100"><path d="M6 0 L34 0 L20 30 Z" fill="#8A8E95"/><rect x="16" y="22" width="8" height="1078" fill="#A3A7AD"/></svg>`, 'mid');
    const k1 = font('800 300px/1 Pop', c.left || 'K', 'color:#111;letter-spacing:-.04em'), k2 = font('800 300px/1 Pop', c.right || 'PI', 'color:#111;letter-spacing:-.04em');
    const kick1 = font('500 64px/1 Pop', c.kick1 || 'geng', 'color:#222'), kick2 = font('500 46px/1 Pop', c.kick2 || 'kena check 3 benda ni', 'color:#222');
    const items = c.items.map(k => ({ t0: at(k.at), a: font('italic 400 92px/1 Play', '· ' + k.a, 'color:#111;text-align:left'), b: font('500 44px/1 Pop', k.b, 'color:#666;text-align:left') }));
    return (t, a, b) => {
      const t2 = T('@02'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 }); put(sw, { x: 620 + 30 * Math.sin(t * .4), y: 980, o: on ? 1 : 0 });
      if (!on) return hide(prod, stick, k1, k2, kick1, kick2, ...items.flatMap(k => [k.a, k.b]));
      const u = E.ioQ(inv(t2 - .3, t2 + .6, t)), wy = 860, ent = E.outQt(inv(-.2, .5, t));
      const lx = (x0) => 540 + (x0 - 540) * (1 + 4 * u);
      put(k1, { x: lx(320), y: wy + 20 * (1 - ent), s: 1 + 4 * u, o: ent * (1 - u) });
      put(k2, { x: lx(780), y: wy + 20 * (1 - ent), s: 1 + 4 * u, o: ent * (1 - u) });
      put(kick1, { x: lx(230), y: wy - 200, s: 1 + 2 * u, o: E.out(inv(.3, .6, t)) * (1 - u) });
      put(kick2, { x: lx(700), y: wy + 200, s: 1 + 2 * u, o: E.out(inv(.7, 1, t)) * (1 - u) });
      const s0 = .3, s1 = c.big || .78, ps = mix(s0, s1, u) * mix(.6, 1, ent);
      const py = mix(wy, c.py || 1140, u), px = mix(540, c.px || 760, u);
      put(prod, { x: px, y: py + 8 * Math.sin(t * 1.6) * u, s: ps, r: mix(0, -4, u), o: (1 - go) });
      put(stick, { x: 540, y: wy + 150 + 550, o: ent * (1 - E.out(inv(t2 - .3, t2, t))) });
      items.forEach((k, i) => {
        const v = E.outQt(inv(k.t0, k.t0 + .45, t)), y = (c.y0 || 330) + i * (c.gap || 210);
        put(k.a, { x: 90 + 40 * (1 - v), y, ax: 0, o: v * (1 - go), bx: 30 * (1 - v) });
        put(k.b, { x: 135 + 40 * (1 - v), y: y + 80, ax: 0, o: E.out(inv(k.t0 + .2, k.t0 + .55, t)) * (1 - go) });
      });
    };
  };

  /* ===================== MG27 kolaj kertas + foto rasmi ===================== */
  const torn = (w, h, col, seed) => { const R = MG.rng(seed), n = Math.round(w / 34); let p = 'M0 ' + (8 + R() * 10);
    for (let i = 1; i <= n; i++) p += ` L${(i * w / n).toFixed(0)} ${(R() * 18).toFixed(0)}`;
    for (let i = n; i >= 0; i--) p += ` L${(i * w / n).toFixed(0)} ${(h - R() * 18).toFixed(0)}`;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0;filter:drop-shadow(0 10px 12px rgba(80,50,20,.22))"><path d="${p}Z" fill="${col}"/></svg>`; };
  const strip = (w, h, col, seed, inner) => mk(`<div style="position:relative;width:${w}px;height:${h}px">${torn(w, h, col, seed)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${inner}</div></div>`, 'mid');
  const tape = (x, y, r) => `<div style="position:absolute;left:${x}px;top:${y}px;width:170px;height:54px;background:rgba(255,236,160,.82);transform:rotate(${r}deg);box-shadow:0 2px 4px rgba(0,0,0,.08)"></div>`;
  const photo = (src, w, h, pos = 'center') => mk(`<div style="position:relative;background:#fff;padding:18px;box-shadow:0 24px 30px rgba(80,50,20,.25)"><div style="width:${w}px;height:${h}px;background:url(${src}) ${pos}/cover"></div>${tape(-40, -14, -28)}${tape(w - 110, h + 6, -24)}</div>`, 'mid');
  const sticker = (s, bgc, ink, size = 300) => mk(`<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bgc};border:12px solid #fff;box-shadow:0 14px 20px rgba(80,50,20,.25);display:flex;align-items:center;justify-content:center;text-align:center;font:400 ${size * .2}px/1 Lilita;color:${ink}">${s}</div>`, 'top');
  S.kolaj = (c, cfg) => {
    const bg = full('background:#F4E4D4;background-image:radial-gradient(rgba(120,80,40,.08) 2px,transparent 2.5px);background-size:26px 26px');
    const s1 = strip(920, 230, '#BFE3D0', 3, `<div style="font:400 140px/1 Lilita;color:#23324D">DAPUR KECIK,</div>`);
    const s2 = strip(940, 200, '#F2A7B5', 5, `<div style="font:400 92px/1 Lilita;color:#fff">TAPI NAK AIR PANAS?</div>`);
    const p1 = photo(c.photo1, 560, 680, '35% center'), p2 = photo(c.photo2, 520, 600, '45% center');
    const tag = strip(560, 130, '#FFF6E0', 9, `<div style="font:56px/1 Pacifico;color:#23324D">Coway Dazzie</div>`);
    const st1 = sticker('KECIK<br>JE!', '#F2A7B5', '#fff'), st2 = sticker('TEKAN<br>JE', '#BFD7EA', '#23324D', 280);
    const steam = mk(`<svg width="300" height="260" viewBox="0 0 150 130">${[30, 75, 120].map(x => `<path d="M${x} 125 C${x - 25} 95 ${x + 25} 70 ${x} 45 C${x - 20} 25 ${x + 15} 10 ${x} 2" fill="none" stroke="#E4572E" stroke-width="7" stroke-linecap="round" pathLength="1"/>`).join('')}</svg>`, 'top');
    const ket = mk(`<div style="position:relative;width:300px;height:300px;border-radius:50%;background:#fff;border:10px solid #23324D;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 20px rgba(80,50,20,.25)"><div style="transform:scale(.42)">${KETTLE}</div><svg width="300" height="300" viewBox="0 0 100 100" style="position:absolute;inset:0"><path d="M18 18 L82 82 M82 18 L18 82" stroke="#E4572E" stroke-width="9" stroke-linecap="round"/></svg></div>`, 'top');
    const ketT = strip(640, 120, '#FFF6E0', 13, `<div style="font:400 54px/1 Lilita;color:#23324D">TAK PAYAH TUNGGU CEREK</div>`);
    const s5 = strip(620, 200, '#23324D', 17, `<div style="font:400 120px/1 Lilita;color:#fff">5 WARNA</div>`);
    const sw = c.swatches.map(([n, col]) => mk(`<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div style="width:220px;height:220px;border-radius:50%;background:${col};border:10px solid #fff;box-shadow:0 12px 18px rgba(80,50,20,.25)"></div><div style="font:400 46px/1 Lilita;color:#23324D">${n}</div></div>`, 'mid'));
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 });
      if (!on) return hide(s1, s2, p1, p2, tag, st1, st2, steam, ket, ketT, s5, ...sw);
      const fly = (tt, dir = -1) => dir * 1300 * E.in(inv(tt - .15, tt + .25, t));
      const slide = (t0, from) => from * (1 - E.outQt(inv(t0, t0 + .4, t)));
      if (t < t2 + .4) {
        put(s1, { x: 540 + slide(0, -1100) + fly(t2), y: 620, r: -3 });
        put(s2, { x: 540 + slide(at('@01%40'), 1100) + fly(t2, 1), y: 860, r: 2, o: t > at('@01%40') ? 1 : 0 });
      } else hide(s1, s2);
      const slap = (d, t0, x, y, r, tout) => { if (t < t0) return hide(d); const u = E.outQt(inv(t0, t0 + .28, t)); put(d, { x: x + (tout ? fly(tout) : 0), y, s: mix(1.35, 1, u), r, o: E.out(inv(t0, t0 + .1, t)) * (1 - go) }); };
      slap(p1, t2, 440, 760, -5, t4); slap(tag, at('@02%25'), 450, 1250, -3, t4);
      if (t >= at('@02%55') && t < t4 + .4) popIn(st1, t, at('@02%55'), 820, 420, { r: 10, o: 1 - E.in(inv(t4 - .1, t4 + .2, t)) }); else hide(st1);
      slap(p2, t3, 700, 860, 6, t4);
      if (t >= t3 + .2 && t < t4 + .4) popIn(st2, t, t3 + .25, 300, 470, { r: -8, o: 1 - E.in(inv(t4 - .1, t4 + .2, t)) }); else hide(st2);
      if (t >= at('@03%30') && t < t4 + .4) { put(steam, { x: 520, y: 380, o: 1 - E.in(inv(t4 - .1, t4 + .2, t)) }); steam.querySelectorAll('path').forEach((p, i) => draw(p, E.ioQ(inv(at('@03%30') + i * .12, at('@03%30') + .5 + i * .12, t)))); } else hide(steam);
      if (t >= at('@03%55') && t < t4 + .4) { popIn(ket, t, at('@03%55'), 900, 1320, { r: -6, o: 1 - E.in(inv(t4 - .1, t4 + .2, t)) }); slap(ketT, at('@03%60'), 430, 1420, 2, t4); } else hide(ket, ketT);
      if (t >= t4 - .1) put(s5, { x: 540 + slide(t4, -1100), y: 330, r: -2, o: 1 - go }); else hide(s5);
      const pos = [[220, 760], [540, 760], [860, 760], [330, 1140], [750, 1140]];
      sw.forEach((d, i) => popIn(d, t, at(['@04%30', '@04%45', '@04%58', '@04%72', '@04%86'][i]), pos[i][0], pos[i][1], { o: 1 - go, r: i % 2 ? 4 : -4 }));
    };
  };

  /* ===================== MG28 aurora glass ===================== */
  const AURORA = (o = 1) => `<div style="width:1080px;height:1920px;position:relative;overflow:hidden;opacity:${o}">
    <div class="au" style="position:absolute;width:1300px;height:1300px;border-radius:50%;background:radial-gradient(#00E0C6,rgba(0,224,198,0) 65%);filter:blur(60px)"></div>
    <div class="au" style="position:absolute;width:1300px;height:1300px;border-radius:50%;background:radial-gradient(#7A5CFF,rgba(122,92,255,0) 65%);filter:blur(60px)"></div>
    <div class="au" style="position:absolute;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(#2A7BFF,rgba(42,123,255,0) 65%);filter:blur(60px)"></div></div>`;
  const GLASS = 'background:rgba(255,255,255,.09);border:2px solid rgba(255,255,255,.3);backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);box-shadow:inset 0 2px 0 rgba(255,255,255,.35),0 30px 60px rgba(0,0,20,.35)';
  const GTXT = 'background:linear-gradient(180deg,#FFFFFF 10%,#9AF7FF 55%,#B79BFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent';
  const auroraMove = (el, t) => el.querySelectorAll('.au').forEach((d, i) => {
    const x = [-200, 300, -100][i] + 220 * Math.sin(t * .35 + i * 2), y = [200, 700, 1200][i] + 180 * Math.cos(t * .3 + i);
    d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
  S.aurora = (c, cfg) => {
    const bg = full('background:#060A1C');
    const au = mk(AURORA(), 'bg');
    const g = (inner, css = '') => mk(`<div style="${GLASS};border-radius:40px;${css}">${inner}</div>`, 'mid');
    const pill = g(`<div style="font:600 50px/1 Pop;color:#fff;letter-spacing:.12em">SUHU AIR</div>`, 'padding:18px 44px;border-radius:999px');
    const h1 = font('600 116px/1.05 Pop', 'NAK LAIN-LAIN', GTXT), h2 = font('600 116px/1.05 Pop', 'SETIAP KALI?', GTXT);
    const card = g(`<div style="width:720px;height:600px;display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="n" style="font:800 330px/1 Pop;${GTXT}">48</div><div style="font:600 48px/1.2 Pop;color:#fff;text-align:center;letter-spacing:.06em">TETAPAN SUHU<br>&amp; ISIPADU</div></div>`);
    const num = card.querySelector('.n');
    const panel = g(`<div style="width:440px;height:440px;border-radius:28px;background:url(${c.panel}) center/cover"></div>`, 'padding:18px');
    const pl = g(`<div style="font:600 48px/1 Pop;color:#fff">PANEL SENTUH</div>`, 'padding:16px 40px;border-radius:999px');
    const chips = ['KOPI', 'BOTOL'].map(s => g(`<div style="font:600 80px/1 Pop;color:#fff">${s}</div>`, 'padding:26px 60px;border-radius:999px'));
    const no1 = font('600 104px/1.05 Pop', 'TAK PAYAH', GTXT), no2 = font('600 104px/1.05 Pop', 'AGAK-AGAK', GTXT);
    const roC = g(`<div style="font:800 110px/1 Pop;${GTXT}">RO + UV</div>`, 'padding:28px 70px');
    const duo = g(`<div style="width:820px;height:540px;border-radius:28px;background:url(${c.duo}) center/cover"></div>`, 'padding:18px');
    const cols = [['PEBBLE GRAY', '#8E949B'], ['PORCELAIN WHITE', '#F2F0EC']].map(([s, col]) => g(`<div style="display:flex;align-items:center;gap:20px;font:600 44px/1 Pop;color:#fff"><span style="width:50px;height:50px;border-radius:50%;background:${col};border:3px solid rgba(255,255,255,.7)"></span>${s}</div>`, 'padding:20px 36px;border-radius:999px'));
    const rise = (d, t0, x, y, o = 1) => { if (t < t0 - .05) return hide(d); const u = E.outQt(inv(t0, t0 + .5, t)); put(d, { x, y: y + 60 * (1 - u), o: u * o, bx: 18 * (1 - u), by: 18 * (1 - u) }); };
    let t = 0;
    return (tt, a, b) => {
      t = tt;
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 }); put(au, { x: 540, y: 960, o: on ? 1 : 0 }); auroraMove(au, t);
      if (!on) return hide(pill, h1, h2, card, panel, pl, ...chips, no1, no2, roC, duo, ...cols);
      const fade = tt0 => 1 - E.in(inv(tt0 - .15, tt0 + .2, t));
      rise(pill, .05, 540, 520, fade(t2)); rise(h1, .3, 540, 720, fade(t2)); rise(h2, .55, 540, 850, fade(t2));
      rise(card, t2, 540, 560, fade(t3));
      if (t >= t2) num.textContent = Math.round(48 * E.outQt(inv(t2 + .1, t2 + 1.2, t)));
      rise(panel, at('@02%55'), 540, 1130, fade(t3)); rise(pl, at('@02%70'), 540, 1400, fade(t3));
      rise(chips[0], at('@03%15'), 330, 520, fade(t4)); rise(chips[1], at('@03%35'), 750, 700, fade(t4));
      rise(no1, at('@03%60'), 540, 1000, fade(t4)); rise(no2, at('@03%70'), 540, 1120, fade(t4));
      rise(roC, t4, 540, 330, 1 - go); rise(duo, at('@04%25'), 540, 800, 1 - go);
      rise(cols[0], at('@04%60'), 540, 1200, 1 - go); rise(cols[1], at('@04%78'), 540, 1340, 1 - go);
    };
  };

  /* ===================== MG29 HUD imbasan ===================== */
  const HC = '#3DF5D2', HA = '#FFB547';
  const brackets = (w, h, col = HC) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0;overflow:visible"><g fill="none" stroke="${col}" stroke-width="6">
    <path d="M0 70 V0 H70"/><path d="M${w - 70} 0 H${w} V70"/><path d="M${w} ${h - 70} V${h} H${w - 70}"/><path d="M70 ${h} H0 V${h - 70}"/></g></svg>`;
  S.hud = (c, cfg) => {
    const bg = full(`background:radial-gradient(90% 60% at 50% 45%,#08303A 0%,#03141A 70%);`);
    const grid = full(`background-image:linear-gradient(rgba(61,245,210,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(61,245,210,.07) 2px,transparent 2px);background-size:80px 80px`, 'fx0');
    const lbl = (s, size = 44, col = HC) => font(`400 ${size}px/1 Bebas`, s, `color:${col};letter-spacing:.08em;text-align:left`);
    const tap = mk(`<svg width="420" height="300" viewBox="0 0 140 100"><g fill="none" stroke="${HC}" stroke-width="4" stroke-linejoin="round"><path d="M10 30 H70 Q90 30 90 50 V62 H76 V50 Q76 44 70 44 H10 Z"/><path d="M30 30 V18 H50 V30"/><path d="M22 14 H58"/></g></svg>`, 'mid');
    const drop = mk(`<svg width="40" height="56" viewBox="0 0 20 28"><path d="M10 0 C10 0 0 13 0 18 a10 10 0 0 0 20 0 C20 13 10 0 10 0Z" fill="${HC}" opacity=".85"/></svg>`, 'mid');
    const glassI = mk(`<div style="position:relative;width:560px;height:600px">${brackets(560, 600)}<svg width="560" height="600" viewBox="0 0 280 300"><path d="M80 60 L200 60 L186 260 L94 260 Z" fill="rgba(61,245,210,.1)" stroke="${HC}" stroke-width="4"/><path d="M84 120 L196 120" stroke="${HC}" stroke-width="3" stroke-dasharray="6 6"/></svg><div class="scan" style="position:absolute;left:10px;right:10px;height:6px;background:${HC};box-shadow:0 0 30px ${HC}"></div></div>`, 'mid');
    const scan = glassI.querySelector('.scan');
    const typ = font('400 104px/1 Bebas', '', `color:${HC};letter-spacing:.06em`);
    const ask = font('400 170px/1 Bebas', 'BERANI MINUM?', `color:${HA};letter-spacing:.04em;text-shadow:0 0 30px rgba(255,181,71,.5)`);
    const side1 = lbl('SUMBER: AIR PAIP  ·  STATUS: ???', 40), side2 = lbl('', 40, HA);
    const pf = mk(`<div style="position:relative;width:700px;height:700px;padding:26px">${brackets(700, 700)}<div style="width:648px;height:648px;background:url(${c.photo}) center/cover;filter:saturate(.75) contrast(1.05)"></div><div style="position:absolute;inset:26px;background:linear-gradient(rgba(61,245,210,.08),rgba(61,245,210,.0))"></div></div>`, 'mid');
    const rings = mk(`<svg width="520" height="520" viewBox="-130 -130 260 260"><circle r="110" fill="none" stroke="${HC}" stroke-width="3" stroke-dasharray="40 16"/><circle r="84" fill="none" stroke="${HA}" stroke-width="3" stroke-dasharray="6 10"/><path d="M-130 0 H-96 M96 0 H130 M0 -130 V-96 M0 96 V130" stroke="${HC}" stroke-width="4"/></svg>`, 'fx');
    const name = font('400 110px/1 Bebas', '', `color:#fff;letter-spacing:.06em`), ro = lbl('PENAPIS: RO  ✓', 80, HA);
    const rows = [['SUHU', 'BILIK'], ['TANGKI', '5 L']].map(([k, v]) => mk(`<div style="width:860px;display:flex;justify-content:space-between;align-items:baseline;border-bottom:3px dashed rgba(61,245,210,.5);padding-bottom:14px;font:400 96px/1 Bebas;letter-spacing:.06em"><span style="color:${HC}">${k}</span><span style="color:#fff">${v}</span></div>`, 'mid'));
    const gauge = mk(`<div style="position:relative;width:860px;height:90px;border:4px solid ${HC}"><div class="f" style="position:absolute;left:6px;top:6px;bottom:6px;width:0;background:linear-gradient(90deg,rgba(61,245,210,.4),${HC})"></div>${[1, 2, 3, 4].map(i => `<div style="position:absolute;left:${i * 20}%;top:-4px;bottom:-4px;width:3px;background:${HC};opacity:.6"></div>`).join('')}</div>`, 'mid');
    const gf = gauge.querySelector('.f');
    const btns = ['250 ML', '500 ML', '1000 ML'].map(s => mk(`<div style="position:relative;width:560px;height:150px;display:flex;align-items:center;justify-content:center;font:400 100px/1 Bebas;letter-spacing:.08em">${brackets(560, 150)}<span>${s}</span></div>`, 'mid'));
    const cup = mk(`<div style="position:relative;width:200px;height:300px;border:5px solid ${HC};border-top:none;border-radius:0 0 30px 30px;overflow:hidden"><div class="w" style="position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(rgba(61,245,210,.5),rgba(61,245,210,.9))"></div></div>`, 'mid');
    const cw = cup.querySelector('.w');
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 }); put(grid, { x: 540, y: 960, o: on ? 1 : 0 });
      if (!on) return hide(tap, drop, glassI, typ, ask, side1, side2, pf, rings, name, ro, ...rows, gauge, ...btns, cup);
      const fade = tt0 => 1 - E.in(inv(tt0 - .15, tt0 + .15, t));
      const flick = (t0) => t < t0 ? 0 : (t < t0 + .12 ? (Math.floor((t - t0) * 60) % 2) : 1);
      const type = (el, s, t0, rate = 26) => { const n = Math.max(0, Math.min(s.length, Math.floor((t - t0) * rate))); el.firstChild.textContent = s.slice(0, n) + (n < s.length && t >= t0 ? '▌' : ''); };
      // baris 1
      const f1 = fade(t2);
      put(tap, { x: 540, y: 330, o: flick(.05) * f1 });
      put(drop, { x: 520, y: 430 + ((t * 1.3) % 1) * 160, o: f1 * (1 - ((t * 1.3) % 1)) });
      put(glassI, { x: 540, y: 820, o: flick(.15) * f1 }); scan.style.top = (20 + 560 * ((t * .7) % 1)).toFixed(0) + 'px';
      type(typ, 'AIR PAIP RUMAH SEWA', .2); put(typ, { x: 540, y: 1200, o: f1 });
      put(ask, { x: 540, y: 1360, o: flick(at('@01%55')) * f1 * (t % .8 < .6 || t < 1 ? 1 : .4) });
      put(side1, { x: 540, y: 1078, o: flick(.5) * f1 }); hide(side2);
      // baris 2: foto + sasaran
      const f2 = fade(t3);
      put(pf, { x: 540, y: 800, o: flick(t2) * f2 });
      put(rings, { x: 540, y: 800, r: t * 40, s: mix(1.6, 1, E.outQt(inv(t2 + .2, t2 + .7, t))), o: E.out(inv(t2 + .2, t2 + .4, t)) * f2 });
      type(name, 'COWAY CINNAMON', t2 + .1); put(name, { x: 540, y: 330, o: f2 });
      put(ro, { x: 540, y: 1280, o: flick(at('@02%65')) * f2 });
      // baris 3: bacaan
      const f3 = fade(t4);
      rows.forEach((d, i) => put(d, { x: 540, y: 500 + i * 200, o: flick(at(i ? '@03%45' : '@03%10')) * f3 }));
      put(gauge, { x: 540, y: 960, o: flick(at('@03%50')) * f3 }); gf.style.width = (848 * E.ioQ(inv(at('@03%55'), at('@03%55') + 1, t))).toFixed(0) + 'px';
      // baris 4: butang isipadu
      const sel = ['@04%45', '@04%62', '@04%80'].map(at);
      btns.forEach((d, i) => { const on1 = t >= sel[i] && (i === 2 || t < sel[i + 1]);
        d.style.color = on1 ? '#03141A' : HC; d.style.background = on1 ? HC : 'rgba(61,245,210,.06)';
        put(d, { x: 400, y: 520 + i * 230, o: flick(t4 + i * .12) * (1 - go), s: on1 ? 1.05 : 1 }); });
      let lvl = 0; sel.forEach((s, i) => { if (t >= s) lvl = [.25, .5, 1][i]; });
      cw.style.height = (290 * lvl * E.outQt(inv(0, 1, t - sel[0] + .2))).toFixed(0) + 'px';
      put(cup, { x: 860, y: 760, o: flick(t4 + .3) * (1 - go) });
    };
  };

  /* ===================== MG30 line art ===================== */
  const GLAZE = (ink) => `<svg width="600" height="1040" viewBox="0 0 300 520" style="display:block;overflow:visible"><defs><clipPath id="gzb"><path d="M60 20 H240 Q270 20 270 50 V320 Q270 340 250 340 H50 Q30 340 30 320 V50 Q30 20 60 20 Z"/></clipPath>
    <linearGradient id="gzs" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path class="fill" d="M60 20 H240 Q270 20 270 50 V320 Q270 340 250 340 H50 Q30 340 30 320 V50 Q30 20 60 20 Z" fill="#EEF2F5" opacity="0"/>
    <g clip-path="url(#gzb)"><rect class="shine" x="-120" y="-40" width="90" height="460" fill="url(#gzs)" transform="rotate(18)" opacity="0"/></g>
    <g fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <path class="ln" pathLength="1" d="M60 20 H240 Q270 20 270 50 V320 Q270 340 250 340 H50 Q30 340 30 320 V50 Q30 20 60 20 Z"/>
    <path class="ln" pathLength="1" d="M90 70 H210 Q222 70 222 82 V230 Q222 242 210 242 H90 Q78 242 78 230 V82 Q78 70 90 70 Z"/>
    ${[0, 1, 2].map(r => [0, 1, 2].map(k => `<circle class="ln" pathLength="1" cx="${115 + k * 35}" cy="${110 + r * 42}" r="9"/>`).join('')).join('')}
    <circle class="ln" pathLength="1" cx="150" cy="285" r="17"/>
    <path class="ln" pathLength="1" d="M135 340 V362 Q135 372 145 372 H155 Q165 372 165 362 V340"/>
    <path class="ln" pathLength="1" d="M60 340 V478 Q60 496 78 496 H222 Q240 496 240 478 V340"/>
    <path class="ln" pathLength="1" d="M50 466 H250 Q262 466 262 478 V490 Q262 506 246 506 H54 Q38 506 38 490 V478 Q38 466 50 466 Z"/></g>
    <text x="150" y="52" text-anchor="middle" font-family="Pop" font-weight="600" font-size="15" fill="${ink}" class="logo" opacity="0">coway</text></svg>`;
  const ICONS = {
    ro: '<rect x="30" y="10" width="40" height="80" rx="10"/><path d="M30 30 H70 M30 70 H70"/>',
    panas: '<path d="M50 90 C20 90 18 60 34 44 C36 58 44 60 46 56 C40 40 48 22 60 10 C60 30 82 40 82 62 C82 80 68 90 50 90Z"/>',
    sejuk: '<path d="M50 8 V92 M14 29 L86 71 M86 29 L14 71 M40 14 L50 24 L60 14 M40 86 L50 76 L60 86"/>',
    bilik: '<path d="M50 8 C50 8 20 46 20 62 a30 30 0 0 0 60 0 C80 46 50 8 50 8Z"/>' };
  S.lineart = (c, cfg) => {
    const ink = c.ink || '#1C1C1C', gold = c.gold || '#B8892B';
    const bg = full('background:#FAFAF6');
    const kitchen = mk(`<svg width="1080" height="700" viewBox="0 0 1080 700"><g fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round">
      <path class="ln" pathLength="1" d="M40 520 H1040"/><path class="ln" pathLength="1" d="M80 520 V690 M1000 520 V690"/><path class="ln" pathLength="1" d="M120 200 H460"/>
      <path class="ln" pathLength="1" d="M180 200 V120 Q180 90 210 90 H230 Q260 90 260 120 V200"/><path class="ln" pathLength="1" d="M330 200 C320 150 300 140 290 110 M330 200 C340 140 370 130 380 100 M330 200 C330 150 335 120 330 80"/>
      <path class="ln" pathLength="1" d="M760 520 V420 H900 V520 M760 470 H900"/></g></svg>`, 'mid');
    const q1 = font('400 92px/1.1 Play', 'Nak dapur nampak', `color:${ink}`), q2 = font('italic 400 130px/1 Play', 'lain sikit?', `color:${gold}`);
    const gz = mk(GLAZE(ink), 'mid');
    const lns = [...gz.querySelectorAll('.ln')], fill = gz.querySelector('.fill'), shine = gz.querySelector('.shine'), logo = gz.querySelector('.logo');
    const lab = (s) => font('italic 400 68px/1 Play', s, `color:${ink}`);
    const l1 = lab('kaca berkilat'), l2 = lab('nampak kemas');
    const lead = mk(`<svg width="1080" height="1920" style="display:block"><g fill="none" stroke="${gold}" stroke-width="3"><path class="ld" pathLength="1" d="M700 560 L800 460 H980"/><path class="ld" pathLength="1" d="M380 1000 L280 1100 H100"/></g><circle cx="700" cy="560" r="8" fill="${gold}"/><circle cx="380" cy="1000" r="8" fill="${gold}"/></svg>`, 'fx');
    const leads = [...lead.querySelectorAll('.ld')];
    const icons = Object.entries(c.icons || { ro: 'penapis RO', panas: 'panas', sejuk: 'sejuk', bilik: 'suhu bilik' }).map(([k, s]) => mk(`<div style="display:flex;align-items:center;gap:30px"><svg width="120" height="120" viewBox="0 0 100 100"><g fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${ICONS[k].replace(/<(path|rect)/g, '<$1 class="ic" pathLength="1"')}</g></svg><span style="font:italic 400 70px/1 Play;color:${ink}">${s}</span></div>`, 'mid'));
    const words = ['cantik', 'senang'].map(s => mk(`<div style="display:flex;align-items:center;gap:26px"><span style="font:italic 400 140px/1 Play;color:${ink}">${s}</span><svg width="110" height="100" viewBox="0 0 110 100"><path class="ck" pathLength="1" d="M10 52 L42 84 L100 14" fill="none" stroke="${gold}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`, 'mid'));
    return (t, a, b) => {
      const t2 = T('@02'), t3 = T('@03'), t4 = T('@04'), end = b, go = exitU(t, end), on = t < end + .35;
      put(bg, { x: 540, y: 960, o: on ? 1 : 0 });
      if (!on) return hide(kitchen, q1, q2, gz, l1, l2, lead, ...icons, ...words);
      const f1 = 1 - E.in(inv(t2 - .2, t2 + .2, t));
      put(kitchen, { x: 540, y: 1150, o: f1 }); kitchen.querySelectorAll('.ln').forEach((p, i) => draw(p, E.ioQ(inv(.05 + i * .12, .6 + i * .12, t))));
      put(q1, { x: 540, y: 420, o: E.out(inv(.1, .5, t)) * f1 }); put(q2, { x: 540, y: 560, o: E.out(inv(.4, .8, t)) * f1 });
      // Glaze dilukis satu garisan
      const sh = E.ioQ(inv(t3 - .3, t3 + .4, t)), back = E.ioQ(inv(t4 + 1.2, t4 + 1.8, t));
      put(gz, { x: mix(540, 290, sh), y: 960, s: mix(1, .78, sh), o: t > t2 - .2 ? 1 - go : 0 });
      lns.forEach((p, i) => draw(p, E.ioQ(inv(t2 + i * .07, t2 + .5 + i * .07, t))));
      logo.setAttribute('opacity', E.out(inv(t2 + 1, t2 + 1.3, t)));
      fill.setAttribute('opacity', .9 * E.out(inv(at('@02%40'), at('@02%55'), t)));
      const su = inv(at('@02%45'), at('@02%45') + .9, t); shine.setAttribute('opacity', su > 0 && su < 1 ? 1 : 0); shine.setAttribute('x', (-120 + 520 * su).toFixed(1));
      const f2 = 1 - E.in(inv(t3 - .2, t3 + .1, t));
      put(lead, { x: 540, y: 960, o: f2 }); leads.forEach((p, i) => draw(p, E.ioQ(inv(at(i ? '@02%72' : '@02%40'), at(i ? '@02%72' : '@02%40') + .4, t))));
      put(l1, { x: 830, y: 420, o: E.out(inv(at('@02%50'), at('@02%62'), t)) * f2 }); put(l2, { x: 260, y: 1060, o: E.out(inv(at('@02%80'), at('@02%92'), t)) * f2 });
      const ft = ['@03%5', '@03%45', '@03%62', '@03%80'].map(at), f3 = 1 - E.in(inv(t4 - .2, t4 + .1, t));
      icons.forEach((d, i) => { const v = E.out(inv(ft[i], ft[i] + .3, t)); put(d, { x: 560, y: 560 + i * 230, ax: 0, o: v * f3 }); d.querySelectorAll('.ic').forEach(p => draw(p, E.ioQ(inv(ft[i], ft[i] + .6, t)))); });
      words.forEach((d, i) => { const st = at(i ? '@04%55' : '@04%5'), v = E.out(inv(st, st + .35, t)); put(d, { x: 560, y: 700 + i * 260, ax: 0, o: v * (1 - go) }); draw(d.querySelector('.ck'), E.ioQ(inv(st + .3, st + .7, t))); });
    };
  };

  window.WP2 = { full, font, draw, at, BR, ext, AURORA, GLASS, GTXT, brackets };
})();
