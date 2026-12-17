/* Shop page */
function vShop(){
 let list=P.filter(F[filt]?F[filt].f:F.all.f);
 if(q){const s=q.toLowerCase();list=list.filter(p=>(p.name+' '+p.style+' '+p.size+' '+(COLL[p.coll]?COLL[p.coll].t:'')+' '+p.notes).toLowerCase().includes(s))}
 if(sort==='lo')list=list.slice().sort((a,b)=>a.price-b.price);if(sort==='hi')list=list.slice().sort((a,b)=>b.price-a.price);
 const grp=(t,ks)=>`<h4>${t}</h4><div class="f">${ks.map(k=>`<a href="#shop${k==='all'?'':'-'+k}" class="${filt===k?'on':''}">${F[k].t}<span>${P.filter(F[k].f).length}</span></a>`).join('')}</div>`;
 return`<div class="pagehead"><div class="wrap"><div class="crumb"><a href="#home">Home</a> / Shop</div><h1>${F[filt]?F[filt].t:'All products'}</h1><p class="note" style="margin:0">Prices include VAT and excise duty. Ten per cent off wine when your cart holds six or more full size bottles.</p></div></div>
 <div class="wrap shop"><div class="side">${grp('Shop',['all','red','white','sweet','dry','fortified','miniatures','gifts','water','sparkling'])}${grp('Collections',['mbuyu','kilele','kanga','shaba','concept'])}</div>
 <div><div class="tools"><input id="q" type="search" placeholder="Search wines and water" value="${q.replace(/"/g,'&quot;')}" aria-label="Search products"><span class="note">${list.length} product${list.length===1?'':'s'}</span><select id="sort" aria-label="Sort products"><option value="feat"${sort==='feat'?' selected':''}>Featured</option><option value="lo"${sort==='lo'?' selected':''}>Price, low to high</option><option value="hi"${sort==='hi'?' selected':''}>Price, high to low</option></select></div>
 ${list.length?`<div class="grid">${list.map(card).join('')}</div>`:`<div class="empty">No products match your search.</div>`}</div></div>`}
