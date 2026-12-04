'use strict';
(() => {
 const cfg = window.GOLUP_CATALOGO || {games:[],categories:[],prices:[]};
 const catalog = document.querySelector('#catalog');
 const gameDialog = document.querySelector('#gameDialog');
 const priceDialog = document.querySelector('#priceDialog');
 const player = document.querySelector('#playerArea');
 const youtubeLink = document.querySelector('#youtubeLink');
 const el = (tag, cls, text) => { const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
 const makePlay = () => {const span=el('span','play-icon');span.setAttribute('aria-hidden','true');const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d','M8 4l13 8-13 8z');s.append(p);span.append(s);return span;};
 function youtubeId(input) {
  if(typeof input!=='string')return null;
  if(/^[\w-]{11}$/.test(input))return input;
  try { const u=new URL(input);let id; if(u.protocol!=='https:'&&u.protocol!=='http:')return null;
   if(u.hostname==='youtu.be')id=u.pathname.split('/')[1];
   else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com','youtube-nocookie.com'].includes(u.hostname))id=u.searchParams.get('v')||(/^\/(shorts|embed|live)\//.test(u.pathname)?u.pathname.split('/')[2]:null);
   return /^[\w-]{11}$/.test(id||'')?id:null;
  }catch{return null;}
 }
 function openGame(game){
  document.querySelectorAll('.game video').forEach(v=>v.remove());
  document.querySelector('#gameTitle').textContent=game.name; player.replaceChildren();
  const id=youtubeId(game.youtube);youtubeLink.hidden=!id;
  if(id){const frame=el('iframe');frame.title=`Video de ${game.name}`;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;player.append(frame);youtubeLink.href=`https://www.youtube.com/watch?v=${id}`;}
  else player.append(el('p',null,'Video próximamente.'));
  gameDialog.showModal();
 }
 function card(game){const b=el('button','game');b.type='button';b.setAttribute('aria-label',`Ver video de ${game.name}`);const img=el('img');img.src=game.cover;img.alt='';img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>img.hidden=true);b.append(img,el('span','card-detail'),makePlay(),el('span','game-title',game.name));b.addEventListener('click',()=>openGame(game));
  if(game.preview&&matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches){b.addEventListener('pointerenter',()=>{if(b.querySelector('video'))return;const v=el('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=game.preview;b.prepend(v);v.play().catch(()=>v.remove());});b.addEventListener('pointerleave',()=>b.querySelector('video')?.remove());}
  return b;}
 const games=cfg.games.filter(g=>g.published!==false);
 const categories=[...new Set([...cfg.categories,...games.map(g=>g.category)])];
 categories.forEach(category=>{const items=games.filter(g=>g.category===category);if(!items.length)return;const section=el('section','category');const head=el('div','category-head');head.append(el('h2',null,category));const grid=el('div','game-grid'+(items.length<=4?' few':''));items.forEach(g=>grid.append(card(g)));section.append(head,grid);catalog.append(section);});
 if(!games.length)catalog.append(el('p',null,'Próximamente nuevos juegos.'));
 const prices=document.querySelector('#priceContent');
 if(!cfg.prices.length)prices.append(el('p',null,'Consulta el precio de tu licencia GOLUP por WhatsApp.'));
 else cfg.prices.forEach(p=>{const plan=el('section','price-plan');plan.append(el('h3',null,p.name),el('strong',null,p.amount),el('small',null,p.period?' '+p.period:''));if(p.detail)plan.append(el('p',null,p.detail));prices.append(plan);});
 document.querySelector('#pricesButton').addEventListener('click',()=>priceDialog.showModal());
 for(const d of [gameDialog,priceDialog]){d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});}
 gameDialog.addEventListener('close',()=>player.replaceChildren());gameDialog.addEventListener('cancel',()=>player.replaceChildren());
 // Mantiene el manifiesto de versiones original: cada carga consulta data/site.json.
 function applySite(site){try{const url=new URL(site.downloadUrl,location.href);if(url.protocol==='https:'||url.protocol==='http:'){const a=document.querySelector('#download');a.href=url.href;a.title=`Descargar GOLUP ${site.version||''} para Windows`;if(url.origin===location.origin&&site.installerName)a.download=site.installerName;else a.removeAttribute('download');}}catch{}if(/^\d{7,15}$/.test(site.whatsapp||''))document.querySelectorAll('[data-whatsapp]').forEach(a=>a.href=`https://wa.me/${site.whatsapp}`);}
 if(location.protocol==='http:'||location.protocol==='https:')fetch('data/site.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('site.json');return r.json();}).then(applySite).catch(()=>{});
})();
