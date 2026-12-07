// Brand discovery reuses existing catalog records, prices, images and product sheets.
(()=>{
const choices=document.getElementById('brandChoices'),panel=document.getElementById('brandShowcase');
if(!choices||!panel)return;
const preferred=['Lattafa','Rasasi','Armaf','Afnan','French Avenue','Maison Alhambra','Al Haramain'];
const names=[...new Set(catalog.filter(p=>p.brand&&p.brand!=='Marca a confirmar').map(p=>p.brand))].sort((a,b)=>{const x=preferred.indexOf(a),y=preferred.indexOf(b);return(x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'es')});
const introductions={
Lattafa:'Dulzura, especias y maderas: descubrí los distintos matices de Lattafa en nuestra selección, desde perfiles cálidos hasta aromas frescos.',
Rasasi:'Explorá nuestra selección de Rasasi: frescura acuática, frutas y contrastes aromáticos para encontrar tu propia forma de dejar huella.',
Armaf:'Del frescor cotidiano a los acordes cálidos y amaderados: conocé las distintas facetas de Armaf que reúne AURAH.',
Afnan:'Una selección para recorrer distintos momentos: descubrí los perfiles frescos, dulces y amaderados de Afnan presentes en AURAH.',
'French Avenue':'Texturas aromáticas y contrastes por descubrir. Explorá las fragancias de French Avenue seleccionadas por AURAH.',
'Maison Alhambra':'Descubrí los perfiles olfativos de Maison Alhambra en AURAH y encontrá el aroma que acompaña tu estilo.',
'Al Haramain':'Recorré la selección de Al Haramain en AURAH: distintas interpretaciones de frutas, dulzura y maderas, según la fragancia.'
};
choices.innerHTML=names.map(name=>`<button type="button" data-brand-discover="${escapeHtml(name)}" aria-controls="brandShowcase" aria-expanded="false"><span>${escapeHtml(name)}</span><small>Explorar la casa</small></button>`).join('');
let current=null;
function scrollTo(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});el.focus({preventScroll:true})}
function show(name, shouldScroll=true){current=name;const records=catalog.filter(p=>p.brand===name).sort((a,b)=>Number(!!b.stockPurchase)-Number(!!a.stockPurchase)||Number(!!b.image)-Number(!!a.image)||Number(!!b.notesSource)-Number(!!a.notesSource)).slice(0,3);panel.hidden=false;
choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.brandDiscover===name)));
panel.innerHTML=`<div class="brand-introduction"><div><p class="eyebrow">LA SELECCIÓN DE AURAH</p><h2>${escapeHtml(name)}</h2><p>${escapeHtml(introductions[name]||'Conocé los perfumes de '+name+' presentes en nuestro catálogo. Explorá sus notas y descubrí cuál conecta con tu esencia.')}</p></div><button type="button" class="button outline" data-close-brand>Volver a las marcas</button></div><div class="brand-products">${records.map(p=>`<article class="brand-product"><div class="brand-photo">${imageMarkup(p)}</div><div class="brand-product-copy"><p class="eyebrow">${escapeHtml(p.brand)}</p><h3>${escapeHtml(p.name)}</h3><p class="brand-presentation">${escapeHtml(presentationLabel(p))}</p><p class="brand-availability">${escapeHtml(availabilityLabel(p))}</p><p class="brand-smell">${p.simpleDescription?escapeHtml(p.simpleDescription):scentDescription(p)}</p><p class="brand-price">${escapeHtml(priceLabel(p))}</p><button type="button" class="button outline" data-brand-detail="${escapeHtml(p.id)}">Ver perfume</button></div></article>`).join('')}</div><button type="button" class="button gold brand-explore-all" data-brand-all>Explorar toda la marca</button>`;
if(shouldScroll)scrollTo(panel);
}
const initial = new URLSearchParams(location.search).get('marca');
if(names.includes(initial))show(initial,false);
choices.addEventListener('click',e=>{const b=e.target.closest('[data-brand-discover]');if(b)show(b.dataset.brandDiscover)});
panel.addEventListener('click',e=>{
const detail=e.target.closest('[data-brand-detail]');if(detail){goToProduct(detail.dataset.brandDetail, current);return}
if(e.target.closest('[data-close-brand]')){panel.hidden=true;const button=[...choices.querySelectorAll('button')].find(b=>b.dataset.brandDiscover===current);choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded','false'));if(button)scrollTo(button)}
if(e.target.closest('[data-brand-all]'))location.assign('/explorar/?marca='+encodeURIComponent(current));
});
})();
