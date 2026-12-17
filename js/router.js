/* Hash router and page setup */
const main=$('#main');
const VV={home:1,collections:1,story:1,trade:1,delivery:1,contact:1,responsible:1,cart:1,checkout:1,done:1};
function setupPage(){
 clearTimeout(HST);HSI=-1;
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
 document.querySelectorAll('.fade').forEach(el=>io?io.observe(el):el.classList.add('in'));
 const v=$('#hv');if(v){const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm){v.removeAttribute('autoplay');v.pause();$('#vt').textContent='Play';$('#vt').setAttribute('aria-label','Play the video')}else{try{const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}catch(x){}}v.addEventListener('error',()=>v.remove(),true)}
 if($('#hs')){HSP=false;if(hsCanRun())HST=setTimeout(()=>hsGo(0),9000)}
 document.querySelectorAll('.rmap').forEach(rmapSetup);
 offscreenSetup();
}
function route(){
 lbClose();
 const h=(location.hash||'#home').slice(1);
 let html,nav='';
 if(h.startsWith('shop')){filt=h.length>4?h.slice(5):'all';if(!F[filt])filt='all';html=vShop();nav='shop'}
 else if(BY[h]){html=vProduct(BY[h]);nav='shop'}
 else{const V={home:vHome,collections:vCollections,story:vStory,trade:vTrade,delivery:vDelivery,contact:vContact,responsible:vResponsible,cart:vCart,checkout:vCheckout,done:vDone};html=(V[h]||vHome)();nav=h}
 main.innerHTML=html;
 document.body.classList.toggle('home',h==='home'||!(h in VV)&&!h.startsWith('shop')&&!BY[h]);
 setupPage();
 document.querySelectorAll('nav.main a').forEach(a=>a.classList.toggle('on',a.dataset.n===nav));
 $('#nav').classList.remove('open');
 const tt={home:'Demo Winery and Bottling'};document.title=BY[h]?BY[h].name+' '+BY[h].size+' | Demo Winery and Bottling':(tt[h]||'Demo Winery and Bottling');
}
