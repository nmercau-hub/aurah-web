// AURAH — Notas del Desierto · Worker de Cloudflare
// Sirve las rutas dinámicas (reservas y panel de gestión). El resto del sitio son archivos estáticos en /public.
const inventory = [{"id":"9pm-night-out","brand":"Afnan","name":"9PM Night Out","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-odyssey-aqua","brand":"Armaf","name":"Odyssey Aqua","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-odyssey-mandarin-sky","brand":"Armaf","name":"Odyssey Mandarin Sky","presentation":"100 ml","stock":2,"arrival":"Disponible"},{"id":"bharara-king","brand":"Bharara","name":"King","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"atlantis-extrait","brand":"French Avenue","name":"Atlantis Extrait","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"opulent-dubai","brand":"Lattafa","name":"Opulent Dubai","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"hawas-ice","brand":"Rasasi","name":"Hawas Ice","presentation":"100 ml","stock":0,"arrival":"No disponible"},{"id":"hawas-tropical","brand":"Rasasi","name":"Hawas Tropical","presentation":"100 ml","stock":1,"arrival":"Disponible"},{"id":"hawas-verde","brand":"Rasasi","name":"Hawas Verde","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"aquatica","brand":"Rayhaan","name":"Aquatica","presentation":"100 ml","stock":2,"arrival":"Disponible"},{"id":"elixir","brand":"Rayhaan","name":"Elixir","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"9am-dive","brand":"Afnan","name":"9AM Dive","presentation":"100 ml","stock":1,"arrival":"Disponible"},{"id":"9pm","brand":"Afnan","name":"9PM","presentation":"100 ml","stock":1,"arrival":"Disponible"},{"id":"afnan-9pm-elixir","brand":"Afnan","name":"9PM Elixir","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"afnan-9pm-rebel","brand":"Afnan","name":"9PM Rebel","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"supremacy-collectors-edition","brand":"Afnan","name":"Supremacy Collector’s Edition","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"amber-oud-aqua-dubai","brand":"Al Haramain","name":"Amber Oud Aqua Dubai","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-club-de-nuit-maleka","brand":"Armaf","name":"Club De Nuit Maleka","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-club-de-nuit-untold","brand":"Armaf","name":"Club De Nuit Untold","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-club-de-nuit-urban-elixir","brand":"Armaf","name":"Club De Nuit Urban Elixir","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-club-de-nuit-woman","brand":"Armaf","name":"Club De Nuit Woman","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"club-de-nuit-intense-man","brand":"Armaf","name":"Club de Nuit Intense Man EDT","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"club-de-nuit-sillage","brand":"Armaf","name":"Club de Nuit Sillage","presentation":"105 ml","stock":0,"arrival":"No disponible"},{"id":"armaf-odyssey-go-mango","brand":"Armaf","name":"Odyssey Go Mango","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-odyssey-homme-negro","brand":"Armaf","name":"Odyssey Homme Negro","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"bharara-king-parfum","brand":"Bharara","name":"King Parfum","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rey-de-reyes","brand":"Bharara","name":"Rey de Reyes","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"carolina-herrera-good-girl","brand":"Carolina Herrera","name":"Good Girl","presentation":"80 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dolce-gabbana-devotion-fem-edp","brand":"Dolce & Gabbana","name":"Devotion Fem EDP","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"emper-stallion-53","brand":"Emper","name":"Stallion 53","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"french-avenue-liquid-brun-limited-extrait","brand":"French Avenue","name":"Liquid Brun Limited Extrait","presentation":"150 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"french-avenue-vulcan-feu","brand":"French Avenue","name":"Vulcan Feu","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"giorgio-armani-stronger-with-you-intensely-edp","brand":"Giorgio Armani","name":"Stronger With You Intensely EDP","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-paul-gaultier-le-beau-le-parfum","brand":"Jean Paul Gaultier","name":"Le Beau Le Parfum","presentation":"125 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-ameer-al-aoud-intense","brand":"Lattafa","name":"Ameer Al Aoud Intense","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-angham","brand":"Lattafa","name":"Angham","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-asad-elixir","brand":"Lattafa","name":"Asad Elixir","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"fakhar-black","brand":"Lattafa","name":"Fakhar Black","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-fakhar-platinum","brand":"Lattafa","name":"Fakhar Platinum","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-fakhar-rose","brand":"Lattafa","name":"Fakhar Rose","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-haya","brand":"Lattafa","name":"Haya","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-honor-and-glory","brand":"Lattafa","name":"Honor And Glory","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-jasoor","brand":"Lattafa","name":"Jasoor","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-khamrah","brand":"Lattafa","name":"Khamrah","presentation":"100 ml","stock":0,"arrival":"No disponible"},{"id":"lattafa-khamrah-dukhan","brand":"Lattafa","name":"Khamrah Dukhan","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"khamrah-qahwa","brand":"Lattafa","name":"Khamrah Qahwa","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"khamrah-waha","brand":"Lattafa","name":"Khamrah Waha","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-mayar-natural","brand":"Lattafa","name":"Mayar Natural","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"musamam-black-intense","brand":"Lattafa","name":"Musamam Black Intense","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-noble-blush","brand":"Lattafa","name":"Noble Blush","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-the-kingdom-fem","brand":"Lattafa","name":"The Kingdom Fem","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"yara","brand":"Lattafa","name":"Yara Rosa","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"maison-alhambra-no-2-men","brand":"Maison Alhambra","name":"No. 2 Men","presentation":"80 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"maison-alhambra-salvo-edp","brand":"Maison Alhambra","name":"Salvo EDP","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"maison-alhambra-salvo-elixir","brand":"Maison Alhambra","name":"Salvo Elixir","presentation":"60 ml","stock":2,"arrival":"Disponible"},{"id":"yeah","brand":"Maison Alhambra","name":"Yeah!","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"maison-alhambra-your-touch-woman","brand":"Maison Alhambra","name":"Your Touch Woman","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"mast-perfume-rome-extradose-pour-femme","brand":"Mast Perfume","name":"Rome Extradose Pour Femme","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rasasi-hawas-fire","brand":"Rasasi","name":"Hawas Fire","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"hawas-kobra","brand":"Rasasi","name":"Hawas Kobra","presentation":"100 ml","stock":1,"arrival":"Disponible"},{"id":"rasasi-hawas-malibu","brand":"Rasasi","name":"Hawas Malibu","presentation":"100 ml","stock":0,"arrival":"No disponible"},{"id":"hawas-for-him","brand":"Rasasi","name":"Hawas for Him","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rayhaan-italia","brand":"Rayhaan","name":"Italia","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"momento","brand":"Riiffs","name":"Momento","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"valentino-uomo-born-in-roma-intense","brand":"Valentino","name":"Uomo Born in Roma Intense EDP","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"xerjoff-erba-pura","brand":"Xerjoff","name":"Erba Pura","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"turathi-blue","brand":"Afnan","name":"Turathi Blue Pour Homme","presentation":"90 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"detour-noir","brand":"Al Haramain","name":"Detour Noir","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"meethaq","brand":"Ard Al Zaafaran","name":"Meethaq","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"club-de-nuit-iconic","brand":"Armaf","name":"Club de Nuit Iconic","presentation":"105 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dubai-nights-umbra","brand":"Armaf","name":"Dubai Nights Umbra","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-mandarin-elixir","brand":"Armaf","name":"Odyssey Mandarin Sky Elixir Limited Edition","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"club-de-nuit-precieux","brand":"Armaf","name":"Club de Nuit Précieux I","presentation":"55 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"bharara-blue","brand":"Bharara","name":"Blue","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"nitro-red-intensely","brand":"Dumont","name":"Nitro Red Intensely","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"ravine-ginger","brand":"French Avenue","name":"Ravine Ginger","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"french-avenue-veneno","brand":"French Avenue","name":"Veneno","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"breeze","brand":"Lattafa","name":"Breeze","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dynasty","brand":"Lattafa","name":"Dynasty","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-vintage-radio","brand":"Lattafa","name":"Vintage Radio","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"glacier-pour-homme","brand":"Maison Alhambra","name":"Glacier Pour Homme","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-lowe-azure","brand":"Maison Alhambra","name":"Jean Lowe Azure","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-lowe-immortal","brand":"Maison Alhambra","name":"Jean Lowe Immortal","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-lowe-vibe","brand":"Maison Alhambra","name":"Jean Lowe Vibe","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"moondrift-blue-intense","brand":"Maison Alhambra","name":"Moondrift Blue Intense","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dreamscape","brand":"Mykonos","name":"Dreamscape Extrait de Parfum","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"reflection","brand":"Mykonos","name":"Reflection","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rayhaan-pacific","brand":"Rayhaan","name":"Pacific For Him","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"tropical","brand":"Rayhaan","name":"Tropical Vibe","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"maison-alhambra-glacier-ultra","brand":"Maison Alhambra","name":"Glacier Ultra","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"al-haramain-amber-oud-gold-999-9-75ml","brand":"Al Haramain","name":"Amber Oud Gold Edition 999.9 · Dubai Edition","presentation":"75 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"al-wataniah-special-oud","brand":"Al Wataniah","name":"Special Oud","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"french-avenue-amber-empire","brand":"French Avenue","name":"Amber Empire","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"ard-al-zaafaran-aabinus","brand":"Ard Al Zaafaran","name":"Aabinus","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"arabiyat-prestige-marwa","brand":"Arabiyat Prestige","name":"Marwa","stock":0,"arrival":"Próximo ingreso"},{"id":"arabiyat-prestige-mahad-al-dhahab","brand":"Arabiyat Prestige","name":"Mahd Al Dhahab","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-paul-gaultier-le-beau-edt-75ml","brand":"Jean Paul Gaultier","name":"Le Beau EDT","presentation":"75 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-paul-gaultier-le-beau-paradise-garden-75ml","brand":"Jean Paul Gaultier","name":"Le Beau Paradise Garden","presentation":"75 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-paul-gaultier-le-male-edt-75ml","brand":"Jean Paul Gaultier","name":"Le Male EDT","presentation":"75 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"jean-paul-gaultier-le-male-elixir-75ml","brand":"Jean Paul Gaultier","name":"Le Male Elixir","presentation":"75 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"montale-arabians","brand":"Montale","name":"Arabians","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"kenzo-homme-intense","brand":"Kenzo","name":"Homme Intense","presentation":"60 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"azzaro-pour-homme","brand":"Azzaro","name":"Pour Homme","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"azzaro-the-most-wanted-parfum","brand":"Azzaro","name":"The Most Wanted Parfum","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"azzaro-the-most-wanted-intense-edt","brand":"Azzaro","name":"The Most Wanted Intense EDT","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"azzaro-wanted-tonic","brand":"Azzaro","name":"Wanted Tonic","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dolce-gabbana-the-only-one","brand":"Dolce & Gabbana","name":"The Only One","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"emper-intimation","brand":"Emper","name":"Intimation","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"emper-bermot-44","brand":"Emper","name":"Bermot 44","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"emper-the-black-92","brand":"Emper","name":"The Black 92","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"arabiyat-prestige-noir-absolu","brand":"Arabiyat Prestige","name":"Noir Absolu","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"arabiyat-prestige-revolt-uncaged","brand":"Arabiyat Prestige","name":"Revolt Uncaged","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-al-nashama","brand":"Lattafa","name":"Al Nashama","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"afnan-9pm-pour-femme","brand":"Afnan","name":"9 PM Pour Femme","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"arabiyat-prestige-la-di-da-femme","brand":"Arabiyat Prestige","name":"La-Di-Da Pour Femme","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"calvin-klein-eternity-femme","brand":"Calvin Klein","name":"Eternity Pour Femme EDP","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"carolina-herrera-212-vip-femme","brand":"Carolina Herrera","name":"212 VIP Femme EDP","presentation":"80 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"dolce-gabbana-light-blue-femme","brand":"Dolce & Gabbana","name":"Light Blue Femme EDT","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-abaan","brand":"Lattafa","name":"Abaan","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rayhaan-kiss-for-her","brand":"Rayhaan","name":"Kiss For Her","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rayhaan-pretty-in-pink","brand":"Rayhaan","name":"Pretty in Pink","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"rasasi-hawas-atlantis","brand":"Rasasi","name":"Hawas Atlantis","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"lattafa-al-nashama-caprice","brand":"Lattafa","name":"Al Nashama Caprice","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"},{"id":"armaf-dubai-nights-midnight","brand":"Armaf","name":"Dubai Nights Midnight","presentation":"100 ml","stock":0,"arrival":"Próximo ingreso"}];

const products = new Map(inventory.map(product => [product.id, product]));
const whatsapp = '5493584304516';
const statuses = { nueva: 'Nueva', confirmada: 'Confirmada', cancelada: 'Cancelada' };
const idPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const link = (phone, message) => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
const redirect = location => new Response(null, {status:303,headers:{Location:location,'Cache-Control':'no-store'}});

function page(title, body, status = 200) {
  return new Response(`<!doctype html><html lang="es-AR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escape(title)} · AURAH</title>
  <link rel="stylesheet" href="/style.css"><style>
  body{padding:0}main{max-width:1100px;margin:auto;padding:clamp(20px,5vw,56px)}h1,h2{font-family:Georgia,serif;font-weight:normal;margin:1em 0 .35em}p,label,a,input,button,select{font-size:1rem}.form{display:grid;gap:14px;max-width:440px}label{display:grid;gap:5px}input,select,button,.action{font:inherit;min-height:44px;padding:8px 12px;border:1px solid var(--gold);border-radius:0}input,select{background:var(--panel);color:var(--cream);width:100%}button,.action{display:inline-block;background:var(--gold);color:var(--bg);font-weight:700;cursor:pointer}.action{display:inline-grid;place-items:center}a{color:var(--gold)}.table{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left}th,td{border-bottom:1px solid var(--line);padding:10px;text-align:left;vertical-align:top}td form{min-width:190px;display:grid;gap:6px}.brand{letter-spacing:.25em}.muted{color:var(--muted)}
  </style><main><a class="brand" href="/">AURAH</a><h1>${escape(title)}</h1>${body}</main></html>`, {
    status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store',
      'X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer'},
  });
}

function reservationForm(product, error = '', values = {}, status = 200) {
  return page('Reservar perfume', `<p><strong>${escape(product.brand)} · ${escape(product.name)}</strong> · ${escape(product.presentation ?? 'Presentación a confirmar')}</p>
    <p>Dejanos tus datos para confirmar el precio y la fecha de ingreso por WhatsApp. Una vez acordada la compra, te indicamos cómo abonar la seña del 20%.</p>
    ${error ? `<p role="alert">${escape(error)}</p>` : ''}
    <form class="form" method="post" action="/reservar/?perfume=${encodeURIComponent(product.id)}">
      <input type="hidden" name="id" value="${idPattern.test(values.id ?? '') ? escape(values.id) : crypto.randomUUID()}">
      <label>Nombre y apellido <input name="name" autocomplete="name" maxlength="100" required value="${escape(values.name)}"></label>
      <label>WhatsApp con código de área <input name="phone" type="tel" autocomplete="tel" maxlength="24" required value="${escape(values.phone)}"></label>
      <label>Unidades <input type="number" name="quantity" min="1" max="3" required value="${escape(values.quantity ?? 1)}"></label>
      <button>Solicitar reserva</button>
    </form><p class="muted">Usamos tu nombre y teléfono para gestionar esta solicitud.</p><a href="/explorar/?estado=proximos">Volver a próximos ingresos</a>`,status);
}

function argentinaPhone(phone) {
  const digits = phone.replace(/\D/g,'');
  if (/^\d{10}$/.test(digits)) return '549' + digits;
  if (/^54\d{10}$/.test(digits)) return '549' + digits.slice(2);
  return /^549\d{10}$/.test(digits) ? digits : null;
}

async function submitReservation(request, db, product) {
  const form = await request.formData();
  const id = String(form.get('id') ?? '');
  const name = String(form.get('name') ?? '').trim();
  const phone = String(form.get('phone') ?? '').trim();
  const quantity = Number(form.get('quantity'));
  const normalizedPhone = argentinaPhone(phone);
  if (!idPattern.test(id) || name.length < 2 || name.length > 100 ||
      phone.length > 24 || !normalizedPhone || !Number.isInteger(quantity) || quantity < 1 || quantity > 3) {
    return reservationForm(product, 'Revisá el nombre, el teléfono con código de área y la cantidad.',{id,name,phone,quantity},400);
  }
  // Use one D1 statement for deduplication so concurrent retries cannot add another request.
  const saved = await db.prepare(`INSERT INTO reservations(id,product_id,name,phone,quantity)
    SELECT ?,?,?,?,?
    WHERE NOT EXISTS (SELECT 1 FROM reservations WHERE product_id=? AND phone=? AND status='nueva')
    ON CONFLICT(id) DO NOTHING RETURNING id`).bind(id,product.id,name,normalizedPhone,quantity,
      product.id,normalizedPhone).first();
  const existing = saved ?? await db.prepare(`SELECT id FROM reservations WHERE product_id=? AND phone=?
    AND (id=? OR status='nueva') ORDER BY created_at DESC LIMIT 1`).bind(product.id,normalizedPhone,id).first();
  if (!existing) return page('No se pudo guardar la solicitud','<p>Volvé a intentarlo desde la ficha del perfume.</p>',409);
  return redirect('/reserva-recibida/?referencia='+encodeURIComponent(existing.id)+'&perfume='+encodeURIComponent(product.id));
}

async function confirmation(url, db) {
  const id = url.searchParams.get('referencia') ?? '';
  const product = products.get(url.searchParams.get('perfume'));
  if (!product || !idPattern.test(id) || !await db.prepare('SELECT id FROM reservations WHERE id=? AND product_id=?').bind(id,product.id).first()) return page('Solicitud no encontrada','<a href="/explorar/">Volver al catálogo</a>',404);
  const message = `¡Hola, AURAH! Dejé una solicitud de reserva de ${product.brand} · ${product.name} en la web. Referencia: ${id}. ¿Me confirman precio y fecha de ingreso?`;
  return page('Solicitud registrada',`<p>Guardamos tu solicitud para ${escape(product.name)}. Te confirmaremos el precio y la disponibilidad antes de pedirte la seña.</p>
    <p><a class="action" href="${escape(link(whatsapp,message))}">Avisar a AURAH por WhatsApp</a></p>
    <a href="/explorar/">Volver al catálogo</a>`);
}

function paymentUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.port &&
        ['mpago.la','mercadopago.com.ar','www.mercadopago.com.ar'].includes(url.hostname) && url.pathname !== '/') return url.href;
  } catch { /* show the field error instead of accepting the link */ }
  return null;
}

