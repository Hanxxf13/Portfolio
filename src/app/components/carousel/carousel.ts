import { Component, OnDestroy, signal } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { reducedMotion, scrollToSection } from '../../shared/motion';

@Component({ selector: 'app-carousel', templateUrl: './carousel.html' })
export class Carousel implements OnDestroy {
  readonly projects = PROJECTS;
  readonly step = 360 / PROJECTS.length;
  readonly turn = signal(0);
  private readonly timer = reducedMotion()
    ? undefined
    : setInterval(() => this.turn.update((n) => n + 1), 2800);

  openProjects() {
    scrollToSection('projects');
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
