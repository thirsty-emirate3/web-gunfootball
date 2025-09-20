// Simple scroll reveal using Intersection Observer API
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.1
  };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  const animatedElements = document.querySelectorAll('.scroll-animation');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
});