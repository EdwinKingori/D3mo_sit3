/* Start-up: routing, header offset, scroll state, first render */
window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});
let dhv='';const setDh=()=>{const v=($('.demo')?$('.demo').offsetHeight:0)+'px';if(v!==dhv){dhv=v;document.documentElement.style.setProperty('--dh',v)}};setDh();window.addEventListener('resize',setDh);
const onScroll=()=>document.body.classList.toggle('scrolled',window.scrollY>40);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
route();draw();
