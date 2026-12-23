import { Component } from '@angular/core';
import { CERTIFICATIONS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-certifications', imports: [Reveal], templateUrl: './certifications.html' })
export class Certifications {
  readonly certificates = CERTIFICATIONS;
}
