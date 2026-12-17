/* App state: cart, last order, shop filter/search/sort, totals */
let cart={},lastOrder=null,filt='all',q='',sort='feat';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
try{cart=JSON.parse(ls.get('dwb-cart')||'{}')||{}}catch(e){cart={}}
for(const k in cart)if(!BY[k])delete cart[k];
const save=()=>ls.set('dwb-cart',JSON.stringify(cart));
const lines=()=>Object.entries(cart).filter(([k,n])=>BY[k]&&n>0).map(([k,n])=>({p:BY[k],n}));
function totals(){const L=lines();const sub=L.reduce((a,l)=>a+l.p.price*l.n,0);
 const bottles=L.reduce((a,l)=>a+(l.p.tags.includes('bottle')?l.n:0)+(l.p.id==='p-mixed-case'?6*l.n:0)+(l.p.id==='p-gift-box'?2*l.n:0),0);
 const wineFull=L.filter(l=>l.p.tags.includes('bottle')).reduce((a,l)=>a+l.p.price*l.n,0);
 const disc=bottles>=6?Math.round(wineFull*.1):0;
 return{sub,disc,bottles,total:sub-disc,count:L.reduce((a,l)=>a+l.n,0)}}
