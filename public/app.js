function availabilityLabel(p){if(p.stockQuantity===0)return 'No disponible';return p.arrival==='Próximo ingreso'?'Próximo ingreso · Llega esta semana':p.arrival==='A pedido'?(typeof standardLeadTime==='function'&&standardLeadTime(p)?'Por encargo · Hasta 5 días hábiles':'Por encargo · Plazo a confirmar'):p.arrival}
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let selected=[];try{const saved=JSON.parse(localStorage.getItem('aurah-selection')||'[]');if(Array.isArray(saved))selected=saved.filter(id=>catalog.some(p=>p.id===id))}catch{}
let visibleCount=12,intent='',activeProduct=null;

function save(){try{localStorage.setItem('aurah-selection',JSON.stringify(selected))}catch{}if($('count'))$('count').textContent=selected.length}
const topNotes=p=>(p.notes?.['Notas de salida']||p.notes?.['Notas destacadas']||[]);
function imageMarkup(p,detail=false){return p.image?`<img src="${escapeHtml(p.image)}" alt="Frasco de ${escapeHtml(p.name)} de ${escapeHtml(p.brand)}" ${detail?'':'loading="lazy"'} decoding="async" width="720" height="720">`:'<div class="missing-photo">AURAH<small>IMAGEN POR CONFIRMAR</small></div>'}
function productCard(p){
  const presentation=p.presentationReview?'Presentación a confirmar':presentationLabel(p);
  const special=typeof catalogOffer==='function'&&catalogOffer(p)?'<span class="product-special">Precio especial</span>':'';
  return `<article class="product" data-card-product="${escapeHtml(p.id)}">
    <a class="product-photo" href="/perfumes/${encodeURIComponent(p.id)}/" aria-label="Ver ficha de ${escapeHtml(p.name)}">${imageMarkup(p)}${special}</a>
    <div class="product-info"><span class="product-brand">${escapeHtml(p.brand)}</span>
    <h3><a href="/perfumes/${encodeURIComponent(p.id)}/">${escapeHtml(p.name)}</a></h3>
    <p class="product-presentation">${escapeHtml(presentation)}</p>
    <p class="product-status">${escapeHtml(availabilityLabel(p))}</p>
    <p class="product-price">${escapeHtml(priceLabel(p))}</p>
    ${typeof cartActionMarkup==='function'?cartActionMarkup(p,'order-cta'):''}</div></article>`;
}
function renderFeatured(){
  const available=$('availableProducts'),upcoming=$('upcomingProducts');
  if(available)available.innerHTML=catalog.filter(p=>p.stockQuantity>0).map(productCard).join('');
  if(upcoming)upcoming.innerHTML=catalog.filter(p=>p.arrival==='Próximo ingreso').slice(0,4).map(productCard).join('');
}
function render(){const grid=$('products');if(grid&&globalThis.shopCatalog){const matches=shopCatalog.results();$('products').innerHTML=matches.slice(0,visibleCount).map(productCard).join('');$('empty').hidden=matches.length!==0;$('resultCount').textContent=`${matches.length} ${matches.length===1?'fragancia':'fragancias'} · Mostrando ${Math.min(visibleCount,matches.length)}`;$('loadMore').hidden=matches.length<=visibleCount}renderFeatured();save()}
let toastTimer;function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200)}
function toggleProduct(id){if(selected.includes(id)){selected=selected.filter(x=>x!==id);toast('Fragancia quitada de tu selección')}else{selected.push(id);toast('Fragancia agregada a tu selección')}render()}
function handleProductClick(e){const d=e.target.closest('[data-detail]'),b=e.target.closest('[data-product]'),o=e.target.closest('[data-order]');if(o&&!o.disabled)openOrder(o.dataset.order);else if(d)goToProduct(d.dataset.detail);else if(b)toggleProduct(b.dataset.product)}
$('products')?.addEventListener('click',handleProductClick);if($('upcomingProducts'))$('upcomingProducts').addEventListener('click',handleProductClick);
if($('loadMore'))$('loadMore').onclick=()=>{visibleCount+=12;render()};
function scentDescription(p){if(p.pending)return escapeHtml(p.pending);const top=topNotes(p),heart=p.notes?.['Notas de corazón']||[],base=p.notes?.['Notas de fondo']||[];if(!top.length)return 'Estamos verificando la información de esta fragancia.';if(p.notes?.['Notas destacadas'])return escapeHtml('Sus notas destacadas combinan '+top.join(', ').toLowerCase()+'. La fuente consultada no las distribuye por fases.');return escapeHtml(`Abre con ${top.slice(0,3).join(', ').toLowerCase()}. ${heart.length?'En el corazón aparecen '+heart.slice(0,3).join(', ').toLowerCase()+'. ':''}${base.length?'El fondo combina '+base.slice(0,3).join(', ').toLowerCase()+'.':''}`)}
function safeSource(url,label){if(!url||!url.startsWith('https://'))return '';return `<a class="detail-source" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} </a>`}
function productFitMarkup(product){
  const verified = Object.values(product.notes || {}).flat().length && (product.notesSource || product.source);
  const accents = (product.accords || []).slice(0,3);
  const families = typeof catalogFamilies==='function' ? catalogFamilies(product) : [];
  const copy = verified && accents.length
    ? 'Puede gustarte si disfrutás de perfiles como ' + accents.map(value=>value.toLowerCase()).join(', ') + '.'
    : 'Podemos orientarte según los aromas que ya te gustan. El perfil de esta fragancia está pendiente de verificación.';
  return '<section class="detail-personality"><h3>¿Es este perfume para vos?</h3>'
    + (families.length ? '<p><strong>Familias olfativas:</strong> '+escapeHtml(families.join(' · '))+'</p>' : '')
    + '<p>'+escapeHtml(copy)+'</p><p>La percepción y el rendimiento pueden variar según la piel y el uso.</p></section>';
}
function reserveMarkup(product){
  if(product.arrival!=='A pedido')return '';
  return '<details class="detail-reserve"><summary>Solicitar reserva</summary>'
    + '<p>Primero confirmamos disponibilidad, precio y plazo. Una vez acordada la compra, pedimos una seña del 50% que se descuenta del total. '
    + (standardLeadTime(product) ? 'Lo tenés listo para retirar o despachar en hasta 5 días hábiles. ' : 'Confirmamos el plazo con el proveedor. ')
    + 'La entrega se coordina por separado.</p><form data-reserve-product="'+escapeHtml(product.id)+'">'
    + '<label>Nombre y apellido<input name="nombre" autocomplete="name" required maxlength="100"></label>'
    + '<label>Localidad<input name="localidad" autocomplete="address-level2" required maxlength="80"></label>'
    + '<button type="submit" class="button outline">Consultar la reserva por WhatsApp</button></form></details>';
}
function productConsultMarkup(product){
  const url='https://wa.me/'+aurahWhatsapp+'?text='+encodeURIComponent(
    '¡Hola, AURAH! Quisiera consultar por '+product.brand+' · '+product.name+' ('+presentationLabel(product)+'). ¿Me confirman precio, disponibilidad y entrega?');
  return '<a class="button outline detail-consult" href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>';
}
document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-reserve-product]');
  if(!form)return;
  event.preventDefault();
  const product=catalog.find(item=>item.id===form.dataset.reserveProduct);
  if(!product||product.arrival!=='A pedido'||!form.reportValidity())return;
  const data=new FormData(form);
  const name=String(data.get('nombre')).trim(), city=String(data.get('localidad')).trim();
  if(!name||!city)return;
  const copy=['¡Hola, AURAH! Quisiera consultar la reserva de '+product.brand+' · '+product.name+'.',
    'Presentación: '+presentationLabel(product), 'Nombre: '+name, 'Localidad: '+city,
    '¿Me confirman disponibilidad, precio y plazo antes de coordinar la seña?'].join('\n');
  aurahWhatsApp.choose(copy);
});
function openDetail(id){const p=catalog.find(p=>p.id===id);if(!p)return;activeProduct=id;const stockCopy=stockDescription(p);const names={'Notas de salida':'Salida','Notas de corazón':'Corazón','Notas de fondo':'Fondo'};$('detailContent').innerHTML=`<div class="detail-grid"><div class="detail-visual">${imageMarkup(p,true)}</div><div class="detail-copy"><p class="eyebrow">${escapeHtml(p.brand.toUpperCase())}</p><${$('productDetail').showModal?'h2':'h1'}>${escapeHtml(p.name)}</${$('productDetail').showModal?'h2':'h1'}><p class="arrival-inline">${escapeHtml(availabilityLabel(p).toUpperCase())} · ${escapeHtml(presentationLabel(p))}</p><p class="detail-price">${escapeHtml(priceLabel(p))}</p>${stockCopy?'<p class="stock-explanation">'+escapeHtml(stockCopy)+'</p>':''}${typeof shopBenefitsMarkup==='function'?shopBenefitsMarkup([p]):''}${typeof cartActionMarkup==='function'?cartActionMarkup(p):''}${p.stockQuantity!==0&&(numericPrice(p)!==null||p.arrival==='No disponible')?productConsultMarkup(p):''}${reserveMarkup(p)}<a class="conditions-link" href="/ayuda/#reservas-condiciones" data-conditions>Reservas, pagos y condiciones </a><div class="detail-accords">${(p.accords||[]).slice(0,5).map(a=>`<span>${escapeHtml(a)}</span>`).join('')}</div><p class="scent-description">${p.simpleDescription?escapeHtml(p.simpleDescription):scentDescription(p)}</p>${p.pending?'<p class="detail-warning">Los detalles se completarán cuando confirmemos el modelo exacto.</p>':''}<dl class="note-pyramid">${Object.entries(p.notes||{}).map(([k,v])=>`<div class="note-layer"><dt>${escapeHtml(names[k]||k)}</dt><dd>${escapeHtml(v.join(' · '))}</dd></div>`).join('')}</dl><div class="duration-box"><p class="eyebrow">DURACIÓN · REFERENCIA ORIENTATIVA</p><b>${escapeHtml(p.durationText)}</b><small>Las puntuaciones expresan una valoración de persistencia; no son horas. Las cifras en horas provienen de la fuente indicada. El resultado cambia según piel, clima, dosis y lote; AURAH aún no realizó una prueba de este ingreso.</small>${productFitMarkup(p)}${safeSource(p.durationSource,'Ver referencia de duración')}</div>${safeSource(p.notesSource||p.source,'Consultar fuente de las notas')}${typeof detailExtras==='function'?detailExtras(p):''}</div></div>`;$('productDetail').showModal?.();if(typeof measure==='function')measure('product_view',{product_id:id})}
if($('closeDetail'))$('closeDetail').onclick=()=>$('productDetail').close?.();
const aurahWhatsapp = '5493584304516';
function consultationText(){const message=$('message').value;return typeof shopConsultationText==='function'?shopConsultationText(message):message}
function updateShare(){const message=consultationText();$('share').href='https://wa.me/'+aurahWhatsapp+'?text='+encodeURIComponent(message);$('emailShare').href='mailto:aurahnotasdeldesierto@gmail.com?subject='+encodeURIComponent('Consulta de perfumes · AURAH')+'&body='+encodeURIComponent(message)}
function populate(){const preference=typeof shopBenefitPreference==='function'?shopBenefitPreference():'';const items=catalog.filter(p=>selected.includes(p.id));$('selection').innerHTML=items.length?items.map(p=>`<div class="selection-row"><span>${escapeHtml(p.name)} · ${escapeHtml(p.brand)}</span><button data-remove="${escapeHtml(p.id)}" aria-label="Quitar ${escapeHtml(p.name)}">Quitar ✕</button></div>`).join(''):'<p class="dialog-note">Podés sumar fragancias desde la colección o escribir tu consulta abajo.</p>';if(typeof shopBenefitsMarkup==='function')$('selection').insertAdjacentHTML('beforeend',shopBenefitsMarkup(items,true,preference));$('message').value=selectionMessage(items,intent);$('copyStatus').textContent='';updateShare()}
function openConsultation(){populate();$('consultation').showModal()}if($('openBag'))$('openBag').onclick=()=>{intent='';openConsultation()};$('closeBag').onclick=()=>$('consultation').close();
for(const id of ['consultation','productDetail'])$(id).addEventListener('click',e=>{if(e.target===$(id)){const r=$(id).getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$(id).close()}});
$('selection').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){selected=selected.filter(id=>id!==b.dataset.remove);render();populate()}});document.querySelectorAll('[data-intent]').forEach(b=>b.onclick=()=>{location.href='/explorar/#coleccion'});$('message').addEventListener('input',updateShare);$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(consultationText());$('copyStatus').textContent='Consulta copiada. Ya podés enviarla a AURAH.'}catch{$('message').select();$('copyStatus').textContent='Seleccioná y copiá el texto de tu consulta.'}};$('year').textContent=new Date().getFullYear();render();

