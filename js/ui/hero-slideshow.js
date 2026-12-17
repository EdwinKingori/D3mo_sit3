/* Hero film and product slideshow */
let HST=null,HSI=-1,HSP=false;
function hsDots(){document.querySelectorAll('.hdots [data-hs]').forEach(b=>b.classList.toggle('on',+b.dataset.hs===HSI))}
function hsGo(i,user){
 const h=document.querySelector('.vhero');if(!h)return;clearTimeout(HST);
 const v=$('#hv');
 if(i<0||i>=HS.length){HSI=-1;hsDots();
  const back=()=>{h.classList.remove('show','swap');document.querySelectorAll('.sl.on').forEach(x=>x.classList.remove('on'));
   if(v){try{v.currentTime=0;if(!HSP){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}}catch(x){}}
   if(!HSP&&!hsRM())HST=setTimeout(()=>hsGo(0),9000)};
  if(h.classList.contains('show')&&!hsRM()){h.classList.add('swap');HST=setTimeout(back,650)}else back();return}
 const first=!h.classList.contains('show');
 const apply=()=>{HSI=i;h.classList.add('show');h.classList.remove('swap');document.querySelectorAll('.sl').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));hsDots();
  if(v){try{v.pause()}catch(x){}}
  if(!HSP&&!hsRM())HST=setTimeout(()=>hsGo(i+1),4800)};
 if(first){h.classList.add('swap');HST=setTimeout(apply,hsRM()?0:650)}else apply();
}
function hsRM(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
/* the cycle only runs while it can be seen: not behind the age gate or in a background tab */
function hsCanRun(){return !HSP&&!hsRM()&&!document.hidden&&!document.body.classList.contains('locked')}
document.addEventListener('visibilitychange',()=>{if(!$('#hs'))return;clearTimeout(HST);
 if(document.hidden||!hsCanRun())return;if(HSI<0)hsGo(-1);else HST=setTimeout(()=>hsGo(HSI+1),4800)});
