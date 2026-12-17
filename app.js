// Añade tus fotos a assets/ y cambia null por una ruta, por ejemplo 'assets/recuerdo-1.jpg'.
const chapters = [
  { label: 'Una cápsula del tiempo', title: 'Hola, Yianna', text: 'Exploremos el pasado y miremos qué ha pasado. Esta pequeña cápsula guarda un pedacito de nuestra historia.', photo: null },
  { label: 'El comienzo', title: 'Donde todo empezó', text: 'Aquí comienza el viaje por esos momentos que merecen quedarse con nosotros.', photo: null },
  { label: 'Los recuerdos', title: 'Momentos que quedan', text: 'Las risas, las conversaciones y los días compartidos siempre tendrán un lugar aquí.', photo: null },
  { label: 'Publicación · 26 de septiembre de 2026', title: 'Votaciones del rey y de la reina', text: 'Yianna, para sexto grado siempre serás una reina. Este momento también merece quedar en nuestra cápsula.', photo: null },
  { label: 'Recuerdos del aula', title: 'Un momento en clase', text: 'Entre presentaciones, risas y días compartidos, sexto grado guarda este recuerdo de Yianna.', photo: 'assets/aula.jpg' },
  { label: 'Un nuevo camino', title: 'Rumbo a El Salvador', text: 'Ahora empieza una nueva etapa. Que el viaje te traiga experiencias bonitas y motivos para sonreír.', photo: null },
  { label: 'Una despedida', title: 'Hasta siempre, Yianna', text: 'Gracias por formar parte de esta historia. Lleva contigo estos recuerdos y todo nuestro cariño.', photo: null }
];

let current = 0;
const scene = document.getElementById('scene');
const back = document.getElementById('back');
const next = document.getElementById('next');
const progress = document.getElementById('progress');

function render() {
  const chapter = chapters[current];
  const composition = document.createElement('section');
  composition.className = 'composition';
  const copy = document.createElement('div');
  const label = document.createElement('p');
  label.className = 'eyebrow';
  label.textContent = chapter.label;
  const title = document.createElement('h1');
  title.textContent = chapter.title;
  const description = document.createElement('p');
  description.className = 'description';
  description.textContent = chapter.text;
  copy.append(label, title, description);
  const frame = document.createElement('div');
  frame.className = 'frame';
  if (chapter.photo) {
    const image = document.createElement('img');
    image.src = chapter.photo;
    image.alt = 'Fotografía de ' + chapter.label;
    frame.append(image);
  } else {
    const placeholder = document.createElement('span');
    placeholder.className = 'placeholder';
    placeholder.textContent = 'Espacio para un recuerdo';
    frame.append(placeholder);
  }
  composition.append(copy, frame);
  scene.replaceChildren(composition);
  back.disabled = current === 0;
  next.textContent = current === chapters.length - 1 ? 'Volver al inicio' : 'Siguiente →';
  progress.replaceChildren();
  progress.setAttribute('aria-label', `Capítulo ${current + 1} de ${chapters.length}`);
  chapters.forEach((_, index) => {
    const dot = document.createElement('i');
    dot.className = index === current ? 'active' : '';
    dot.setAttribute('aria-hidden', 'true');
    progress.append(dot);
  });
}
function move(direction) {
  current = direction > 0 ? (current + 1) % chapters.length : Math.max(0, current - 1);
  render();
}
back.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
document.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') move(1);
  if (event.key === 'ArrowLeft') move(-1);
});
render();

document.documentElement.classList.add('ready');
