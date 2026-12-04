/* Tattva website: a small hash-routed app over the shared data layer. */
(function () {
  const T = window.TATTVA, V = window.TV, I = T.INFO;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const E = V.esc, R = V.rupee;
  const main = $('#main'), layer = $('#layer');
  const q = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cleanups = [];

  const img = (n, small) => 'img/' + (small ? 't/' : '') + n + '.webp';
  const itemImg = (it, small) => !it.img ? '' : it.img.startsWith('c-') ? 'img/coffee/' + it.img.slice(2) + '.webp' : img(it.img, small);
  const veg = v => v === 1 ? '<i class="veg v" title="Vegetarian"></i>' : v === 0 ? '<i class="veg n" title="Non-vegetarian"></i>' : '<i class="veg c" title="Veg or non-veg: choose"></i>';
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  const bagIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
  /* cusped Jodhpuri arch, used as frames and dividers */
  const ARCH = 'M0 1000V430C0 400 14 388 36 374C22 342 38 300 78 292C68 258 94 224 136 224C134 190 166 160 206 168C216 132 254 112 292 128C312 96 352 84 386 100C420 88 462 62 500 0C538 62 580 88 614 100C648 84 688 96 708 128C746 112 784 132 794 168C834 160 866 190 864 224C906 224 932 258 922 292C962 300 978 342 964 374C986 388 1000 400 1000 430V1000Z';
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="arch" clipPathUnits="objectBoundingBox"><path transform="scale(.001 .001)" d="${ARCH}"/></clipPath></defs></svg>`);
  const archLine = cls => `<svg class="archline ${cls || ''}" viewBox="-24 -40 1048 1040" preserveAspectRatio="none" aria-hidden="true"><path d="${ARCH}" vector-effect="non-scaling-stroke" transform="translate(-22 -30) scale(1.044 1.03)"/></svg>`;

  /* ---------- chrome ---------- */
  const NAV = [['#/menu', 'Menu & order'], ['#/coffee', 'Coffee'], ['#/reserve', 'Reserve'], ['#/occasions', 'Occasions'], ['#/gifts', 'Gifts'], ['#/visit', 'Visit']];
  function chrome() {
    const s = V.settings();
    $('#nav').innerHTML = `
      ${s.banner ? `<div class="banner">${E(s.banner)}</div>` : ''}
      <div class="bar">
        <a class="mark" href="#/" aria-label="Tattva home"><b>तत्त्व</b><span>TATTVA</span></a>
        <nav aria-label="Main">${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</nav>
        <div class="acts">
          <a class="ico" href="#/mine" aria-label="My orders and bookings"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></a>
          <button class="ico bagbtn" data-act="bag" aria-label="Open bag">${bagIcon}<em>${V.count()}</em></button>
          <a class="btn sm" href="#/reserve">Book a table</a>
          <button class="ico burger" data-act="drawer" aria-label="Open menu"><i></i><i></i></button>
        </div>
      </div>
      <div class="thumbbar">
        <a href="#/menu"><svg viewBox="0 0 24 24"><path d="M6 3v8a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 2-3 5-3 8h3v10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>Order</a>
        <a href="#/reserve"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 10h16M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.5"/></svg>Reserve</a>
        <button data-act="bag">${bagIcon}Bag <em>${V.count()}</em></button>
        <a href="tel:${I.tel}"><svg viewBox="0 0 24 24"><path d="M6 3h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 12.5l5 1.5v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>Call</a>
      </div>`;
    $$('#nav nav a').forEach(a => a.classList.toggle('on', location.hash.startsWith(a.getAttribute('href'))));
  }
  function foot() {
    $('#foot').innerHTML = `
      <div class="wrap fgrid">
        <div><h3>Doors open at noon.</h3><p class="dim">${E(I.line)}<br>${E(I.address)}</p></div>
        <div><h4>Explore</h4>${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
        <div><h4>Say hello</h4><a href="tel:${I.tel}">${I.phone}</a><a href="${I.dm}" target="_blank" rel="noopener">Instagram message</a><a href="${I.ig}" target="_blank" rel="noopener">@tattva_surat</a><a href="${I.maps}" target="_blank" rel="noopener">Directions</a></div>
        <div><h4>More</h4><a href="app/">Get the app</a><a href="admin/">Owner panel</a><a href="hub/">All three together</a><button class="totop" data-act="top">Back to the road ↑</button></div>
      </div>
      <div class="giant" aria-hidden="true">Tattva</div>
      <p class="wrap fine">Concept website by Kavimir for Tattva. Design preview: no order, booking or payment reaches the restaurant yet. Menu and prices were read from Tattva's public QR menu on 4 Dec 2026; veg and non-veg marks, table plan, occasion packages, gift cards and rewards are proposals to be confirmed. Food and interior photographs come from Tattva's Instagram posts and Google listing; which photo shows which dish is our reading and needs confirming. The walk-in film, the pour film and the drink pictures are our own 3D illustrations, not photographs; the street layout was studied on Google Maps. The Street View and the map are Google's own embeds.</p>`;
  }

  let tt; function toast(msg, href, label) { const t = $('#toast'); t.innerHTML = `<span>${E(msg)}</span>${href ? `<a href="${href}">${E(label)}</a>` : ''}`; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }

  /* ---------- sheets ---------- */
  let lastFocus = null;
  function openLayer(html, cls) { lastFocus = lastFocus || document.activeElement; layer.innerHTML = `<div class="scrim" data-act="close"></div><div class="sheet ${cls}" role="dialog" aria-modal="true"><button class="x" data-act="close" aria-label="Close">×</button>${html}</div>`; document.body.classList.add('locked'); requestAnimationFrame(() => { layer.classList.add('on'); const f = $('.sheet .x', layer); f && f.focus({ preventScroll: true }); }); }
  function closeLayer() { if (!layer.firstChild) return; layer.classList.remove('on'); document.body.classList.remove('locked'); layer.dataset.kind = ''; setTimeout(() => { if (!layer.classList.contains('on')) layer.innerHTML = ''; }, 380); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); lastFocus = null; }

  function bagHTML() {
    const c = V.cart(), tbl = V.table();
    if (!c.length) return `<h2>Your bag</h2><div class="empty"><p>Nothing here yet.</p><a class="btn" href="#/menu" data-act="close">See the menu</a></div>`;
    return `<h2>Your bag</h2>${tbl ? `<p class="pill">Ordering to table ${E(tbl)}</p>` : ''}
      <ul class="lines">${c.map((l, i) => { const it = V.item(l.id); if (!it) return ''; return `<li>${itemImg(it, 1) ? `<img src="${itemImg(it, 1)}" alt="">` : '<span class="ph">त</span>'}<div><b>${E(it.name)}</b><small>${[l.choice, ...(l.addons || []).map(a => '+ ' + (V.item(a) || {}).name), l.note].filter(Boolean).map(E).join(' · ')}</small><div class="qty"><button data-act="q" data-i="${i}" data-d="-1" aria-label="One less">−</button><span>${l.qty}</span><button data-act="q" data-i="${i}" data-d="1" aria-label="One more">+</button></div></div><em>${R(V.lineTotal(l))}</em></li>`; }).join('')}</ul>
      <div class="sum"><span>Food total</span><b>${R(V.total())}</b></div>
      <p class="dim sm">Taxes and any delivery charge as per Tattva's bill (to be confirmed).</p>
      <a class="btn wide" href="#/checkout" data-act="close">Checkout ${arrow}</a>`;
  }
  const openBag = () => { openLayer(bagHTML(), 'drawer'); layer.dataset.kind = 'bag'; };

  function openItem(id) {
    const it = V.item(id); if (!it) return;
    const adds = (T.ADDONS[it.cat] || []).map(V.item).filter(a => a && a.avail);
    const savoury = !['coffee', 'shakes', 'mocktails', 'desserts', 'sides', 'breads-indian'].includes(it.cat);
    const choice = it.veg === 2 ? ['Veg', 'Chicken'] : it.cat === 'coffee' ? ['Regular sweet', 'Less sweet', 'No sugar'] : it.name === 'Fresh Lime Soda' ? ['Sweet', 'Salted', 'Mixed'] : savoury ? ['Medium spice', 'Mild', 'Extra spicy'] : [];
    const src = itemImg(it);
    openLayer(`
      <div class="pimg ${it.img.startsWith('c-') ? 'render' : ''}">${src ? `<img src="${src}" alt="${E(it.name)}">` : '<span class="ph">तत्त्व</span>'}${it.img.startsWith('c-') ? '<small>3D illustration</small>' : src && !['chaap', 'lollipop'].includes(it.img) ? '<small>Dish photo match to confirm</small>' : ''}</div>
      <form class="pform" data-form="item" data-id="${it.id}">
        <p class="eyebrow">${veg(it.veg)} ${E((T.CATS.find(c => c.id === it.cat) || {}).label || '')}</p>
        <h2>${E(it.name)}</h2><p class="dim">${E(it.desc)}</p>
        ${choice.length ? `<fieldset><legend>${it.veg === 2 ? 'Choose (any price difference confirmed by Tattva)' : 'How would you like it?'}</legend><div class="chips">${choice.map((c, i) => `<label><input type="radio" name="choice" value="${c}" ${i ? '' : 'checked'}><span>${c}</span></label>`).join('')}</div></fieldset>` : ''}
        ${adds.length ? `<fieldset><legend>Add on the side</legend>${adds.map(a => `<label class="row"><input type="checkbox" name="addon" value="${a.id}" data-p="${a.price}"><span>${E(a.name)}</span><em>${R(a.price)}</em></label>`).join('')}</fieldset>` : ''}
        <label class="field"><span>Note for the kitchen</span><input name="note" maxlength="80" placeholder="Allergies, no onion…"></label>
        <div class="buy"><div class="qty"><button type="button" data-act="pq" data-d="-1" aria-label="One less">−</button><span id="pqty">1</span><button type="button" data-act="pq" data-d="1" aria-label="One more">+</button></div>
        <button class="btn wide" ${it.avail && V.settings().accepting ? '' : 'disabled'}>${!it.avail ? 'Sold out today' : !V.settings().accepting ? 'Ordering paused' : `Add · <b id="ptot" data-base="${it.price}">${R(it.price)}</b>`}</button></div>
      </form>`, 'product');
  }
  function priceSheet() { const b = $('#ptot'); if (!b) return; const n = +$('#pqty').textContent; const add = $$('[name=addon]:checked', layer).reduce((s, x) => s + +x.dataset.p, 0); b.textContent = R((+b.dataset.base + add) * n); }

  /* ---------- shared bits ---------- */
  const card = it => `<article class="dish ${it.img ? '' : 'noimg'} ${it.avail ? '' : 'out'}">
    ${it.img ? `<button class="dimg ${it.img.startsWith('c-') ? 'render' : ''}" data-act="item" data-id="${it.id}" aria-label="${E(it.name)}"><img loading="lazy" src="${itemImg(it, 1)}" alt=""></button>` : ''}
    <div class="dbody"><h3>${veg(it.veg)}<button data-act="item" data-id="${it.id}">${E(it.name)}</button></h3><p>${E(it.desc)}</p>
    <div class="dfoot"><b>${R(it.price)}</b>${it.best ? '<span class="tag">Guest favourite</span>' : ''}<button class="add" data-act="${it.cat === 'pizza' || it.cat === 'pasta' || it.veg === 2 ? 'item' : 'quick'}" data-id="${it.id}" ${it.avail ? '' : 'disabled'}>${it.avail ? 'Add +' : 'Sold out'}</button></div></div></article>`;

  const partyOpts = sel => [1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map(n => `<option value="${n}" ${n === sel ? 'selected' : ''}>${n}${n === 12 ? '+' : ''} ${n === 1 ? 'guest' : 'guests'}</option>`).join('');
  const dateOpts = sel => Array.from({ length: 14 }, (_, i) => { const d = V.addDays(i); return `<option value="${d}" ${d === sel ? 'selected' : ''}>${i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : V.niceDate(d)}</option>`; }).join('');
  const timeOpts = sel => V.slotTimes().map(m => `<option value="${m}" ${m === sel ? 'selected' : ''}>${V.clock(m)}</option>`).join('');
  const defDate = () => { const d = new Date(); return d.getHours() >= 21 ? V.addDays(1) : V.today(); };
  const bookBar = () => `<form class="bookbar" data-form="find"><label><span>Guests</span><select name="party">${partyOpts(2)}</select></label><label><span>Date</span><select name="date">${dateOpts(defDate())}</select></label><label><span>Time</span><select name="time">${timeOpts(1200)}</select></label><button class="btn">Find a table</button></form>`;

  /* ---------- HOME ---------- */
  const ELEMENTS = [
    ['अग्नि', 'Agni', 'Fire', 'The tandoor. Char, smoke and a squeeze of lime.', 'tandoor', '#/menu/tandoor', 'From the tandoor'],
    ['जल', 'Jal', 'Water', 'Mocktails with a little drama in the pour.', 'mocktail', '#/menu/mocktails', 'Pour me one'],
    ['पृथ्वी', 'Prithvi', 'Earth', 'Handi gravies, slow rice and bread from the oven.', 'handi', '#/menu/mains', 'The main table'],
    ['वायु', 'Vayu', 'Air', 'The terrace, the trees and the seat everyone asks for.', 'view', '#/reserve?zone=view', 'Ask for the view'],
    ['आकाश', 'Akash', 'Sky', 'Late tables, festive nights and lit-up skies.', 'terrace', '#/occasions', 'Plan a night']];

  const cupDoodle = `<svg class="doodle" viewBox="0 0 160 150" aria-hidden="true"><path class="steam s1" d="M62 52c-12-14 10-20 0-36"/><path class="steam s2" d="M84 50c-12-16 12-22 0-40"/><path class="steam s3" d="M104 52c-10-12 8-18 0-30"/><path class="body" d="M34 66h92c0 40-18 62-46 62S34 106 34 66Z"/><ellipse class="crema" cx="80" cy="66" rx="46" ry="9"/><path d="M125 76c26-4 26 32-9 34"/><path class="body" d="M14 134h132c-14 12-118 12-132 0Z"/></svg>`;
  const BOARD = { Coffee: ['espresso', 'cappuccino', 'americano', 'classic-cold-coffee', 'vietnamese-iced-coffee', 'iced-americano', 'irish-frappe', 'coffee-chocolate-shake'], Fire: ['chicken-malai-tikka', 'tangri-kebab', 'mutton-galouti-kebab', 'prawns-tikka', 'paneer-tikka', 'tandoori-mushroom', 'mutton-chaap-masala', 'pahadi-chicken-tikka'], Handi: ['champaran-mutton', 'butter-chicken', 'mutton-nalli-nihari', 'chicken-ghee-roast', 'paneer-tikka-masala', 'dal-tadka', 'mutton-biryani-with-salan', 'chicken-biryani-with-salan'] };
  let boardTab = 'Coffee';
  function boardRows() { return BOARD[boardTab].map(V.item).filter(Boolean).map(it => `<li data-pic="${itemImg(it, 1)}"><button class="n" data-act="item" data-id="${it.id}"><b>${veg(it.veg)}${E(it.name)}</b><small>${E(it.desc)}</small></button><span>${R(it.price)}</span><button class="plus" data-act="quick" data-id="${it.id}" ${it.avail ? '' : 'disabled'} aria-label="Add ${E(it.name)}">${it.avail ? '+' : '×'}</button></li>`).join(''); }
  const STRIP = [['mehfil', 'The front door'], ['hall', 'Glass-wall hall'], ['mocktail', 'Something cold'], ['jharokha', 'Jharokha corner'], ['chaap', 'Mutton Chaap Masala'], ['murals', 'The long table'], ['petals', 'Rose petals'], ['terrace', 'Coffee on the terrace'], ['feast', 'Straight to the table']];
  const SV = 'https://maps.google.com/maps?layer=c&cbll=21.1434747,72.7569479&cbp=11,300,0,0,-8&output=svembed';

  function reelSection() {
    const h = new Date().getHours(), hello = h < 12 ? 'Good morning,' : h < 17 ? 'Good afternoon,' : 'Good evening,';
    const fav = V.item('mutton-chaap-masala'), cold = V.item('classic-cold-coffee');
    return `<section class="reel" aria-label="The walk into Tattva">
      <div class="r-stage">
        <div class="r-act r-walk"><picture><source media="(max-aspect-ratio: 1/1)" srcset="img/walk-poster-s.webp"><img src="img/walk-poster.webp" alt="Illustration of Dumas Road and the lane leading to Tattva's terracotta house"></picture><canvas></canvas></div>
        <div class="r-act r-in a"><img src="${img('courtyard')}" alt="Tattva's courtyard under a glass roof"></div>
        <div class="r-act r-in b"><img src="${img('private')}" alt="Tattva's private dining room"></div>
        <div class="r-act r-pour"><div class="pourbox"><img src="img/pour-poster.webp" alt="A cold coffee being poured (3D render)"><canvas></canvas></div></div>
        <div class="beat hello on" data-from="0" data-to="0.085"><p>${hello}</p><h1>Tattva</h1><div class="under"><p>${E(I.line)} in a Jodhpuri house beside VR Mall.</p><div class="fav"><b>${E(fav.name)}</b><span>House favourite · ${R(fav.price)}</span><small>Vesu, Surat · open daily 12:00 – 11:30</small></div></div></div>
        <div class="beat left" data-from="0.14" data-to="0.29"><h2>The road<br>never asks<br>you to stay.</h2></div>
        <div class="beat right" data-from="0.36" data-to="0.475"><h2>We do.</h2><p>Turn in at Napoleon Estate, off Dumas Road.</p></div>
        <div class="beat low deep" data-from="0.525" data-to="0.62"><h2>Take the seat<br>under the glass.</h2><dl><div><dt>On the board</dt><dd>150+</dd></div><div><dt>Coffees</dt><dd>7</dd></div><div><dt>Doors close</dt><dd>11:30</dd></div></dl></div>
        <div class="beat low" data-from="0.645" data-to="0.705"><h2>A table framed<br>by tradition.</h2></div>
        <div class="beat tell" data-from="0.745" data-to="0.89"><h2>Ice.<br>Then the dark.<br>Then the milk.</h2><p>${E(cold.name)} · ${R(cold.price)}</p></div>
        <div class="beat tell end" data-from="0.9" data-to="1.01"><h2>Bas theher<br>jao.</h2><div class="cta"><a class="btn" href="#/reserve">Book a table</a><button class="btn ghost" data-act="quick" data-id="classic-cold-coffee">Add the cold coffee</button></div></div>
        <p class="r-label"></p><p class="r-cue">Scroll to walk in</p><div class="r-bar" aria-hidden="true"><i></i></div>
      </div>
    </section>`;
  }

  function home() {
    const o = V.openNow();
    return `${reelSection()}
    <div class="bookstrip"><div class="wrap"><h2>Your table,<br>four taps away.</h2><div>${bookBar()}<p class="proof"><i class="dot ${o.open ? '' : 'off'}"></i>${o.text}<span>·</span><a href="${I.maps}" target="_blank" rel="noopener">★ ${I.rating} from ${I.ratings} Google ratings</a></p></div></div></div>

    <section class="corner"><div class="wrap chead"><h2>Jodhpur,<br>beside the mall.</h2><div><h3>Slow evenings, fast road.</h3><p>Terracotta walls, carved mirrors, painted elephants, a glass roof over the courtyard and a seat that looks into the trees. Every plant chosen and placed with intention.</p><a class="link" href="#/reserve">Choose your room ${arrow}</a></div></div>
      <div class="wrap collage"><figure class="c1" data-par="-50"><img loading="lazy" src="${img('jharokha', 1)}" alt="Jharokha mirrors and mustard chairs"></figure><figure class="c2" data-par="36"><img loading="lazy" src="${img('murals')}" alt="The mural room with its long table"></figure><figure class="c3" data-par="-90"><img loading="lazy" src="${img('petals', 1)}" alt="A bowl of rose petals on a table"></figure>${cupDoodle}</div></section>

    <section class="board"><div class="wrap"><div class="bhead"><h2>Same house<br>at noon and at eleven.</h2><div><p>Read off Tattva's own table menu. Tap a dish to make it yours, or + to drop it in the bag.</p><div class="tabs" role="tablist">${Object.keys(BOARD).map(k => `<button role="tab" data-act="board" data-id="${k}" class="${k === boardTab ? 'on' : ''}" aria-selected="${k === boardTab}">${k}</button>`).join('')}</div></div></div>
      <ul class="rows" id="rows">${boardRows()}</ul><a class="btn" href="#/menu">See the whole board</a></div><img class="peek" alt="" aria-hidden="true"></section>

    <section class="slow"><div class="wrap sgrid"><figure><img loading="lazy" src="${img('handi')}" alt="A rich curry in a copper handi with lemon"></figure><div class="card"><h2>Slow handi.<br>Loud road.</h2><p>Champaran mutton, nihari, ghee roast and a working tandoor. Chicken, mutton, fish and prawns, with a full vegetarian side.</p><dl><div><dd>${R((V.item('champaran-mutton') || {}).price)}</dd><dt>Champaran Mutton</dt></div><div><dd>${R((V.item('chicken-malai-tikka') || {}).price)}</dd><dt>Chicken Malai Tikka</dt></div><div><dd>${R((V.item('butter-naan') || {}).price)}</dd><dt>Butter Naan</dt></div></dl><a class="btn" href="#/menu/mains">The main course</a></div></div></section>

    ${labSection(false)}

    <section class="strip"><div class="s-stage"><div class="wrap shead"><h2>It's 4 pm.<br>Have the cold coffee.</h2><a class="link" href="${I.ig}" target="_blank" rel="noopener">More on @tattva_surat ${arrow}</a></div><div class="track">${STRIP.map((x, i) => `<button class="s${i % 3}" data-act="photo" data-src="${img(x[0])}"><img loading="lazy" src="${img(x[0], 1)}" alt="${x[1]}"><span>${x[1]}</span></button>`).join('')}</div></div></section>

    <section class="elements" aria-label="Five elements of Tattva">
      <div class="el-stage">
        <div class="wrap el-head"><p class="eyebrow">तत्त्व means element</p><h2>Five elements,<br><i>one house</i></h2><ol class="el-nav">${ELEMENTS.map((e, i) => `<li><button data-act="el" data-i="${i}"><span>${e[0]}</span>${e[1]}</button></li>`).join('')}</ol></div>
        <div class="ring-wrap"><div class="ring">${ELEMENTS.map((e, i) => `<article class="elc" style="--i:${i}"><div class="clip"><img loading="lazy" src="${img(e[4])}" alt=""></div><div class="eltext"><span class="dev">${e[0]}</span><h3>${e[1]} <i>· ${e[2]}</i></h3><p>${e[3]}</p><a href="${e[5]}">${e[6]} ${arrow}</a></div></article>`).join('')}</div></div>
      </div>
    </section>

    <section class="rooms">
      <div class="wrap"><div class="head"><div><p class="eyebrow">A table framed by tradition</p><h2>Choose your <i>room</i></h2></div><p class="dim">Every plant chosen and placed with intention. Pick the corner you want and book it.</p></div>
        <div class="roomgrid">
          <div class="roomshot">${T.ZONES.map((z, i) => `<img loading="lazy" class="${i ? '' : 'on'}" data-zone="${z.id}" src="${img(z.photo)}" alt="${E(z.name)}">`).join('')}</div>
          <ul class="roomlist">${T.ZONES.map((z, i) => `<li class="${i ? '' : 'on'}" data-zone="${z.id}"><a href="#/reserve?zone=${z.id}"><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${z.name}</h3><p>${z.blurb}</p></div>${arrow}</a></li>`).join('')}</ul>
        </div></div>
    </section>

    <section class="occ">
      <canvas class="petals" aria-hidden="true"></canvas>
      <div class="wrap"><div class="head"><div><p class="eyebrow">Birthdays · anniversaries · proposals · more</p><h2>Some evenings <i>deserve a plan</i></h2></div><a class="btn" href="#/occasions">Plan an occasion</a></div>
        <div class="bento">${T.OCCASIONS.slice(0, 6).map((x, i) => `<a class="b${i}" data-tilt href="#/occasions?o=${x.id}"><img loading="lazy" src="${img(x.photo, i > 1)}" alt=""><div><h3>${x.name}</h3><p>${x.line}</p></div></a>`).join('')}</div></div>
    </section>

    <section class="ways">
      <div class="wrap"><p class="eyebrow">Order your way</p><h2>At the table, at the door, <i>or at yours</i></h2>
        <div class="waygrid">
          <a href="#/menu?table=H2"><span class="n">01</span><h3>Scan at the table</h3><p>A QR on every table opens this menu, already knowing where you sit.</p><em>Try table H2 ${arrow}</em></a>
          <a href="#/menu?type=Pickup"><span class="n">02</span><h3>Pick up</h3><p>Order ahead, watch the kitchen move, walk in when it says ready.</p><em>Order for pickup ${arrow}</em></a>
          <a href="#/menu?type=Delivery"><span class="n">03</span><h3>Delivery</h3><p>Straight from Tattva's own page, with a live tracker.</p><em>Order delivery ${arrow}</em></a>
        </div>
        <div class="appband">
          <div><p class="eyebrow">The Tattva app</p><h3>Your table, your coffee, <i>one tap away.</i></h3><p>Installs from the browser. Reorder in two taps, book a room, follow your order.</p><a class="btn" href="app/">Open the app</a></div>
          <div class="phones" data-tilt><div class="phone p1"><img loading="lazy" src="hub/app.jpg" alt="The Tattva app home screen"></div><div class="phone p2"><img loading="lazy" src="img/coffee/vietnamese.webp" alt=""><b>Vietnamese Iced Coffee</b><span>${R(380)}</span></div></div>
        </div>
      </div>
    </section>

    ${visitSection()}`;
  }

  function labSection(full) {
    return `<section class="lab ${full ? 'full' : ''}">
      <div class="wrap labgrid">
        <div class="labcopy"><p class="eyebrow">The coffee room</p>${full ? '<h1>Turn it round. <i>Then order it.</i></h1>' : '<h2>Turn it round.<br><i>Then order it.</i></h2>'}
          <div class="chips cups" role="tablist">${T.COFFEES.map(c => `<button role="tab" data-act="cup" data-id="${c.id}">${E((V.item(c.id) || {}).name || c.id)}</button>`).join('')}</div></div>
        <div class="stage3d"><div class="halo"></div><div class="canvashost"></div><img class="fallback" alt="" src="img/coffee/vietnamese.webp"><small>Drag to turn · 3D</small></div>
        <div class="labinfo" aria-live="polite"></div>
      </div></section>`;
  }
  function labInit() {
    const sec = $('.lab'); if (!sec) return;
    const host = $('.canvashost', sec), info = $('.labinfo', sec);
    let api = null, cur = T.COFFEES.find(c => c.id === 'vietnamese-iced-coffee'), dead = false, asked = false;
    const bar = (l, n) => `<div class="meter"><span>${l}</span><i>${[1, 2, 3, 4, 5].map(k => `<b class="${k <= n ? 'on' : ''}"></b>`).join('')}</i></div>`;
    function pick(id) {
      cur = T.COFFEES.find(c => c.id === id); const it = V.item(id);
      $$('.cups button', sec).forEach(b => { const on = b.dataset.id === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      info.innerHTML = `<span class="temp">${cur.cold ? 'Served cold' : 'Served hot'}</span><h3>${E(it.name)}</h3><p>${E(cur.note)}</p>${bar('Strength', cur.body)}${bar('Sweetness', cur.sweet)}<div class="price"><b>${R(it.price)}</b><button class="btn" data-act="quick" data-id="${id}" ${it.avail ? '' : 'disabled'}>${it.avail ? 'Add to bag' : 'Sold out'}</button></div><small class="dim">Strength and sweetness are a guide, to be confirmed.</small>`;
      $('.fallback', sec).src = itemImg(it) || 'img/coffee/vietnamese.webp';
      api && api.show(cur);
    }
    sec.pick = pick; pick(cur.id);
    const io = new IntersectionObserver(es => { if (!es[0].isIntersecting || asked) return; asked = true; import('./cup3d.js').then(m => { if (dead) return; api = m.mount(host); api.show(cur); sec.classList.add('live'); }).catch(e => console.warn('3D unavailable, showing the render', e)); }, { rootMargin: '500px' });
    io.observe(sec);
    cleanups.push(() => { dead = true; io.disconnect(); api && api.destroy(); });
  }

  function visitSection() {
    const o = V.openNow();
    return `<section class="visit blue"><div class="wrap vtop"><div><h2>Come early.<br>Stay late.</h2>
        <dl><div><dt>Where</dt><dd>${E(I.address)}</dd></div><div><dt>When</dt><dd>${I.hours}<br><i class="dot ${o.open ? '' : 'off'}"></i>${o.text}</dd></div><div><dt>Call</dt><dd><a href="tel:${I.tel}">${I.phone}</a></dd></div><div><dt>Rated</dt><dd><a href="${I.maps}" target="_blank" rel="noopener">★ ${I.rating} · ${I.ratings} on Google</a> <small>(as of ${I.ratedOn})</small></dd></div></dl>
        <div class="cta"><a class="btn" href="${I.maps}" target="_blank" rel="noopener">Get directions</a><a class="btn ghost" href="${I.dm}" target="_blank" rel="noopener">Message on Instagram</a></div></div>
      <figure class="paper"><img loading="lazy" src="${img('table')}" alt="A round table set under carved mirrors"></figure></div>
      <div class="wrap gatehead"><h3>Stand at the gate</h3><p>Google Street View, live. Drag to look around: the Tattva board hangs over the Napoleon Estate entrance.</p></div>
      <div class="wrap gate"><iframe title="Google Street View at the Napoleon Estate entrance on Dumas Road" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="${SV}"></iframe></div>
      <div class="wrap mapbox"><iframe title="Google map to Tattva" loading="lazy" src="${I.embed}"></iframe></div>
    </section>`;
  }

  /* ---------- MENU ---------- */
  const F = { q: '', veg: false, nonveg: false, sort: '', group: 'food' };
  function menuPage(cat) {
    if (cat) F.group = (T.CATS.find(c => c.id === cat) || {}).group || 'food';
    const tbl = V.table();
    return `<section class="phead menuhead"><div class="wrap"><div><p class="eyebrow">${tbl ? 'You are at table ' + E(tbl) : 'Dine in · pick up · delivery'}</p><h1>The <i>menu</i></h1></div><figure class="clip"><img src="${img('feast')}" alt="Two of Tattva's dishes held over a table"></figure></div></section>
    <div class="mtools"><div class="wrap">
      <div class="seg" role="tablist"><button data-act="group" data-g="food">Food</button><button data-act="group" data-g="drinks">Coffee &amp; drinks</button></div>
      <label class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.5"/></svg><input id="mq" type="search" placeholder="Search mutton, biryani, coffee…" value="${E(F.q)}" aria-label="Search the menu"></label>
      <button class="tog" data-act="veg"><i class="veg v"></i>Veg</button><button class="tog" data-act="nonveg"><i class="veg n"></i>Non-veg</button>
      <select id="msort" aria-label="Sort"><option value="">Menu order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="fav">Guest favourites first</option></select>
    </div><div class="wrap catrail"></div></div>
    <div class="wrap mlayout"><div id="mlist"></div><aside class="side" id="side"></aside></div>`;
  }
  function menuRender() {
    const box = $('#mlist'); if (!box) return;
    let list = V.items(); const term = F.q.trim().toLowerCase();
    if (term) list = list.filter(i => (i.name + ' ' + i.desc + ' ' + i.cat).toLowerCase().includes(term));
    else list = list.filter(i => (T.CATS.find(c => c.id === i.cat) || {}).group === F.group);
    if (F.veg) list = list.filter(i => i.veg !== 0);
    if (F.nonveg) list = list.filter(i => i.veg !== 1);
    const cats = T.CATS.filter(c => list.some(i => i.cat === c.id));
    const sort = l => F.sort === 'low' ? [...l].sort((a, b) => a.price - b.price) : F.sort === 'high' ? [...l].sort((a, b) => b.price - a.price) : F.sort === 'fav' ? [...l].sort((a, b) => b.best - a.best) : l;
    box.innerHTML = cats.length ? cats.map(c => `<section class="mcat" id="c-${c.id}"><h2>${c.label}<small>${list.filter(i => i.cat === c.id).length}</small></h2><div class="dishes">${sort(list.filter(i => i.cat === c.id)).map(card).join('')}</div></section>`).join('') : '<div class="empty"><p>No dish matches that. Try “tikka” or “coffee”.</p></div>';
    $('.catrail').innerHTML = cats.map(c => `<button data-act="jump" data-id="${c.id}">${c.label}</button>`).join('');
    $$('.seg button').forEach(b => b.classList.toggle('on', !term && b.dataset.g === F.group));
    $('[data-act=veg]').classList.toggle('on', F.veg); $('[data-act=nonveg]').classList.toggle('on', F.nonveg);
    $('#msort').value = F.sort; sideRender(); spy();
  }
  function sideRender() { const s = $('#side'); if (!s) return; const c = V.cart(); s.innerHTML = `<h3>Your bag</h3>${c.length ? `<ul>${c.map((l, i) => `<li><span>${l.qty} × ${E((V.item(l.id) || {}).name)}</span><em>${R(V.lineTotal(l))}</em><button data-act="q" data-i="${i}" data-d="${-l.qty}" aria-label="Remove">×</button></li>`).join('')}</ul><div class="sum"><span>Total</span><b>${R(V.total())}</b></div><a class="btn wide" href="#/checkout">Checkout</a>` : '<p class="dim">Add a dish and it waits here.</p>'}<hr><p class="dim sm">Want it at a table instead? <a href="#/reserve">Reserve and pre-order</a>.</p>`; }
  function spy() { const links = $$('.catrail button'); if (!links.length) return; let at = links[0].dataset.id; $$('.mcat').forEach(s => { if (s.getBoundingClientRect().top < 260) at = s.id.slice(2); }); links.forEach(b => { const on = b.dataset.id === at; if (on && !b.classList.contains('on')) { const r = b.parentNode; r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' }); } b.classList.toggle('on', on); }); }

  /* ---------- CHECKOUT & TRACK ---------- */
  function checkout(params) {
    const c = V.cart(), s = V.settings(), tbl = V.table(), u = V.user() || {};
    if (!c.length) return `<section class="phead plain"><div class="wrap"><h1>Your bag is <i>empty</i></h1><a class="btn" href="#/menu">See the menu</a></div></section>`;
    const types = [tbl ? 'Dine-in' : null, s.pickup ? 'Pickup' : null, s.delivery ? 'Delivery' : null, tbl ? null : 'Dine-in'].filter(Boolean);
    const want = types.includes(V.get('type')) ? V.get('type') : types[0];
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">Almost there</p><h1>Check <i>out</i></h1></div></section>
    <div class="wrap two"><form class="panel" data-form="order">
      <fieldset><legend>How will you have it?</legend><div class="chips">${types.map(t => `<label><input type="radio" name="type" value="${t}" ${t === want ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
      <div class="grid2"><label class="field"><span>Name</span><input name="name" required value="${E(u.name || '')}" autocomplete="name"></label><label class="field"><span>Mobile</span><input name="phone" required inputmode="tel" pattern="[0-9 +]{10,15}" value="${E(u.phone || '')}" autocomplete="tel"></label></div>
      <label class="field when-dine"><span>Table number</span><select name="table">${T.TABLES.map(t => `<option ${t.id === tbl ? 'selected' : ''}>${t.id}</option>`).join('')}</select></label>
      <label class="field when-pick"><span>Pickup time</span><select name="when"><option>As soon as possible (about ${s.prep} min)</option>${V.slotTimes().filter(m => m > new Date().getHours() * 60 + new Date().getMinutes() + s.prep).slice(0, 12).map(m => `<option>Today ${V.clock(m)}</option>`).join('')}</select></label>
      <label class="field when-del"><span>Delivery address</span><textarea name="addr" rows="2" placeholder="Flat, building, area, Surat"></textarea></label>
      <label class="field"><span>Anything else?</span><input name="note" maxlength="140"></label>
      <fieldset><legend>Payment</legend><div class="chips">${['UPI', 'Card', 'Pay at counter / on delivery'].map((p, i) => `<label><input type="radio" name="pay" value="${p}" ${i ? '' : 'checked'}><span>${p}</span></label>`).join('')}</div><p class="dim sm">Design preview: nothing is charged.</p></fieldset>
      <button class="btn wide" ${s.accepting ? '' : 'disabled'}>${s.accepting ? 'Place order · ' + R(V.total()) : 'Online ordering is paused'}</button>
    </form>
    <aside class="panel summary"><h3>Your order</h3><ul class="lines">${c.map(l => { const it = V.item(l.id); return it ? `<li><div><b>${l.qty} × ${E(it.name)}</b><small>${[l.choice, ...(l.addons || []).map(a => '+ ' + (V.item(a) || {}).name), l.note].filter(Boolean).map(E).join(' · ')}</small></div><em>${R(V.lineTotal(l))}</em></li>` : ''; }).join('')}</ul><div class="sum"><span>Food total</span><b>${R(V.total())}</b></div><button class="link" data-act="bag">Edit bag</button></aside></div>`;
  }
  const STEPTEXT = { New: 'Sent to the kitchen', Preparing: 'On the fire', Ready: 'Ready', Served: 'Served. Enjoy.', Collected: 'Collected', 'Out for delivery': 'On the way', Delivered: 'Delivered', Cancelled: 'Cancelled' };
  function track(id) {
    const o = V.orders().find(x => x.id === id);
    if (!o) return `<section class="phead plain"><div class="wrap"><h1>Order not <i>found</i></h1><a class="btn" href="#/mine">My orders</a></div></section>`;
    const flow = V.FLOW[o.type], at = flow.indexOf(o.status);
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">${E(o.id)} · ${E(o.type)}${o.table ? ' · table ' + E(o.table) : ''}</p><h1>${o.status === 'Cancelled' ? 'This order was <i>cancelled</i>' : at === flow.length - 1 ? 'Enjoy. <i>Theher jao.</i>' : at === 2 ? 'It is <i>ready</i>' : at === 1 ? 'On the <i>fire</i>' : 'Order <i>received</i>'}</h1></div></section>
    <div class="wrap two"><div class="panel"><ol class="steps">${flow.map((s, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><i></i><div><b>${s}</b><small>${STEPTEXT[s]}</small></div></li>`).join('')}</ol><p class="dim sm">This page moves by itself when the owner panel updates the order. <a href="admin/#orders" target="_blank">Open the owner panel</a> in another tab and press the button on this order.</p></div>
    <aside class="panel summary"><h3>${E(o.name)}</h3><ul class="lines">${o.lines.map(l => `<li><div><b>${l.qty} × ${E(l.name)}</b></div><em>${R(l.each * l.qty)}</em></li>`).join('')}</ul><div class="sum"><span>Total · ${E(o.pay || '')}</span><b>${R(o.total)}</b></div><p class="dim sm">Design preview: nothing was charged and the restaurant was not contacted.</p></aside></div>`;
  }

  /* ---------- RESERVE ---------- */
  const RS = { party: 2, date: '', time: 1200, zone: '', table: '', occasion: '' };
  function floor() {
    const taken = V.takenTables(RS.date, RS.time);
    const labels = [['courtyard', 40, 28, 'Courtyard'], ['jharokha', 252, 28, 'Jharokha'], ['murals', 390, 28, 'Mural room'], ['hall', 368, 138, 'Glass-wall hall'], ['hall', 516, 28, 'Hall'], ['view', 48, 246, 'The view'], ['private', 455, 246, 'Private room']];
    return `<svg class="floor" viewBox="0 0 620 340" role="group" aria-label="Table plan (sample)">
      <g class="zones"><rect x="30" y="14" width="190" height="196" rx="14"/><rect x="238" y="14" width="96" height="196" rx="14"/><rect x="368" y="14" width="124" height="104" rx="14"/><rect x="504" y="14" width="92" height="104" rx="14"/><rect x="368" y="124" width="228" height="86" rx="14"/><rect x="30" y="232" width="360" height="90" rx="14"/><rect x="440" y="232" width="156" height="90" rx="14"/></g>
      ${labels.map(l => `<text class="zl ${RS.zone === l[0] ? 'on' : ''}" x="${l[1]}" y="${l[2]}">${l[3]}</text>`).join('')}
      ${T.TABLES.map(t => { const busy = taken.has(t.id), small = t.seats < RS.party; const cls = busy ? 'busy' : small ? 'small' : RS.table === t.id ? 'sel' : RS.zone && RS.zone !== t.zone ? 'faded' : 'free'; const w = t.seats >= 8 ? 90 : t.seats >= 6 ? 62 : t.seats >= 4 ? 46 : 36; return `<g class="tbl ${cls}" ${busy || small ? 'aria-disabled="true"' : `data-act="tbl" data-id="${t.id}" tabindex="0" role="button" aria-label="Table ${t.id}, ${t.seats} seats"`} transform="translate(${t.x} ${t.y})">${Array.from({ length: t.seats }, (_, i) => { const half = Math.ceil(t.seats / 2), top = i < half, n = top ? half : t.seats - half, k = top ? i : i - half; return `<circle class="seat" cx="${-w / 2 + w / (n * 2) + k * w / n}" cy="${top ? -25 : 25}" r="6"/>`; }).join('')}<rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="${t.seats <= 2 ? 16 : 8}"/><text y="4">${t.id}</text></g>`; }).join('')}
    </svg>`;
  }
  function reservePage(params) {
    RS.date = params.get('date') || RS.date || defDate(); RS.party = +(params.get('party') || RS.party); RS.time = +(params.get('time') || RS.time); RS.zone = params.get('zone') || ''; RS.table = '';
    const u = V.user() || {};
    return `<section class="phead split"><div class="wrap"><div><p class="eyebrow">Reservations</p><h1>The seat <i>everyone asks for</i></h1><p class="lead">Pick the room, pick the table, and add dishes ahead if you like.</p></div><figure class="clip"><img src="${img('view')}" alt="Bar-height seats facing the trees"></figure></div></section>
    <div class="wrap two wide"><form class="panel" data-form="reserve" id="resform">
      <h3><span>1</span>When</h3>
      <div class="grid3"><label class="field"><span>Guests</span><select name="party">${partyOpts(RS.party)}</select></label><label class="field"><span>Date</span><select name="date">${dateOpts(RS.date)}</select></label><label class="field"><span>Time</span><select name="time">${timeOpts(RS.time)}</select></label></div>
      <div id="slots"></div>
      <h3><span>2</span>Where</h3><div class="chips zones-pick"><button type="button" data-act="zone" data-id="">Any table</button>${T.ZONES.map(z => `<button type="button" data-act="zone" data-id="${z.id}">${z.name}</button>`).join('')}</div>
      <div id="floorbox"></div>
      <h3><span>3</span>Who</h3>
      <div class="chips"><label><input type="radio" name="occasion" value="" checked><span>Just dinner</span></label>${['Birthday', 'Anniversary', 'Date night', 'Family', 'Business'].map(o => `<label><input type="radio" name="occasion" value="${o}" ${params.get('occasion') === o ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div>
      <div class="grid2"><label class="field"><span>Name</span><input name="name" required value="${E(u.name || '')}" autocomplete="name"></label><label class="field"><span>Mobile</span><input name="phone" required inputmode="tel" pattern="[0-9 +]{10,15}" value="${E(u.phone || '')}" autocomplete="tel"></label></div>
      <label class="field"><span>Requests</span><input name="note" maxlength="140" placeholder="High chair, window side, allergies…"></label>
      ${V.count() ? `<label class="row"><input type="checkbox" name="preorder" checked><span>Pre-order the ${V.count()} item${V.count() > 1 ? 's' : ''} in my bag</span><em>${R(V.total())}</em></label>` : '<p class="dim sm">Tip: add dishes to your bag first and they can be pre-ordered with the table.</p>'}
      <button class="btn wide" id="resgo">Request this table</button>
      <p class="dim sm">Design preview. Table plan and seat counts are samples; Tattva confirms every booking.</p>
    </form>
    <aside><div class="panel zcard" id="zcard"></div>
      <div class="panel"><h3>Fully booked tonight?</h3><p class="dim">Join the waitlist and the desk sees you at once.</p><form data-form="wait" class="mini"><input name="name" placeholder="Name" required><input name="phone" placeholder="Mobile" required pattern="[0-9 +]{10,15}"><select name="party">${partyOpts(2)}</select><button class="btn ghost">Join waitlist</button></form></div>
      <div class="panel"><h3>Bigger than a table?</h3><p class="dim">For 10 and above, the private room or a full celebration:</p><a class="link" href="#/occasions">Plan an occasion ${arrow}</a><a class="link" href="tel:${I.tel}">Call ${I.phone}</a><a class="link" href="${I.swiggy}" target="_blank" rel="noopener">Also on Swiggy Dineout ${arrow}</a></div>
    </aside></div>`;
  }
  function reserveRender() {
    const sl = $('#slots'); if (!sl) return;
    const around = V.slotTimes().filter(m => Math.abs(m - RS.time) <= 90);
    sl.innerHTML = `<div class="slots">${around.map(m => { const st = V.slotState(RS.date, m, RS.party); return `<button type="button" data-act="slot" data-t="${m}" class="${st} ${m === RS.time ? 'on' : ''}" ${['past', 'full', 'closed'].includes(st) ? 'disabled' : ''}>${V.clock(m)}<small>${{ free: 'Available', few: 'Few left', full: 'Full', past: 'Passed', closed: 'Closed', ask: 'On request' }[st]}</small></button>`; }).join('')}</div>`;
    if (RS.table && (V.takenTables(RS.date, RS.time).has(RS.table) || (T.TABLES.find(t => t.id === RS.table) || {}).seats < RS.party)) RS.table = '';
    $('#floorbox').innerHTML = floor() + `<p class="legend"><span class="free">Free</span><span class="sel">Yours</span><span class="busy">Booked</span>${RS.party > 8 ? '<b>For more than 8, the team will join tables for you.</b>' : ''}</p>`;
    $$('.zones-pick button').forEach(b => b.classList.toggle('on', b.dataset.id === RS.zone));
    const z = T.ZONES.find(z => z.id === (RS.table ? T.TABLES.find(t => t.id === RS.table).zone : RS.zone)) || T.ZONES[0];
    $('#zcard').innerHTML = `<div class="clip"><img src="${img(z.photo, 1)}" alt="${E(z.name)}"></div><h3>${z.name}</h3><p class="dim">${z.blurb}</p><ul class="kv"><li><span>When</span><b>${V.niceDate(RS.date)} · ${V.clock(RS.time)}</b></li><li><span>Guests</span><b>${RS.party}</b></li><li><span>Table</span><b>${RS.table || 'Best available'}</b></li></ul>`;
    const st = V.slotState(RS.date, RS.time, RS.party), go = $('#resgo'); go.disabled = ['past', 'full', 'closed'].includes(st); go.textContent = st === 'past' ? 'That time has passed' : st === 'full' ? 'Full at this time' : st === 'closed' ? 'Closed that day' : 'Request this table';
  }
  function qrArt(seed) { let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; let s = ''; for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) { h = (h * 1103515245 + 12345) >>> 0; const corner = (x < 4 && y < 4) || (x > 8 && y < 4) || (x < 4 && y > 8); if (!corner && (h >> 16) & 1) s += `<rect x="${x}" y="${y}" width="1" height="1"/>`; } [[0, 0], [10, 0], [0, 10]].forEach(([x, y]) => s += `<path d="M${x} ${y}h3v3h-3zM${x + .7} ${y + .7}v1.6h1.6v-1.6z" fill-rule="evenodd"/>`); return `<svg class="qr" viewBox="-.5 -.5 14 14" aria-hidden="true">${s}</svg>`; }
  function ics(r) { const d = r.date.replace(/-/g, ''), t = m => String(Math.floor(m / 60)).padStart(2, '0') + String(m % 60).padStart(2, '0') + '00'; return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'UID:' + r.id, 'DTSTART:' + d + 'T' + t(r.time), 'DTEND:' + d + 'T' + t(Math.min(r.time + 90, 1439)), 'SUMMARY:Table at Tattva', 'LOCATION:' + I.address.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')); }
  function ticket(id) {
    const r = V.reservations().find(x => x.id === id); if (!r) return mine();
    const z = T.ZONES.find(z => z.id === (T.TABLES.find(t => t.id === r.table) || {}).zone);
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">${r.status === 'Requested' ? 'Request sent' : 'Booking ' + r.status.toLowerCase()}</p><h1>${r.status === 'Confirmed' ? 'Your table is <i>waiting</i>' : r.status === 'Cancelled' ? 'Booking <i>cancelled</i>' : 'We have your <i>request</i>'}</h1></div></section>
    <div class="wrap"><div class="ticket" data-tilt><div class="tmain"><span class="dev">तत्त्व</span><ul class="kv"><li><span>Name</span><b>${E(r.name)}</b></li><li><span>Date</span><b>${V.niceDate(r.date)}</b></li><li><span>Time</span><b>${V.clock(r.time)}</b></li><li><span>Guests</span><b>${r.party}</b></li><li><span>Table</span><b>${r.table || 'To be set'}${z ? ' · ' + z.name : ''}</b></li>${r.occasion ? `<li><span>Occasion</span><b>${E(r.occasion)}</b></li>` : ''}${r.preorder ? `<li><span>Pre-order</span><b>${R(r.preorder)}</b></li>` : ''}</ul></div><div class="stub">${qrArt(r.id)}<b>${r.id}</b><em class="status ${r.status.toLowerCase()}">${r.status}</em></div></div>
    <div class="cta center"><a class="btn" download="tattva-table.ics" href="${ics(r)}">Add to calendar</a><a class="btn ghost" href="${I.maps}" target="_blank" rel="noopener">Directions</a>${['Cancelled', 'Completed'].includes(r.status) ? '' : `<button class="btn ghost" data-act="cancelres" data-id="${r.id}">Cancel booking</button>`}</div>
    <p class="dim sm center">Design preview: the restaurant was not contacted. Confirm it from the <a href="admin/#reservations" target="_blank">owner panel</a> and watch this ticket change.</p></div>`;
  }

  /* ---------- OCCASIONS ---------- */
  const OC = { occasion: 'birthday', date: '', time: 1200, guests: 8, zone: 'private', extras: [] };
  function occasionsPage(params) {
    if (params.get('o')) OC.occasion = params.get('o'); OC.date = OC.date || V.addDays(5);
    const u = V.user() || {};
    return `<section class="phead split night"><canvas class="petals" aria-hidden="true"></canvas><div class="wrap"><div><p class="eyebrow">Celebrations at Tattva</p><h1>Make it <i>a mehfil</i></h1><p class="lead">Tell us the evening you have in mind. Watch your invitation take shape, send it, and Tattva comes back with the quote.</p></div><figure class="clip"><img src="${img('private')}" alt="Private dining room with carved chairs"></figure></div></section>
    <div class="wrap packs">${T.PACKAGES.map(p => `<article class="pack ${p.hero ? 'hero-pack' : ''}" data-tilt><p class="eyebrow">Sample package · ${p.for}</p><h3>${p.name}</h3><ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul><b>Price on request</b><button class="btn ${p.hero ? '' : 'ghost'}" data-act="pack" data-id="${p.id}">Start with ${p.name}</button></article>`).join('')}</div>
    <div class="wrap two wide" id="builder"><form class="panel" data-form="event">
      <h3><span>1</span>The occasion</h3><div class="occpick">${T.OCCASIONS.map(o => `<label><input type="radio" name="occasion" value="${o.id}" ${o.id === OC.occasion ? 'checked' : ''}><span><img loading="lazy" src="${img(o.photo, 1)}" alt="">${o.name}</span></label>`).join('')}</div>
      <h3><span>2</span>The evening</h3><div class="grid3"><label class="field"><span>Date</span><input type="date" name="date" required min="${V.today()}" value="${OC.date}"></label><label class="field"><span>Time</span><select name="time">${timeOpts(OC.time)}</select></label><label class="field"><span>Guests: <b id="gn">${OC.guests}</b></span><input type="range" name="guests" min="2" max="60" value="${OC.guests}"></label></div>
      <h3><span>3</span>The space</h3><div class="chips">${T.ZONES.concat({ id: 'whole', name: 'A whole floor (ask)' }).map(z => `<label><input type="radio" name="zone" value="${z.id}" ${z.id === OC.zone ? 'checked' : ''}><span>${z.name}</span></label>`).join('')}</div>
      <h3><span>4</span>The extras</h3><div class="extras">${T.EXTRAS.map(x => `<label><input type="checkbox" name="extra" value="${x[0]}" ${OC.extras.includes(x[0]) ? 'checked' : ''}><span>${x[1]}<small>on request</small></span></label>`).join('')}</div>
      <h3><span>5</span>You</h3><div class="grid2"><label class="field"><span>Name</span><input name="name" required value="${E(u.name || '')}"></label><label class="field"><span>Mobile</span><input name="phone" required inputmode="tel" pattern="[0-9 +]{10,15}" value="${E(u.phone || '')}"></label></div>
      <label class="field"><span>Name on the invitation (optional)</span><input name="forwho" maxlength="30" placeholder="Foram turns 25"></label>
      <label class="field"><span>Tell us more</span><textarea name="note" rows="2" maxlength="240" placeholder="Colour theme, surprise timing, food preferences…"></textarea></label>
      <button class="btn wide">Send my request</button><p class="dim sm">No payment now. Availability, extras and price are confirmed by Tattva.</p>
    </form><aside><div class="invite" id="invite" data-tilt></div></aside></div>`;
  }
  function inviteRender() {
    const box = $('#invite'); if (!box) return; const f = $('[data-form=event]'), d = new FormData(f);
    const o = T.OCCASIONS.find(x => x.id === d.get('occasion')), z = T.ZONES.find(x => x.id === d.get('zone'));
    OC.occasion = o.id; OC.zone = d.get('zone'); OC.guests = +d.get('guests'); OC.date = d.get('date'); OC.time = +d.get('time'); OC.extras = d.getAll('extra');
    $('#gn').textContent = OC.guests;
    box.innerHTML = `<div class="inv-photo clip"><img src="${img(z ? z.photo : o.photo, 1)}" alt=""></div><span class="dev">तत्त्व की महफ़िल</span><h3>${E(d.get('forwho') || o.name)}</h3><p>${OC.date ? V.niceDate(OC.date) : 'Pick a date'} · ${V.clock(OC.time)}</p><p>${OC.guests} guests · ${z ? z.name : 'A whole floor'}</p><div class="tags">${OC.extras.map(x => `<i>${(T.EXTRAS.find(e => e[0] === x) || [])[1]}</i>`).join('') || '<i>Add extras</i>'}</div><small>Beside VR Mall, Vesu</small>`;
  }
  function eventDone(id) {
    const e = V.events().find(x => x.id === id); if (!e) return mine();
    const o = T.OCCASIONS.find(x => x.id === e.occasion) || {};
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">${e.id} · ${e.status}</p><h1>${e.status === 'Quoted' ? 'Your quote is <i>ready</i>' : e.status === 'Confirmed' ? 'It is <i>on</i>' : e.status === 'Declined' ? 'Sorry, <i>not this date</i>' : 'Request <i>received</i>'}</h1></div></section>
    <div class="wrap two"><div class="panel"><ol class="steps">${V.EV_FLOW.map((s, i) => { const at = V.EV_FLOW.indexOf(e.status); return `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><i></i><div><b>${s}</b><small>${['We have your plan', 'Price shared with you', 'Date locked', 'Memories made'][i]}</small></div></li>`; }).join('')}</ol></div>
    <aside class="panel summary"><h3>${E(e.forwho || o.name || 'Celebration')}</h3><ul class="kv"><li><span>Date</span><b>${V.niceDate(e.date)} · ${V.clock(e.time)}</b></li><li><span>Guests</span><b>${e.guests}</b></li><li><span>Space</span><b>${(T.ZONES.find(z => z.id === e.zone) || {}).name || 'Whole floor'}</b></li><li><span>Extras</span><b>${(e.extras || []).map(x => (T.EXTRAS.find(k => k[0] === x) || [])[1]).join(', ') || 'None'}</b></li>${e.quote ? `<li><span>Quote</span><b>${R(e.quote)}</b></li>` : ''}</ul><p class="dim sm">Design preview. Send a quote from the <a href="admin/#occasions" target="_blank">owner panel</a> and it appears here.</p></aside></div>`;
  }

  /* ---------- GIFTS & CIRCLE ---------- */
  function giftFace(design, amount, to) { return `<div class="gface ${design}"><span class="dev">तत्त्व</span><b>${R(amount)}</b><p>For ${E(to || '…')}</p><small>Bas theher jao · Gift card</small></div>`; }
  function giftsPage(params) {
    const visits = V.orders().filter(o => V.mine().includes(o.id)).length;
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">Proposed for Tattva</p><h1>Gifts &amp; <i>the circle</i></h1></div></section>
    <div class="wrap two"><form class="panel" data-form="gift">
      <fieldset><legend>Design</legend><div class="chips">${[['terracotta', 'Terracotta'], ['night', 'Night sky'], ['ivory', 'Ivory']].map((d, i) => `<label><input type="radio" name="design" value="${d[0]}" ${i ? '' : 'checked'}><span>${d[1]}</span></label>`).join('')}</div></fieldset>
      <fieldset><legend>Amount</legend><div class="chips">${[1000, 2000, 3000, 5000].map(a => `<label><input type="radio" name="amount" value="${a}" ${a === 2000 ? 'checked' : ''}><span>${R(a)}</span></label>`).join('')}</div></fieldset>
      <div class="grid2"><label class="field"><span>For</span><input name="to" required maxlength="24"></label><label class="field"><span>From</span><input name="from" required maxlength="24"></label></div>
      <label class="field"><span>Message</span><textarea name="msg" rows="2" maxlength="120"></textarea></label>
      <button class="btn wide">Create gift card</button><p class="dim sm">Design preview: nothing is charged; the card activates when marked paid in the owner panel.</p>
    </form><aside><div class="gcard3d big" data-tilt id="gprev">${giftFace('terracotta', 2000, '')}</div></aside></div>
    <section class="circle" id="circle"><div class="wrap"><p class="eyebrow">Tattva circle · proposed</p><h2>Every visit <i>leaves a mark</i></h2><div class="stamps">${Array.from({ length: 8 }, (_, i) => `<i class="${i < Math.min(8, visits) ? 'on' : ''}">${i === 3 ? 'Coffee' : i === 7 ? 'Dessert' : 'त'}</i>`).join('')}</div><p class="dim">A proposed card: a coffee on the 4th order, a dessert on the 8th. Your online orders on this device fill it.</p></div></section>`;
  }
  function giftDone(code) { const g = V.gifts().find(x => x.code === code); if (!g) return giftsPage(new URLSearchParams()); return `<section class="phead plain"><div class="wrap"><p class="eyebrow">${E(g.status)}</p><h1>Your card is <i>made</i></h1></div></section><div class="wrap centered"><div class="gcard3d big" data-tilt>${giftFace(g.design, g.amount, g.to)}</div><p class="code">${g.code}</p><p>“${E(g.msg || 'With love')}” — ${E(g.from)}</p><div class="cta center"><button class="btn" data-act="copy" data-t="Tattva gift card ${g.code} · ${R(g.amount)} for ${E(g.to)}">Copy to share</button><a class="btn ghost" href="#/">Home</a></div></div>`; }

  /* ---------- MINE & VISIT ---------- */
  function mine() {
    const m = V.mine();
    const os = V.orders().filter(x => m.includes(x.id)), rs = V.reservations().filter(x => m.includes(x.id)), es = V.events().filter(x => m.includes(x.id)), gs = V.gifts().filter(x => m.includes(x.code));
    const row = (href, a, b, s) => `<a class="mrow" href="${href}"><div><b>${a}</b><small>${b}</small></div><em class="status ${s.toLowerCase().replace(/ /g, '-')}">${s}</em></a>`;
    const block = (t, rows, cta, href) => `<div class="panel"><h3>${t}</h3>${rows || `<p class="dim">Nothing yet.</p><a class="link" href="${href}">${cta} ${arrow}</a>`}</div>`;
    return `<section class="phead plain"><div class="wrap"><p class="eyebrow">On this device</p><h1>My <i>Tattva</i></h1></div></section><div class="wrap minegrid">
      ${block('Orders', os.map(o => row('#/track/' + o.id, o.id + ' · ' + R(o.total), o.type + ' · ' + V.ago(o.at), o.status)).join(''), 'Order something', '#/menu')}
      ${block('Tables', rs.map(r => row('#/ticket/' + r.id, V.niceDate(r.date) + ' · ' + V.clock(r.time), r.party + ' guests · ' + r.id, r.status)).join(''), 'Book a table', '#/reserve')}
      ${block('Occasions', es.map(e => row('#/event/' + e.id, (T.OCCASIONS.find(o => o.id === e.occasion) || {}).name + ' · ' + V.niceDate(e.date), e.guests + ' guests · ' + e.id, e.status)).join(''), 'Plan one', '#/occasions')}
      ${block('Gift cards', gs.map(g => row('#/gift/' + g.code, R(g.amount) + ' for ' + E(g.to), g.code, g.status)).join(''), 'Send one', '#/gifts')}
    </div>`;
  }
  function visitPage() { return `<section class="phead split"><div class="wrap"><div><p class="eyebrow">Visit</p><h1>A new <i>Jodhpuri</i> house in Surat</h1><p class="lead">Look for the terracotta front beside VR Mall.</p></div><figure class="clip"><img src="${img('mehfil')}" alt="Tattva's terracotta facade with a vintage car"></figure></div></section>${visitSection()}
    <section class="faq"><div class="wrap"><h2>Good to <i>know</i></h2>${[['Do you serve both veg and non-veg?', 'Yes. The menu has chicken, mutton, fish, prawns and a full vegetarian side. During some festivals the house has run pure-veg menus; ask before you come.'], ['Can I book a private room?', 'There is a private dining room in the photos. Send an occasion request and the team confirms capacity and price (to confirm).'], ['Is there parking?', 'To be confirmed by Tattva.'], ['Can I bring a cake?', 'To be confirmed by Tattva. You can also ask for one in the occasion builder.'], ['Do you deliver?', 'Google lists dine-in and no-contact delivery. Delivery area and charges are to be confirmed.']].map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>`; }

  /* ---------- effects ---------- */
  function petals(cv) {
    if (reduce) return; const x = cv.getContext('2d'); let W, H, run = false, raf = 0;
    const P = Array.from({ length: innerWidth < 700 ? 14 : 30 }, () => ({ x: Math.random(), y: Math.random(), z: .4 + Math.random() * .9, a: Math.random() * 7, s: Math.random() * 7 }));
    const size = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; };
    function f(t) { if (!run) return; x.clearRect(0, 0, W, H); P.forEach(p => { p.y += .00055 * p.z; p.a += .012 * p.z; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); } const px = p.x * W + Math.sin(t / 1400 + p.s) * 26 * p.z, py = p.y * H, r = 7 * p.z; x.save(); x.translate(px, py); x.rotate(p.a); x.scale(1, .3 + Math.abs(Math.sin(p.a * .9 + p.s)) * .7); x.fillStyle = p.s > 4.6 ? 'rgba(224,164,72,.75)' : 'rgba(150,28,44,.72)'; x.beginPath(); x.moveTo(0, -r); x.quadraticCurveTo(r * 1.1, -r * .2, 0, r); x.quadraticCurveTo(-r * 1.1, -r * .2, 0, -r); x.fill(); x.restore(); }); raf = requestAnimationFrame(f); }
    const io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !run) { run = true; size(); raf = requestAnimationFrame(f); } if (!v) { run = false; cancelAnimationFrame(raf); } }); io.observe(cv);
    addEventListener('resize', size); cleanups.push(() => { run = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size); });
  }
  function tilt() {
    if (reduce || !matchMedia('(pointer:fine)').matches) return;
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); el.style.setProperty('--mx', (x + .5) * 100 + '%'); el.style.setProperty('--my', (y + .5) * 100 + '%'); });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }
  function elements() {
    const sec = $('.elements'); if (!sec) return;
    const ring = $('.ring', sec), cards = $$('.elc', sec), navs = $$('.el-nav button', sec), n = cards.length;
    let raf = 0, cur = 0, tgt = 0;
    const flat = () => reduce || innerWidth < 861;
    function read() { const r = sec.getBoundingClientRect(), run = r.height - innerHeight; tgt = Math.min(1, Math.max(0, -r.top / run)) * (n - 1); if (!raf) raf = requestAnimationFrame(step); }
    function step() { raf = 0; cur += (tgt - cur) * .12; if (Math.abs(tgt - cur) > .002) raf = requestAnimationFrame(step); else cur = tgt;
      if (flat()) { ring.style.transform = ''; cards.forEach(c => { c.style.opacity = ''; c.style.pointerEvents = ''; c.classList.add('front'); }); return; }
      ring.style.transform = `translateZ(calc(var(--rad) * -1)) rotateY(${-cur * 360 / n}deg)`;
      cards.forEach((c, i) => { let d = Math.abs(i - cur); d = Math.min(d, n - d); c.style.opacity = Math.max(.12, 1 - d * .55); c.classList.toggle('front', d < .5); c.style.pointerEvents = d < .5 ? 'auto' : 'none'; });
      navs.forEach((b, i) => b.classList.toggle('on', Math.round(cur) === i)); }
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read(); step();
    sec.go = i => { const run = sec.offsetHeight - innerHeight; scrollTo({ top: sec.offsetTop + run * i / (n - 1), behavior: 'smooth' }); };
    cleanups.push(() => { removeEventListener('scroll', read); removeEventListener('resize', read); cancelAnimationFrame(raf); });
  }
  function reveal() {
    const els = $$('.head, .phead .wrap > div, .bento a, .waygrid a, .pack, .roomgrid, .appband, .chead > *, .bhead > *, .slow .card, .vtop > *');
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); } });
    cleanups.push(() => io.disconnect());
  }

  function strip() {
    const sec = $('.strip'); if (!sec) return; const tr = $('.track', sec); let raf = 0;
    const flat = () => reduce || innerWidth < 861;
    function paint() { raf = 0; if (flat()) { sec.style.height = ''; tr.style.transform = ''; return; } const over = Math.max(0, tr.scrollWidth - innerWidth); sec.style.height = innerHeight + over + 'px'; const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / (over || 1))); tr.style.transform = `translate3d(${-p * over}px,0,0)`; }
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); }; addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); paint(); const t = setTimeout(paint, 900);
    cleanups.push(() => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); clearTimeout(t); });
  }
  function board() {
    const sec = $('.board'); if (!sec) return; const peek = $('.peek', sec);
    if (matchMedia('(pointer:fine)').matches) {
      sec.addEventListener('pointermove', e => { const li = e.target.closest('li[data-pic]'); const src = li && li.dataset.pic; if (!src) return peek.classList.remove('on'); if (peek.getAttribute('src') !== src) peek.src = src; const r = sec.getBoundingClientRect(); peek.style.translate = `${Math.min(r.width - 230, e.clientX - r.left + 28)}px ${e.clientY - r.top - 130}px`; peek.classList.add('on'); });
      sec.addEventListener('pointerleave', () => peek.classList.remove('on'));
    }
    if (reduce) return; const par = $$('[data-par]'); let raf = 0;
    const paint = () => { raf = 0; par.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -150 || r.top > innerHeight + 150) return; const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; el.style.translate = `0 ${(k * +el.dataset.par).toFixed(1)}px`; }); };
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); }; addEventListener('scroll', on, { passive: true }); paint(); cleanups.push(() => { removeEventListener('scroll', on); cancelAnimationFrame(raf); });
  }

  /* ---------- router ---------- */
  function route(keep) {
    const h = location.hash.slice(1) || '/'; const [path, query] = h.split('?'); const parts = path.split('/').filter(Boolean); const params = new URLSearchParams(query || '');
    if (params.get('table')) { V.setTable(params.get('table')); V.set('type', 'Dine-in'); } if (params.get('type')) { V.set('type', params.get('type')); V.setTable(''); }
    cleanups.forEach(f => f()); cleanups = [];
    const y = scrollY, p = parts[0] || '';
    const html = p === 'menu' ? menuPage(parts[1]) : p === 'coffee' ? labSection(true) + pourSection() + coffeeExtra() : p === 'checkout' ? checkout(params) : p === 'track' ? track(parts[1]) : p === 'reserve' ? reservePage(params) : p === 'ticket' ? ticket(parts[1]) : p === 'occasions' ? occasionsPage(params) : p === 'event' ? eventDone(parts[1]) : p === 'gifts' ? giftsPage(params) : p === 'gift' ? giftDone(parts[1]) : p === 'mine' ? mine() : p === 'visit' ? visitPage() : home();
    main.innerHTML = html; main.dataset.page = p || 'home'; document.body.dataset.page = p || 'home';
    chrome(); if (!keep) closeLayer();
    if (p === '') { cleanups.push(window.Reel.mount($('.reel'))); elements(); strip(); board(); }
    if (p === 'coffee') cleanups.push(window.Pour.mount($('.pour')));
    if (p === '' || p === 'coffee') labInit();
    if (p === 'menu') { menuRender(); const sp = () => spy(); addEventListener('scroll', sp, { passive: true }); cleanups.push(() => removeEventListener('scroll', sp)); }
    if (p === 'reserve') reserveRender();
    if (p === 'occasions') inviteRender();
    if (p === 'checkout') checkoutType();
    $$('canvas.petals').forEach(petals); tilt(); if (!keep) reveal();
    if (keep) scrollTo(0, y);
    else if (p === 'menu' && parts[1]) requestAnimationFrame(() => { const t = $('#c-' + parts[1]); t && scrollTo({ top: t.getBoundingClientRect().top + scrollY - 210, behavior: 'instant' }); });
    else if (p === 'gifts' && params.get('circle')) requestAnimationFrame(() => $('#circle').scrollIntoView());
    else scrollTo({ top: 0, behavior: 'instant' });
    document.title = (p ? ({ menu: 'Menu & order', coffee: 'Coffee', reserve: 'Reserve a table', occasions: 'Occasions', gifts: 'Gifts', visit: 'Visit', checkout: 'Checkout', mine: 'My Tattva' }[p] || 'Tattva') + ' · ' : '') + 'Tattva · The Modern Indian Bistro';
  }
  function pourSection() {
    const cold = V.item('classic-cold-coffee');
    return `<section class="pour" aria-label="How a Tattva cold coffee comes together"><div class="pour-stage"><div class="pour-frame">${archLine()}<div class="clip"><img class="poster" src="img/pour-poster.webp" alt="A ribbed glass of layered cold coffee on a brass tray (3D render)"><canvas></canvas></div></div>
      <div class="beats"><div data-beat="0"><h2>First, the ice.</h2><p>Scroll slowly. Every frame here was built and lit in 3D for Tattva.</p></div><div data-beat="0.22"><h2>Then the dark.</h2><p>Coffee goes in first, over cracking ice.</p></div><div data-beat="0.52"><h2>Milk, in a thin line.</h2><p>It sinks, turns and climbs back up the glass.</p></div><div data-beat="0.8"><h2>Now, theher jao.</h2><p>${E(cold.name)} · ${R(cold.price)}</p><div class="cta"><button class="btn" data-act="quick" data-id="classic-cold-coffee">Add to bag</button></div></div></div><div class="pour-bar" aria-hidden="true"><i></i></div></div></section>`;
  }
  function coffeeExtra() { return `<section class="cgrid"><div class="wrap"><div class="head"><div><p class="eyebrow">Hot, iced and in between</p><h2>The whole <i>shelf</i></h2></div><p class="dim">Pictures of drinks are 3D illustrations made for this concept; serving style may differ.</p></div><div class="shelf">${V.items().filter(i => i.cat === 'coffee' || i.id === 'coffee-chocolate-shake').map(it => `<article><button class="clip" data-act="item" data-id="${it.id}"><img loading="lazy" src="${itemImg(it)}" alt="${E(it.name)}"></button><h3>${E(it.name)}</h3><div><b>${R(it.price)}</b><button class="add" data-act="quick" data-id="${it.id}">Add +</button></div></article>`).join('')}</div></div></section>
    <section class="pairs"><div class="wrap"><h2>Something <i>alongside</i></h2><div class="dishes">${['classic-tiramisu', 'avocado-toast', 'chicken-cream-cheese-bagel', 'shahi-tukra'].map(V.item).filter(Boolean).map(card).join('')}</div></div></section>`; }
  function checkoutType() { const f = $('[data-form=order]'); if (!f) return; const t = new FormData(f).get('type'); $('.when-dine', f).hidden = t !== 'Dine-in'; $('.when-pick', f).hidden = t !== 'Pickup'; $('.when-del', f).hidden = t !== 'Delivery'; $('[name=addr]', f).required = t === 'Delivery'; }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    if (e.target.closest('.skip')) { e.preventDefault(); main.tabIndex = -1; main.focus(); return; }
    const el = e.target.closest('[data-act]'); if (!el) { if (e.target.closest('.sheet a, .drawer a')) closeLayer(); return; }
    const a = el.dataset.act, id = el.dataset.id;
    if (a === 'close') closeLayer();
    else if (a === 'bag') openBag();
    else if (a === 'drawer') openLayer(`<h2>तत्त्व</h2><nav>${NAV.concat([['#/mine', 'My orders & bookings'], ['app/', 'Get the app']]).map(n => `<a href="${n[0]}" data-act="close">${n[1]}</a>`).join('')}</nav><a class="btn wide" href="tel:${I.tel}">Call ${I.phone}</a>`, 'drawer navsheet');
    else if (a === 'item') openItem(id);
    else if (a === 'quick') { const it = V.item(id); if (!it || !it.avail) return; if (!V.settings().accepting) return toast('Online ordering is paused just now.'); V.addToCart(id); toast(it.name + ' added', '#/checkout', 'Checkout'); el.classList.add('did'); setTimeout(() => el.classList.remove('did'), 700); }
    else if (a === 'q') { const c = V.cart(), i = +el.dataset.i; V.setQty(i, c[i].qty + +el.dataset.d); }
    else if (a === 'pq') { const s = $('#pqty'); s.textContent = Math.max(1, Math.min(30, +s.textContent + +el.dataset.d)); priceSheet(); }
    else if (a === 'cup') $('.lab').pick(id);
    else if (a === 'board') { boardTab = id; $('#rows').innerHTML = boardRows(); $$('.board .tabs button').forEach(b => { b.classList.toggle('on', b.dataset.id === id); b.setAttribute('aria-selected', b.dataset.id === id); }); }
    else if (a === 'top') scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
    else if (a === 'rail') { const r = $('.rail'); r.scrollBy({ left: +el.dataset.d * r.clientWidth * .7, behavior: 'smooth' }); }
    else if (a === 'el') $('.elements').go(+el.dataset.i);
    else if (a === 'photo') openLayer(`<img src="${el.dataset.src}" alt="Tattva">`, 'photo');
    else if (a === 'group') { F.group = el.dataset.g; F.q = ''; $('#mq').value = ''; menuRender(); const top = $('.mlayout').getBoundingClientRect().top + scrollY - 220; if (scrollY > top) scrollTo({ top, behavior: 'instant' }); }
    else if (a === 'veg') { F.veg = !F.veg; F.nonveg = false; menuRender(); }
    else if (a === 'nonveg') { F.nonveg = !F.nonveg; F.veg = false; menuRender(); }
    else if (a === 'jump') { const t = $('#c-' + id); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 200, behavior: 'smooth' }); }
    else if (a === 'slot') { RS.time = +el.dataset.t; $('#resform [name=time]').value = RS.time; reserveRender(); }
    else if (a === 'zone') { RS.zone = id; RS.table = ''; reserveRender(); }
    else if (a === 'tbl') { RS.table = RS.table === id ? '' : id; RS.zone = T.TABLES.find(t => t.id === id).zone; reserveRender(); }
    else if (a === 'cancelres') { V.setRes(id, { status: 'Cancelled' }); route(true); }
    else if (a === 'pack') { const p = T.PACKAGES.find(x => x.id === id); OC.extras = p.extras.slice(); OC.guests = id === 'diya' ? 2 : id === 'mehfil' ? 10 : 24; OC.zone = id === 'diya' ? 'view' : id === 'mehfil' ? 'private' : 'courtyard'; OC.occasion = id === 'diya' ? 'anniversary' : id === 'mehfil' ? 'birthday' : 'family'; route(true); requestAnimationFrame(() => scrollTo({ top: $('#builder').getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' })); }
    else if (a === 'copy') { (navigator.clipboard ? navigator.clipboard.writeText(el.dataset.t) : Promise.reject()).then(() => toast('Copied'), () => toast('Copy this: ' + el.dataset.t)); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLayer(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g.tbl')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  document.addEventListener('input', e => {
    if (e.target.id === 'mq') { F.q = e.target.value; menuRender(); }
    if (e.target.closest('[data-form=event]')) inviteRender();
    if (e.target.closest('[data-form=gift]')) { const d = new FormData(e.target.closest('form')); $('#gprev').innerHTML = giftFace(d.get('design'), +d.get('amount'), d.get('to')); }
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'msort') { F.sort = e.target.value; menuRender(); }
    if (e.target.closest('[data-form=item]')) priceSheet();
    if (e.target.closest('[data-form=order]') && e.target.name === 'type') checkoutType();
    if (e.target.closest('#resform') && ['party', 'date', 'time'].includes(e.target.name)) { RS[e.target.name] = e.target.name === 'date' ? e.target.value : +e.target.value; reserveRender(); }
    if (e.target.closest('[data-form=event]')) inviteRender();
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault(); const d = new FormData(f), k = f.dataset.form, o = Object.fromEntries(d);
    if (o.name && o.phone) V.saveUser({ name: o.name, phone: o.phone });
    if (k === 'item') { V.addToCart(f.dataset.id, { qty: +$('#pqty').textContent, addons: d.getAll('addon'), note: o.note || '', choice: o.choice || '' }); closeLayer(); toast('Added to your bag', '#/checkout', 'Checkout'); }
    else if (k === 'find') location.hash = '#/reserve?party=' + o.party + '&date=' + o.date + '&time=' + o.time;
    else if (k === 'order') { const rec = V.placeOrder({ type: o.type, name: o.name, phone: o.phone, table: o.type === 'Dine-in' ? o.table : '', when: o.type === 'Pickup' ? o.when : '', addr: o.type === 'Delivery' ? o.addr : '', note: o.note, pay: o.pay, lines: V.cart(), source: 'Website' }); V.remember(rec.id); V.clearCart(); location.hash = '#/track/' + rec.id; }
    else if (k === 'reserve') { if (['past', 'full', 'closed'].includes(V.slotState(RS.date, RS.time, RS.party))) return; const pre = o.preorder ? V.total() : 0; const rec = V.reserve({ party: RS.party, date: RS.date, time: RS.time, zone: RS.zone, table: RS.table, name: o.name, phone: o.phone, occasion: o.occasion, note: o.note, preorder: pre, lines: pre ? V.cart().map(l => ({ qty: l.qty, name: (V.item(l.id) || {}).name })) : [], source: 'Website' }); V.remember(rec.id); if (pre) V.clearCart(); location.hash = '#/ticket/' + rec.id; }
    else if (k === 'wait') { V.joinWait({ name: o.name, phone: o.phone, party: +o.party }); f.innerHTML = '<p>You are on the waitlist. (Preview: see it in the owner panel.)</p>'; }
    else if (k === 'event') { const rec = V.bookEvent({ occasion: o.occasion, date: o.date, time: +o.time, guests: +o.guests, zone: o.zone, extras: d.getAll('extra'), name: o.name, phone: o.phone, forwho: o.forwho, note: o.note, source: 'Website' }); V.remember(rec.id); location.hash = '#/event/' + rec.id; }
    else if (k === 'gift') { const g = V.buyGift({ design: o.design, amount: +o.amount, to: o.to, from: o.from, msg: o.msg }); V.remember(g.code); location.hash = '#/gift/' + g.code; }
  });
  document.addEventListener('pointerover', e => { const li = e.target.closest('.roomlist li'); if (!li) return; $$('.roomlist li, .roomshot img').forEach(x => x.classList.toggle('on', x.dataset.zone === li.dataset.zone)); });
  document.addEventListener('focusin', e => { const li = e.target.closest('.roomlist li'); if (li) $$('.roomlist li, .roomshot img').forEach(x => x.classList.toggle('on', x.dataset.zone === li.dataset.zone)); });

  V.on((k, remote) => {
    if (k === 'cart') { $$('.bagbtn em, .thumbbar em').forEach(x => x.textContent = V.count()); $$('.bagbtn').forEach(b => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }); if (layer.dataset.kind === 'bag') $('.sheet', layer).innerHTML = '<button class="x" data-act="close" aria-label="Close">×</button>' + bagHTML(); sideRender(); if (main.dataset.page === 'checkout' && !V.count() === false && layer.dataset.kind === 'bag') route(true); return; }
    const p = main.dataset.page;
    if (['orders', 'res', 'events', 'gifts'].includes(k) && remote && ['track', 'ticket', 'event', 'gift', 'mine'].includes(p)) { route(true); toast('Updated by Tattva'); }
    if (k === 'res' && remote && p === 'reserve') reserveRender();
    if ((k === 'menu' || k === 'menu_new') && remote) { const rw = $('#rows'); if (rw) rw.innerHTML = boardRows(); if (p === 'menu') menuRender(); else if (p === 'home' || p === 'coffee') { const l = $('.lab .cups .on'); l && $('.lab').pick(l.dataset.id); } }
    if (k === 'settings' && remote) chrome();
  });
  addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 40), { passive: true });
  addEventListener('hashchange', () => route());
  foot(); route();
})();
