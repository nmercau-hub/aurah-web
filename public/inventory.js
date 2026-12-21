const physicalInventory = {
  "maison-alhambra-salvo-elixir": 1, // 18/12 noche: se vendió 1
  "hawas-kobra": 1, // 18/12 17 h: stock actual del pedido 9
  // Pedido mayorista del 08/12/2026 (1 unidad de cada uno)
  "yara": 1,
  "lattafa-fakhar-rose": 1,
  "armaf-club-de-nuit-woman": 1,
  "maison-alhambra-la-vivacite-intensa": 1,
  // Pedido 9 de Cocoo Chic (24/11/2026), llegó el 18/12/2026. Cantidades según el detalle de stock del 18/12 17 h
  "lattafa-honor-and-glory": 1,
  "afnan-9pm-rebel": 1,
  "hawas-verde": 1,
  "hawas-tropical": 1,
  "rasasi-hawas-malibu": 1, // 18/12 noche: se vendió 1
  "rasasi-hawas-atlantis": 1,
  "armaf-mandarin-elixir": 1,
  "nitro-red-intensely": 1,
  "dynasty": 1,
  "lattafa-vintage-radio": 1,
  "tropical": 1,
  "aquatica": 1, // 21/12: 1 unidad con frasco abierto, promo $65.000
  "lattafa-jasoor": 1, // 21/12: 1 unidad con frasco abierto, promo $50.000
  "hawas-ice": 2, // 21/12: quedan los 2 del pedido de Cocoo Chic
  "bharara-king": 2, // 21/12: 2 en stock (Fraganti + Mercado Libre); precio $120.000
  "rayhaan-jungle-vibe": 1, // 19/12: ingresa 1 unidad, costo $46.000
  "french-avenue-vulcan-feu": 1,
  "musamam-black-intense": 1,
  "club-de-nuit-precieux": 1,
  "arabiyat-prestige-noir-absolu": 1,
  "arabiyat-prestige-revolt-uncaged": 1,
  "armaf-match-point": 1, // costo $42.000
  "khamrah-waha": 1
};
// 20/12: 9AM Dive entregado como premio del sorteo de Navidad: pasa a "Por encargo".
// 20/12: vendidos CDN Iconic, Momento, Khamrah, Yeah!, Hawas for Him: pasan a "Por encargo".
// 19/12 noche: Odyssey Aqua no está en stock: pasa a "Por encargo".
// 19/12 noche: vendidos Salvo EDP y Hawas Ice: pasan a "Por encargo".
// 19/12: Opulent Dubai se lo quedó Nahuel a precio de costo: pasa a "Por encargo".
// 19/12: Shuhrah Pour Homme a $75.000 por encargo. La unidad abierta queda como probador (no se vende).
// Perfumes del pedido 9: disponibles a precio común, sin la promo de Navidad (ver navidad.js).
const aurahNoChristmasPromo = new Set(["aquatica","lattafa-jasoor","bharara-king","rayhaan-jungle-vibe","rasasi-shuhrah-pour-homme","momento","khamrah-waha","armaf-odyssey-go-mango","opulent-dubai","armaf-match-point","armaf-odyssey-mandarin-sky","hawas-kobra","lattafa-honor-and-glory","maison-alhambra-salvo-edp","afnan-9pm-rebel","hawas-verde","hawas-tropical","rasasi-hawas-malibu","hawas-ice","lattafa-jasoor","armaf-odyssey-aqua","lattafa-khamrah","9pm-night-out","rasasi-hawas-atlantis","armaf-mandarin-elixir","nitro-red-intensely","dynasty","lattafa-vintage-radio","club-de-nuit-iconic","tropical","french-avenue-vulcan-feu","musamam-black-intense","club-de-nuit-precieux","arabiyat-prestige-noir-absolu","arabiyat-prestige-revolt-uncaged"]);
// 18/12/2026 (noche): vendidos Bharara King, 9PM Night Out, Odyssey Mandarin Sky, Odyssey Go Mango y Mayar: pasan a "Por encargo" (A pedido). Salvo Elixir, Hawas Malibu y Hawas Ice: quedan 1 unidad de cada uno.
// Actualizado el 18/12/2026: llegó el pedido 9 (pasa de "Próximo ingreso" a "Disponible"). 16/12/2026: Yara Candy, Hawas Tropical y Aquatica vendidos: pasan a "Por encargo" (A pedido). Antes (08/12/2026): stock que queda de la 1ª compra + pedido mayorista del 08/12. El pedido 9 figura como "Próximo ingreso".
for (const product of catalog) {
  if (!Object.hasOwn(physicalInventory, product.id)) continue;
  const quantity = physicalInventory[product.id];
  if (quantity === 0 && product.arrival === 'Próximo ingreso') continue;
  product.stockQuantity = quantity;
  product.arrival = quantity > 0 ? 'Disponible' : 'No disponible';
}
