const art = document.querySelector('.hero-art img');
const cards = document.querySelectorAll('.status-card');
if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelector('.hero-art').addEventListener('pointermove', (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    art.style.transform = `translate(${x * 10}px, ${15 + y * 8}px)`;
    cards.forEach((card, i) => card.style.translate = `${x * (i ? -12 : 16)}px ${y * (i ? -10 : 14)}px`);
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('seen');
  });
}, { threshold: .12 });
document.querySelectorAll('.project,.note,.about').forEach(el => observer.observe(el));
