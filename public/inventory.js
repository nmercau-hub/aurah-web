const physicalInventory = {
  "armaf-odyssey-mandarin-sky": 2,
  "maison-alhambra-salvo-elixir": 2,
  "hawas-kobra": 1,
  "9am-dive": 1,
  "aquatica": 1
};
// Actualizado el 07/12/2026: stock que queda de la 1ª compra. El pedido 9 figura como "Próximo ingreso".
for (const product of catalog) {
  if (!Object.hasOwn(physicalInventory, product.id)) continue;
  const quantity = physicalInventory[product.id];
  if (quantity === 0 && product.arrival === 'Próximo ingreso') continue;
  product.stockQuantity = quantity;
  product.arrival = quantity > 0 ? 'Disponible' : 'No disponible';
}
