/* Click handling */
document.addEventListener('click',e=>{
 if(e.target.id==='lb'||e.target.classList&&e.target.classList.contains('lb-strip')){lbClose();return}
 const t=e.target.closest('button,a');if(!t)return;
 if(t.dataset.pv&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();const g=t.closest('.grid');const ids=g?[...new Set([...g.querySelectorAll('.card:not([hidden]) [data-pv]')].map(a=>a.dataset.pv))]:P.map(p=>p.id);lbOpen(t.dataset.pv,ids);return}
 if(t.dataset.pdv){const st=t.closest('.pdm');const im=st.querySelector('.stage img');im.src=t.dataset.pdv;st.querySelectorAll('[data-pdv]').forEach(b=>b.classList.toggle('on',b===t));return}
 if(t.dataset.lbadd){add(t.dataset.lbadd,+$('#lq').textContent);return}
 if(t.dataset.lq){const s2=$('#lq');s2.textContent=Math.max(1,Math.min(48,+s2.textContent+ +t.dataset.lq));return}
 if(t.dataset.lbi){lb.i=+t.dataset.lbi;lb.v=0;lbShow(0);return}
 if(t.dataset.lbv){lbView(+t.dataset.lbv);return}
 if(t.id==='lbx'){lbClose();return}
 if(t.id==='lbp'){lbGo(-1);return}
 if(t.id==='lbn'){lbGo(1);return}
 if(t.dataset.bs){const k=t.dataset.bs;document.querySelectorAll('[data-bs]').forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});document.querySelectorAll('#bsg [data-g]').forEach(c=>c.hidden=!(k==='all'?!c.dataset.dup:c.dataset.g===k));return}
 if(t.dataset.hs!==undefined){hsGo(+t.dataset.hs,true);return}
 if(t.dataset.add){add(t.dataset.add,1)}
 else if(t.dataset.addq){add(t.dataset.addq,+$('#pq').textContent)}
 else if(t.dataset.pq){const s=$('#pq');s.textContent=Math.max(1,Math.min(48,+s.textContent+ +t.dataset.pq))}
 else if(t.dataset.q){const id=t.dataset.q;cart[id]=Math.max(0,(cart[id]||0)+ +t.dataset.d);if(!cart[id])delete cart[id];save();draw()}
 else if(t.dataset.rm){delete cart[t.dataset.rm];save();draw()}
 else if(t.dataset.tab){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b===t));document.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==t.dataset.tab)}
 else if(t.id==='cartbtn'){openCart(true)}
 else if(t.id==='dclose'){openCart(false)}
 else if(t.id==='menubtn'){const n=$('#nav');n.classList.toggle('open');t.setAttribute('aria-expanded',n.classList.contains('open'))}
 else if(t.id==='mclose'){closeModal()}
 else if(t.dataset.scroll){const el=document.getElementById(t.dataset.scroll);if(el)el.scrollIntoView({behavior:'smooth'})}
 else if(t.id==='vt'){const v=$('#hv');HSP=t.textContent==='Pause';
  if(HSP){clearTimeout(HST);if(v)v.pause();t.textContent='Play';t.setAttribute('aria-label','Play the film and slideshow')}
  else{t.textContent='Pause';t.setAttribute('aria-label','Pause the film and slideshow');if(HSI<0){if(v){try{const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}catch(x){}}HST=setTimeout(()=>hsGo(0),9000)}else HST=setTimeout(()=>hsGo(HSI+1),3000)}}
 if(t.hasAttribute('data-close'))openCart(false);
});
$('#scrim').addEventListener('click',()=>openCart(false));
