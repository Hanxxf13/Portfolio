import { Component, ElementRef, OnDestroy, afterNextRender, input, viewChild } from '@angular/core';
import { reducedMotion } from '../../shared/motion';

/** The giant section word that you "fly through" while scrolling. */
@Component({ selector: 'app-portal', templateUrl: './portal.html', host: { class: 'portal' } })
export class Portal implements OnDestroy {
  readonly id = input.required<string>();
  readonly word = input.required<string>();
  readonly focus = input.required<number>();

  private readonly approach = viewChild.required<ElementRef<HTMLElement>>('approach');
  private readonly svg = viewChild.required<ElementRef<SVGSVGElement>>('svg');
  private readonly group = viewChild.required<ElementRef<SVGGElement>>('group');
  private readonly text = viewChild.required<ElementRef<SVGTextElement>>('text');
  private cleanup?: () => void;

  constructor() {
    afterNextRender(() => {
      if (reducedMotion()) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        const box = this.approach().nativeElement.getBoundingClientRect();
        if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
        const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
        const { width, height } = this.svg().nativeElement.getBoundingClientRect();
        const text = this.text().nativeElement;
        text.setAttribute('x', `${width / 2}`);
        text.setAttribute('y', `${height / 2}`);
        const letter = text.getExtentOfChar(this.focus());
        const cx = letter.x + letter.width / 2;
        const cy = height / 2;
        const group = this.group().nativeElement;
        group.setAttribute('transform', `translate(${cx} ${cy}) scale(${1 + p ** 3 * 40}) translate(${-cx} ${-cy})`);
        group.style.opacity = `${p > 0.7 ? Math.max(0, (1 - p) / 0.3) : 1}`;
      };
      const schedule = () => { frame ||= requestAnimationFrame(update); };
      update();
      document.fonts.ready.then(schedule);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      this.cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      };
    });
  }

  ngOnDestroy() {
    this.cleanup?.();
  }
}