// Receiving details supplied by the owner; transfers are reconciled manually.
const transferAccount = { holder: 'Nahuel Mercau', alias: 'aurah.notas.desierto', cvu: '0000003100033928898561' };
document.querySelectorAll('[data-transfer-details]').forEach((container,index)=>{
  container.innerHTML = [['holder','Titular'],['alias','Alias'],['cvu','CVU']].map(([key,label])=>`<div class="transfer-field"><label for="transfer-${index}-${key}">${label}</label><div class="transfer-value"><input id="transfer-${index}-${key}" type="text" readonly spellcheck="false" value="${escapeHtml(transferAccount[key])}" aria-label="${label} de Mercado Pago"><button type="button" data-copy-transfer="transfer-${index}-${key}" aria-label="Copiar ${label}">Copiar</button></div></div>`).join('')+'<p class="transfer-status" role="status" aria-live="polite"></p>';
});
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-copy-transfer]');if(!button)return;
  const field=$(button.dataset.copyTransfer),status=button.closest('[data-transfer-details]').querySelector('.transfer-status');
  try{await navigator.clipboard.writeText(field.value);status.textContent=(field.id.endsWith('holder')?'Titular':field.id.endsWith('alias')?'Alias':'CVU')+' copiado.';}
  catch{field.focus();field.select();status.textContent='Seleccionamos el dato. Copialo para usarlo en tu transferencia.';}
});

