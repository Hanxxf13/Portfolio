import { Component, OnDestroy, signal } from '@angular/core';
import { reducedMotion } from '../../shared/motion';

const TEXT =
  'Hello. I am learning to build intelligent systems, one honest project at a time. Scroll down and step inside.';

@Component({ selector: 'app-typewriter', templateUrl: './typewriter.html' })
export class Typewriter implements OnDestroy {
  readonly shown = signal(reducedMotion() ? TEXT : '');
  private readonly timer = setInterval(() => {
    if (this.shown().length >= TEXT.length) clearInterval(this.timer);
    else this.shown.set(TEXT.slice(0, this.shown().length + 1));
  }, 28);

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