async function panel(db, saved) {
  const {results} = await db.prepare(`SELECT * FROM reservations
      ORDER BY (status='nueva') DESC, created_at DESC LIMIT 300`).all();
  const {results: totals} = await db.prepare(`SELECT product_id, status, COUNT(*) AS requests,
      SUM(quantity) AS units FROM reservations WHERE status!='cancelada' GROUP BY product_id,status`).all();
  const counts = new Map(totals.map(record => [record.product_id+':'+record.status,record]));
  const newRequests = totals.filter(row => row.status==='nueva').reduce((sum,row)=>sum+row.requests,0);
  const rows = results.map(row => {
    const p = products.get(row.product_id);
    const name = p ? p.brand+' · '+p.name : row.product_id;
    const payment = paymentUrl(row.payment_link);
    const msg = row.status==='confirmada' && payment
      ? `Hola, ${row.name}. Te paso el link de Mercado Pago para la seña de ${name}: ${payment}`
      : `Hola, ${row.name}. Te escribimos de AURAH por tu solicitud de ${name}.`;
    const options = Object.entries(statuses).map(([key,label]) =>
      `<option value="${key}" ${row.status===key?'selected':''}>${label}</option>`).join('');
    return `<tr><td>${escape(row.created_at)} UTC</td><td>${escape(name)} × ${row.quantity}</td>
      <td>${escape(row.name)}<br><a href="${escape(link(row.phone,msg))}" target="_blank" rel="noopener noreferrer">${payment && row.status==='confirmada'?'Enviar link por WhatsApp':'Contactar por WhatsApp'}</a></td>
      <td><form method="post" action="/gestion-aurah/"><input type="hidden" name="id" value="${escape(row.id)}">
      <label>Estado<select name="status">${options}</select></label><label>Link de Mercado Pago <input name="payment" type="url" maxlength="512" value="${escape(payment)}"></label><button>Guardar</button></form></td></tr>`;
  }).join('');
  const stock = inventory.map(p => `<tr><td>${escape(p.brand+' · '+p.name)}</td><td>${escape(p.arrival)}</td>
    <td>${p.stock}</td><td>${counts.get(p.id+':nueva')?.units ?? 0}</td><td>${counts.get(p.id+':confirmada')?.units ?? 0}</td></tr>`).join('');
  return page('Gestión AURAH', `<p>${newRequests} solicitudes nuevas</p>${saved?'<p role="status">Cambios guardados.</p>':''}
    <h2>Reservas</h2><div class="table"><table><thead><tr><th>Fecha</th><th>Perfume</th><th>Cliente</th><th>Estado y seña</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="4">Todavía no hay solicitudes.</td></tr>'}</tbody></table></div>
    <h2>Matriz de stock</h2><div class="table"><table><thead><tr><th>Perfume</th><th>Disponibilidad web</th><th>Stock físico</th><th>Unidades solicitadas</th><th>Unidades confirmadas</th></tr></thead>
    <tbody>${stock}</tbody></table></div>`);
}


