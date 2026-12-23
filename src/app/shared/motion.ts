export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrollToSection = (id: string) =>
  document.querySelector(`#${id} .content`)?.scrollIntoView({ behavior: 'smooth' });
