export const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lleva a un ancla de la home. El hueco de la navbar fija lo descuenta
// `scroll-padding-top` en globals.css.
export function irA(id: string) {
  const destino = document.getElementById(id);
  if (!destino) return false;
  destino.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
  history.replaceState(null, '', '#' + id);
  return true;
}