// Verifica el token firmado de Cloudflare Access (no alcanza con leer un encabezado, que se puede falsificar).
// Mientras ACCESS_TEAM_DOMAIN y ACCESS_AUD no estén configurados, el panel queda cerrado para todos.
const b64url = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')), c => c.charCodeAt(0));
async function accessEmail(request, env) {
  const team = env.ACCESS_TEAM_DOMAIN, aud = env.ACCESS_AUD;
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!team || !aud || !token) return null;
  try {
    const [h, p, sig] = token.split('.');
    const header = JSON.parse(new TextDecoder().decode(b64url(h)));
    const payload = JSON.parse(new TextDecoder().decode(b64url(p)));
    const auds = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (header.alg !== 'RS256' || !auds.includes(aud) || payload.iss !== 'https://' + team || payload.exp * 1000 < Date.now()) return null;
    const {keys} = await (await fetch('https://' + team + '/cdn-cgi/access/certs')).json();
    const jwk = keys.find(k => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, {name:'RSASSA-PKCS1-v1_5', hash:'SHA-256'}, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(sig), new TextEncoder().encode(h + '.' + p));
    return ok && payload.email ? String(payload.email).toLowerCase() : null;
  } catch { return null; }
}

export default { async fetch(request, env) {
  const url = new URL(request.url);
  const {pathname} = url;
  const post = request.method==='POST';
  if (post && request.headers.get('Origin') !== url.origin) return new Response('Forbidden',{status:403});
  try {
    if (pathname === '/gestion-aurah/') {
      const userEmail = await accessEmail(request, env);
      if (!userEmail || userEmail !== String(env.ADMIN_EMAIL ?? '').toLowerCase()) {
        return page('Acceso restringido','<p>Este panel es para la cuenta administradora de AURAH.</p>',403);
      }
      if (post) {
        const form = await request.formData();
        const id = String(form.get('id') ?? '');
        const status = String(form.get('status') ?? '');
        const payment = paymentUrl(String(form.get('payment') ?? '').trim());
        if (!idPattern.test(id) || !Object.hasOwn(statuses,status) || payment===null) {
          return page('Revisá la reserva','<p>Ingresá un enlace válido de Mercado Pago y un estado permitido.</p><a href="/gestion-aurah/">Volver al panel</a>',400);
        }
        await env.DB.prepare('UPDATE reservations SET status=?, payment_link=? WHERE id=?').bind(status,payment||null,id).run();
        return redirect('/gestion-aurah/?guardado=1');
      }
      return await panel(env.DB,url.searchParams.has('guardado'));
    }
    if (pathname === '/reservar/') {
      const product = products.get(url.searchParams.get('perfume'));
      if (product?.arrival !== 'Próximo ingreso' || product.stock !== 0) {
        return page('Reserva no disponible','<p>Revisá la disponibilidad actual de la fragancia en el catálogo.</p><a href="/explorar/">Ver catálogo</a>',404);
      }
      return post ? await submitReservation(request,env.DB,product) : reservationForm(product);
    }
    if (pathname === '/reserva-recibida/' && !post) return await confirmation(url,env.DB);
    if (request.method!=='GET' && request.method!=='HEAD') return new Response('Method not allowed',{status:405});
    return page('Página no encontrada','<a href="/explorar/">Volver al catálogo</a>',404);
  } catch {
    return page('El servicio no está disponible en este momento','<p>Podés volver a intentar o consultar con AURAH por WhatsApp.</p><a href="https://wa.me/5493584304516">Consultar por WhatsApp</a>',503);
  }
}};
