// The cart is a local purchase request. Only AURAH can confirm stock and payment conditions.
const aurahCart = (() => {
  const storageKey = 'aurah-cart-v1';
  const products = new Map(catalog.map(product => [product.id, product]));

  function quantityLimit(id) {
    return products.get(id)?.stockQuantity ?? 0;
  }

  function canAdd(id) {
    const product = products.get(id);
    return !!product && quantityLimit(id) > 0 && product.arrival === 'Disponible' && Number.isFinite(product.price) && product.price > 0;
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      const entries = Array.isArray(saved?.entries) ? saved.entries : [];
      return {
        entries: new Map(entries.filter(entry => Array.isArray(entry) && canAdd(entry[0])
          && Number.isInteger(entry[1]) && entry[1] > 0).map(([id, quantity]) => [id, Math.min(quantity, quantityLimit(id))])),
        benefit: typeof saved?.benefit === 'string' ? saved.benefit : ''
      };
    } catch {
      return { entries: new Map(), benefit: '' };
    }
  }

  let { entries, benefit } = load();
  const lines = () => [...entries].map(([id, quantity]) => ({ ...products.get(id), quantity }));
  const count = () => [...entries.values()].reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = () => lines().reduce((sum, product) => sum + Math.round(product.price * 100) * product.quantity, 0) / 100;
  const progress = () => aurahPromotions.progress(lines());
  const available = () => progress().filter(entry => entry.remaining === 0).map(entry => entry.rule);

  function save() {
    if (!available().some(rule => rule.id === benefit)) benefit = '';
    try { localStorage.setItem(storageKey, JSON.stringify({ entries: [...entries], benefit })); } catch {}
    document.dispatchEvent(new Event('aurah-cart:change'));
  }

  function setQuantity(id, quantity) {
    if (!canAdd(id) || !Number.isInteger(quantity) || quantity < 0 || quantity > quantityLimit(id)) return false;
    if (quantity === 0) entries.delete(id);
    else entries.set(id, quantity);
    save();
    return true;
  }

  function selectBenefit(id) {
    if (id && !available().some(rule => rule.id === id)) return;
    benefit = id;
    save();
  }

  function selectedBenefit() {
    return available().find(rule => rule.id === benefit);
  }

  function whatsappMessage() {
    const items = lines().map(product => product.brand + ' · ' + product.name
      + ' · Presentación: ' + presentationLabel(product) + ' — Cantidad: ' + product.quantity + ' · Precio publicado por unidad: ' + money(product.price)
      + ' · Subtotal: ' + money(product.price * product.quantity)
      + (product.arrival !== 'Disponible' ? ' · Requiere confirmar disponibilidad (' + availabilityLabel(product) + ')' : ''));
    const chosen = selectedBenefit();
    return [
      '¡Hola, AURAH! Quisiera confirmar la disponibilidad de este pedido:', '',
      ...items, '', 'Subtotal de perfumes: ' + money(subtotal()),
      'Total estimado: ' + money(subtotal()) + ' (envío y condiciones a confirmar).',
      ...(chosen ? ['Beneficio elegido: ' + chosen.label + (chosen.shippingCap ? ' hasta ' + money(chosen.shippingCap) : '') + '.'] : []),
      '¿Me confirman el stock, los precios, la entrega y los medios de pago? Quedo a la espera para coordinar los próximos pasos.'
    ].join('\n');
  }

  function sync() {
    ({ entries, benefit } = load());
    document.dispatchEvent(new Event('aurah-cart:change'));
  }
  addEventListener('storage', event => { if (event.key === storageKey || event.key === null) sync(); });
  addEventListener('pageshow', event => { if (event.persisted) sync(); });
  return { canAdd, quantityLimit, quantity: id => entries.get(id) || 0, lines, count, subtotal,
    progress, available, setQuantity, selectBenefit, selectedBenefit, whatsappMessage };
})();

