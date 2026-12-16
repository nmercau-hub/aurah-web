const physicalInventory = {
  "armaf-odyssey-mandarin-sky": 2,
  "maison-alhambra-salvo-elixir": 2,
  "hawas-kobra": 1,
  "9am-dive": 1,
  "aquatica": 0, // Vendido, sin stock (16/12/2026)
  // Pedido mayorista del 08/12/2026 (1 unidad de cada uno)
  "yara": 1,
  "lattafa-yara-candy": 0, // Vendido el 16/12/2026
  "lattafa-fakhar-rose": 1,
  "lattafa-mayar-natural": 1,
  "armaf-club-de-nuit-woman": 1,
  "bharara-king": 1,
  "maison-alhambra-la-vivacite-intensa": 1,
  "yeah": 1,
  "hawas-for-him": 1,
  // Vendidos, sin unidades (16/12/2026)
  "hawas-tropical": 0
};
// Actualizado el 16/12/2026: Yara Candy, Hawas Tropical y Aquatica vendidos, sin stock. Antes (08/12/2026): stock que queda de la 1ª compra + pedido mayorista del 08/12. El pedido 9 figura como "Próximo ingreso".
for (const product of catalog) {
  if (!Object.hasOwn(physicalInventory, product.id)) continue;
  const quantity = physicalInventory[product.id];
  if (quantity === 0 && product.arrival === 'Próximo ingreso') continue;
  product.stockQuantity = quantity;
  product.arrival = quantity > 0 ? 'Disponible' : 'No disponible';
}
