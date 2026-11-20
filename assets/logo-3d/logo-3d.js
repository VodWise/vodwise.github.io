/* Logo 3D de la portada. Con «reducir movimiento» no hace nada: se ve el póster quieto y no se descarga el vídeo. En pantallas
   estrechas usa la versión ligera (data-movil) si la hay; si no, el póster.
   WebM VP9 con transparencia; en Safari (o si no reproduce VP9) usa el MP4, que va sobre fondo oscuro y se funde con mix-blend-mode
   (el contenedor recibe «con-mp4» para quitarle la sombra y el vaivén: aislarían la mezcla y se vería el recuadro negro). */
(()=>{const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;const ligero=matchMedia('(max-width:920px)').matches;
if(quieto||!('IntersectionObserver' in window))return;
const ua=navigator.userAgent;const safari=/Safari\//.test(ua)&&!/Chrome\/|Chromium\/|Edg\//.test(ua);
const vs=[...document.querySelectorAll('video.v3d')].filter(v=>!ligero||v.dataset.movil);
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src){const webm=!safari&&v.canPlayType('video/webm; codecs="vp9"');if(!webm&&v.dataset.mp4){v.classList.add('mp4');v.parentElement.classList.add('con-mp4');v.src=v.dataset.mp4;}else v.src=ligero&&webm?v.dataset.movil:v.dataset.src;}const p=v.play();if(p&&p.catch)p.catch(()=>{});}else v.pause();}),{rootMargin:'200px'});
vs.forEach(v=>io.observe(v));})();
