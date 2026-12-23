import { Component, output } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Portrait } from '../portrait/portrait';
import { Typewriter } from '../typewriter/typewriter';
import { Carousel } from '../carousel/carousel';

@Component({
  selector: 'app-hero',
  imports: [Portrait, Typewriter, Carousel],
  templateUrl: './hero.html',
})
export class Hero {
  readonly resume = output<void>();
  readonly profile = PROFILE;
  readonly lines = ['MOHAMMED', 'HANEEF'];

  /** Moves the spotlight over the big name. */
  spotlight(event: PointerEvent) {
    const section = event.currentTarget as HTMLElement;
    const box = section.getBoundingClientRect();
    section.style.setProperty('--x', `${event.clientX - box.left}px`);
    section.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
}
