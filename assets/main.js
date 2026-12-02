document.addEventListener('click',e=>{const menu=e.target.closest('.menu');if(menu){const n=document.querySelector('.links');const open=n.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));}const filter=e.target.closest('[data-filter]');if(filter){const section=filter.closest('section');section.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));section.querySelectorAll('figure[data-category]').forEach(f=>f.hidden=filter.dataset.filter!=='all'&&!f.dataset.category.split(' ').includes(filter.dataset.filter));}const photo=e.target.closest('.photo');if(photo){const d=document.querySelector('#lightbox');d.querySelector('img').src=photo.querySelector('img').src;d.querySelector('img').alt=photo.querySelector('img').alt;d.querySelector('p').textContent=photo.dataset.caption;d.showModal();}if(e.target.closest('.close-photo')||e.target.matches('dialog')){document.querySelector('#lightbox')?.close();}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const n=document.querySelector('.links');n?.classList.remove('open');document.querySelector('.menu')?.setAttribute('aria-expanded','false');}});
;(() => {
 const key='barista-rafa-language';
 const button=document.querySelector('.language-toggle');
 const nodes=[...document.querySelectorAll('[data-en]')].map(el=>({el,es:el.textContent,en:el.dataset.en}));
 const attrs=['alt','aria-label','data-caption','content'];
 const attrNodes=attrs.flatMap(attr=>[...document.querySelectorAll('[data-en-'+attr+']')].map(el=>({el,attr,es:el.getAttribute(attr),en:el.getAttribute('data-en-'+attr)})));
 let lang='es';
 try{if(localStorage.getItem(key)==='en')lang='en';}catch{}
 function apply(next){
  lang=next==='en'?'en':'es';
  document.documentElement.lang=lang;
  nodes.forEach(n=>{n.el.textContent=n[lang];});
  attrNodes.forEach(n=>{n.el.setAttribute(n.attr,n[lang]);});
  if(button){button.textContent=lang==='es'?'EN':'ES';button.lang=lang==='es'?'en':'es';button.setAttribute('aria-label',lang==='es'?'Cambiar a inglés':'Switch to Spanish');}
  try{localStorage.setItem(key,lang);}catch{}
 }
 button?.addEventListener('click',()=>apply(lang==='es'?'en':'es'));
 apply(lang);
})();
