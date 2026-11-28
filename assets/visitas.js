/* Vodwise — contador de visitas sin cookies. Al abrir cada página manda una sola vez: la ruta de la página, el sitio del
   que se llega (solo su nombre). La 404 manda «/404» (data-ruta en su <html>), no lo escrito en la dirección. No guarda
   nada en el navegador, no manda cookies y no cuenta si el navegador pide no ser seguido (GPC o «Do Not Track»). Detalle en la política de privacidad. */
(function () {
  try {
    if (location.hostname !== 'vodwise.com' && location.hostname !== 'www.vodwise.com') return;
    if (navigator.webdriver || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    if (!window.fetch) return;
    var r = '';
    // Recargar o volver atrás/adelante es la misma visita: cuenta la página, pero no otra llegada (se manda la propia web).
    var nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) r = location.protocol + '//' + location.host + '/';
    else if (document.referrer) {
      try { var u = new URL(document.referrer); r = u.protocol + '//' + u.host + '/'; } catch (e) { r = ''; }
    }
    var p = document.documentElement.getAttribute('data-ruta') || location.pathname;
    var cuerpo = JSON.stringify({ p: p, r: r });
    var mandar = function () {
      fetch('https://cloud.vodwise.com/v1/web/visita', {
        method: 'POST', body: cuerpo, keepalive: true, credentials:'omit', mode: 'cors',
        headers: { 'content-type': 'text/plain' }
      }).catch(function () {});
    };
    // Una página que el navegador prepara por adelantado solo cuenta si de verdad se abre.
    if (document.prerendering) document.addEventListener('prerenderingchange', mandar, { once: true });
    else mandar();
  } catch (e) { /* nunca rompe la página */ }
})();
