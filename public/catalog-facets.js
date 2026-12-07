function catalogAudience(product) {
  if (product.catalogAudience) return product.catalogAudience;
  const scores = product.sourceGuidance;
  if (!scores || !product.guidanceSource) return '';
  const ordered = ['Hombre', 'Mujer', 'Unisex'].sort((a, b) => (scores[b] || 0) - (scores[a] || 0));
  if ((scores[ordered[0]] || 0) < 65 || (scores[ordered[0]] || 0) - (scores[ordered[1]] || 0) < 15) return '';
  return ordered[0];
}

function catalogFamilies(product) {
  const patterns = {
    Fresca: /fresc/, 'Cítrica': /citric/, Amaderada: /amaderad|madera/,
    Dulce: /dulc|gourmand|avainill/, Oriental: /oriental|ambar/,
    Especiada: /especiad/, Floral: /floral/, 'Acuática': /acuatic|marin/,
    Frutal: /fruta/, Verde: /verde/, 'Aromática': /aromatic/
  };
  const accords = normalize((product.accords || []).join(' '));
  return Object.keys(patterns).filter(key => patterns[key].test(accords));
}

function catalogFormat(product) {
  const label = normalize([product.presentation, product.name].join(' '));
  if (/decant/.test(label)) return 'Decant';
  if (!product.presentation || product.presentationReview || /kit|set|splash|crema|lotion|shimmer|pack|[+]/.test(label)) return '';
  return /^\s*\d+(?:[.,]\d+)?\s*ml\s*$/i.test(product.presentation) ? 'Frasco completo' : '';
}

function catalogOffer(product) {
  return aurahPromotionsEnabled && product.offerApproved === true && Number.isFinite(product.regularPrice)
    && numericPrice(product) !== null && product.regularPrice > product.price;
}

