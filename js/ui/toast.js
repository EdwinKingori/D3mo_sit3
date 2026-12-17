/* Toast notification */
let tto;function toast(m){$('#toastt').textContent=m;$('#toast').classList.add('on');clearTimeout(tto);tto=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
