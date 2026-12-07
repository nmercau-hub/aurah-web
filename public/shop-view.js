// Preserve bookmarks created before the store was split into independent pages.
(() => {
  const formerSections = {
    marcas: '/marcas/', colecciones: '/colecciones/', miniCatalog: '/colecciones/',
    explorar: '/explorar/#coleccion', coleccion: '/explorar/', buscar: '/explorar/',
    products: '/explorar/', 'buscamos-tu-perfume': '/buscar-perfume/', sourcingForm: '/buscar-perfume/',
    'aurah-femme': '/femme/', 'femme-advisor': '/femme/', 'femme-catalog': '/femme/',
    'descubri-tu-esencia': '/asesor/', ritual: '/asesor/', promociones: '/promociones/',
    'decants-aurah': '/decants/', universo: '/', envios: '/ayuda/',
    'como-reservar': '/ayuda/', pagos: '/ayuda/', 'reservas-condiciones': '/ayuda/',
    'como-comprar': '/ayuda/', 'preguntas-frecuentes': '/ayuda/', contacto: '/ayuda/',
    'proximos-ingresos': '/'
  };
  const id = location.hash.slice(1);
  if (location.pathname === '/' && id === 'descubri-tu-esencia') return;
  const target = formerSections[id];
  if (target && target !== location.pathname) {
    location.replace(target.includes('#') ? target : target + location.search + location.hash);
  }
})();
