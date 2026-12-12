const deck = document.querySelector('.deck');
const slides = Array.from(deck.querySelectorAll('.slide'));
const controls = deck.querySelector('.deck-controls');
const previous = controls.querySelector('[data-previous]');
const next = controls.querySelector('[data-next]');
const count = controls.querySelector('.slide-count');
let current = 0;

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;
  slides[current].hidden = true;
  current = index;
  slides[current].hidden = false;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  count.textContent = `${current + 1} из ${slides.length}`;
}

slides.forEach((slide) => { slide.hidden = true; });
showSlide(0);
controls.hidden = false;
previous.addEventListener('click', () => showSlide(current - 1));
next.addEventListener('click', () => showSlide(current + 1));
deck.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
});
