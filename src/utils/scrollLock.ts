let activeModalCount = 0;
let originalBodyOverflow = '';
let originalHtmlOverflow = '';

export function lockBodyScroll() {
  if (activeModalCount === 0) {
    originalBodyOverflow = document.body.style.overflow;
    originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    if (typeof window !== 'undefined' && (window as any).__lenis) {
      (window as any).__lenis.stop();
    }
  }
  activeModalCount++;
}

export function unlockBodyScroll() {
  activeModalCount = Math.max(0, activeModalCount - 1);
  if (activeModalCount === 0) {
    document.body.style.overflow = originalBodyOverflow;
    document.documentElement.style.overflow = originalHtmlOverflow;

    if (typeof window !== 'undefined' && (window as any).__lenis) {
      (window as any).__lenis.start();
    }
  }
}