(() => {
  const form = $('catalogFacetForm');
  if (!form) return;
  const slug = value => normalize(value).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const types = {'Perfumes árabes':'arabe','Perfumes de diseñador':'disenador','Perfumes de nicho':'nicho','Otras marcas':'otras'};
  const states = {'Disponible':'disponible','Próximo ingreso':'proximos','A pedido':'encargo','No disponible':'no-disponible'};
  const rows = catalog.map(product => ({
    product,
    marca: [product.brand],
    tipo: [types[catalogType(product)] || 'otras'],
    publico: [slug(catalogAudience(product))].filter(Boolean),
    familia: catalogFamilies(product).map(slug),
    estado: [states[product.arrival]],
    formato: [slug(catalogFormat(product))].filter(Boolean),
    search: normalize([product.name, product.brand, ...(product.accords || []), ...Object.values(product.notes || {}).flat()].join(' '))
  }));
  const dictionary = labels => labels.map(label => [slug(label), label]);
  const groups = [
    ['marca','Marca',[...new Set(catalog.map(p => p.brand))].sort((a,b) => a.localeCompare(b,'es')).map(brand => [brand,brand])],
    ['tipo','Tipo',[['arabe','Árabe'],['disenador','Diseñador'],['nicho','Nicho'],['otras','Otros o por verificar']]],
    ['publico','Público',dictionary(['Hombre','Mujer','Unisex'])],
    ['familia','Familia olfativa',dictionary(['Fresca','Cítrica','Amaderada','Dulce','Oriental','Especiada','Floral','Acuática','Frutal','Verde','Aromática'])],
    ['estado','Disponibilidad',[['disponible','En stock'],['proximos','Próximo ingreso'],['encargo','Por encargo'],['no-disponible','No disponible']]],
    ['formato','Presentación',dictionary(['Frasco completo','Decant']).filter(([key]) => rows.some(row=>row.formato.includes(key)))]
  ];
  $('catalogFacets').innerHTML = groups.map(([name,label,values]) => {
    const choices = values.map(([value,copy]) => {
      const count = rows.filter(row => row[name].includes(value)).length;
      return '<label class="catalog-option"><input type="checkbox" name="'+name+'" value="'+escapeHtml(value)+'"><span>'
        +escapeHtml(copy)+'</span><small>'+count+'</small></label>';
    });
    return choices.length ? '<fieldset><legend>'+label+'</legend><div class="catalog-options'+(name==='marca'?' catalog-brand-options':'')+'">'+choices.join('')+'</div></fieldset>' : '';
  }).join('');
  const selection = [...form.querySelectorAll('input[type="checkbox"]')];
  const search = $('search'), sort = $('catalogSort'), min = $('catalogMin'), max = $('catalogMax');
  const state = () => ({ checked:selection.filter(input=>input.checked).map(input=>[input.name,input.value]), search:search.value, sort:sort.value, min:min.value, max:max.value });
  function restore(values) {
    selection.forEach(input => input.checked = (values.checked || []).some(([name,value])=>name===input.name&&value===input.value));
    search.value=values.search||''; sort.value=values.sort||'recommended'; if(!sort.value)sort.value='recommended'; min.value=values.min||''; max.value=values.max||'';
  }
  const params = new URLSearchParams(location.search);
  restore({checked:groups.flatMap(([name])=>params.getAll(name).map(value=>[name,value])),search:params.get('q'),sort:params.get('orden')});
  const rankState = {'Disponible':0,'Próximo ingreso':1,'A pedido':2,'No disponible':3};
  const comparators = {
    recommended:(a,b)=>Number(b.stockQuantity>0)-Number(a.stockQuantity>0) || rankState[a.arrival]-rankState[b.arrival] || Number(!!b.currentCatalog)-Number(!!a.currentCatalog) || Number(!!b.notesSource)-Number(!!a.notesSource),
    new:(a,b)=>(Date.parse(b.addedAt)||0)-(Date.parse(a.addedAt)||0)||Number(b.arrival==='Próximo ingreso')-Number(a.arrival==='Próximo ingreso'),
    'price-low':(a,b)=>(numericPrice(a)??Infinity)-(numericPrice(b)??Infinity),
    'price-high':(a,b)=>(numericPrice(b)??-Infinity)-(numericPrice(a)??-Infinity),
    name:(a,b)=>a.name.localeCompare(b.name,'es'),
    offers:(a,b)=>Number(catalogOffer(b))-Number(catalogOffer(a))
  };
  function results() {
    const current = state(), active = new Map();
    for (const [name,value] of current.checked) active.set(name,[...(active.get(name)||[]),value]);
    const hasRange = current.min !== '' || current.max !== '';
    const floor = current.min === '' ? 0 : Number(current.min);
    const ceiling = current.max === '' ? Infinity : Number(current.max);
    $('catalogPriceError').hidden = floor <= ceiling;
    const terms = normalize(current.search.trim()).split(/\s+/).filter(Boolean);
    const matches = rows.filter(row => {
      if (!terms.every(term=>row.search.includes(term))) return false;
      for (const [key, values] of active) if (!values.some(value=>row[key].includes(value))) return false;
      const price = numericPrice(row.product);
      return !hasRange || (price !== null && price >= floor && price <= ceiling);
    }).map(row=>row.product);
    const order = comparators[current.sort] || comparators.recommended;
    const controls = selection.filter(input=>input.checked);
    $('filterCount').textContent = controls.length + Number(hasRange) || '';
    $('activeFacets').innerHTML = controls.map(input=>'<button type="button" data-remove-facet="'+selection.indexOf(input)+'">'
      +escapeHtml(input.parentElement.querySelector('span').textContent)+' <span aria-hidden="true">×</span></button>').join('')
      +(current.sort==='offers'&&!matches.some(catalogOffer)?'<p>No hay ofertas vigentes en estos resultados.</p>':'');
    return matches.sort(order);
  }
  window.shopCatalog = { results, state, restore };
  const redraw = () => {visibleCount=12;render();};
  form.addEventListener('submit',event=>event.preventDefault());
  form.addEventListener('input',redraw);
  search.addEventListener('input',redraw);
  sort.addEventListener('change',redraw);
  $('resetFacets').addEventListener('click',()=>{restore({});redraw()});
  $('activeFacets').addEventListener('click',event=>{
    const button=event.target.closest('[data-remove-facet]');
    if(button){selection[Number(button.dataset.removeFacet)].checked=false;redraw();$('activeFacets').querySelector('button')?.focus();}
  });
  const mobile = matchMedia('(max-width: 760px)');
  const adaptPanel = () => {$('catalogFilters').open=!mobile.matches;};
  mobile.addEventListener('change',adaptPanel);
  adaptPanel();
  render();
})();
