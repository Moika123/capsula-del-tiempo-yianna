// Transición controlada por tiempo, independiente de View Transitions.
const originalRender = render;
render = function () {
  originalRender();
  document.body.dataset.chapter = String(current);
};
document.body.dataset.chapter = String(current);

const transitionDuration = 6000;
const atmosphere = document.querySelector('.atmosphere');
const bloom = document.createElement('div');
bloom.className = 'transition-bloom';
bloom.setAttribute('aria-hidden', 'true');
document.body.append(bloom);

const indicator = document.createElement('div');
indicator.className = 'transition-indicator';
indicator.setAttribute('aria-hidden', 'true');
indicator.innerHTML = '<span></span>';
document.body.append(indicator);
let transitioning = false;

async function cinematicMove(direction) {
  if (transitioning || (direction < 0 && current === 0)) return;
  transitioning = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blur = reduced ? 8 : 85;
  const scale = reduced ? 1 : 1.14;
  const timing = { duration: transitionDuration, easing: 'linear', fill: 'both' };
  const backgroundAnimation = atmosphere.animate([
    { offset: 0, filter: 'blur(0px) brightness(1)', transform: 'scale(1)' },
    { offset: .2, filter: `blur(${blur * .2}px) brightness(1.08)`, transform: `scale(${1 + (scale - 1) * .2})` },
    { offset: .48, filter: `blur(${blur}px) brightness(1.4)`, transform: `scale(${scale})` },
    { offset: .55, filter: `blur(${blur}px) brightness(1.4)`, transform: `scale(${scale})` },
    { offset: .82, filter: `blur(${blur * .22}px) brightness(1.08)`, transform: `scale(${1 + (scale - 1) * .22})` },
    { offset: 1, filter: 'blur(0px) brightness(1)', transform: 'scale(1)' }
  ], timing);
  const textAnimation = scene.animate([
    { offset: 0, opacity: 1, filter: 'blur(0px)' },
    { offset: .42, opacity: 0, filter: `blur(${blur * .6}px)` },
    { offset: .58, opacity: 0, filter: `blur(${blur * .6}px)` },
    { offset: 1, opacity: 1, filter: 'blur(0px)' }
  ], timing);
  const bloomAnimation = bloom.animate([
    { opacity: 0 }, { offset: .48, opacity: .65 }, { offset: .55, opacity: .65 }, { opacity: 0 }
  ], timing);
  bloom.classList.add('sweeping');
  const barAnimation = indicator.firstElementChild.animate([
    { transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }
  ], timing);
  indicator.classList.add('visible');
  const animations = [backgroundAnimation, textAnimation, bloomAnimation, barAnimation];
  await new Promise(resolve => setTimeout(resolve, transitionDuration / 2));
  move(direction);
  await Promise.allSettled(animations.map(animation => animation.finished));
  animations.forEach(animation => animation.cancel());
  bloom.classList.remove('sweeping');
  indicator.classList.remove('visible');
  transitioning = false;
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
