import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-projects', imports: [Reveal], templateUrl: './projects.html' })
export class Projects {
  readonly projects = PROJECTS;
}
