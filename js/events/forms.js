/* Search, sort and form submissions */
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const pos=e.target.selectionStart;main.innerHTML=vShop();const i=$('#q');i.focus();try{i.setSelectionRange(pos,pos)}catch(x){}}});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;main.innerHTML=vShop()}if(e.target.id==='zone'){$('#cosum').innerHTML=sumHtml(totals(),fee(e.target.value))}});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target;
 if(f.id==='newsf'){f.querySelector('#newsm').textContent='Thank you. In the live site you would now receive a confirmation email. (Demonstration: nothing was sent.)';f.reset()}
 if(f.id==='contactf'){if(!f.reportValidity())return;$('#contactm').textContent='Thank you. In the live site your enquiry would go to the right team with reference DWB-E-'+(1000+Math.floor(Math.random()*9000))+' and a reply within one working day. (Demonstration: nothing was sent.)';f.reset()}
 if(f.id==='cof'){const d=Object.fromEntries(new FormData(f)),err=$('#coerr');
  const ph=(d.phone||'').replace(/\s/g,'');
  if(!d.name||!d.email||!d.addr){err.textContent='Please fill in your name, email and delivery address.';return}
  if(!/^(?:\+?254|0)[17]\d{8}$/.test(ph)){err.textContent='Please enter a Kenyan mobile number, for example 0712 345 678.';return}
  if(!/^\S+@\S+\.\S+$/.test(d.email)){err.textContent='Please enter a valid email address.';return}
  if(!d.age||!d.terms){err.textContent='Please confirm you are 18 or over and have read the terms.';return}
  err.textContent='';
  const t=totals(),fe=fee(d.zone),no='DWB-'+(10000+Math.floor(Math.random()*89999));
  const order={no,name:d.name,day:d.day,slot:d.slot,fee:fe,total:t.total+fe,pay:d.pay==='card'?'card':'M-Pesa',lines:lines().map(l=>({name:l.p.name,size:l.p.size,n:l.n,amt:l.p.price*l.n}))};
  const finish=()=>{lastOrder=order;cart={};save();draw();closeModal();location.hash='done'};
  const mask=ph.slice(0,4)+' xxx '+ph.slice(-3);
  if(d.pay==='card'){modal(`<div class="spin"></div><h3>Opening the secure card page</h3><p class="note">In the live store you would now enter your card on the payment provider&rsquo;s hosted page and approve it with your bank. This demonstration takes no card details.</p><button class="btn" id="cardok">Simulate approved payment</button> <button class="btn ghost" id="mclose">Cancel</button>`);
   $('#cardok').onclick=finish}
  else{modal(`<div class="phone"><div><b>M-PESA</b><br><br>Do you want to pay ${ksh(order.total)} to DEMO WINERY AND BOTTLING, account ${no}?<br><br>Enter M-PESA PIN<br>[ ● ● ● ● ]</div></div><h3>Check your phone</h3><p class="note" id="mpm">We sent a payment request to ${mask}. Approve it with your M-Pesa PIN. (Simulated: no request was sent.)</p><div class="spin" id="mps"></div><button class="btn ghost" id="mclose">Cancel</button>`);
   setTimeout(()=>{const m=$('#mpm');if(!m||!$('#modal').classList.contains('on'))return;m.textContent='Payment confirmed by Safaricom (simulated). Confirmation code DM'+Math.random().toString(36).slice(2,10).toUpperCase()+'.';$('#mps').remove();setTimeout(()=>{if($('#modal').classList.contains('on'))finish()},1400)},3200)}
 }
});
