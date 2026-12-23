import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

/** Fades a section in when it scrolls into view. */
@Directive({ selector: '[appReveal]', host: { class: 'section reveal' } })
export class Reveal implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.el.nativeElement.classList.add('visible');
          this.observer?.disconnect();
        },
        { threshold: 0.08 },
      );
      this.observer.observe(this.el.nativeElement);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