function cartActionMarkup(product, className = 'button gold', quoteHref = '') {
  if (aurahCart.canAdd(product.id)) {
    return '<button type="button" class="' + className + '" data-cart-add="' + escapeHtml(product.id)
      + '" aria-label="Agregar ' + escapeHtml(product.name) + ' al carrito">Agregar al carrito</button>';
  }
  if (product.arrival === 'Próximo ingreso') {
    return '<a class="' + className + '" href="/reservar/?perfume=' + encodeURIComponent(product.id) + '">Reservar</a>';
  }
  if (product.arrival === 'No disponible' || product.stockQuantity === 0) {
    return '<button type="button" class="' + className + '" disabled>No disponible</button>';
  }
  const url = quoteHref || 'https://wa.me/5493584304516?text=' + encodeURIComponent(
    '¡Hola, AURAH! Quisiera consultar cotización y disponibilidad de ' + product.brand + ' · ' + product.name + '.'
  );
  return '<a class="' + className + '" href="' + escapeHtml(url)
    + '" target="_blank" rel="noopener noreferrer">Consultar cotización</a>';
}

(() => {
  const escape = value => escapeHtml(value);
  const root = document.querySelector('[data-cart-page]');
  const notice = 'Antes de finalizar tu compra, necesitamos confirmar la disponibilidad de los perfumes seleccionados. Enviá tu pedido a AURAH y te responderemos con la confirmación de stock y los próximos pasos.';
  let contactIndex = 0;

  function orderWhatsAppUrl() {
    return aurahWhatsApp.urlFor(aurahWhatsApp.contacts[contactIndex], aurahCart.whatsappMessage());
  }

  function updateCount() {
    const count = document.getElementById('cartCount');
    if (count) count.textContent = aurahCart.count();
    document.querySelector('.shop-cart-link')?.setAttribute('aria-label', 'Carrito, ' + aurahCart.count() + ' unidades');
  }

  function render() {
    updateCount();
    if (!root) return;
    const reviewing = root.dataset.cartPage === 'review';
    const lines = aurahCart.lines();
    if (!lines.length) {
      root.innerHTML = '<p>Tu carrito está vacío.</p><a class="button gold" href="/explorar/">Explorar perfumes</a>';
      return;
    }
    const items = lines.map(product => {
      const id = escape(product.id), name = escape(product.name);
      const quantity = reviewing ? '<p>Cantidad: ' + product.quantity + '</p>'
        : '<div class="shop-cart-quantity"><button type="button" data-cart-adjust="-1" data-item="' + id
          + '" aria-label="Restar una unidad de ' + name + '"' + (product.quantity === 1 ? ' disabled' : '')
          + '>−</button><output aria-label="Cantidad de ' + name + '">' + product.quantity + '</output>'
          + '<button type="button" data-cart-adjust="1" data-item="' + id + '" aria-label="Sumar una unidad de ' + name
          + '"' + (product.quantity >= aurahCart.quantityLimit(product.id) ? ' disabled' : '') + '>+</button></div>'
          + '<button type="button" class="shop-cart-remove" data-cart-remove="' + id
          + '" aria-label="Quitar ' + name + '">Quitar</button>';
      return '<li class="shop-cart-item">' + (product.image ? '<img width="72" height="72" loading="lazy" alt="" src="' + escape(product.image) + '">' : '')
        + '<div><p class="shop-promo-status">' + escape(product.brand) + '</p><h2><a href="/perfumes/' + id + '/">' + name + '</a></h2><p>'
        + escape(availabilityLabel(product)) + ' · ' + escape(presentationLabel(product)) + '</p><p>'
        + money(product.price) + ' por unidad</p>' + quantity + '</div><strong>' + money(product.price * product.quantity) + '</strong></li>';
    }).join('');
    const benefitProgress = aurahCart.progress();
    const progress = benefitProgress.map(({ rule, remaining }) => '<li><strong>' + escape(rule.label) + '</strong><span>'
      + (remaining ? 'Faltan ' + money(remaining) : 'Alcanzaste el mínimo') + '</span></li>').join('');
    const chosen = aurahCart.selectedBenefit();
    const options = aurahCart.available().map(rule => '<label><input type="radio" name="cart-benefit" value="' + rule.id
      + '"' + (chosen?.id === rule.id ? ' checked' : '') + '> ' + escape(rule.label)
      + (rule.shippingCap ? ' hasta ' + money(rule.shippingCap) : '') + '</label>').join('');
    const chooser = options
      ? '<fieldset class="shop-benefit-choice"><legend>Elegí un beneficio</legend><label><input type="radio" name="cart-benefit" value=""'
        + (!chosen ? ' checked' : '') + '> Elegir más tarde</label>' + options + '</fieldset>' : '';
    const contactOptions = reviewing ? aurahWhatsApp.contacts.map((contact, index) =>
      '<option value="' + index + '"' + (index === contactIndex ? ' selected' : '') + '>'
      + escape(contact.label) + '</option>').join('') : '';
    root.innerHTML = '<p class="shop-cart-notice">' + (reviewing ? notice : 'La disponibilidad se confirma con AURAH. Tu carrito guarda una solicitud de compra.') + '</p>'
      + '<ul class="shop-cart-items">' + items + '</ul><p class="shop-cart-total"><strong>Subtotal de perfumes</strong><strong>' + money(aurahCart.subtotal()) + '</strong></p>'
      + '<p class="shop-cart-notice">Si necesitás envío, consultá el costo según tu destino y la modalidad de entrega antes de confirmar el pedido.</p>'
      + (benefitProgress.length
        ? '<aside class="shop-benefits"><h2>Beneficios de tu compra</h2><ul class="shop-benefit-progress">' + progress + '</ul>'
          + chooser + '<p>Un beneficio por pedido. AURAH confirma el decant disponible o el costo final del flete. El envío queda fuera del subtotal.</p>'
          + '<a href="/promociones/">Ver condiciones</a></aside>'
        : '')
      + (reviewing ? '<label class="cart-whatsapp-choice">¿A quién querés enviar tu pedido?'
        + '<select id="cartWhatsAppContact">' + contactOptions + '</select></label>' : '')
      + '<div class="shop-cart-actions">' + (reviewing
        ? '<a class="button gold" id="confirmStock" data-whatsapp-direct href="' + escape(orderWhatsAppUrl()) + '" target="_blank" rel="noopener noreferrer">Confirmar disponibilidad por WhatsApp</a><a class="button outline" href="/carrito/">Editar carrito</a>'
        : '<a class="button gold" href="/carrito/revisar/">Revisar pedido</a><a class="button outline" href="/explorar/">Seguir explorando</a>') + '</div>';
  }

  document.addEventListener('click', event => {
    const add = event.target.closest('[data-cart-add]');
    if (add) {
      const id = add.dataset.cartAdd;
      const added = aurahCart.setQuantity(id, aurahCart.quantity(id) + 1);
      toast(added ? 'Perfume agregado al carrito' : 'Ya alcanzaste el máximo de unidades disponibles');
      return;
    }
    const control = event.target.closest('[data-cart-adjust], [data-cart-remove]');
    if (!root?.contains(control)) return;
    const id = control.dataset.item || control.dataset.cartRemove;
    if (control.dataset.cartRemove) {
      aurahCart.setQuantity(id, 0);
      root.querySelector('[data-cart-remove], a')?.focus({ preventScroll: true });
      return;
    }
    const adjustment = Number(control.dataset.cartAdjust);
    aurahCart.setQuantity(id, aurahCart.quantity(id) + adjustment);
    const sameControl = root.querySelector('[data-cart-adjust="' + adjustment + '"][data-item="' + CSS.escape(id) + '"]');
    (sameControl?.disabled ? sameControl.parentElement.querySelector('button:enabled') : sameControl)?.focus({ preventScroll: true });
  });

  root?.addEventListener('change', event => {
    if (event.target.id === 'cartWhatsAppContact') {
      contactIndex = Number(event.target.value);
      root.querySelector('#confirmStock').href = orderWhatsAppUrl();
      return;
    }
    if (event.target.name !== 'cart-benefit') return;
    const value = event.target.value;
    aurahCart.selectBenefit(value);
    root.querySelector('input[name="cart-benefit"]:checked')?.focus({ preventScroll: true });
  });
  document.addEventListener('aurah-cart:change', render);
  document.addEventListener('DOMContentLoaded', render);
})();
