/* Start-up: routing, header offset, scroll state, first render */
window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});
const setDh=()=>document.documentElement.style.setProperty('--dh',($('.demo')?$('.demo').offsetHeight:0)+'px');setDh();window.addEventListener('resize',setDh);
const onScroll=()=>document.body.classList.toggle('scrolled',window.scrollY>40);window.addEventListener('scroll',onScroll,{passive:true});onScroll();
route();draw();
