'use strict';
const navbar = document.querySelector('[data-site-navbar]');
const toggle = document.querySelector('[data-nav-toggle]');
const menu = document.querySelector('[data-mobile-nav]');
const setScrolled = () => navbar.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', setScrolled, {passive:true});
setScrolled();
function setMenu(open) {
  document.body.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', ({target}) => {if (target.closest('a')) setMenu(false);});
document.addEventListener('keydown', ({key}) => {if (key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {setMenu(false);toggle.focus();}});
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const word = document.querySelector('[data-dynamic-words]');
  const words = word?.dataset.dynamicWords.split(',').map(s=>s.trim()) ?? [];
  let i = 0;
  if (words.length > 1) window.setInterval(() => {
    i = (i + 1) % words.length;
    word.textContent = words[i];
    word.classList.remove('is-swapping');
    requestAnimationFrame(() => word.classList.add('is-swapping'));
  }, 2600);
}

if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const layer = document.createElement('div');
  layer.className = 'site-effects-layer';
  layer.setAttribute('aria-hidden','true');
  const cursor = document.createElement('div');
  cursor.className = 'site-cursor-orb';
  layer.append(cursor);
  document.body.append(layer);
  let x = innerWidth / 2, y = innerHeight / 2, raf = 0;
  window.addEventListener('pointermove', event => {
    x = event.clientX; y = event.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      cursor.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    });
  }, {passive:true});
  window.addEventListener('pointerdown', event => {
    const spark = document.createElement('span');
    spark.className = 'site-click-spark';
    spark.style.left = event.clientX + 'px';
    spark.style.top = event.clientY + 'px';
    layer.append(spark);
    setTimeout(() => spark.remove(), 720);
  }, {passive:true});
}
