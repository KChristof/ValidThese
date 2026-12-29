// Apparition des blocs au défilement, sans bibliothèque.
// Rien ne bouge si le visiteur a demandé à réduire les animations, ni pour ce qui est déjà à l'écran au chargement.
const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calme && 'IntersectionObserver' in window) {
  const groupes = 'main :is(.of, .eth__cols, .faq, .ct__list, .journal ul) > *';
  const seuls = 'main section :is(h2, .kicker), main .ba, main .st__tabs';
  const els = [...new Set([...document.querySelectorAll(groupes), ...document.querySelectorAll(seuls)])].filter((e) => !e.closest('.hero, form'));
  const vu = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('vu');
    vu.unobserve(e.target);
  }), { rootMargin: '0px 0px -6% 0px' });
  const bas = window.innerHeight * 0.92;
  els.forEach((e) => {
    if (e.getBoundingClientRect().top < bas) return;
    const freres = [...(e.parentElement?.children ?? [])].filter((x) => els.includes(x));
    e.style.setProperty('--d', `${Math.min(Math.max(0, freres.indexOf(e)), 5) * 70}ms`);
    e.classList.add('anime');
    vu.observe(e);
  });
}