// Prices remain authoritative catalog values. Missing amounts are never inferred.
function numericPrice(p){return typeof p.price==='number'&&Number.isFinite(p.price)&&p.price>0?p.price:null}
function money(value){return new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',minimumFractionDigits:0,maximumFractionDigits:2}).format(value)}
function priceLabel(p){const price=numericPrice(p);if(price===null)return 'Consultar cotización';return Number.isFinite(p.regularPrice)&&p.regularPrice>price?money(price)+' (antes '+money(p.regularPrice)+' · '+(p.promoLabel||'Oferta')+')':money(price)}
function presentationLabel(p){return p.presentation||'Presentación a confirmar'}
function orderLabel(p){if(p.arrival==='Próximo ingreso')return 'Reservar';if(p.arrival==='No disponible')return 'No disponible para reserva';if(p.arrival==='A pedido'&&!standardLeadTime(p))return 'Consultar cotización';return p.arrival==='Disponible'?'Comprar por WhatsApp':p.arrival==='A pedido'?'Reservar con 50% de seña':'Consultar ingreso por WhatsApp'}
function stockDescription(p){if(p.stockQuantity===0)return 'Sin unidades para entrega inmediata.';if(p.presentationReview)return p.presentationReview;if(p.arrival==='A pedido'&&!standardLeadTime(p))return 'Disponibilidad y cotización sujetas a confirmación. Plazo a acordar según el proveedor.';if(p.arrival==='No disponible')return 'Sin disponibilidad para compra ni reserva en este momento.';return p.arrival==='Disponible'?'':p.arrival==='A pedido'?'Por encargo: listo para retirar o despachar en hasta 5 días hábiles, sujeto a disponibilidad del proveedor.':'Viene en camino: llega esta semana. Podés reservarlo con seña.'}
function paymentAmounts(p){const price=p.stockQuantity>0?numericPrice(p):null;if(price===null)return {deposit:null,balance:null};const totalCents=Math.round(price*100),depositCents=Math.round(totalCents*.5);return {deposit:depositCents/100,balance:(totalCents-depositCents)/100}}
let orderProduct=null;
function openOrder(id){const p=catalog.find(item=>item.id===id);if(!p||p.arrival==='No disponible')return;orderProduct=p;$('orderForm').reset();$('orderHeading').innerHTML=p.arrival==='Disponible'?'Tu <em>compra.</em>':p.arrival==='Próximo ingreso'?'Tu <em>consulta.</em>':'Tu <em>reserva.</em>';const amounts=paymentAmounts(p);$('orderSummary').innerHTML=`<p class="eyebrow">${escapeHtml(availabilityLabel(p).toUpperCase())}</p><h3>${escapeHtml(p.brand+' · '+p.name)}</h3><p>${escapeHtml(presentationLabel(p))}</p>${stockCopy?'<p class="stock-explanation">'+escapeHtml(stockCopy)+'</p>':''}<dl class="order-totals"><div><dt>Precio publicado</dt><dd>${escapeHtml(priceLabel(p))}</dd></div>${p.arrival!=='Disponible'?`<div><dt>Seña · 50%</dt><dd>${amounts.deposit===null?'A confirmar con AURAH':money(amounts.deposit)}</dd></div><div><dt>Saldo · 50%</dt><dd>${amounts.balance===null?'A confirmar con AURAH':money(amounts.balance)}</dd></div>`:''}</dl>`;$('orderDialog').showModal()}
function orderMessage(p,customer){const amounts=paymentAmounts(p);const action=p.arrival==='Disponible'?'Quisiera comprar':p.arrival==='A pedido'?(standardLeadTime(p)?'Quisiera reservar con el 50% de seña':'Quisiera consultar cotización y disponibilidad para'):'Quisiera consultar el próximo ingreso de';const lines=[`¡Hola, AURAH! ${action}:`,`${p.brand} · ${p.name}`,`Presentación: ${presentationLabel(p)}`,`Estado: ${availabilityLabel(p)}`,`Precio publicado: ${priceLabel(p)}`];if(p.arrival!=='Disponible')lines.push(`Seña (50%): ${amounts.deposit===null?'A confirmar con AURAH antes de pagar':money(amounts.deposit)}`,`Saldo (50%): ${amounts.balance===null?'A confirmar con AURAH antes de pagar':money(amounts.balance)}`);lines.push('',`Nombre y apellido: ${customer.name}`,`Teléfono: ${customer.phone}`,`Localidad: ${customer.city}`,`Modalidad de entrega: ${customer.delivery}`,'','Por favor, confirmen disponibilidad, presentación, precio total, plazo estimado, envío y condiciones antes de solicitar el pago.');if(p.arrival==='A pedido'&&standardLeadTime(p))lines.push('Entiendo que el plazo de hasta 5 días hábiles es para tenerlo listo para retirar o despachar; si elijo envío, se suma el plazo del correo.');if(!standardLeadTime(p))lines.push('El plazo se confirma según el proveedor; no se aplica automáticamente el plazo de hasta 5 días hábiles.');if(customer.delivery==='Envío'&&typeof shippingSummary==='function')lines.push(shippingSummary());lines.push('La solicitud no confirma una reserva. La reserva queda confirmada únicamente cuando AURAH verifica la acreditación de la seña.');return lines.join('\n')}
$('closeOrder').onclick=()=>{$('orderDialog').close();$('orderForm').reset();orderProduct=null};
$('orderDialog').addEventListener('close',()=>{$('orderForm').reset();orderProduct=null});
$('orderForm').addEventListener('submit',e=>{e.preventDefault();if(!orderProduct||!e.currentTarget.reportValidity())return;const customer={name:$('customerName').value.trim(),phone:$('customerPhone').value.trim(),city:$('customerCity').value.trim(),delivery:$('customerDelivery').value};if(!customer.name||!customer.phone||!customer.city)return;if(typeof measure==='function')measure('whatsapp_click',{product_id:orderProduct.id,source:'order_form'});aurahWhatsApp.choose(orderMessage(orderProduct,customer))});
document.addEventListener('click',e=>{const link=e.target.closest('[data-conditions]');if(link){document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close())}});

$('mobileSearch')?.addEventListener('click',()=>{requestAnimationFrame(()=>$('search')?.focus({preventScroll:true}))});

function selectionMessage(items,intent=''){if(!items.length)return '¡Hola, AURAH! '+(intent?'Estoy buscando '+intent+'. ':'')+'¿Me ayudan a encontrar mi próxima fragancia?';return ['¡Hola, AURAH! Quisiera consultar estas fragancias:',...(intent?['Estoy buscando '+intent+'.']:[]),...items.map(p=>{const amounts=paymentAmounts(p);return ['\n'+p.brand+' · '+p.name,'Presentación: '+presentationLabel(p),'Estado: '+p.arrival,'Precio publicado: '+priceLabel(p),...(p.arrival!=='Disponible'&&p.arrival!=='No disponible'&&amounts.deposit!==null?['Seña (50%): '+money(amounts.deposit),'Saldo (50%): '+money(amounts.balance)]:[])].join('\n')}),'','Por favor, confirmen disponibilidad, precio, plazo, envío y condiciones antes de solicitar el pago. La consulta no confirma una reserva ni una compra.',...(typeof shippingSummary==='function'&&shippingPreference?[shippingSummary()]:[])].join('\n')}
