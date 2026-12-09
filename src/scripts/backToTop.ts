export function initBackToTop(): void {
  const button = document.querySelector<HTMLButtonElement>('#back-to-top');

  if (!button) return;

  const updateVisibility = (): void => {
    button.classList.toggle('is-visible', window.scrollY > 150);
  };

  window.addEventListener('scroll', updateVisibility, {
    passive: true,
  });

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  updateVisibility();
}
