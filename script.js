/* ===========================================================
   P'tite Chipie — shared JS
   - Hero slider (homepage)
   - Product gallery (product page)
   - Tabs (product page)
   =========================================================== */
/* ---------- Hero Slider ---------- */
(function initHeroSlider() {
  const slider = document.querySelector('[data-hero-slider]');
  if (!slider) return;
  const track = slider.querySelector('.hero-slider__track');
  const slides = slider.querySelectorAll('.hero-slider__slide');
  const prev = slider.querySelector('.hero-slider__arrow--prev');
  const next = slider.querySelector('.hero-slider__arrow--next');
  const dotsWrap = slider.querySelector('.hero-slider__dots');
  let index = 0;
  let timer;
  // build dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Aller à la diapositive ' + (i + 1));
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
  });
  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((b, i) => {
      b.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }
  function go(i) {
    index = (i + slides.length) % slides.length;
    update();
  }
  function autoplay() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 6000);
  }
  prev.addEventListener('click', () => { go(index - 1); autoplay(); });
  next.addEventListener('click', () => { go(index + 1); autoplay(); });
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', autoplay);
  update();
  autoplay();
})();
/* ---------- Product Gallery ---------- */
(function initProductGallery() {
  const gallery = document.querySelector('[data-product-gallery]');
  if (!gallery) return;
  const mainImg = gallery.querySelector('.product-gallery__main img');
  const thumbs = gallery.querySelectorAll('.product-gallery__thumbs button');
  const prev = gallery.querySelector('.product-gallery__arrow--prev');
  const next = gallery.querySelector('.product-gallery__arrow--next');
  let index = 0;
  function activate(i) {
    index = (i + thumbs.length) % thumbs.length;
    const btn = thumbs[index];
    const src = btn.dataset.full || btn.querySelector('img').src;
    const alt = btn.querySelector('img').alt || '';
    mainImg.src = src;
    mainImg.alt = alt;
    thumbs.forEach((t, j) => t.setAttribute('aria-current', j === index ? 'true' : 'false'));
  }
  thumbs.forEach((btn, i) => btn.addEventListener('click', () => activate(i)));
  if (prev) prev.addEventListener('click', () => activate(index - 1));
  if (next) next.addEventListener('click', () => activate(index + 1));
  if (thumbs.length) activate(0);
})();
/* ---------- Product Tabs ---------- */
(function initTabs() {
  const tabs = document.querySelector('[data-product-tabs]');
  if (!tabs) return;
  const buttons = tabs.querySelectorAll('.product-tabs__nav button');
  const panels = tabs.querySelectorAll('.product-tabs__panel');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tab;
      buttons.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
      panels.forEach((p) => p.classList.toggle('is-active', p.id === id));
    });
  });
})();
/* ---------- Newsletter (demo submit) ---------- */
document.querySelectorAll('[data-newsletter]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) {
      form.innerHTML = '<p style="font-size:13px;color:#111;">Merci ! Votre inscription a bien été prise en compte.</p>';
    }
  });
});
