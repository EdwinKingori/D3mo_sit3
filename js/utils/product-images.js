/* Product images and galleries */
const IMG=p=>'img/p/'+p.id.slice(2)+'.jpg';
const XV={'p-wine-carton-six':[['img/slides/wine-carton.jpg','Closed and open cartons']],'p-water-case':[['img/slides/water-tray.jpg','Twelve bottles on the tray']],'p-mbuyu-value-pack':[['img/p/mbuyu-value-pack-views.jpg','Front and side views on the counter']],'p-shaba-fortified':[['img/p/shaba-fortified-scene.jpg','On the counter with grapes and cheese'],['img/p/shaba-pair.jpg','With the miniature']],'p-shaba-mini':[['img/p/shaba-pair.jpg','With the 500 ml bottle']]};
const GAL=p=>p.concept?[IMG(p),'img/p/concept-'+p.coll+'-views.jpg']:[IMG(p)].concat((XV[p.id]||[]).map(v=>v[0]));
const GALT=p=>p.concept?['Three quarter view with miniature and pack','Front, side and rear views']:['Front view'].concat((XV[p.id]||[]).map(v=>v[1]));
const art=(p,o={})=>`<img src="${IMG(p)}" alt="${p.name}, ${p.size}"${o.eager?'':' loading="lazy"'} decoding="async" width="800" height="1000">`;
const tint=p=>p.coll==='water'?'water':p.coll==='spark'?'spark':p.coll==='gift'?'gift':p.coll;
