/* Tattva owner panel: live orders, kitchen, tables, occasions, menu, guests. Reads and writes the same data as the site and app. */
(function () {
  const T = window.TATTVA, V = window.TV, E = V.esc, R = V.rupee;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const root = $('#root'), layer = $('#layer'), q = new URLSearchParams(location.search);
  const S = { day: V.today(), mq: '', mcat: '', otype: '', sound: V.get('sound', true), fresh: new Set() };
  const isAuth = () => q.has('demo') || sessionStorage.getItem('tv1_admin') === '1';
  const ic = { today: '<path d="M4 13h6V4H4zM14 20h6V4h-6zM4 20h6v-3H4z"/>', orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>', kitchen: '<path d="M12 3c3 4-3 5 0 9 1-3 4-3 4-1M7 13a5 5 0 0 0 10 0M6 21h12"/>', reservations: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', occasions: '<path d="M4 11h16v10H4zM4 15c3 3 5-2 8 0s5 3 8 0M12 7v4M12 7c-3-1 0-5 0-5s3 4 0 5z"/>', menu: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 2-3 5-3 8h3v10"/>', guests: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-4 4-6 7-6s6 2 7 6M16 5a3.5 3.5 0 0 1 0 7M18 14c2 1 3 3 4 6"/>', gifts: '<path d="M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9S8 9 8 6.5 11 4 12 9zm0 0s4 0 4-2.5S13 4 12 9z"/>', reports: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>' };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;
  const PAGES = [['today', 'Today'], ['orders', 'Orders'], ['kitchen', 'Kitchen screen'], ['reservations', 'Tables'], ['occasions', 'Occasions'], ['menu', 'Menu'], ['guests', 'Guests'], ['gifts', 'Gifts & circle'], ['reports', 'Reports'], ['settings', 'Settings']];
  const page = () => { const p = location.hash.slice(1).split('?')[0]; return PAGES.some(x => x[0] === p) ? p : 'today'; };
  const zoneName = id => (T.ZONES.find(z => z.id === id) || {}).name || 'Any room';
  const occName = id => (T.OCCASIONS.find(o => o.id === id) || {}).name || id;
  const extraName = id => (T.EXTRAS.find(x => x[0] === id) || [])[1] || id;
  const st = s => `<em class="st s-${s.toLowerCase().replace(/ /g, '-')}">${s}</em>`;
  const smp = r => r.sample ? '<i class="smp">sample</i>' : r.source ? `<i class="src">${E(r.source)}</i>` : '';
  const todayOrders = () => V.orders().filter(o => V.iso(new Date(o.at)) === V.today());

  function login() {
    root.innerHTML = `<div class="login"><form data-form="login"><span class="dev">तत्त्व</span><h1>Owner panel</h1><p>Orders, tables and celebrations for Tattva, Vesu.</p><button class="btn">Enter the demo panel</button><small>Design preview. The real panel would ask for your staff PIN.</small></form></div>`;
  }

  function shell() {
    const nNew = V.orders().filter(o => o.status === 'New').length, nRes = V.reservations().filter(r => r.status === 'Requested').length, nEv = V.events().filter(r => r.status === 'Enquiry').length;
    const badge = { orders: nNew, reservations: nRes, occasions: nEv, gifts: V.gifts().filter(g => g.status === 'Awaiting payment').length };
    if (!$('.shell')) root.innerHTML = `<div class="shell"><aside id="nav"></aside><div class="main"><header id="top"></header><div id="view"></div></div></div>`;
    $('#nav').innerHTML = `<a class="logo" href="#today"><b>तत्त्व</b><span>Owner panel</span></a><nav>${PAGES.map(p => `<a href="#${p[0]}" class="${page() === p[0] ? 'on' : ''}">${svg(p[0])}<span>${p[1]}</span>${badge[p[0]] ? `<em>${badge[p[0]]}</em>` : ''}</a>`).join('')}</nav><div class="navfoot"><a href="../" target="_blank">Open website</a><a href="../app/" target="_blank">Open app</a></div>`;
    const s = V.settings();
    $('#top').innerHTML = `<div><h1>${PAGES.find(p => p[0] === page())[1]}</h1><p>${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} · ${V.openNow().text}</p></div><div class="tools"><button class="switch ${s.accepting ? 'on' : ''}" data-act="accept" role="switch" aria-checked="${s.accepting}"><i></i>${s.accepting ? 'Taking orders' : 'Orders paused'}</button><button class="mini ${S.sound ? 'on' : ''}" data-act="sound">Sound ${S.sound ? 'on' : 'off'}</button><button class="mini" data-act="test">Send a test order</button></div>`;
    const nv = $('#nav nav'), on = $('#nav nav a.on'); if (on && innerWidth < 900) nv.scrollLeft = on.offsetLeft - 40;
  }

  /* ---------- views ---------- */
  function bars(data, fmt) { const max = Math.max(1, ...data.map(d => d[1])); return `<div class="bars">${data.map(d => `<div><b style="height:${Math.max(2, d[1] / max * 100)}%" title="${E(d[0])}: ${fmt ? fmt(d[1]) : d[1]}"></b><span>${E(d[0])}</span></div>`).join('')}</div>`; }
  function area(vals, labels) { const W = 600, H = 170, max = Math.max(1, ...vals); const pt = vals.map((v, i) => [i / (vals.length - 1) * W, H - 14 - v / max * (H - 36)]); const d = pt.map((p, i) => { if (!i) return 'M' + p; const a = pt[i - 1], m = (a[0] + p[0]) / 2; return `C${m},${a[1]} ${m},${p[1]} ${p}`; }).join(''); return `<svg class="area" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c4631" stop-opacity=".35"/><stop offset="1" stop-color="#9c4631" stop-opacity="0"/></linearGradient></defs><path d="${d}L${W},${H}L0,${H}Z" fill="url(#ag)"/><path d="${d}" fill="none" stroke="#9c4631" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><div class="axis">${labels.map(l => `<span>${l}</span>`).join('')}</div>`; }
  function floor(date, time) {
    const taken = {}; V.reservations().filter(r => r.date === date && r.table && !['Cancelled', 'No-show', 'Completed'].includes(r.status) && Math.abs(r.time - time) < 90).forEach(r => taken[r.table] = r);
    return `<svg class="floor" viewBox="0 0 620 340"><g class="zones"><rect x="30" y="14" width="190" height="196" rx="14"/><rect x="238" y="14" width="96" height="196" rx="14"/><rect x="368" y="14" width="124" height="104" rx="14"/><rect x="504" y="14" width="92" height="104" rx="14"/><rect x="368" y="124" width="228" height="86" rx="14"/><rect x="30" y="232" width="360" height="90" rx="14"/><rect x="440" y="232" width="156" height="90" rx="14"/></g>${[[40, 28, 'Courtyard'], [252, 28, 'Jharokha'], [390, 28, 'Mural room'], [368 + 0, 138, 'Glass-wall hall'], [516, 28, 'Hall'], [48, 246, 'The view'], [455, 246, 'Private room']].map(l => `<text class="zl" x="${l[0] + (l[2] === 'Glass-wall hall' ? 8 : 0)}" y="${l[1]}">${l[2]}</text>`).join('')}${T.TABLES.map(t => { const r = taken[t.id]; const w = t.seats >= 8 ? 90 : t.seats >= 6 ? 62 : t.seats >= 4 ? 46 : 36; return `<g class="tbl ${r ? 's-' + r.status.toLowerCase() : ''}" ${r ? `data-act="res" data-id="${r.id}" tabindex="0"` : ''} transform="translate(${t.x} ${t.y})"><rect x="${-w / 2}" y="-18" width="${w}" height="36" rx="${t.seats <= 2 ? 18 : 9}"/><text y="-1">${t.id}</text><text class="sm" y="11">${r ? r.party + ' pax' : t.seats + ' seats'}</text></g>`; }).join('')}</svg><p class="legend"><span class="a">Free</span><span class="b">Requested</span><span class="c">Confirmed</span><span class="d">Seated</span></p>`;
  }
  const nowSlot = () => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return Math.max(T.INFO.open, Math.min(T.INFO.close - 60, Math.round(m / 30) * 30)); };

  function orderCard(o, kitchen) {
    const f = V.FLOW[o.type], next = f[f.indexOf(o.status) + 1];
    const mins = Math.round((Date.now() - o.at) / 60000);
    return `<article class="ocard ${S.fresh.has(o.id) ? 'fresh' : ''} ${mins > 25 && !V.DONE.includes(o.status) ? 'late' : ''}">
      <header><b>${o.id}</b><span class="type">${o.type}${o.table ? ' · ' + E(o.table) : ''}</span><time>${V.ago(o.at)}</time></header>
      <ul>${o.lines.map(l => `<li><b>${l.qty}×</b> ${E(l.name)}${l.choice || l.note || (l.addons || []).length ? `<small>${[l.choice, ...(l.addons || []).map(a => '+ ' + ((V.item(a) || {}).name || a)), l.note].filter(Boolean).map(E).join(' · ')}</small>` : ''}</li>`).join('')}</ul>
      ${o.note ? `<p class="note">“${E(o.note)}”</p>` : ''}
      ${kitchen ? '' : `<p class="who">${E(o.name)} ${smp(o)}<br><small>${E(o.phone || '')}${o.addr ? ' · ' + E(o.addr) : ''}${o.when ? ' · ' + E(o.when) : ''}</small></p><p class="amt"><b>${R(o.total)}</b><small>${E(o.pay || '')}</small></p>`}
      <footer>${next ? `<button class="btn" data-act="advance" data-id="${o.id}">${next === 'Preparing' ? 'Accept & start' : 'Mark ' + next.toLowerCase()}</button>` : st(o.status)}${!kitchen && o.status === 'New' ? `<button class="mini" data-act="cancel" data-id="${o.id}">Decline</button>` : ''}</footer></article>`;
  }

  const VIEWS = {
    today() {
      const os = todayOrders().filter(o => o.status !== 'Cancelled'), live = V.orders().filter(o => !V.DONE.includes(o.status));
      const res = V.reservations().filter(r => r.date === V.today() && !['Cancelled', 'No-show'].includes(r.status)).sort((a, b) => a.time - b.time);
      const evs = V.events().filter(e => !['Done', 'Declined'].includes(e.status)).sort((a, b) => a.date.localeCompare(b.date));
      const counts = {}; V.orders().forEach(o => o.lines.forEach(l => counts[l.name] = (counts[l.name] || 0) + l.qty));
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const hours = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
      return `<div class="kpis">${[['Order value today', R(os.reduce((s, o) => s + o.total, 0)), os.length + ' orders', 'orders'], ['In the kitchen', live.length, live.filter(o => o.status === 'New').length + ' waiting to be accepted', 'kitchen'], ['Covers booked today', res.reduce((s, r) => s + r.party, 0), res.length + ' bookings · ' + res.filter(r => r.status === 'Requested').length + ' to confirm', 'reservations'], ['Celebrations open', evs.length, evs.filter(e => e.status === 'Enquiry').length + ' need a quote', 'occasions']].map(k => `<a class="kpi" href="#${k[3]}"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></a>`).join('')}</div>
      <div class="cols"><section class="card"><h2>Covers through the day <small>from bookings</small></h2>${area(hours.map(h => res.filter(r => Math.floor(r.time / 60) === h).reduce((s, r) => s + r.party, 0)), hours.map(h => ((h + 11) % 12 + 1) + (h < 12 ? 'a' : 'p')))}</section>
      <section class="card"><h2>Moving most</h2>${top.length ? `<ol class="rank">${top.map(t => `<li><span>${E(t[0])}</span><i style="--w:${t[1] / top[0][1] * 100}%"></i><b>${t[1]}</b></li>`).join('')}</ol>` : '<p class="muted">No orders yet.</p>'}</section></div>
      <div class="cols"><section class="card"><h2>Live orders <a href="#orders">Board</a></h2>${live.length ? `<table><tbody>${live.slice(0, 6).map(o => `<tr><td><b>${o.id}</b><small>${V.ago(o.at)}</small></td><td>${E(o.name)} ${smp(o)}<small>${o.type}</small></td><td class="num">${R(o.total)}</td><td>${st(o.status)}</td><td><button class="mini" data-act="advance" data-id="${o.id}">Next step</button></td></tr>`).join('')}</tbody></table>` : '<p class="muted">The pass is clear.</p>'}</section>
      <section class="card"><h2>Tonight's tables <a href="#reservations">All</a></h2>${res.length ? `<table><tbody>${res.slice(0, 7).map(r => `<tr data-act="res" data-id="${r.id}"><td><b>${V.clock(r.time)}</b></td><td>${E(r.name)}<small>${r.party} guests · ${r.table || 'no table'}${r.occasion ? ' · ' + E(r.occasion) : ''}</small></td><td>${st(r.status)}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">No bookings today.</p>'}</section></div>
      <p class="muted small">Rows marked “sample” are invented to show the panel working. Anything placed from the website or app appears here live, on this device.</p>`;
    },
    orders() {
      const all = V.orders().filter(o => !S.otype || o.type === S.otype);
      const col = (t, f) => { const l = all.filter(f); return `<section class="lane"><h2>${t}<em>${l.length}</em></h2>${l.map(o => orderCard(o)).join('') || '<p class="muted">Nothing here.</p>'}</section>`; };
      return `<div class="filters">${['', 'Dine-in', 'Pickup', 'Delivery'].map(t => `<button class="mini ${S.otype === t ? 'on' : ''}" data-act="otype" data-t="${t}">${t || 'All'}</button>`).join('')}</div><div class="board">${col('New', o => o.status === 'New')}${col('Preparing', o => o.status === 'Preparing')}${col('Ready & on the way', o => ['Ready', 'Out for delivery'].includes(o.status))}${col('Finished', o => V.DONE.includes(o.status))}</div>`;
    },
    kitchen() {
      const l = V.orders().filter(o => ['New', 'Preparing'].includes(o.status)).sort((a, b) => a.at - b.at);
      return `<div class="kds">${l.map(o => orderCard(o, true)).join('') || '<div class="clear"><span class="dev">तत्त्व</span><p>The pass is clear.</p></div>'}</div>`;
    },
    reservations() {
      const t = S.time || nowSlot(); S.time = t;
      const res = V.reservations().filter(r => r.date === S.day).sort((a, b) => a.time - b.time), wait = V.waitlist().filter(w => w.status === 'Waiting');
      return `<div class="filters">${Array.from({ length: 7 }, (_, i) => { const d = V.addDays(i); const n = V.reservations().filter(r => r.date === d && !['Cancelled'].includes(r.status)).length; return `<button class="mini ${S.day === d ? 'on' : ''}" data-act="day" data-d="${d}">${i === 0 ? 'Today' : V.niceDate(d)}<em>${n}</em></button>`; }).join('')}<button class="btn right" data-act="newres">Add walk-in</button></div>
      <div class="cols wide"><section class="card"><h2>Floor at <select id="ftime">${V.slotTimes().map(m => `<option value="${m}" ${m === t ? 'selected' : ''}>${V.clock(m)}</option>`).join('')}</select> <small>sample plan</small></h2><div class="floorbox">${floor(S.day, t)}</div></section>
      <section class="card"><h2>Waitlist<em>${wait.length}</em></h2>${wait.map(w => `<div class="wrow"><div><b>${E(w.name)}</b><small>${w.party} guests · ${V.ago(w.at)} · ${E(w.phone)}</small></div><button class="mini" data-act="seat" data-id="${w.id}">Seated</button></div>`).join('') || '<p class="muted">Nobody waiting.</p>'}</section></div>
      <section class="card"><h2>Bookings, ${V.niceDate(S.day)}</h2>${res.length ? `<div class="scroll"><table class="full"><thead><tr><th>Time</th><th>Guest</th><th>Party</th><th>Table</th><th>Notes</th><th>Status</th><th></th></tr></thead><tbody>${res.map(r => `<tr class="${S.fresh.has(r.id) ? 'fresh' : ''}"><td><b>${V.clock(r.time)}</b></td><td>${E(r.name)} ${smp(r)}<small>${E(r.phone)} · ${r.id}</small></td><td>${r.party}</td><td><select data-act-change="table" data-id="${r.id}">${['', ...T.TABLES.map(t => t.id)].map(x => `<option ${x === r.table ? 'selected' : ''} value="${x}">${x || '—'}</option>`).join('')}</select><small>${zoneName((T.TABLES.find(t => t.id === r.table) || {}).zone)}</small></td><td>${[r.occasion, r.note, r.preorder ? 'Pre-order ' + R(r.preorder) + ': ' + (r.lines || []).map(l => l.qty + '× ' + l.name).join(', ') : ''].filter(Boolean).map(E).join(' · ') || '—'}</td><td>${st(r.status)}</td><td class="actions">${r.status === 'Requested' ? `<button class="btn" data-act="rs" data-id="${r.id}" data-s="Confirmed">Confirm</button>` : r.status === 'Confirmed' ? `<button class="btn" data-act="rs" data-id="${r.id}" data-s="Seated">Seat</button>` : r.status === 'Seated' ? `<button class="mini" data-act="rs" data-id="${r.id}" data-s="Completed">Done</button>` : ''}${['Requested', 'Confirmed'].includes(r.status) ? `<button class="mini" data-act="rs" data-id="${r.id}" data-s="${r.status === 'Confirmed' ? 'No-show' : 'Cancelled'}">${r.status === 'Confirmed' ? 'No-show' : 'Decline'}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No bookings on this day.</p>'}</section>`;
    },
    occasions() {
      const all = V.events().sort((a, b) => a.date.localeCompare(b.date));
      const card = e => `<article class="ocard ${S.fresh.has(e.id) ? 'fresh' : ''}"><header><b>${occName(e.occasion)}</b><span class="type">${V.niceDate(e.date)} · ${V.clock(e.time)}</span></header><p class="who">${E(e.forwho || e.name)} ${smp(e)}<br><small>${E(e.name)} · ${E(e.phone)}</small></p><p class="meta">${e.guests} guests · ${e.zone ? zoneName(e.zone) : 'space to decide'}</p><div class="tags">${(e.extras || []).map(x => `<i>${extraName(x)}</i>`).join('')}</div>${e.note ? `<p class="note">“${E(e.note)}”</p>` : ''}${e.quote ? `<p class="amt"><b>${R(e.quote)}</b><small>quoted</small></p>` : ''}
        <footer>${e.status === 'Enquiry' ? `<form data-form="quote" data-id="${e.id}"><input name="quote" type="number" min="1" required placeholder="Quote ₹" aria-label="Quote amount"><button class="btn">Send quote</button></form><button class="mini" data-act="es" data-id="${e.id}" data-s="Declined">Decline</button>` : e.status === 'Quoted' ? `<button class="btn" data-act="es" data-id="${e.id}" data-s="Confirmed">Mark confirmed</button>` : e.status === 'Confirmed' ? `<button class="mini" data-act="es" data-id="${e.id}" data-s="Done">Mark done</button>` : st(e.status)}</footer></article>`;
      return `<div class="board">${[['New enquiries', 'Enquiry'], ['Quoted', 'Quoted'], ['Confirmed', 'Confirmed'], ['Past & declined', 'Done']].map(c => { const l = all.filter(e => c[1] === 'Done' ? ['Done', 'Declined'].includes(e.status) : e.status === c[1]); return `<section class="lane"><h2>${c[0]}<em>${l.length}</em></h2>${l.map(card).join('') || '<p class="muted">Nothing here.</p>'}</section>`; }).join('')}</div>`;
    },
    menu() {
      return `<div class="filters"><input id="mq" type="search" placeholder="Search the menu" value="${E(S.mq)}"><select id="mcat"><option value="">All sections</option>${T.CATS.map(c => `<option value="${c.id}" ${S.mcat === c.id ? 'selected' : ''}>${c.label}</option>`).join('')}</select><button class="btn right" data-act="newitem">Add a dish</button></div><section class="card"><div class="scroll"><table class="full menu"><thead><tr><th>Dish</th><th>Section</th><th>Price ₹</th><th>Guest favourite</th><th>Available today</th></tr></thead><tbody id="mrows"></tbody></table></div></section><p class="muted small">Change a price or mark something sold out and the website and app update at once.</p>`;
    },
    guests() {
      const g = V.guests();
      return `<section class="card"><div class="scroll"><table class="full"><thead><tr><th>Guest</th><th>Mobile</th><th>Visits & orders</th><th>Online order value</th><th>Note</th></tr></thead><tbody>${g.map(x => `<tr><td><b>${E(x.name)}</b></td><td>${E(x.phone)}</td><td>${x.visits}</td><td>${R(x.spend)}</td><td><input data-act-change="gnote" data-id="${E(x.phone)}" value="${E(x.note || '')}" placeholder="Favourite table, allergy…"></td></tr>`).join('') || '<tr><td colspan="5">No guests yet.</td></tr>'}</tbody></table></div></section>`;
    },
    gifts() {
      const g = V.gifts();
      return `<section class="card"><h2>Gift cards <small>proposed feature</small></h2><div class="scroll"><table class="full"><thead><tr><th>Code</th><th>For</th><th>Value</th><th>Balance</th><th>Status</th><th></th></tr></thead><tbody>${g.map(x => `<tr><td><b>${x.code}</b> ${x.sample ? '<i class="smp">sample</i>' : ''}</td><td>${E(x.to)}<small>from ${E(x.from)}</small></td><td>${R(x.amount)}</td><td>${R(x.balance)}</td><td>${st(x.status)}</td><td class="actions">${x.status === 'Awaiting payment' ? `<button class="btn" data-act="paid" data-id="${x.code}">Mark paid</button>` : x.balance > 0 ? `<form data-form="redeem" data-id="${x.code}"><input name="amt" type="number" min="1" max="${x.balance}" required placeholder="₹" aria-label="Amount to redeem"><button class="mini">Redeem</button></form>` : ''}</td></tr>`).join('') || '<tr><td colspan="6">None yet.</td></tr>'}</tbody></table></div></section>
      <section class="card"><h2>Tattva circle <small>proposed</small></h2><p>Stamp card: a coffee on the 4th order, a dessert on the 8th. Guests close to a reward:</p><table><tbody>${V.guests().filter(x => x.visits >= 2).slice(0, 8).map(x => `<tr><td><b>${E(x.name)}</b></td><td>${x.visits % 8} of 8 stamps</td><td>${x.visits % 8 < 4 ? (4 - x.visits % 8) + ' to a coffee' : (8 - x.visits % 8) + ' to a dessert'}</td></tr>`).join('')}</tbody></table></section>`;
    },
    reports() {
      const os = V.orders().filter(o => o.status !== 'Cancelled');
      const by = (key) => { const m = {}; os.forEach(o => m[key(o)] = (m[key(o)] || 0) + o.total); return Object.entries(m); };
      const cat = {}; os.forEach(o => o.lines.forEach(l => { const it = V.item(l.id); const c = it ? (T.CATS.find(c => c.id === it.cat) || {}).label : 'Other'; cat[c] = (cat[c] || 0) + l.each * l.qty; }));
      const oc = {}; V.events().forEach(e => oc[occName(e.occasion)] = (oc[occName(e.occasion)] || 0) + 1);
      return `<div class="cols"><section class="card"><h2>Order value by type</h2>${bars(by(o => o.type), R)}</section><section class="card"><h2>Where orders come from</h2>${bars(by(o => o.source || 'Sample data'), R)}</section></div><section class="card"><h2>Value by menu section</h2>${bars(Object.entries(cat).sort((a, b) => b[1] - a[1]).slice(0, 8), R)}</section><section class="card"><h2>Celebration requests</h2>${bars(Object.entries(oc))}</section><div class="filters"><button class="btn" data-act="csv">Download orders (CSV)</button></div><p class="muted small">Built from sample rows plus whatever you place on this device.</p>`;
    },
    settings() {
      const s = V.settings();
      return `<form class="card form" data-form="settings"><h2>Ordering</h2>${[['accepting', 'Accept online orders'], ['pickup', 'Offer pickup'], ['delivery', 'Offer delivery']].map(x => `<label class="check"><input type="checkbox" name="${x[0]}" ${s[x[0]] ? 'checked' : ''}><span>${x[1]}</span></label>`).join('')}<label><span>Kitchen time for pickup (minutes)</span><input type="number" name="prep" min="5" max="120" value="${s.prep}"></label><h2>Website announcement</h2><label><span>Top banner (leave empty to hide)</span><input name="banner" maxlength="80" value="${E(s.banner)}"></label><h2>Closed dates</h2><label><span>Add a date the house is closed</span><input type="date" name="close" min="${V.today()}"></label><div class="chips">${s.closed.map(d => `<button type="button" class="mini on" data-act="open" data-d="${d}">${V.niceDate(d)} ×</button>`).join('') || '<small class="muted">None.</small>'}</div><button class="btn">Save</button></form>
      <section class="card form"><h2>QR codes for tables</h2><p>Each table's QR opens the menu for that table. Links:</p><div class="chips">${T.TABLES.map(t => `<a class="mini" href="../#/menu?table=${t.id}" target="_blank">${t.id}</a>`).join('')}</div></section>
      <section class="card form"><h2>Demo data</h2><p>Clear everything placed on this device and restore the sample rows.</p><button class="mini" data-act="reset">Reset demo data</button></section>`;
    }
  };

  function menuRows() {
    const box = $('#mrows'); if (!box) return; const t = S.mq.toLowerCase();
    box.innerHTML = V.items().filter(i => (!S.mcat || i.cat === S.mcat) && (!t || i.name.toLowerCase().includes(t))).map(i => `<tr class="${i.avail ? '' : 'off'}"><td><b>${E(i.name)}</b><small>${i.veg === 1 ? 'Veg' : i.veg === 0 ? 'Non-veg' : 'Veg or non-veg'} (to confirm)</small></td><td>${(T.CATS.find(c => c.id === i.cat) || {}).label}</td><td><input class="price" type="number" min="1" value="${i.price}" data-act-change="price" data-id="${i.id}" aria-label="Price of ${E(i.name)}"></td><td><button class="switch ${i.best ? 'on' : ''}" data-act="best" data-id="${i.id}" role="switch" aria-checked="${i.best}" aria-label="Favourite"><i></i></button></td><td><button class="switch ${i.avail ? 'on' : ''}" data-act="avail" data-id="${i.id}" role="switch" aria-checked="${i.avail}"><i></i>${i.avail ? 'Yes' : 'Sold out'}</button></td></tr>`).join('');
  }

  function render() {
    if (!isAuth()) return login();
    shell();
    const v = $('#view'), x = window.scrollY;
    const lanes = $('.board'); const lx = lanes ? lanes.scrollLeft : 0;
    v.className = 'v-' + page(); v.innerHTML = VIEWS[page()]();
    if (page() === 'menu') menuRows();
    if ($('.board')) $('.board').scrollLeft = lx;
    document.title = PAGES.find(p => p[0] === page())[1] + ' · Tattva owner panel';
    scrollTo(0, x);
  }

  function modal(html) { layer.innerHTML = `<div class="scrim" data-act="close"></div><div class="modal" role="dialog" aria-modal="true"><button class="x" data-act="close" aria-label="Close">×</button>${html}</div>`; layer.classList.add('on'); }
  const close = () => { layer.classList.remove('on'); layer.innerHTML = ''; };
  function toast(title, text, href) { const t = document.createElement('a'); t.className = 'toast'; t.href = href || location.hash || '#today'; t.innerHTML = `<b>${E(title)}</b><span>${E(text)}</span>`; $('#toasts').appendChild(t); setTimeout(() => t.classList.add('on'), 20); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 5200); }
  let ac;
  function ding() { if (!S.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); [880, 1318].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(.0001, ac.currentTime + i * .16); g.gain.exponentialRampToValueAtTime(.18, ac.currentTime + i * .16 + .02); g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + i * .16 + .7); o.connect(g).connect(ac.destination); o.start(ac.currentTime + i * .16); o.stop(ac.currentTime + i * .16 + .75); }); } catch (e) {} }

  const seen = { orders: new Set(V.orders().map(o => o.id)), res: new Set(V.reservations().map(o => o.id)), events: new Set(V.events().map(o => o.id)), gifts: new Set(V.gifts().map(o => o.code)), wait: new Set(V.waitlist().map(o => o.id)) };
  function arrivals(k) {
    const m = { orders: [V.orders(), 'id', o => ['New order ' + o.id, o.type + ' · ' + R(o.total), '#orders']], res: [V.reservations(), 'id', r => ['Table request', r.party + ' guests · ' + V.niceDate(r.date) + ' ' + V.clock(r.time), '#reservations']], events: [V.events(), 'id', e => ['Celebration request', occName(e.occasion) + ' · ' + e.guests + ' guests', '#occasions']], gifts: [V.gifts(), 'code', g => ['Gift card', R(g.amount) + ' for ' + g.to, '#gifts']], wait: [V.waitlist(), 'id', w => ['Waitlist', w.name + ' · ' + w.party + ' guests', '#reservations']] }[k];
    if (!m) return;
    m[0].forEach(r => { const id = r[m[1]]; if (seen[k].has(id)) return; seen[k].add(id); S.fresh.add(id); setTimeout(() => S.fresh.delete(id), 20000); const a = m[2](r); toast(a[0], a[1], a[2]); ding(); });
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act, id = el.dataset.id;
    if (a === 'advance') { V.advance(id); S.fresh.delete(id); }
    else if (a === 'cancel') confirmBox('Decline order ' + id + '?', () => V.setOrder(id, { status: 'Cancelled' }));
    else if (a === 'accept') V.saveSettings({ accepting: !V.settings().accepting });
    else if (a === 'sound') { S.sound = !S.sound; V.set('sound', S.sound); ding(); }
    else if (a === 'test') { const pool = V.items().filter(i => i.best && i.avail); const pick = () => pool[Math.floor(Math.random() * pool.length)]; const x = pick(), y = pick(); V.placeOrder({ type: 'Pickup', name: 'Test order', phone: '90000 00000', pay: 'Pay at counter', lines: [{ id: x.id, qty: 1 }, { id: y.id, qty: 2 }], source: 'Test' }); arrivals('orders'); render(); }
    else if (a === 'otype') { S.otype = el.dataset.t; render(); }
    else if (a === 'day') { S.day = el.dataset.d; render(); }
    else if (a === 'rs') V.setRes(id, { status: el.dataset.s });
    else if (a === 'res') { const r = V.reservations().find(x => x.id === id); modal(`<h2>${E(r.name)}</h2><p>${V.niceDate(r.date)} · ${V.clock(r.time)} · ${r.party} guests · table ${r.table || '—'}</p><p>${[r.occasion, r.note].filter(Boolean).map(E).join(' · ')}</p><p>${st(r.status)}</p><div class="chips">${['Confirmed', 'Seated', 'Completed', 'Cancelled'].map(s => `<button class="mini ${r.status === s ? 'on' : ''}" data-act="rsm" data-id="${r.id}" data-s="${s}">${s}</button>`).join('')}</div>`); }
    else if (a === 'rsm') { V.setRes(id, { status: el.dataset.s }); close(); }
    else if (a === 'seat') V.setWait(id, { status: 'Seated' });
    else if (a === 'newres') modal(`<h2>Add a walk-in or phone booking</h2><form class="form" data-form="walkin"><label><span>Name</span><input name="name" required></label><label><span>Mobile</span><input name="phone" required></label><div class="g3"><label><span>Guests</span><input type="number" name="party" value="2" min="1" max="12"></label><label><span>Date</span><input type="date" name="date" value="${S.day}" required></label><label><span>Time</span><select name="time">${V.slotTimes().map(m => `<option value="${m}" ${m === nowSlot() ? 'selected' : ''}>${V.clock(m)}</option>`).join('')}</select></label></div><button class="btn">Add booking</button></form>`);
    else if (a === 'es') V.setEvent(id, { status: el.dataset.s });
    else if (a === 'avail') { const i = V.item(id); V.setItem(id, { avail: !i.avail }); }
    else if (a === 'best') { const i = V.item(id); V.setItem(id, { best: !i.best }); }
    else if (a === 'newitem') modal(`<h2>Add a dish</h2><form class="form" data-form="newitem"><label><span>Name</span><input name="name" required maxlength="50"></label><label><span>Description</span><input name="desc" maxlength="90"></label><div class="g3"><label><span>Price ₹</span><input type="number" name="price" min="1" required></label><label><span>Section</span><select name="cat">${T.CATS.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label><label><span>Type</span><select name="veg"><option value="1">Veg</option><option value="0">Non-veg</option></select></label></div><button class="btn">Add to menu</button></form>`);
    else if (a === 'paid') V.setGift(id, { status: 'Active' });
    else if (a === 'open') V.saveSettings({ closed: V.settings().closed.filter(d => d !== el.dataset.d) });
    else if (a === 'reset') confirmBox('Reset all demo data on this device?', () => { V.reset(); location.reload(); });
    else if (a === 'csv') { const rows = [['Order', 'Date', 'Type', 'Name', 'Items', 'Total', 'Status']].concat(V.orders().map(o => [o.id, new Date(o.at).toLocaleString('en-IN'), o.type, o.name, o.lines.map(l => l.qty + ' x ' + l.name).join('; '), o.total, o.status])); const csv = rows.map(r => r.map(c => { let s = String(c); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }).join(',')).join('\n'); const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); l.download = 'tattva-orders.csv'; l.click(); }
    else if (a === 'close') close();
    else if (a === 'yes') { const f = S.confirm; close(); f && f(); }
  });
  function confirmBox(text, fn) { S.confirm = fn; modal(`<h2>${E(text)}</h2><div class="chips"><button class="btn" data-act="yes">Yes</button><button class="mini" data-act="close">Keep it</button></div>`); }
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault(); const d = new FormData(f), o = Object.fromEntries(d), k = f.dataset.form;
    if (k === 'login') { sessionStorage.setItem('tv1_admin', '1'); render(); }
    else if (k === 'quote') V.setEvent(f.dataset.id, { quote: +o.quote, status: 'Quoted' });
    else if (k === 'walkin') { const r = V.reserve({ name: o.name, phone: o.phone, party: +o.party, date: o.date, time: +o.time, source: 'Desk', status: 'Confirmed' }); seen.res.add(r.id); close(); S.day = o.date; render(); }
    else if (k === 'newitem') { V.addItem({ name: o.name, desc: o.desc, price: +o.price, cat: o.cat, veg: +o.veg }); close(); render(); toast('Dish added', o.name, '#menu'); }
    else if (k === 'redeem') { const g = V.gifts().find(x => x.code === f.dataset.id); const left = Math.max(0, g.balance - +o.amt); V.setGift(g.code, { balance: left, status: left ? 'Active' : 'Completed' }); }
    else if (k === 'settings') { const s = V.settings(); V.saveSettings({ accepting: d.has('accepting'), pickup: d.has('pickup'), delivery: d.has('delivery'), prep: +o.prep, banner: o.banner.trim(), closed: o.close && !s.closed.includes(o.close) ? s.closed.concat(o.close) : s.closed }); toast('Saved', 'Website and app updated', '#settings'); }
  });
  document.addEventListener('change', e => {
    const t = e.target, a = t.dataset.actChange;
    if (a === 'price' && +t.value > 0) { V.setItem(t.dataset.id, { price: +t.value }); toast('Price updated', V.item(t.dataset.id).name + ' · ' + R(+t.value), '#menu'); }
    else if (a === 'table') V.setRes(t.dataset.id, { table: t.value });
    else if (a === 'gnote') V.setGuest(t.dataset.id, { note: t.value });
    else if (t.id === 'ftime') { S.time = +t.value; render(); }
    else if (t.id === 'mcat') { S.mcat = t.value; menuRows(); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'mq') { S.mq = e.target.value; menuRows(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  V.on((k, remote) => {
    if (remote) arrivals(k);
    if (!isAuth() || ['cart', 'sound'].includes(k) || k.startsWith('n_') || ['guests', 'mine', 'user'].includes(k) && !remote) return;
    if (page() === 'menu' && (k === 'menu' || k === 'menu_new')) return menuRows();
    const a = document.activeElement; if (remote && a && a.matches('#view input, #view select')) return shell();
    render();
  });
  addEventListener('hashchange', () => { close(); render(); scrollTo(0, 0); });
  setInterval(() => { const a = document.activeElement; if (isAuth() && ['orders', 'kitchen', 'today'].includes(page()) && !layer.classList.contains('on') && !(a && a.matches('input,select'))) render(); }, 60000);
  render();
})();
