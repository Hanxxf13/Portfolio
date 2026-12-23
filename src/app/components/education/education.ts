import { Component } from '@angular/core';
import { EDUCATION } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-education', imports: [Reveal], templateUrl: './education.html' })
export class Education {
  readonly education = EDUCATION;
}
