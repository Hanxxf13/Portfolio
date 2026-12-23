import { Component, signal } from '@angular/core';
import { Intro } from './components/intro/intro';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Portal } from './components/portal/portal';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Education } from './components/education/education';
import { Certifications } from './components/certifications/certifications';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Intro, Navbar, Hero, Portal, About, Skills, Projects, Education, Certifications, Contact],
  templateUrl: './app.html',
})
export class App {
  readonly entered = signal(false);
}
