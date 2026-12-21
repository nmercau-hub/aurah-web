// Promo Navidad AURAH: desde el 21/12 10% OFF en toda la página, hasta el 24/12/2026 inclusive (hora Argentina).
// Se activa y se desactiva sola por fecha. Para cambiar el descuento, editar `discount`.
const aurahChristmasPromo = (() => {
  const start = Date.parse('2026-12-16T00:00:00-03:00');
  const end = Date.parse('2026-12-25T00:00:00-03:00');
  // 21/12/2026: 10% OFF en toda la página (todos los perfumes con precio, en stock y por encargo).
  const discount = 0.10;
  const label = 'Navidad −10%';
  const now = Date.now();
  const active = now >= start && now < end;
  const products = [];
  if (active) {
    for (const product of catalog) {
      if (typeof product.price !== 'number' || !(product.price > 0)) continue;
      const hadOffer = Number.isFinite(product.regularPrice) && product.regularPrice > product.price;
      if (!hadOffer) product.regularPrice = product.price;
      // Redondeo hacia abajo a $100: el descuento nunca es menor al 10%.
      product.price = Math.floor(product.price * (1 - discount) / 100) * 100;
      product.offerApproved = true;
      product.promoLabel = hadOffer && product.promoLabel ? product.promoLabel + ' + ' + label : label;
      products.push(product);
    }
  }
  if (active && products.length) {
    const show = () => {
      if (document.getElementById('aurahXmasBar')) return;
      const bar = document.createElement('a');
      bar.id = 'aurahXmasBar';
      bar.href = '/explorar/#coleccion';
      bar.textContent = 'Navidad AURAH · 10% OFF en toda la página · Hasta el 24/12 inclusive';
      bar.style.cssText = 'display:block;padding:10px 16px;background:#d5bd90;color:#121310;text-align:center;font:600 .9rem/1.35 Arial,sans-serif;text-decoration:none;letter-spacing:.02em;position:relative;z-index:50';
      document.body.prepend(bar);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
  }
  return { active, discount, label, products };
})();
