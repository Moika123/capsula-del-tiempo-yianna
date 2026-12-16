// Mantiene el tratamiento visual sincronizado con cada escena.
const originalRender = render;
render = function () {
  originalRender();
  document.body.dataset.chapter = String(current);
};
document.body.dataset.chapter = String(current);
let fallbackBusy = false;
function cinematicMove(direction) {
  if (direction < 0 && current === 0) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    move(direction);
  } else if (document.startViewTransition) {
    if (document.activeViewTransition) return;
    document.startViewTransition(() => move(direction));
  } else {
    if (fallbackBusy) return;
    fallbackBusy = true;
    document.body.classList.add('soft-out');
    setTimeout(() => {
      move(direction);
      document.body.classList.remove('soft-out');
      document.body.classList.add('soft-in');
      setTimeout(() => {
        document.body.classList.remove('soft-in');
        fallbackBusy = false;
      }, 4500);
    }, 4500);
  }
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
