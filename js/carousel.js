// Home page: the picture carousel.
// To add a slide, add another "slide" and another "carousel-dot" in index.html.

const SECONDS_PER_SLIDE = 5;

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.carousel-dot');
let current = 0;
let timer;

function showSlide(index) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');

  // Wrap round, so "next" on the last slide goes back to the first
  current = (index + slides.length) % slides.length;

  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

// Move on automatically. Calling this again restarts the countdown.
function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(current + 1), SECONDS_PER_SLIDE * 1000);
}

document.querySelector('.carousel-arrow.left').addEventListener('click', () => {
  showSlide(current - 1);
  startTimer();
});

document.querySelector('.carousel-arrow.right').addEventListener('click', () => {
  showSlide(current + 1);
  startTimer();
});

dots.forEach((dot, index) => {
  dot.addEventListener('mouseenter', () => showSlide(index));
});

startTimer();
