/* Product preview lightbox */
const lb={ids:[],i:0,v:0,last:null,lock:0};
function lbIsOpen(){const l=document.getElementById('lb');return !!(l&&!l.hidden)}
function lbBuild(){if(document.getElementById('lb'))return;
 document.body.insertAdjacentHTML('beforeend',`<div class="lb" id="lb" role="dialog" aria-modal="true" aria-labelledby="lbt" hidden>
 <div class="lb-top"><span id="lbc"></span><button class="lb-x" id="lbx" aria-label="Close the preview">&times;</button></div>
 <button class="lb-nav prev" id="lbp" aria-label="Previous product">&#8249;</button><button class="lb-nav next" id="lbn" aria-label="Next product">&#8250;</button>
 <div class="lb-body"><div class="lb-media" id="lbm"><div class="lb-stage zm" id="lbst" style="--z:2.8"><img id="lbimg" alt=""></div><div class="lb-views" id="lbv"></div><p class="lb-hint">Hover over the image to zoom in, or tap it on a phone. Scroll, swipe or use the arrow keys to move between products.</p></div>
 <div class="lb-info" id="lbinfo"></div></div>
 <div class="lb-strip" id="lbs" aria-label="All products in this view"></div></div>`);
 const st=$('#lbst');let sx=0,sy=0,stt=0;
 st.addEventListener('touchstart',e=>{const t=e.changedTouches[0];sx=t.clientX;sy=t.clientY;stt=Date.now()},{passive:true});
 st.addEventListener('touchend',e=>{const t=e.changedTouches[0];const dx=t.clientX-sx,dy=t.clientY-sy;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){if(!zEl)lbGo(dx<0?1:-1);return}
  if(Math.abs(dx)<10&&Math.abs(dy)<10&&Date.now()-stt<400){if(zEl===st)unzoom();else zoomAt(st,t.clientX,t.clientY)}},{passive:true});
 $('#lbm').addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;e.preventDefault();if(Math.abs(d)<12||Date.now()<lb.lock)return;lb.lock=Date.now()+550;lbGo(d>0?1:-1)},{passive:false});
}
function lbInfo(p){const c=COLL[p.coll];const wine=p.tags.includes('wine');
 return`<div class="note">${c?c.t+' collection · '+c.m:p.coll==='gift'?'Gifts and cases':'DEMO water range'}</div>
 <h2 id="lbt">${p.name}</h2>
 <div class="price">${p.was?`<s>${ksh(p.was)}</s>`:''}${ksh(p.price)}</div>
 <div class="chips"><span>${p.size}</span>${p.abv?`<span>${p.abv} ABV</span>`:''}<span>${p.style}</span>${p.badge?`<span>${p.badge}</span>`:''}</div>
 <p>${p.notes}</p>
 <div class="buy"><div class="qty" aria-label="Quantity"><button data-lq="-1" aria-label="Fewer">&minus;</button><span id="lq">1</span><button data-lq="1" aria-label="More">+</button></div><button class="btn" data-lbadd="${p.id}">Add to cart</button></div>
 <p class="note"><b style="color:#2f7a4a">In stock in Nairobi.</b> Order before 2pm for same day delivery in Nairobi, or 1 to 3 working days to other towns.${wine?' ID required at delivery.':''}</p>
 <dl class="spec"><dt>Size</dt><dd>${p.size}</dd>${p.abv?`<dt>Alcohol</dt><dd>${p.abv} ABV</dd>`:''}<dt>Closure</dt><dd>${p.closure}</dd><dt>Serve</dt><dd>${p.temp}</dd><dt>Pairing</dt><dd>${p.pair}</dd></dl>
 ${c?`<p class="note"><b>${c.t} bottle design.</b> ${c.d}</p>`:''}
 ${p.concept?`<p class="note">This image is a three dimensional render of the consultants&rsquo; concept model in Section Nine of the proposal, not a photograph of a manufactured product.</p>`:''}
 ${wine?`<p class="note">Not for sale to persons under the age of 18. Please enjoy wine responsibly.</p>`:''}
 <a class="lb-more" href="#${p.id}">View the full product page</a>`}
function lbView(j){const p=BY[lb.ids[lb.i]];const g=GAL(p);lb.v=Math.max(0,Math.min(g.length-1,j));unzoom();const im=$('#lbimg');im.src=g[lb.v];im.alt=p.name+', '+p.size+', '+GALT(p)[lb.v].toLowerCase();
 $('#lbv').innerHTML=g.length>1?g.map((s,k)=>`<button class="${k===lb.v?'on':''}" data-lbv="${k}" aria-label="Show ${GALT(p)[k].toLowerCase()}"><img src="${s}" alt=""></button>`).join(''):''}
function lbShow(d){const n=lb.ids.length;const p=BY[lb.ids[lb.i]];const st=$('#lbst');
 st.classList.remove('in-l','in-r');void st.offsetWidth;if(d)st.classList.add(d>0?'in-r':'in-l');
 lbView(lb.v);$('#lbinfo').innerHTML=lbInfo(p);$('#lbinfo').scrollTop=0;
 $('#lbc').textContent='Product '+(lb.i+1)+' of '+n;
 const pv=BY[lb.ids[(lb.i-1+n)%n]],nx=BY[lb.ids[(lb.i+1)%n]];
 $('#lbp').hidden=$('#lbn').hidden=n<2;
 $('#lbp').setAttribute('aria-label','Previous product: '+pv.name+', '+pv.size);$('#lbn').setAttribute('aria-label','Next product: '+nx.name+', '+nx.size);
 [pv,nx].forEach(q=>{const im=new Image();im.src=IMG(q)});
 const strip=$('#lbs');strip.querySelectorAll('button').forEach((b,j)=>{const on=j===lb.i;b.classList.toggle('on',on);if(on){b.setAttribute('aria-current','true');try{strip.scrollTo({left:b.offsetLeft-strip.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}catch(x){}}else b.removeAttribute('aria-current')})}
function lbOpen(id,ids){lbBuild();lb.ids=ids&&ids.length?ids:P.map(p=>p.id);lb.i=Math.max(0,lb.ids.indexOf(id));lb.v=0;lb.last=document.activeElement;
 $('#lbs').innerHTML=lb.ids.map((k,j)=>{const p=BY[k];return`<button data-lbi="${j}" title="${p.name}, ${p.size}" aria-label="Show ${p.name}, ${p.size}"><img src="${IMG(p)}" alt="" loading="lazy"></button>`}).join('');
 $('#lb').hidden=false;document.documentElement.classList.add('lbon');lbShow(0);try{$('#lbx').focus()}catch(x){}}
function lbClose(){const l=document.getElementById('lb');if(!l||l.hidden)return;unzoom();l.hidden=true;document.documentElement.classList.remove('lbon');const f=lb.last;lb.last=null;if(f&&f.focus&&document.contains(f))try{f.focus()}catch(x){}}
function lbGo(d){const n=lb.ids.length;if(n<2)return;lb.i=(lb.i+d+n)%n;lb.v=0;lbShow(d)}
