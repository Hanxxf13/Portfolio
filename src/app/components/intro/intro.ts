import { Component, output } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({ selector: 'app-intro', templateUrl: './intro.html' })
export class Intro {
  readonly enter = output<void>();
  readonly initial = PROFILE.firstName[0];
  readonly name = PROFILE.name.replace(' M A', '\u00a0M\u00a0A');
}
