/* Shared data layer: website, app and admin read and write the same localStorage keys (prefix tv1_),
   so an order or booking made on one appears on the others at once (same browser, same origin). */
window.TV = (function () {
  const T = window.TATTVA, P = 'tv1_';
  const read = (k, d) => { try { const v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const mem = {};
  const get = (k, d) => (k in mem ? mem[k] : read(k, d));
  const listeners = [];
  let bc = null; try { bc = new BroadcastChannel('tv1'); } catch (e) {}
  const emit = (k, remote) => listeners.forEach(f => { try { f(k, remote); } catch (e) { console.error(e); } });
  const set = (k, v) => {
    try { localStorage.setItem(P + k, JSON.stringify(v)); delete mem[k]; } catch (e) { mem[k] = v; }
    if (bc) bc.postMessage(k); emit(k, false);
  };
  if (bc) bc.onmessage = e => emit(e.data, true);
  window.addEventListener('storage', e => { if (!bc && e.key && e.key.startsWith(P)) emit(e.key.slice(P.length), true); });

  const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => iso(new Date());
  const addDays = (n, base) => { const d = base ? new Date(base + 'T12:00') : new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const niceDate = s => new Date(s + 'T12:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const clock = m => { const h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + ':' + pad(mm) + (h < 12 ? ' AM' : ' PM'); };
  const ago = ts => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' d ago'; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const openNow = () => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(), s = settings(); const open = m >= T.INFO.open && m < T.INFO.close && !s.closed.includes(today()); return { open, text: open ? 'Open now · until ' + clock(T.INFO.close) : 'Closed now · opens ' + clock(T.INFO.open) }; };

  /* ---------- menu with live overrides from the admin ---------- */
  const overrides = () => get('menu', {});
  const customs = () => get('menu_new', []);
  function items() {
    const o = overrides();
    return T.ITEMS.concat(customs()).map(i => Object.assign({ avail: true, best: T.BEST.includes(i.id) }, i, o[i.id] || {})).filter(i => !i.removed);
  }
  const item = id => items().find(i => i.id === id);
  const setItem = (id, patch) => { const o = overrides(); o[id] = Object.assign({}, o[id], patch); set('menu', o); };
  const addItem = it => { const c = customs(); const id = 'x-' + Date.now().toString(36); c.push(Object.assign({ id, desc: '', img: '', veg: 1 }, it, { id })); set('menu_new', c); };

  const settings = () => Object.assign({ accepting: true, delivery: true, pickup: true, banner: 'Non-veg is back, by popular demand.', closed: [], prep: 25, pin: '' }, get('settings', {}));
  const saveSettings = p => set('settings', Object.assign(settings(), p));

  const nextNo = (k, start) => { const n = get(k, start) + 1; set(k, n); return n; };

  /* ---------- bag ---------- */
  const cart = () => get('cart', []);
  const lineTotal = l => { const it = item(l.id); if (!it) return 0; const add = (l.addons || []).reduce((s, a) => s + ((item(a) || {}).price || 0), 0); return (it.price + add) * l.qty; };
  const total = lines => (lines || cart()).reduce((s, l) => s + lineTotal(l), 0);
  const count = () => cart().reduce((s, l) => s + l.qty, 0);
  function addToCart(id, opt) {
    const o = Object.assign({ qty: 1, addons: [], note: '', choice: '' }, opt || {});
    const c = cart(); const sig = x => [x.id, (x.addons || []).join(), x.note, x.choice].join('|');
    const l = Object.assign({ id }, o); const f = c.find(x => sig(x) === sig(l));
    if (f) f.qty += l.qty; else c.push(l);
    set('cart', c);
  }
  const setQty = (i, q) => { const c = cart(); if (!c[i]) return; if (q <= 0) c.splice(i, 1); else c[i].qty = q; set('cart', c); };
  const clearCart = () => set('cart', []);
  const table = () => get('table', '');
  const setTable = t => set('table', t);

  /* ---------- orders ---------- */
  const FLOW = { 'Dine-in': ['New', 'Preparing', 'Ready', 'Served'], 'Pickup': ['New', 'Preparing', 'Ready', 'Collected'], 'Delivery': ['New', 'Preparing', 'Ready', 'Out for delivery', 'Delivered'] };
  const DONE = ['Served', 'Collected', 'Delivered', 'Cancelled'];
  const orders = () => get('orders', []);
  function placeOrder(o) {
    const lines = o.lines.map(l => { const it = item(l.id); return Object.assign({}, l, { name: it ? it.name : l.id, each: l.qty ? lineTotal(l) / l.qty : 0 }); });
    const rec = Object.assign({ id: 'TV-' + nextNo('n_order', 1040), at: Date.now(), status: 'New', total: total(o.lines) }, o, { lines });
    const all = orders(); all.unshift(rec); set('orders', all); upsertGuest(rec.name, rec.phone, { spend: rec.total, visit: 1 });
    return rec;
  }
  const setOrder = (id, patch) => set('orders', orders().map(o => o.id === id ? Object.assign({}, o, patch) : o));
  const advance = id => { const o = orders().find(x => x.id === id); if (!o) return; const f = FLOW[o.type]; const i = f.indexOf(o.status); if (i > -1 && i < f.length - 1) setOrder(id, { status: f[i + 1] }); };

  /* ---------- reservations ---------- */
  const reservations = () => get('res', []);
  const slotTimes = () => { const a = []; for (let m = T.INFO.open; m <= T.INFO.close - 60; m += 30) a.push(m); return a; };
  const DWELL = 90;
  const takenTables = (date, time, except) => new Set(reservations().filter(r => r.date === date && r.table && r.id !== except && !['Cancelled', 'No-show', 'Completed'].includes(r.status) && Math.abs(r.time - time) < DWELL).map(r => r.table));
  const freeTables = (date, time, party, zone) => { const t = takenTables(date, time); return T.TABLES.filter(x => !t.has(x.id) && x.seats >= party && (!zone || x.zone === zone)).sort((a, b) => a.seats - b.seats); };
  function slotState(date, time, party) {
    if (settings().closed.includes(date)) return 'closed';
    const d = new Date(); if (date === today() && time < d.getHours() * 60 + d.getMinutes() + 30) return 'past';
    if (party > 8) return 'ask';
    const n = freeTables(date, time, party).length; return n === 0 ? 'full' : n <= 2 ? 'few' : 'free';
  }
  function reserve(r) {
    const tbl = r.table || (freeTables(r.date, r.time, r.party, r.zone)[0] || freeTables(r.date, r.time, r.party)[0] || {}).id || '';
    const rec = Object.assign({ id: 'TVR-' + nextNo('n_res', 310), at: Date.now(), status: 'Requested' }, r, { table: tbl });
    const all = reservations(); all.unshift(rec); set('res', all); upsertGuest(rec.name, rec.phone, { visit: 1 }); return rec;
  }
  const setRes = (id, patch) => set('res', reservations().map(r => r.id === id ? Object.assign({}, r, patch) : r));

  /* ---------- occasions ---------- */
  const EV_FLOW = ['Enquiry', 'Quoted', 'Confirmed', 'Done'];
  const events = () => get('events', []);
  function bookEvent(e) {
    const rec = Object.assign({ id: 'TVE-' + nextNo('n_ev', 70), at: Date.now(), status: 'Enquiry', quote: 0 }, e);
    const all = events(); all.unshift(rec); set('events', all); upsertGuest(rec.name, rec.phone, {}); return rec;
  }
  const setEvent = (id, patch) => set('events', events().map(r => r.id === id ? Object.assign({}, r, patch) : r));

  /* ---------- gift cards, waitlist, guests, circle ---------- */
  const gifts = () => get('gifts', []);
  function buyGift(g) { const code = 'TTV-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(); const rec = Object.assign({ code, at: Date.now(), status: 'Awaiting payment', balance: +g.amount }, g); const a = gifts(); a.unshift(rec); set('gifts', a); return rec; }
  const setGift = (code, p) => set('gifts', gifts().map(g => g.code === code ? Object.assign({}, g, p) : g));
  const waitlist = () => get('wait', []);
  function joinWait(w) { const rec = Object.assign({ id: 'W' + nextNo('n_wait', 20), at: Date.now(), status: 'Waiting' }, w); const a = waitlist(); a.push(rec); set('wait', a); return rec; }
  const setWait = (id, p) => set('wait', waitlist().map(g => g.id === id ? Object.assign({}, g, p) : g));
  const guests = () => get('guests', []);
  function upsertGuest(name, phone, inc) {
    if (!phone) return;
    const a = guests(); let g = a.find(x => x.phone === phone);
    if (!g) { g = { name, phone, visits: 0, spend: 0, note: '' }; a.unshift(g); }
    g.name = name || g.name; g.visits += inc.visit || 0; g.spend += inc.spend || 0; g.last = Date.now(); set('guests', a);
  }
  const setGuest = (phone, p) => set('guests', guests().map(g => g.phone === phone ? Object.assign({}, g, p) : g));
  const user = () => get('user', null);
  const saveUser = u => set('user', u);
  const mine = () => get('mine', []);
  const remember = id => { const m = mine(); if (!m.includes(id)) { m.unshift(id); set('mine', m); } };

  /* ---------- sample data so the panel is not empty ---------- */
  function seed(force) {
    if (!force && read('seeded', 0) === 3) return;
    const now = Date.now(), t = today();
    const L = (id, qty) => { const it = T.ITEMS.find(i => i.id === id); return { id, qty, addons: [], note: '', choice: '', name: it.name, each: it.price }; };
    const O = (n, mins, type, status, name, lines, extra) => Object.assign({ id: 'TV-' + n, at: now - mins * 60000, type, status, name, phone: '90000 000' + (n % 100), lines, total: lines.reduce((s, l) => s + l.each * l.qty, 0), pay: 'Pay at counter', sample: true }, extra || {});
    set('orders', [
      O(1040, 3, 'Dine-in', 'New', 'Sample · Table H2', [L('mutton-chaap-masala', 1), L('garlic-naan', 3), L('spiced-jamun', 2)], { table: 'H2' }),
      O(1039, 11, 'Pickup', 'Preparing', 'Sample · Riya', [L('chicken-biryani-with-salan', 2), L('veg-raita', 1)]),
      O(1038, 19, 'Delivery', 'Preparing', 'Sample · Harsh', [L('butter-chicken', 1), L('butter-naan', 4), L('gulab-jamun-with-rabdi', 1)], { addr: 'Sample address, Vesu' }),
      O(1037, 31, 'Dine-in', 'Ready', 'Sample · Table C3', [L('cappuccino', 2), L('classic-tiramisu', 1)], { table: 'C3' }),
      O(1036, 74, 'Dine-in', 'Served', 'Sample · Table M1', [L('champaran-mutton', 2), L('chicken-malai-tikka', 2), L('mango-masala-fizz', 4), L('butter-lachha-paratha', 6)], { table: 'M1' }),
      O(1035, 140, 'Pickup', 'Collected', 'Sample · Janki', [L('vietnamese-iced-coffee', 2), L('chicken-tacos', 1)]),
      O(1034, 190, 'Delivery', 'Delivered', 'Sample · Dev', [L('margherita', 1), L('chicken-lollipop', 1)], { addr: 'Sample address, Piplod' })
    ]);
    const R = (n, day, time, party, table, status, name, occ) => ({ id: 'TVR-' + n, at: now - n * 1000, date: addDays(day), time, party, table, zone: (T.TABLES.find(x => x.id === table) || {}).zone, status, name, phone: '90000 001' + (n % 100), occasion: occ || '', note: '', sample: true });
    set('res', [
      R(310, 0, 780, 4, 'C3', 'Seated', 'Sample · Mehta family'), R(309, 0, 1200, 2, 'V2', 'Confirmed', 'Sample · Aanya', 'Anniversary'), R(308, 0, 1230, 8, 'M1', 'Confirmed', 'Sample · Office table'),
      R(307, 0, 1260, 6, 'P1', 'Requested', 'Sample · Shah', 'Birthday'), R(306, 0, 1290, 4, 'H1', 'Requested', 'Sample · Nirav'), R(305, 0, 1200, 4, 'J2', 'Confirmed', 'Sample · Pooja'),
      R(304, 1, 1230, 2, 'V1', 'Confirmed', 'Sample · Karan'), R(303, 1, 840, 6, 'J1', 'Requested', 'Sample · Kitty group', 'Kitty party'), R(302, 2, 1200, 8, 'M1', 'Confirmed', 'Sample · Desai')
    ]);
    const E = (n, occ, day, guests, zone, status, name, extras, quote) => ({ id: 'TVE-' + n, at: now - n * 100000, occasion: occ, date: addDays(day), time: 1200, guests, zone, status, name, phone: '90000 002' + n, extras, note: '', quote: quote || 0, sample: true });
    set('events', [E(70, 'birthday', 6, 14, 'private', 'Enquiry', 'Sample · Foram', ['cake', 'balloons']), E(69, 'proposal', 3, 2, 'view', 'Quoted', 'Sample · Yash', ['petals', 'candles', 'photo']), E(68, 'corporate', 9, 22, 'courtyard', 'Confirmed', 'Sample · A Surat firm', ['menu', 'mocktail']), E(67, 'anniversary', 1, 4, 'jharokha', 'Confirmed', 'Sample · Joshi', ['petals', 'cake'])]);
    set('gifts', [{ code: 'TTV-SMPL-0001', at: now - 86400000, amount: 2000, balance: 2000, to: 'Sample · Meera', from: 'Sample', status: 'Active', design: 'terracotta', sample: true }]);
    set('wait', [{ id: 'W20', at: now - 9 * 60000, name: 'Sample · Parth', party: 4, phone: '90000 00320', status: 'Waiting', sample: true }]);
    set('guests', [{ name: 'Sample · Mehta family', phone: '90000 00110', visits: 6, spend: 18400, note: 'Likes the courtyard', last: now - 3600000 }, { name: 'Sample · Riya', phone: '90000 00039', visits: 3, spend: 4100, note: '', last: now - 700000 }, { name: 'Sample · Aanya', phone: '90000 00109', visits: 2, spend: 3600, note: 'Anniversary in December', last: now - 86400000 }]);
    set('n_order', 1040); set('n_res', 310); set('n_ev', 70); set('n_wait', 20); set('seeded', 3);
  }
  const reset = () => { Object.keys(localStorage).filter(k => k.startsWith(P)).forEach(k => localStorage.removeItem(k)); seed(true); };
  seed();

  return { T, get, set, on: f => listeners.push(f), rupee, iso, today, addDays, niceDate, clock, ago, esc, openNow,
    items, item, setItem, addItem, settings, saveSettings,
    cart, total, lineTotal, count, addToCart, setQty, clearCart, table, setTable,
    FLOW, DONE, orders, placeOrder, setOrder, advance,
    reservations, slotTimes, slotState, takenTables, freeTables, reserve, setRes,
    EV_FLOW, events, bookEvent, setEvent, gifts, buyGift, setGift, waitlist, joinWait, setWait,
    guests, setGuest, user, saveUser, mine, remember, seed, reset };
})();
