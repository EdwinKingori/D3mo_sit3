/* Pause looping animations, and the hero film and slideshow, while their section is off screen, so phones keep scrolling smoothly */
let OFFIO=null;
function offscreenSetup(){
 if(OFFIO)OFFIO.disconnect();if(!('IntersectionObserver' in window))return;
 OFFIO=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;el.classList.toggle('off',!e.isIntersecting);
  if(el.classList.contains('vhero')){if(e.isIntersecting)hsResume(false);else hsPause()}}));
 document.querySelectorAll('.vhero,.tx,.dzl,.djt,.sbw').forEach(el=>OFFIO.observe(el));
}
