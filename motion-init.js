// Posé avant l'affichage (script classique, aucune ligne en ligne pour la CSP).
// Les états « en attente d'animation » n'existent que si le mouvement est permis et JavaScript actif.
// Sortie de secours : au bout de 6 s, tout ce qui attendait encore s'affiche.
(function () {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    var r = document.documentElement;
    r.classList.add('reveal-ready', 'motion-ok');
    setTimeout(function () { r.classList.add('reveal-done'); }, 6000);
  } catch (e) {}
})();
