(() => {
  const trigger = document.getElementById('openShopMenu');
  const menu = document.getElementById('shopMenu');
  if (trigger && menu) {
    trigger.addEventListener('click', () => {
      menu.showModal();
      trigger.setAttribute('aria-expanded', 'true');
    });
    menu.addEventListener('cancel', () => trigger.setAttribute('aria-expanded', 'false'));
    menu.addEventListener('close', () => {
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    });
    menu.addEventListener('click', event => {
      if (event.target === menu) {
        const bounds = menu.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) menu.close();
      }
    });
    for (const link of menu.querySelectorAll('nav a')) {
      const target = new URL(link.href);
      if (target.pathname === location.pathname && !target.hash) link.setAttribute('aria-current', 'page');
      link.addEventListener('click', () => menu.close());
    }
  }
  if (typeof aurahPromotions === 'undefined') return;

  document.getElementById('selection')?.addEventListener('change', event => {
    if (event.target.name === 'shop-benefit') updateShare();
  });

})();

function shopBenefitsMarkup(products, canChoose = false, preference = '') {
  if (typeof aurahPromotions === 'undefined') return '';
  const amount = aurahPromotions.subtotal(products);
  const progress = aurahPromotions.progress(products);
  if (!products.length || !progress.length) return '';
  const rows = progress.map(({ rule, remaining }) => {
    const status = remaining
      ? 'Faltan ' + aurahPromotions.ars(remaining)
      : 'Alcanzaste el mínimo';
    return '<li><strong>' + escapeHtml(rule.label) + '</strong><span>' + escapeHtml(status) + '</span></li>';
  });
  if (!amount && !canChoose) {
    return '<aside class="shop-benefits"><strong>Beneficios de tu compra</strong>'
      + '<p>AURAH confirma el precio y la elegibilidad de este perfume por WhatsApp.</p>'
      + '<a href="/promociones/">Ver mínimos y condiciones</a></aside>';
  }
  const reached = progress.filter(entry => entry.remaining === 0);
  const options = reached.map(({ rule }) =>
    '<label><input type="radio" name="shop-benefit" value="' + escapeHtml(rule.id) + '"'
      + (preference === rule.id ? ' checked' : '') + '> ' + escapeHtml(rule.label) + '</label>'
  ).join('');
  const keepPreference = reached.some(({ rule }) => rule.id === preference);
  const chooser = canChoose && options
    ? '<fieldset class="shop-benefit-choice"><legend>Elegí un beneficio para consultar</legend>'
      + '<label><input type="radio" name="shop-benefit" value=""' + (keepPreference ? '' : ' checked')
      + '> Lo confirmo después</label>' + options + '</fieldset>' : '';
  return '<aside class="shop-benefits"><strong>Beneficios de tu compra</strong><p>'
    + (canChoose ? 'Subtotal elegible: ' : 'Este perfume suma: ') + aurahPromotions.ars(amount)
    + '</p><ul class="shop-benefit-progress">' + rows.join('') + '</ul>' + chooser
    + '<p>Un beneficio por compra. Confirmá precio, disponibilidad y beneficio por WhatsApp.</p>'
    + '<a href="/promociones/">Ver condiciones de las promociones</a></aside>';
}

function shopBenefitPreference() {
  return document.querySelector('#selection input[name="shop-benefit"]:checked')?.value || '';
}

function shopConsultationText(message) {
  const id = shopBenefitPreference();
  if (!id || typeof aurahPromotions === 'undefined') return message;
  const rule = aurahPromotions.activeRules().find(offer => offer.id === id);
  return rule ? message + '\n\nBeneficio que quisiera consultar: ' + rule.label + '.' : message;
}
