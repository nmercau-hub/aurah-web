const aurahPromotions = (() => {
  const currency = new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0
  });
  const ars = value => currency.format(value);
  const activeRules = () => aurahPromotionRules.filter(rule => rule.status === 'approved' && Number.isFinite(rule.minimum));
  const eligibleStates = new Set(['Disponible', 'Próximo ingreso', 'A pedido']);

  function subtotal(products) {
    const unique = new Map(products.filter(Boolean).map(product => [product.id, product]));
    return [...unique.values()].reduce((total, product) => {
      if (!eligibleStates.has(product.arrival) || !Number.isFinite(product.price) || product.price <= 0) return total;
      const quantity = Number.isInteger(product.quantity) && product.quantity > 0 ? product.quantity : 1;
      return total + Math.round(product.price * 100) * quantity;
    }, 0) / 100;
  }

  function progress(products) {
    const amount = subtotal(products);
    return activeRules().map(rule => ({ rule, remaining: Math.max(0, rule.minimum - amount) }));
  }

  return { activeRules, ars, progress, subtotal };
})();
