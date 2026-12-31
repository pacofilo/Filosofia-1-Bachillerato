(function () {
  var visor = document.getElementById('visor');
  var visorImg = document.getElementById('visor-img');
  var notaModal = document.getElementById('nota-modal');
  var notaCuerpo = document.getElementById('nota-cuerpo');
  function abrirImagen(src, alt) { visorImg.src = src; visorImg.alt = alt || ''; visor.classList.add('active'); }
  function cerrar(m) { m.classList.remove('active'); }
  document.addEventListener('click', function (e) {
    var img = e.target.closest('img.zoomable');
    if (img) { abrirImagen(img.getAttribute('data-full') || img.src, img.alt); return; }
    var btn = e.target.closest('.nota-btn');
    if (btn) {
      var t = document.getElementById(btn.getAttribute('data-nota'));
      if (t) { notaCuerpo.innerHTML = t.innerHTML; notaModal.classList.add('active'); notaModal.querySelector('.modal-content').scrollTop = 0; }
      return;
    }
    if (e.target.closest('#visor')) { cerrar(visor); return; }
    if (e.target === notaModal || e.target.closest('#nota-modal .modal-close')) cerrar(notaModal);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (visor.classList.contains('active')) cerrar(visor); else cerrar(notaModal); }
  });
  // Imprimir / guardar como PDF desde el navegador
  function cargarTodo() { document.querySelectorAll('details').forEach(function (d) { d.open = true; }); document.querySelectorAll('img[loading=lazy]').forEach(function (i) { i.loading = 'eager'; }); }
  window.addEventListener('beforeprint', cargarTodo);
  var bi = document.getElementById('btn-imprimir');
  if (bi) bi.addEventListener('click', function () { cargarTodo(); setTimeout(function () { window.print(); }, 400); });
})();

document.querySelectorAll('.reel').forEach(function(caja){var marco=caja.querySelector('iframe');if(!marco)return;
function ajustar(){if(caja.classList.contains('yt'))return;var W=caja.clientWidth,H=caja.clientHeight,e=Math.min(W/326,H/407.5);marco.style.transform='translate('+(W-326*e)/2+'px,'+((H-407.5*e)/2-54*e)+'px) scale('+e+')';}
new ResizeObserver(ajustar).observe(caja);document.addEventListener('fullscreenchange',ajustar);
function salir(){if(document.fullscreenElement)document.exitFullscreen();caja.classList.remove('grande');ajustar();}
document.querySelector('[data-reel="'+caja.id+'"]').addEventListener('click',function(){function ampliar(){caja.classList.add('grande');ajustar();}if(caja.requestFullscreen)caja.requestFullscreen().catch(ampliar);else ampliar();});
caja.querySelector('.reel-salir').addEventListener('click',salir);document.addEventListener('keydown',function(e){if(e.key==='Escape')salir();});});
(function(){var c=document.querySelector('.caja-g');if(!c)return;var b=c.querySelector('.g-b'),t=c.querySelector('.o-t'),ini=t.textContent,ab=false;
b.addEventListener('click',function(){c.classList.remove('viva','muerta');ab=!ab;if(ab){var v=Math.random()<.5;c.classList.add(v?'viva':'muerta');t.textContent=(v?'¡Está vivo!':'Ha muerto.')+' ¿Ya estaba así antes de abrir, o quedó decidido al medir?';b.textContent='Cerrar y repetir';}else{t.textContent=ini;b.textContent='Abrir la caja';}});})();
(function(){var c=document.querySelector('.onda');if(!c)return;var r=c.querySelector('input'),q=function(s){return c.querySelector(s);};
function barra(e,w){e.setAttribute('width',w);e.setAttribute('x',220-w/2);}
function pinta(){var s=9*Math.pow(10,r.value/100),d='';for(var x=20;x<=420;x+=1){var u=x-220;d+=(d?'L':'M')+x+','+(92-46*Math.exp(-u*u/(2*s*s))*Math.cos(u*2*Math.PI/26)).toFixed(1);}
q('.o-l').setAttribute('d',d);barra(q('.o-x'),s*4);barra(q('.o-p'),3240/s);
q('.o-t').textContent=r.value<35?'Posición clara, momento borroso.':r.value>65?'Momento claro, posición borrosa.':'Ni la posición ni el momento están del todo claros.';}
r.addEventListener('input',pinta);pinta();})();
document.querySelectorAll('.dilema').forEach(function(d){var ops=d.querySelectorAll('.op');ops.forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';ops.forEach(function(x){x.setAttribute('aria-expanded','false');x.nextElementSibling.hidden=true;});b.setAttribute('aria-expanded',String(o));b.nextElementSibling.hidden=!o;});});});
document.querySelectorAll('.q').forEach(function(q){q.querySelectorAll('.op').forEach(function(b){b.addEventListener('click',function(){q.querySelectorAll('.op').forEach(function(x){x.classList.remove('mal');});var ok=b.dataset.ok==='1',r=q.querySelector('.qres');b.classList.add(ok?'bien':'mal');r.hidden=!ok;});});});
