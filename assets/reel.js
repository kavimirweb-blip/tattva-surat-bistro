/* The arrival reel: one continuous scroll from Dumas Road to the glass in your hand.
   Act 1: our 3D walk to the house (frames). Act 2: Tattva's own photographs inside. Act 3: our 3D pour (frames). */
window.Reel = (function () {
  const WALK = 130, POUR = 150;
  const clamp = v => Math.min(1, Math.max(0, v)), span = (p, a, b) => clamp((p - a) / (b - a));
  function sequence(dir, n, canvas, onFirst) {
    const ctx = canvas.getContext('2d'), img = new Array(n), ok = new Array(n); let drawn = -1, want = 0, started = false, dead = false;
    const load = i => new Promise(res => { if (img[i]) return res(); const im = new Image(); img[i] = im; im.onload = () => { ok[i] = 1; if (Math.abs(i - want) < 6) { drawn = -1; draw(); } res(); }; im.onerror = () => res(); im.src = dir + String(i).padStart(3, '0') + '.webp'; });
    function draw() {
      let i = -1; for (let d = 0; d < n; d++) { if (ok[want - d]) { i = want - d; break; } if (ok[want + d]) { i = want + d; break; } }
      if (i < 0 || i === drawn) return; drawn = i; const im = img[i];
      if (canvas.width !== im.naturalWidth) { canvas.width = im.naturalWidth; canvas.height = im.naturalHeight; }
      ctx.drawImage(im, 0, 0); canvas.classList.add('on'); onFirst && onFirst();
    }
    return {
      async preload() { if (started) return; started = true; const order = []; [12, 4, 2, 1].forEach(s => { for (let i = 0; i < n; i += s) if (!order.includes(i)) order.push(i); }); order.push(n - 1); for (let k = 0; k < order.length && !dead; k += 8) await Promise.all(order.slice(k, k + 8).map(load)); },
      show(f) { want = Math.round(clamp(f) * (n - 1)); draw(); },
      only() { return load(n - 1).then(() => { want = n - 1; draw(); }); },
      stop() { dead = true; }
    };
  }
  function mount(sec) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tall = matchMedia('(max-aspect-ratio: 1/1)').matches;
    const walk = sequence(tall ? 'media/walk-s/s' : 'media/walk/s', WALK, sec.querySelector('.r-walk canvas'));
    const pour = sequence(innerWidth < 761 ? 'media/pour-s/f' : 'media/pour/f', POUR, sec.querySelector('.r-pour canvas'));
    const acts = { walk: sec.querySelector('.r-walk'), a: sec.querySelector('.r-in.a'), b: sec.querySelector('.r-in.b'), pour: sec.querySelector('.r-pour') };
    const beats = [...sec.querySelectorAll('[data-from]')], bar = sec.querySelector('.r-bar i'), label = sec.querySelector('.r-label');
    let target = 0, cur = 0, raf = 0, dead = false, live = false;
    function read() { const r = sec.getBoundingClientRect(), run = r.height - innerHeight; target = run > 0 ? clamp(-r.top / run) : 0; if (live && !raf) raf = requestAnimationFrame(loop); }
    function paint(p) {
      walk.show(span(p, 0, .5));
      const oa = span(p, .485, .53) * (1 - span(p, .615, .645)), ob = span(p, .615, .645) * (1 - span(p, .70, .73)), op = span(p, .70, .73);
      acts.walk.style.opacity = p < .54 ? 1 : 0;
      acts.a.style.opacity = oa; acts.b.style.opacity = ob; acts.pour.style.opacity = op;
      acts.a.firstElementChild.style.transform = 'scale(' + (1.02 + span(p, .485, .65) * .2) + ')';
      acts.b.firstElementChild.style.transform = 'scale(' + (1.18 - span(p, .615, .73) * .14) + ')';
      pour.show(span(p, .72, .97));
      beats.forEach(el => { const on = p >= +el.dataset.from && p < +el.dataset.to; if (el.classList.contains('on') !== on) el.classList.toggle('on', on); });
      label.textContent = p < .505 ? '3D illustration of the walk in, drawn from the real street' : p < .715 ? 'Inside Tattva, from its own photographs' : '3D render';
      sec.classList.toggle('moved', p > .012);
      bar.style.transform = 'scaleX(' + p + ')';
    }
    function loop() { raf = 0; if (dead) return; cur += (target - cur) * .14; if (Math.abs(target - cur) < .0004) cur = target; paint(cur); if (live && cur !== target) raf = requestAnimationFrame(loop); }
    if (still) { sec.classList.add('still'); walk.only(); beats.forEach((b, i) => b.classList.toggle('on', i === 0)); label.textContent = '3D illustration of the walk in'; return () => { dead = true; }; }
    const io = new IntersectionObserver(es => { live = es[0].isIntersecting; if (live) { walk.preload().then(() => pour.preload()); read(); paint(cur = target); } }, { rootMargin: '300px 0px' });
    io.observe(sec); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read(); paint(0);
    return () => { dead = true; walk.stop(); pour.stop(); cancelAnimationFrame(raf); io.disconnect(); removeEventListener('scroll', read); removeEventListener('resize', read); };
  }
  return { mount };
})();
