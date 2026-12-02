(() => {
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const precisePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const heroPhoto = document.querySelector('.hero-photo');
  let motionFrame = 0;

  function updateHeroDepth() {
    motionFrame = 0;
    if (!heroPhoto || motionPreference.matches || !precisePointer.matches) return;
    heroPhoto.style.setProperty('--hero-shift', `${Math.min(scrollY * -0.08, 0)}px`);
  }

  addEventListener('scroll', () => {
    if (!motionFrame) motionFrame = requestAnimationFrame(updateHeroDepth);
  }, { passive: true });

  document.querySelectorAll('.product, .topic-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (motionPreference.matches || !precisePointer.matches) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
    }, { passive: true });
  });

  document.querySelectorAll('.scene-tabs button').forEach(button => {
    button.addEventListener('click', () => {
      if (motionPreference.matches) return;
      document.getElementById('scenePanel').animate([
        { opacity: .35, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
  });

  document.querySelectorAll('.control').forEach(button => {
    button.addEventListener('click', () => {
      if (motionPreference.matches) return;
      document.querySelector('.selector-result').animate([
        { opacity: .55, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 400, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
  });
})();
