/* Route maps (delivery network, story): run the SVG animation only while on screen, and hold a still frame for reduced motion */
function rmapSetup(m){
 const s=m.querySelector('svg');if(!s||!s.pauseAnimations)return;
 if(hsRM()){s.pauseAnimations();s.setCurrentTime(3);return}
 if(!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!m.isConnected){io.disconnect();return}
  if(e.isIntersecting)s.unpauseAnimations();else s.pauseAnimations();m.classList.toggle('off',!e.isIntersecting)}));
 io.observe(m);
}
