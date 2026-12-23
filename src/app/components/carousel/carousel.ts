import { Component, OnDestroy, signal } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { reducedMotion, scrollToSection } from '../../shared/motion';

@Component({ selector: 'app-carousel', templateUrl: './carousel.html' })
export class Carousel implements OnDestroy {
  readonly projects = PROJECTS;
  readonly active = signal(0);
  paused = false;
  private readonly timer = reducedMotion()
    ? undefined
    : setInterval(() => {
        if (!this.paused) this.move(1);
      }, 3500);

  /** How many places card i sits to the left (negative) or right of the front card. */
  offset(i: number) {
    const count = this.projects.length;
    const half = Math.floor(count / 2);
    return ((i - this.active() + half + count) % count) - half;
  }

  move(by: number) {
    const count = this.projects.length;
    this.active.update((n) => (n + by + count) % count);
  }

  /** A side card comes to the front; the front card opens the Projects section. */
  pick(i: number) {
    if (i === this.active()) scrollToSection('projects');
    else this.active.set(i);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
