/* Delivery page */
function vDelivery(){
 const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
 const IC={pay:ic('<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10.5 18.5h3M10 7.5h4"/>'),
  box:ic('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>'),
  truck:ic('<path d="M2.5 6.5h10.5v9.5H2.5zM13 9.5h4l3.5 3.5v3H13z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>'),
  home:ic('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="m9.5 15 2 2 3.5-4"/>'),
  id:ic('<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.5 16c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4M14 10h4.5M14 13.5h3"/>'),
  card:ic('<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4"/>'),
  pin:ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
  ret:ic('<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="m8 5-4 4 4 4"/>'),
  clock:ic('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')};
 /* schematic routes from the dispatch hub at 360,230: id, zone, path, seconds per trip, vehicles, label, x, y, label side */
 const R=[
  ['r1','nbo','M326,230a34,34 0 1,1 68,0a34,34 0 1,1 -68,0',7,2],
  ['r2','gnb','M296,230a64,64 0 1,0 128,0a64,64 0 1,0 -128,0',11,2],
  ['nyeri','twn','M360,230Q385,175 380,120',5.5,1,'Nyeri',380,120,'at'],
  ['embu','twn','M360,230Q440,200 470,135',6,1,'Embu',470,135,'ar'],
  ['nakuru','twn','M360,230Q300,205 265,140',5.5,1,'Nakuru',265,140,'ab'],
  ['eldoret','twn','M360,230Q300,205 265,140Q235,95 185,75',8,1,'Eldoret',185,75,'al'],
  ['kisumu','twn','M360,230Q300,205 265,140Q190,120 110,160',9,1,'Kisumu',110,160,'ab'],
  ['mombasa','twn','M360,230Q520,280 690,440',9.5,2,'Mombasa',690,440,'al'],
  ['o1','oth','M360,230Q500,150 600,70',9,1,'Other areas',600,70,'ar'],
  ['o2','oth','M360,230Q560,190 700,200',10,1,'',700,200],
  ['o3','oth','M360,230Q230,300 120,330',8.5,1,'',120,330]];
 const veh=(r,j)=>Array.from({length:r[4]},(_,k)=>{const b=`-${((j*1.3+k*r[3]/r[4])%r[3]).toFixed(2)}s`;
  return`<g class="vh"><circle r="8"/><path d="M-4.5-4 5 0-4.5 4-2 0z"/><animateMotion dur="${r[3]}s" begin="${b}" repeatCount="indefinite" rotate="auto"><mpath href="#dx-${r[0]}"/></animateMotion>${r[5]===undefined?'':`<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.88;1" dur="${r[3]}s" begin="${b}" repeatCount="indefinite"/>`}</g>`}).join('');
 const map=`<svg viewBox="0 0 800 500" aria-hidden="true"><defs><pattern id="dxdots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#fff" fill-opacity=".08"/></pattern><radialGradient id="dxsw" cx="360" cy="230" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d8b874" stop-opacity=".22"/><stop offset="1" stop-color="#d8b874" stop-opacity="0"/></radialGradient></defs>
  <rect width="800" height="500" fill="url(#dxdots)"/><path class="sw" d="M360,230L590,230A230,230 0 0,0 536.2,82.1Z" fill="url(#dxsw)"/>
  ${R.map((r,j)=>`<g class="rt" data-z="${r[1]}"><path id="dx-${r[0]}" class="ln" d="${r[2]}"/><path class="fw" d="${r[2]}"/>${r[6]===undefined?'':`<circle class="pg" cx="${r[6]}" cy="${r[7]}" r="5" style="animation-delay:-${(j*.45).toFixed(2)}s"/><circle class="pk" cx="${r[6]}" cy="${r[7]}" r="4.5"/>`}${veh(r,j)}</g>`).join('')}
  <g class="hb"><circle class="hr" cx="360" cy="230" r="12"/><circle class="hr" cx="360" cy="230" r="12" style="animation-delay:-1.4s"/><circle class="hc" cx="360" cy="230" r="11"/><circle cx="360" cy="230" r="4" fill="#141110"/></g></svg>`;
 const lbl=R.filter(r=>r[5]).map(r=>`<span class="dxl ${r[8]}" data-z="${r[1]}" style="left:${r[6]/8}%;top:${r[7]/5}%">${r[5]}</span>`).join('')+'<span class="dxl hub ab" style="left:45%;top:59.2%">Dispatch hub, Nairobi</span>';
 const J=[['pay','Order confirmed','Approve the M-Pesa prompt or pay by card. Your order is released as soon as the payment is confirmed, and you receive an order confirmation.'],
  ['box','Dispatched','Your order is packed and handed over for delivery. You receive a dispatch message with your rider&rsquo;s details and a tracking link.'],
  ['truck','On the way','Nairobi orders travel with our riders and orders for the rest of Kenya travel by courier, within the times shown for each zone.'],
  ['home','Delivered','Identity is checked at the door before handover, and you receive a delivery confirmation.']];
 return`<div class="pagehead"><div class="wrap"><div class="crumb"><a href="#home">Home</a> / Delivery</div><h1>Delivery, payment and returns</h1><p style="margin:0">Planned routes from our bottling facility in Nairobi to doors across Kenya, with identity checked at every delivery.</p></div></div>
 <section class="tx dx"><div class="wrap">
  <span class="eyebrow">Delivery network</span>
  <h2>From our bottling line to your door, on a planned route</h2>
  <p class="lede">Riders cover Nairobi and Greater Nairobi, and couriers carry orders to major towns and the rest of Kenya.<span class="hv"> Hover over a zone to see its routes.</span></p>
  <div class="dxn">
   <div class="dxmap rmap" id="dmap"><div class="dxb"><span>Delivery network</span><span class="sch">Schematic, not to scale</span><span class="ill">Illustration</span></div>
    <div class="cv" role="img" aria-label="Illustration of delivery routes from our Nairobi dispatch hub: riders circling Nairobi and Greater Nairobi, and courier routes to Nyeri, Embu, Nakuru, Eldoret, Kisumu, Mombasa and other areas of Kenya.">${map}${lbl}</div>
    <div class="lg">${ZONES.map((z,i)=>`<span data-z="${z.id}"><i></i>Zone ${i+1}</span>`).join('')}<span class="nt">Animated illustration, not live tracking</span></div></div>
   <div><h3 class="dzh">Delivery zones</h3><ol class="dzl">${ZONES.map((z,i)=>`<li data-z="${z.id}" style="--d:${(2.2+i*1.1).toFixed(1)}s"><div class="zt"><span>Zone ${String(i+1).padStart(2,'0')}</span><span class="md">${z.nbo?'Rider':'Courier'}</span></div><h4>${z.t}</h4><div class="zr"><span>${IC.clock}${z.eta}</span><b>${ksh(z.fee)}</b></div>${z.nbo?'<p class="fr">Free on six or more bottles of wine</p>':''}<div class="eb" aria-hidden="true"><i></i></div></li>`).join('')}</ol>
    <p class="dzn">Fees and areas are demonstration values.</p></div>
  </div>
  <div class="txm"><div><b>Same day</b><span>Nairobi orders placed before 2pm</span></div><div><b>${ZONES.length}</b><span>Delivery zones across Kenya</span></div><div><b>Free</b><span>On six or more bottles in Nairobi and Greater Nairobi</span></div><div><b>18+</b><span>Identity checked at the door</span></div></div>
 </div></section>
 <section class="txf dj"><div class="wrap">
  <div class="hd"><div><span class="eyebrow">Order journey</span><h2 style="margin:0">From checkout to your door in four stages</h2></div><p>You hear from us at every stage. The example below shows how an order moves; it does not track a real delivery.</p></div>
  <div class="djt"><div class="djb"><span class="djl"><i></i>Example order</span><span class="djst" aria-hidden="true">${J.map(s=>`<b>${s[1]}</b>`).join('')}</span><span class="ill">Illustration</span></div>
   <div class="djw"><span class="fill" aria-hidden="true"></span><span class="run" aria-hidden="true"><i></i></span><ol class="djs">${J.map((s,i)=>`<li><span class="nd">${IC[s[0]]}</span><span class="no">${String(i+1).padStart(2,'0')}</span><h3>${s[1]}</h3><p>${s[2]}</p></li>`).join('')}</ol></div></div>
 </div></section>
 <section class="txf dk"><div class="wrap">
  <div class="hd"><div><span class="eyebrow">Good to know</span><h2 style="margin:0">Identity, payment, tracking and returns</h2></div></div>
  <div class="dkg">
   <article><span class="ki">${IC.id}</span><h3>Age check at delivery</h3><p>Our riders check identity at the door and deliver wine only within the hours set in our licence. Deliveries are refused to anyone under 18 or visibly intoxicated, and the refusal is recorded. Please have your national ID card or passport ready.</p></article>
   <article><span class="ki">${IC.card}</span><h3>Payment</h3><ul class="dkp"><li><b>M-Pesa</b><span>Approve the payment prompt on your phone; your order is released as soon as the payment is confirmed.</span></li><li><b>Card</b><span>Visa and Mastercard through a licensed payment provider&rsquo;s secure page, so your card details never reach our servers.</span></li><li><b>Trade accounts</b><span>Bank transfer and credit terms for approved customers.</span></li></ul></article>
   <article><span class="ki">${IC.pin}</span><h3>Tracking</h3><p>You receive an order confirmation, a dispatch message with your rider&rsquo;s details and a tracking link, and a delivery confirmation.</p></article>
   <article><span class="ki">${IC.ret}</span><h3>Returns</h3><p>Damaged or faulty goods are replaced. Tell us within 48 hours of delivery with your order number and a photo, and we will arrange collection. Complaints are logged against the batch number for quality follow up.</p></article>
  </div>
 </div></section>`}
