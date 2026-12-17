/* Keyboard handling */
document.addEventListener('keydown',e=>{
 if(lbIsOpen()){
  if(e.key==='Escape'){e.preventDefault();lbClose();return}
  if(e.key==='ArrowRight'){e.preventDefault();lbGo(1);return}
  if(e.key==='ArrowLeft'){e.preventDefault();lbGo(-1);return}
  if(e.key==='Tab'){const f=[...$('#lb').querySelectorAll('button,a[href]')].filter(x=>!x.hidden&&x.offsetParent!==null);if(f.length){const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
  return}
 if(e.key==='Escape'){openCart(false)}});
