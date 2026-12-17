/* Hover zoom */
let zEl=null;
function unzoom(){if(zEl){zEl.classList.remove('zoomed');zEl=null}}
function zoomAt(el,x,y){const im=el.querySelector('img');if(!im)return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
 const px=Math.max(0,Math.min(100,(x-r.left)/r.width*100)),py=Math.max(0,Math.min(100,(y-r.top)/r.height*100));
 im.style.transformOrigin=px+'% '+py+'%';if(zEl!==el){unzoom();zEl=el;el.classList.add('zoomed')}}
document.addEventListener('pointermove',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const el=e.target.closest?e.target.closest('.zm'):null;if(el)zoomAt(el,e.clientX,e.clientY);else unzoom()});
document.addEventListener('mouseout',e=>{if(!e.relatedTarget)unzoom()});
window.addEventListener('blur',unzoom);
window.addEventListener('scroll',unzoom,{passive:true});
