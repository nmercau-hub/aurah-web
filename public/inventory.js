const physicalInventory = {
  "9am-dive": 1,
  "9pm": 1,
  "armaf-odyssey-mandarin-sky": 2,
  "club-de-nuit-sillage": 0,
  "maison-alhambra-salvo-elixir": 2,
  "hawas-ice": 0,
  "hawas-tropical": 1,
  "hawas-kobra": 1,
  "aquatica": 2,
  "lattafa-khamrah": 0,
  "rasasi-hawas-malibu": 0
};
for (const product of catalog) {
  if (!Object.hasOwn(physicalInventory, product.id)) continue;
  const quantity = physicalInventory[product.id];
  if (quantity === 0 && product.arrival === 'Próximo ingreso') continue;
  product.stockQuantity = quantity;
  product.arrival = quantity > 0 ? 'Disponible' : 'No disponible';
}
