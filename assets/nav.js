// Menú de móvil de vodwise.com (<details class="menu-m">): se abre y se cierra sin JavaScript; esto solo añade que se
// cierre con Escape (devolviendo el foco al botón del menú), con un clic o toque fuera y cuando el foco sale del menú.
// No guarda nada ni usa la red.
(function () {
  'use strict';
  var menu = document.querySelector('details.menu-m');
  if (!menu) return;
  var boton = menu.querySelector('summary');
  menu.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    if (boton) boton.focus();
  });
  menu.addEventListener('focusout', function (e) {
    if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
  document.addEventListener('pointerdown', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
})();
