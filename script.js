// Progressive decoration only; navigation and content work without JavaScript.
const items = document.querySelectorAll('.feature-card, .card, .log-list article, .about');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  items.forEach(item => observer.observe(item));
} else {
  items.forEach(item => item.classList.add('seen'));
}
