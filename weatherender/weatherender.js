document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.spotlight');

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 70}ms`;

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const strengthX = (px - 0.5) * 15;
      const strengthY = (py - 0.5) * -15;
      card.style.transform = `translateY(-6px) rotateX(${strengthY}deg) rotateY(${strengthX}deg)`;
      card.style.boxShadow = `0 26px 65px rgba(5, 8, 18, 0.46), 0 12px 28px rgba(139, 92, 246, 0.12), ${-strengthX * 2}px ${strengthY * 2}px 24px rgba(76, 201, 240, 0.08)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => revealObserver.observe(card));

  document.body.classList.add('is-ready');
});
