/* Tattva app: installable, phone-first, same data as the website and the owner panel. */
(function () {
  const T = window.TATTVA, V = window.TV, I = T.INFO, E = V.esc, R = V.rupee;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const screen = $('#screen'), layer = $('#layer'), q = new URLSearchParams(location.search);
  const img = n => '../img/t/' + n + '.webp', big = n => '../img/' + n + '.webp';
  const pic = it => !it.img ? '' : it.img.startsWith('c-') ? '../img/coffee/' + it.img.slice(2) + '.webp' : img(it.img);
  const veg = v => `<i class="veg ${v === 1 ? 'v' : v === 0 ? 'n' : 'c'}"></i>`;
  const ph = it => pic(it) ? `<img loading="lazy" src="${pic(it)}" alt="">` : '<span class="ph">त</span>';
  const ic = {
    home: '<path d="M4 11 12 4l8 7v9h-5v-5H9v5H4z"/>', menu: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 2-3 5-3 8h3v10"/>',
    res: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', ord: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    me: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>', qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 20h2M18 18h2v2"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>', pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    call: '<path d="M6 3h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 12.500l5 1.500v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z"/>', gift: '<path d="M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9S8 9 8 6.500 11 4 12 9zm0 0s4 0 4-2.500S13 4 12 9z"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;

  const S = { tab: 'home', cat: 'coffee', q: '', vegOnly: false, mode: V.get('type', 'Pickup'), res: { party: 2, date: '', time: 1200, zone: '' }, view: null };
  const mode = () => V.table() ? 'Dine-in' : S.mode;

  const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
  const mineOrders = () => V.orders().filter(o => V.mine().includes(o.id));
  const live = () => mineOrders().find(o => !V.DONE.includes(o.status));

  function ring(o) {
    const f = V.FLOW[o.type], at = Math.max(0, f.indexOf(o.status)), p = (at + 1) / f.length;
    return `<svg class="ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="34"/><circle class="v" cx="40" cy="40" r="34" style="stroke-dashoffset:${214 * (1 - p)}"/><text x="40" y="47">${at + 1}/${f.length}</text></svg>`;
  }

  const screens = {
    home() {
      const u = V.user(), o = V.openNow(), s = V.settings(), l = live(), last = mineOrders()[0];
      const best = V.items().filter(i => i.best && i.avail);
      return `<header class="top hero">
          <div class="row"><div><small>${greet()}${u && u.name ? ', ' + E(u.name.split(' ')[0]) : ''}</small><h1>Bas theher <i>jao.</i></h1></div><button class="round" data-act="scan" aria-label="Choose your table">${svg('qr')}</button></div>
          <p class="open"><i class="dot ${o.open ? '' : 'off'}"></i>${o.text}</p>
          <div class="seg">${(V.table() ? ['Dine-in'] : []).concat(['Pickup', 'Delivery']).concat(V.table() ? [] : ['Dine-in']).map(m => `<button data-act="mode" data-m="${m}" class="${mode() === m ? 'on' : ''}">${m}${m === 'Dine-in' && V.table() ? ' · ' + E(V.table()) : ''}</button>`).join('')}</div>
          <p class="eta">${mode() === 'Pickup' ? `Order now, collect in about <b>${s.prep} min</b>` : mode() === 'Delivery' ? 'Delivery time confirmed with your order' : V.table() ? `The kitchen will send it to table <b>${E(V.table())}</b>` : 'Reserve a table, or scan the one you are at'}</p>
        </header>
        ${l ? `<button class="livecard" data-act="order" data-id="${l.id}">${ring(l)}<div><small>${l.id} · ${l.type}</small><b>${l.status === 'New' ? 'Sent to the kitchen' : l.status}</b></div><span>›</span></button>` : ''}
        <section class="film"><video src="../media/pour.mp4" poster="../img/pour-poster.webp" autoplay muted loop playsinline></video><div><small>Classic Cold Coffee</small><b>${R((V.item('classic-cold-coffee') || {}).price || 0)}</b><button class="pill" data-act="item" data-id="classic-cold-coffee">Add</button></div></section>
        <section class="circles">${[['coffee', 'Coffee', '../img/coffee/cappuccino.webp'], ['mocktails', 'Mocktails', img('mocktail')], ['tandoor', 'Tandoor', img('tandoor')], ['mains', 'Mains', img('handi')], ['rice', 'Bowls', img('noodles')], ['pan-asian', 'Asian', img('lollipop')], ['desserts', 'Sweet', img('petals')]].map(c => `<button data-act="cat" data-id="${c[0]}"><img src="${c[2]}" alt=""><span>${c[1]}</span></button>`).join('')}</section>
        ${last ? `<section class="block"><h2>Your <i>usual</i></h2><div class="usual"><div><b>${last.lines.map(x => x.qty + ' × ' + E(x.name)).join(', ')}</b><small>${R(last.total)}</small></div><button class="pill" data-act="reorder" data-id="${last.id}">Reorder</button></div></section>` : ''}
        <section class="block"><div class="h"><h2>Guest <i>favourites</i></h2><button data-act="tab" data-t="menu">All</button></div><div class="cards">${best.map(i => `<button class="tall" data-act="item" data-id="${i.id}"><span class="arch">${ph(i)}</span><b>${E(i.name)}</b><small>${R(i.price)}</small></button>`).join('')}</div></section>
        <section class="block"><div class="quick"><button data-act="tab" data-t="reserve" class="q1"><img src="${img('view')}" alt=""><span>Reserve<br><i>a table</i></span></button><button data-act="occasion" class="q2"><img src="${img('terrace')}" alt=""><span>Plan<br><i>an occasion</i></span></button></div></section>
        <section class="block"><h2>Rooms in the <i>house</i></h2><div class="cards wide">${T.ZONES.map(z => `<button data-act="roomres" data-id="${z.id}"><img loading="lazy" src="${img(z.photo)}" alt=""><b>${z.name}</b></button>`).join('')}</div></section>
        <p class="foot">${E(I.address)}<br>${I.hours}</p>`;
    },
    menu() {
      return `<header class="top"><h1>The <i>menu</i></h1><label class="search">${svg('search')}<input id="mq" type="search" placeholder="Search dishes and coffee" value="${E(S.q)}"><button type="button" data-act="veg" class="${S.vegOnly ? 'on' : ''}">${veg(1)}Veg</button></label>
        <div class="pills">${T.CATS.slice().sort((a, b) => (a.group === 'drinks' ? 0 : 1) - (b.group === 'drinks' ? 0 : 1)).map(c => `<button data-act="cat" data-id="${c.id}" class="${S.cat === c.id && !S.q ? 'on' : ''}">${c.label}</button>`).join('')}</div></header><div id="list"></div>`;
    },
    reserve() {
      const r = S.res; r.date = r.date || (new Date().getHours() >= 21 ? V.addDays(1) : V.today());
      return `<header class="top"><h1>Reserve <i>a table</i></h1></header>
        <section class="block"><h3>Guests</h3><div class="stepper"><button data-act="party" data-d="-1" aria-label="Fewer guests">−</button><b>${r.party}</b><button data-act="party" data-d="1" aria-label="More guests">+</button></div></section>
        <section class="block"><h3>Day</h3><div class="days">${Array.from({ length: 10 }, (_, i) => { const d = V.addDays(i), x = new Date(d + 'T12:00'); return `<button data-act="day" data-d="${d}" class="${r.date === d ? 'on' : ''}"><small>${i === 0 ? 'Today' : x.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>${x.getDate()}</b></button>`; }).join('')}</div></section>
        <section class="block"><h3>Time</h3><div class="times">${V.slotTimes().map(m => { const st = V.slotState(r.date, m, r.party); return `<button data-act="time" data-t="${m}" class="${st} ${r.time === m ? 'on' : ''}" ${['past', 'full', 'closed'].includes(st) ? 'disabled' : ''}>${V.clock(m)}${st === 'few' ? '<small>few left</small>' : ''}</button>`; }).join('')}</div></section>
        <section class="block"><h3>Room</h3><div class="cards wide pick">${[{ id: '', name: 'Any table', photo: 'courtyard' }].concat(T.ZONES).map(z => { const free = z.id ? V.freeTables(r.date, r.time, r.party, z.id).length : 1; return `<button data-act="zone" data-id="${z.id}" class="${r.zone === z.id ? 'on' : ''}" ${free ? '' : 'disabled'}><img loading="lazy" src="${img(z.photo)}" alt=""><b>${z.name}</b><small>${z.id ? (free ? free + ' free' : 'Full or too small') : 'We pick the best'}</small></button>`; }).join('')}</div></section>
        <section class="block"><button class="cta" data-act="resform">Continue · ${V.niceDate(r.date)}, ${V.clock(r.time)}</button><p class="note">Table plan is a sample; Tattva confirms every booking.</p></section>`;
    },
    orders() {
      const os = mineOrders(), rs = V.reservations().filter(x => V.mine().includes(x.id)), es = V.events().filter(x => V.mine().includes(x.id));
      const st = s => `<em class="st ${s.toLowerCase().replace(/ /g, '-')}">${s}</em>`;
      return `<header class="top"><h1>Orders <i>&amp; bookings</i></h1></header>
        ${!os.length && !rs.length && !es.length ? '<div class="blank"><span class="dev">तत्त्व</span><p>Nothing yet. Your orders, tables and celebrations land here.</p><button class="cta" data-act="tab" data-t="menu">Start an order</button></div>' : ''}
        ${os.length ? `<section class="block"><h3>Orders</h3>${os.map(o => `<button class="line" data-act="order" data-id="${o.id}">${ring(o)}<div><b>${o.id} · ${R(o.total)}</b><small>${o.type} · ${V.ago(o.at)}</small></div>${st(o.status)}</button>`).join('')}</section>` : ''}
        ${rs.length ? `<section class="block"><h3>Tables</h3>${rs.map(r => `<button class="line" data-act="ticket" data-id="${r.id}"><div><b>${V.niceDate(r.date)} · ${V.clock(r.time)}</b><small>${r.party} guests · table ${r.table || 'TBC'}</small></div>${st(r.status)}</button>`).join('')}</section>` : ''}
        ${es.length ? `<section class="block"><h3>Celebrations</h3>${es.map(e => `<div class="line"><div><b>${(T.OCCASIONS.find(o => o.id === e.occasion) || {}).name} · ${V.niceDate(e.date)}</b><small>${e.guests} guests${e.quote ? ' · quote ' + R(e.quote) : ''}</small></div>${st(e.status)}</div>`).join('')}</section>` : ''}`;
    },
    me() {
      const u = V.user() || {}, n = mineOrders().length, gs = V.gifts().filter(g => V.mine().includes(g.code));
      return `<header class="top"><h1>${u.name ? E(u.name) : 'Your <i>corner</i>'}</h1><p>${u.phone ? E(u.phone) : 'Add your name once, order faster.'}</p></header>
        <section class="block"><div class="card circle"><small>Tattva circle · proposed</small><div class="stamps">${Array.from({ length: 8 }, (_, i) => `<i class="${i < n ? 'on' : ''}">${i === 3 ? '<small>Coffee</small>' : i === 7 ? '<small>Sweet</small>' : 'त'}</i>`).join('')}</div><p>A coffee on the 4th order, a dessert on the 8th.</p></div></section>
        <section class="block list">
          <button data-act="profile">${svg('me')}<span>My details</span></button>
          <button data-act="occasion">${svg('res')}<span>Plan an occasion</span></button>
          <button data-act="gift">${svg('gift')}<span>Send a gift card</span></button>
          <button data-act="scan">${svg('qr')}<span>I am at a table</span></button>
          <a href="tel:${I.tel}">${svg('call')}<span>Call ${I.phone}</span></a>
          <a href="${I.maps}" target="_blank" rel="noopener">${svg('pin')}<span>Directions</span></a>
          <button data-act="install">${svg('home')}<span>Add to home screen</span></button>
          <a href="../">${svg('menu')}<span>Open the website</span></a>
        </section>
        ${gs.length ? `<section class="block"><h3>Gift cards</h3>${gs.map(g => `<div class="gift"><b>${R(g.balance)}</b><span>${g.code}</span><small>For ${E(g.to)} · ${g.status}</small></div>`).join('')}</section>` : ''}
        <p class="foot">Concept app by Kavimir. Nothing here reaches Tattva yet.</p>`;
    }
  };

  function listRender() {
    const box = $('#list'); if (!box) return;
    const t = S.q.trim().toLowerCase();
    let l = V.items().filter(i => t ? (i.name + ' ' + i.desc).toLowerCase().includes(t) : i.cat === S.cat);
    if (S.vegOnly) l = l.filter(i => i.veg !== 0);
    box.innerHTML = l.length ? l.map(i => `<article class="item ${i.avail ? '' : 'out'}"><button class="body" data-act="item" data-id="${i.id}"><b>${veg(i.veg)}${E(i.name)}</b><small>${E(i.desc)}</small><em>${R(i.price)}${i.best ? '<span>favourite</span>' : ''}</em></button><div class="thumb"><span class="arch">${ph(i)}</span><button class="plus" data-act="quick" data-id="${i.id}" ${i.avail ? '' : 'disabled'} aria-label="Add ${E(i.name)}">${i.avail ? '+' : '×'}</button></div></article>`).join('') : '<div class="blank"><p>Nothing matches.</p></div>';
  }

  function render(keep) {
    const y = screen.scrollTop;
    screen.innerHTML = `<div class="page ${keep ? '' : 'enter'}">${screens[S.tab]()}</div>`;
    screen.dataset.tab = S.tab;
    if (S.tab === 'menu') { listRender(); const on = $('.pills .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 18; }
    screen.scrollTop = keep ? y : 0;
    $('#tabs').innerHTML = [['home', 'Home'], ['menu', 'Menu'], ['reserve', 'Reserve'], ['orders', 'Orders'], ['me', 'Me']].map(t => `<button data-act="tab" data-t="${t[0]}" class="${S.tab === t[0] ? 'on' : ''}">${svg(t[0] === 'reserve' ? 'res' : t[0] === 'orders' ? 'ord' : t[0])}<span>${t[1]}</span></button>`).join('');
    bagbar();
  }
  function bagbar() { const n = V.count(); const b = $('#bagbar'); b.innerHTML = n && ['home', 'menu'].includes(S.tab) ? `<button data-act="bag"><span>${n} item${n > 1 ? 's' : ''} · ${R(V.total())}</span><b>View bag →</b></button>` : ''; $('#phone').classList.toggle('hasbag', !!b.innerHTML); }

  function sheet(html, name, id) { layer.innerHTML = `<div class="scrim" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><i class="grab"></i><button class="x" data-act="close" aria-label="Close">×</button>${html}</div>`; layer.dataset.name = name || ''; layer.dataset.id = id || ''; requestAnimationFrame(() => layer.classList.add('on')); }
  function close() { layer.classList.remove('on'); layer.dataset.name = ''; setTimeout(() => { if (!layer.classList.contains('on')) layer.innerHTML = ''; }, 350); }
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

  function itemSheet(id) {
    const it = V.item(id); if (!it) return;
    const adds = (T.ADDONS[it.cat] || []).map(V.item).filter(a => a && a.avail);
    const savoury = !['coffee', 'shakes', 'mocktails', 'desserts', 'sides', 'breads-indian'].includes(it.cat);
    const ch = it.veg === 2 ? ['Veg', 'Chicken'] : it.cat === 'coffee' ? ['Regular sweet', 'Less sweet', 'No sugar'] : savoury ? ['Medium', 'Mild', 'Extra spicy'] : [];
    const src = !it.img ? '' : it.img.startsWith('c-') ? pic(it) : big(it.img);
    sheet(`${src ? `<div class="shot ${it.img.startsWith('c-') ? 'r' : ''}"><img src="${src}" alt="">${it.img.startsWith('c-') ? '<small>3D illustration</small>' : ['chaap', 'lollipop'].includes(it.img) ? '' : '<small>Photo match to confirm</small>'}</div>` : ''}
      <form data-form="item" data-id="${id}"><h2>${veg(it.veg)}${E(it.name)}</h2><p>${E(it.desc)}</p>
      ${ch.length ? `<div class="opts">${ch.map((c, i) => `<label><input type="radio" name="choice" value="${c}" ${i ? '' : 'checked'}><span>${c}</span></label>`).join('')}</div>` : ''}
      ${adds.map(a => `<label class="chk"><input type="checkbox" name="addon" value="${a.id}"><span>${E(a.name)}</span><em>+ ${R(a.price)}</em></label>`).join('')}
      <input name="note" placeholder="Note for the kitchen" maxlength="80">
      <div class="buy"><div class="stepper sm"><button type="button" data-act="pq" data-d="-1">−</button><b id="pq">1</b><button type="button" data-act="pq" data-d="1">+</button></div><button class="cta" ${it.avail && V.settings().accepting ? '' : 'disabled'}>${it.avail ? 'Add · ' + R(it.price) : 'Sold out'}</button></div></form>`, 'item', id);
  }
  function price() { const f = $('[data-form=item]'); if (!f) return; const it = V.item(f.dataset.id); const add = $$('[name=addon]:checked', f).reduce((s, x) => s + V.item(x.value).price, 0); $('.cta', f).textContent = 'Add · ' + R((it.price + add) * +$('#pq').textContent); }
  function bagSheet() {
    const c = V.cart(), u = V.user() || {}, m = mode(), s = V.settings();
    if (!c.length) return close();
    sheet(`<h2>Your <i>bag</i></h2><ul class="lines">${c.map((l, i) => `<li><div><b>${E(V.item(l.id).name)}</b><small>${[l.choice, ...(l.addons || []).map(a => '+ ' + V.item(a).name), l.note].filter(Boolean).map(E).join(' · ')}</small></div><div class="stepper xs"><button data-act="q" data-i="${i}" data-d="-1">−</button><b>${l.qty}</b><button data-act="q" data-i="${i}" data-d="1">+</button></div><em>${R(V.lineTotal(l))}</em></li>`).join('')}</ul>
      <form data-form="order"><div class="opts">${['Pickup', 'Delivery', 'Dine-in'].filter(x => x !== 'Pickup' || s.pickup).filter(x => x !== 'Delivery' || s.delivery).map(x => `<label><input type="radio" name="type" value="${x}" ${x === m ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>
      <input name="name" required placeholder="Name" value="${E(u.name || '')}"><input name="phone" required inputmode="tel" pattern="[0-9 +]{10,15}" placeholder="Mobile number" value="${E(u.phone || '')}">
      <select name="table" ${m === 'Dine-in' ? '' : 'hidden'}>${T.TABLES.map(t => `<option ${t.id === V.table() ? 'selected' : ''} value="${t.id}">Table ${t.id}</option>`).join('')}</select>
      <textarea name="addr" rows="2" placeholder="Delivery address in Surat" ${m === 'Delivery' ? 'required' : 'hidden'}></textarea>
      <div class="opts">${['UPI', 'Card', 'Pay at counter'].map((p, i) => `<label><input type="radio" name="pay" value="${p}" ${i ? '' : 'checked'}><span>${p}</span></label>`).join('')}</div>
      <div class="total"><span>Food total<small>Taxes and delivery as per bill</small></span><b>${R(V.total())}</b></div>
      <button class="cta" ${s.accepting ? '' : 'disabled'}>${s.accepting ? 'Place order' : 'Ordering paused'}</button><p class="note">Design preview: nothing is charged.</p></form>`, 'bag');
  }
  function orderSheet(id) {
    const o = V.orders().find(x => x.id === id); if (!o) return; const f = V.FLOW[o.type], at = f.indexOf(o.status);
    sheet(`<h2>${o.id} <i>${o.status === 'New' ? 'received' : o.status.toLowerCase()}</i></h2><p>${o.type}${o.table ? ' · table ' + o.table : ''}${o.when ? ' · ' + E(o.when) : ''}</p><ol class="steps">${f.map((s, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><i></i>${s}</li>`).join('')}</ol><ul class="lines">${o.lines.map(l => `<li><div><b>${l.qty} × ${E(l.name)}</b></div><em>${R(l.each * l.qty)}</em></li>`).join('')}</ul><div class="total"><span>Total</span><b>${R(o.total)}</b></div><p class="note">Move this order from the owner panel and watch it update here.</p>`, 'order', id);
  }
  function ticketSheet(id) {
    const r = V.reservations().find(x => x.id === id); if (!r) return; const z = T.ZONES.find(z => z.id === (T.TABLES.find(t => t.id === r.table) || {}).zone) || T.ZONES[0];
    sheet(`<div class="pass"><img src="${img(z.photo)}" alt=""><div><span class="dev">तत्त्व</span><h2>${V.niceDate(r.date)}<br><i>${V.clock(r.time)}</i></h2><p>${r.party} guests · table ${r.table || 'TBC'} · ${z.name}</p><b>${r.id}</b><em class="st ${r.status.toLowerCase()}">${r.status}</em></div></div>${['Cancelled', 'Completed'].includes(r.status) ? '' : `<button class="ghost" data-act="cancel" data-id="${r.id}">Cancel booking</button>`}<p class="note">Confirm it from the owner panel to see it change.</p>`, 'ticket', id);
  }
  const contact = () => { const u = V.user() || {}; return `<input name="name" required placeholder="Name" value="${E(u.name || '')}"><input name="phone" required inputmode="tel" pattern="[0-9 +]{10,15}" placeholder="Mobile number" value="${E(u.phone || '')}">`; };
  function occasionSheet() { sheet(`<h2>Plan <i>a mehfil</i></h2><form data-form="event"><div class="occ">${T.OCCASIONS.map((o, i) => `<label><input type="radio" name="occasion" value="${o.id}" ${i ? '' : 'checked'}><span><img src="${img(o.photo)}" alt="">${o.name}</span></label>`).join('')}</div><div class="two"><input type="date" name="date" required min="${V.today()}" value="${V.addDays(5)}"><input type="number" name="guests" min="2" max="60" value="8" aria-label="Guests"></div><div class="opts wrap">${T.EXTRAS.map(x => `<label><input type="checkbox" name="extra" value="${x[0]}"><span>${x[1]}</span></label>`).join('')}</div>${contact()}<button class="cta">Send request</button><p class="note">Price and availability confirmed by Tattva.</p></form>`, 'event'); }
  function giftSheet() { sheet(`<h2>A gift <i>card</i></h2><form data-form="gift"><div class="opts">${[1000, 2000, 3000, 5000].map((a, i) => `<label><input type="radio" name="amount" value="${a}" ${i === 1 ? 'checked' : ''}><span>${R(a)}</span></label>`).join('')}</div><input name="to" required placeholder="For" maxlength="24"><input name="from" required placeholder="From" maxlength="24"><button class="cta">Create card</button><p class="note">Proposed feature; nothing is charged.</p></form>`, 'gift'); }
  function scanSheet() { sheet(`<h2>Which <i>table?</i></h2><p>In the restaurant a QR on the table does this. Tap yours to try it.</p><div class="tablegrid">${T.TABLES.map(t => `<button data-act="settable" data-id="${t.id}" class="${V.table() === t.id ? 'on' : ''}">${t.id}<small>${t.seats} seats</small></button>`).join('')}</div>${V.table() ? '<button class="ghost" data-act="settable" data-id="">I have left the table</button>' : ''}`, 'scan'); }

  let installEvt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act, id = el.dataset.id;
    if (a === 'tab') { S.tab = el.dataset.t; close(); render(); }
    else if (a === 'close') close();
    else if (a === 'cat') { S.cat = id; S.q = ''; if (S.tab !== 'menu') { S.tab = 'menu'; render(); } else render(true); screen.scrollTop = 0; }
    else if (a === 'veg') { e.preventDefault(); S.vegOnly = !S.vegOnly; el.classList.toggle('on', S.vegOnly); listRender(); }
    else if (a === 'item') itemSheet(id);
    else if (a === 'quick') { const it = V.item(id); if (!V.settings().accepting) return toast('Ordering is paused'); if (it.veg === 2 || it.cat === 'pizza') return itemSheet(id); V.addToCart(id); toast(it.name + ' added'); }
    else if (a === 'pq') { const b = $('#pq'); b.textContent = Math.max(1, Math.min(30, +b.textContent + +el.dataset.d)); price(); }
    else if (a === 'bag') bagSheet();
    else if (a === 'q') { const i = +el.dataset.i; V.setQty(i, V.cart()[i].qty + +el.dataset.d); bagSheet(); }
    else if (a === 'mode') { S.mode = el.dataset.m; if (S.mode !== 'Dine-in') V.setTable(''); V.set('type', S.mode); render(true); }
    else if (a === 'scan') scanSheet();
    else if (a === 'settable') { V.setTable(id); S.mode = id ? 'Dine-in' : 'Pickup'; V.set('type', S.mode); close(); render(true); toast(id ? 'You are at table ' + id : 'Table cleared'); }
    else if (a === 'reorder') { const o = V.orders().find(x => x.id === id); o.lines.forEach(l => V.item(l.id) && V.item(l.id).avail && V.addToCart(l.id, { qty: l.qty, addons: l.addons || [], note: l.note || '', choice: l.choice || '' })); bagSheet(); }
    else if (a === 'order') orderSheet(id);
    else if (a === 'ticket') ticketSheet(id);
    else if (a === 'cancel') { V.setRes(id, { status: 'Cancelled' }); close(); render(true); }
    else if (a === 'party') { S.res.party = Math.max(1, Math.min(12, S.res.party + +el.dataset.d)); render(true); }
    else if (a === 'day') { S.res.date = el.dataset.d; const x = $('.days').scrollLeft; render(true); $('.days').scrollLeft = x; }
    else if (a === 'time') { S.res.time = +el.dataset.t; render(true); }
    else if (a === 'zone') { S.res.zone = id; const x = $('.pick').scrollLeft; render(true); $('.pick').scrollLeft = x; }
    else if (a === 'roomres') { S.res.zone = id; S.tab = 'reserve'; render(); }
    else if (a === 'resform') { const st = V.slotState(S.res.date, S.res.time, S.res.party); if (['past', 'full', 'closed'].includes(st)) return toast('Pick another time'); sheet(`<h2>Almost <i>yours</i></h2><p>${S.res.party} guests · ${V.niceDate(S.res.date)} · ${V.clock(S.res.time)}</p><form data-form="reserve">${contact()}<div class="opts wrap">${['Just dinner', 'Birthday', 'Anniversary', 'Date night', 'Business'].map((o, i) => `<label><input type="radio" name="occasion" value="${i ? o : ''}" ${i ? '' : 'checked'}><span>${o}</span></label>`).join('')}</div><input name="note" placeholder="Any requests">${V.count() ? `<label class="chk"><input type="checkbox" name="pre" checked><span>Pre-order my bag</span><em>${R(V.total())}</em></label>` : ''}<button class="cta">Request table</button></form>`, 'res'); }
    else if (a === 'occasion') occasionSheet();
    else if (a === 'gift') giftSheet();
    else if (a === 'profile') sheet(`<h2>My <i>details</i></h2><form data-form="profile">${contact()}<button class="cta">Save</button></form>`, 'profile');
    else if (a === 'install') { if (installEvt) { installEvt.prompt(); installEvt = null; } else sheet('<h2>Add to <i>home screen</i></h2><p><b>iPhone:</b> open in Safari, tap Share, then “Add to Home Screen”.</p><p><b>Android:</b> open in Chrome, tap ⋮, then “Install app”.</p>', 'install'); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'mq') { S.q = e.target.value; $$('.pills button').forEach(b => b.classList.toggle('on', !S.q && b.dataset.id === S.cat)); listRender(); } });
  document.addEventListener('change', e => {
    if (e.target.closest('[data-form=item]')) price();
    if (e.target.name === 'type' && e.target.closest('[data-form=order]')) { const f = e.target.form, t = e.target.value; f.table.hidden = t !== 'Dine-in'; f.addr.hidden = t !== 'Delivery'; f.addr.required = t === 'Delivery'; }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault(); const d = new FormData(f), o = Object.fromEntries(d), k = f.dataset.form;
    if (o.name && o.phone) V.saveUser({ name: o.name, phone: o.phone });
    if (k === 'item') { V.addToCart(f.dataset.id, { qty: +$('#pq').textContent, addons: d.getAll('addon'), note: o.note, choice: o.choice || '' }); close(); toast('Added to bag'); }
    else if (k === 'order') { const rec = V.placeOrder({ type: o.type, name: o.name, phone: o.phone, table: o.type === 'Dine-in' ? o.table : '', addr: o.type === 'Delivery' ? o.addr : '', pay: o.pay, note: '', lines: V.cart(), source: 'App' }); V.remember(rec.id); V.clearCart(); S.tab = 'orders'; render(); orderSheet(rec.id); }
    else if (k === 'reserve') { const pre = o.pre ? V.total() : 0; const rec = V.reserve(Object.assign({}, S.res, { name: o.name, phone: o.phone, occasion: o.occasion, note: o.note, preorder: pre, lines: pre ? V.cart().map(l => ({ qty: l.qty, name: V.item(l.id).name })) : [], source: 'App' })); V.remember(rec.id); if (pre) V.clearCart(); S.tab = 'orders'; render(); ticketSheet(rec.id); }
    else if (k === 'event') { const rec = V.bookEvent({ occasion: o.occasion, date: o.date, time: 1200, guests: +o.guests, zone: '', extras: d.getAll('extra'), name: o.name, phone: o.phone, note: '', source: 'App' }); V.remember(rec.id); close(); S.tab = 'orders'; render(); toast('Request sent'); }
    else if (k === 'gift') { const g = V.buyGift({ amount: +o.amount, to: o.to, from: o.from, design: 'terracotta', msg: '' }); V.remember(g.code); close(); S.tab = 'me'; render(); toast('Card created'); }
    else if (k === 'profile') { close(); render(true); }
  });
  V.on((k, remote) => {
    if (k === 'cart') return bagbar();
    if (!remote) return;
    if (['orders', 'res', 'events', 'gifts', 'menu', 'menu_new', 'settings'].includes(k)) {
      if (S.tab === 'menu' && k.startsWith('menu')) listRender(); else render(true);
      const n = layer.dataset.name, id = layer.dataset.id;
      if (n === 'order' && k === 'orders') { orderSheet(id); toast('Order updated'); }
      if (n === 'ticket' && k === 'res') { ticketSheet(id); toast('Booking updated'); }
    }
  });

  if (q.get('table')) { V.setTable(q.get('table')); S.mode = 'Dine-in'; }
  if (q.get('tab') && screens[q.get('tab')]) S.tab = q.get('tab');
  render();
  if (!q.has('skip') && !sessionStorage.getItem('tv1_appintro')) {
    sessionStorage.setItem('tv1_appintro', '1');
    const s = document.createElement('div'); s.className = 'splash'; s.innerHTML = '<div><b>तत्त्व</b><span>The Modern Indian Bistro</span></div>'; $('#phone').appendChild(s); setTimeout(() => s.classList.add('go'), 1500); setTimeout(() => s.remove(), 2300);
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
