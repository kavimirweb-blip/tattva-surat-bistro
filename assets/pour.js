/* Scroll-scrubbed pour film: frames we rendered ourselves, drawn to a canvas as the visitor scrolls. */
window.Pour = (function () {
  const N = 150;
  function mount(section, opt) {
    const base = (opt && opt.base) || '';
    const canvas = section.querySelector('canvas'), ctx = canvas.getContext('2d');
    const small = matchMedia('(max-width: 760px)').matches || (navigator.connection && navigator.connection.saveData);
    const dir = base + (small ? 'media/pour-s/' : 'media/pour/');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Array(N), ok = new Array(N);
    const beats = [...section.querySelectorAll('[data-beat]')], bar = section.querySelector('.pour-bar i');
    let target = 0, cur = 0, drawn = -1, raf = 0, dead = false, started = false;
    const load = i => new Promise(res => { if (img[i]) return res(); const im = new Image(); img[i] = im; im.onload = () => { ok[i] = 1; if (Math.abs(i - cur * (N - 1)) < 5) drawn = -1; res(); }; im.onerror = () => res(); im.src = dir + 'f' + String(i).padStart(3, '0') + '.webp'; });
    async function preload() {
      if (started) return; started = true;
      if (still) { await load(N - 1); cur = target = 1; drawn = -1; draw(); return; }
      const order = []; [10, 5, 2, 1].forEach(step => { for (let i = 0; i < N; i += step) if (!order.includes(i)) order.push(i); }); order.push(N - 1);
      for (let k = 0; k < order.length && !dead; k += 8) await Promise.all(order.slice(k, k + 8).map(load));
    }
    function nearest(i) { for (let d = 0; d < N; d++) { if (ok[i - d]) return i - d; if (ok[i + d]) return i + d; } return -1; }
    function draw() {
      const want = Math.round(Math.min(1, cur) * (N - 1)), i = nearest(want);
      if (i < 0 || i === drawn) return; drawn = i; const im = img[i];
      if (canvas.width !== im.naturalWidth) { canvas.width = im.naturalWidth; canvas.height = im.naturalHeight; }
      ctx.drawImage(im, 0, 0); canvas.classList.add('on');
    }
    function read() {
      const r = section.getBoundingClientRect(), run = r.height - innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      if (!still) target = Math.min(1, p / .9);
      let at = 0; beats.forEach((b, i) => { if (p >= +b.dataset.beat) at = i; });
      beats.forEach((b, i) => b.classList.toggle('on', still ? i === beats.length - 1 : i === at));
      if (bar) bar.style.transform = 'scaleX(' + p + ')';
    }
    function loop() { if (dead) return; cur += (target - cur) * .16; if (Math.abs(target - cur) < .0008) cur = target; draw(); raf = requestAnimationFrame(loop); }
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { preload(); read(); cancelAnimationFrame(raf); loop(); } else cancelAnimationFrame(raf); }, { rootMargin: '600px 0px' });
    io.observe(section); addEventListener('scroll', read, { passive: true }); read();
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('scroll', read); };
  }
  return { mount };
})();
