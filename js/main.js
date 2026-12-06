// Mobile menu
const header = document.querySelector('.header');
document.querySelector('.burger')?.addEventListener('click', () => header.classList.toggle('menu-open'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => header.classList.remove('menu-open')));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Lightbox for any [data-src] buttons inside .gallery / .results
const lb = document.querySelector('.lightbox');
if (lb) {
  const items = [...document.querySelectorAll('.gallery [data-src], .results [data-src]')];
  const lbImg = lb.querySelector('img');
  let idx = 0;
  const show = i => { idx = (i + items.length) % items.length; lbImg.src = items[idx].dataset.src; };
  items.forEach((b, i) => b.addEventListener('click', () => { show(i); (lb.classList.add('open'), document.body.style.overflow='hidden'); }));
  lb.querySelector('.lb-close').onclick = () => (lb.classList.remove('open'), document.body.style.overflow='');
  lb.querySelector('.lb-prev').onclick = () => show(idx - 1);
  lb.querySelector('.lb-next').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) (lb.classList.remove('open'), document.body.style.overflow=''); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') (lb.classList.remove('open'), document.body.style.overflow='');
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
}
