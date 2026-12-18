// Promo Navidad AURAH: 15% OFF en perfumes con stock físico, del 16/12 al 23/12/2026 inclusive (hora Argentina).
// Se activa y se desactiva sola por fecha. Para cambiar el descuento, editar `discount`.
const aurahChristmasPromo = (() => {
  const start = Date.parse('2026-12-16T00:00:00-03:00');
  const end = Date.parse('2026-12-24T00:00:00-03:00');
  const discount = 0.15;
  const label = 'Navidad −15%';
  // Precios fijos de Navidad que reemplazan al 15% (16/12/2026: Bharara King a $115.000).
  const fixedPrices = { 'bharara-king': 115000 };
  const now = Date.now();
  const active = now >= start && now < end;
  const products = [];
  if (active) {
    for (const product of catalog) {
      if (!(product.stockQuantity > 0) || product.arrival !== 'Disponible') continue;
      if (typeof aurahNoChristmasPromo !== 'undefined' && aurahNoChristmasPromo.has(product.id)) continue; // pedido 9: precio común
      if (typeof product.price !== 'number' || !(product.price > 0)) continue;
      product.regularPrice = product.price;
      // Redondeo hacia abajo a $100: el descuento nunca es menor al 15%.
      const fixed = fixedPrices[product.id];
      product.price = Number.isFinite(fixed) && fixed < product.regularPrice
        ? fixed
        : Math.floor(product.price * (1 - discount) / 100) * 100;
      product.offerApproved = true;
      product.promoLabel = Number.isFinite(fixed) ? 'Precio Navidad' : label;
      products.push(product);
    }
  }
  if (active && products.length) {
    const show = () => {
      if (document.getElementById('aurahXmasBar')) return;
      const bar = document.createElement('a');
      bar.id = 'aurahXmasBar';
      bar.href = '/explorar/?estado=disponible#coleccion';
      bar.textContent = 'Navidad AURAH · Hasta 15% OFF en perfumes seleccionados en stock · Hasta el 23/12 o agotar stock';
      bar.style.cssText = 'display:block;padding:10px 16px;background:#d5bd90;color:#121310;text-align:center;font:600 .9rem/1.35 Arial,sans-serif;text-decoration:none;letter-spacing:.02em;position:relative;z-index:50';
      document.body.prepend(bar);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
  }
  return { active, discount, label, products };
})();
