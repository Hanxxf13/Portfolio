import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-about', imports: [Reveal], templateUrl: './about.html' })
export class About {
  readonly profile = PROFILE;
}
