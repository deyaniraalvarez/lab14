// Control del botón hamburguesa y submenús (accesible)
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  navToggle.addEventListener('click', function () {
    navList.classList.toggle('open');
    // aria-expanded para accesibilidad
    const expanded = navList.classList.contains('open');
    navToggle.setAttribute('aria-expanded', expanded);
  });

  // Manejo de submenús en móvil: al hacer click en el padre .has-submenu
  const parents = document.querySelectorAll('.has-submenu > a');
  parents.forEach(link => {
    link.addEventListener('click', function (e) {
      // si estamos en móvil (comprobación sencilla por ancho)
      if (window.innerWidth <= 768) {
        e.preventDefault(); // evitar navegación inmediata
        const parentLi = link.parentElement;
        parentLi.classList.toggle('open');
      }
    });
  });

  // Opcional: cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    if (!document.getElementById('mainNav').contains(e.target)) {
      navList.classList.remove('open');
    }
  });
});