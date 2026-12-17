/* Cart drawer and add to cart */
function draw(){
 const t=totals();$('#ccount').textContent=t.count;
 const L=lines();
 $('#dlist').innerHTML=L.length?L.map(liHtml).join(''):'<div class="empty">Your cart is empty.</div>';
 $('#dfoot').innerHTML=L.length?sumHtml(t)+`<a class="btn" href="#checkout" data-close>Checkout</a><a class="btn ghost" href="#cart" data-close>View cart</a>`:`<a class="btn" href="#shop" data-close>Go to the shop</a>`;
 const h=location.hash.slice(1);if(h==='cart')main.innerHTML=vCart();
 if(h==='checkout'){const cs=$('#cosum');if(cs)cs.innerHTML=sumHtml(t,fee($('#zone').value));if(!L.length)main.innerHTML=vCart()}
}
function openCart(on){$('#drawer').classList.toggle('on',on);$('#scrim').classList.toggle('on',on)}
function add(id,n){cart[id]=(cart[id]||0)+n;save();draw();toast(n+' × '+BY[id].name+', '+BY[id].size+' added')}
