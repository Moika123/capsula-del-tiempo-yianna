// Mantiene el tratamiento visual sincronizado con cada escena.
const originalRender = render;
render = function () {
  originalRender();
  document.body.dataset.chapter = String(current);
};
document.body.dataset.chapter = String(current);
function cinematicMove(direction) {
  if (direction < 0 && current === 0) return;
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (document.activeViewTransition) return;
    document.startViewTransition(() => move(direction));
  } else move(direction);
}
for (const [button, direction] of [[back, -1], [next, 1]]) {
  button.addEventListener('click', event => {
    event.stopImmediatePropagation();
    cinematicMove(direction);
  }, true);
}
document.addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  event.stopImmediatePropagation();
  cinematicMove(event.key === 'ArrowRight' ? 1 : -1);
}, true);
