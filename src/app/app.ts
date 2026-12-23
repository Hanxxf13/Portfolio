import { Component, signal } from '@angular/core';
import { Aurora } from './components/aurora/aurora';
import { Resume } from './components/resume/resume';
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
  imports: [Aurora, Resume, Intro, Navbar, Hero, Portal, About, Skills, Projects, Education, Certifications, Contact],
  templateUrl: './app.html',
  host: { '(window:scroll)': 'onScroll()', '(pointermove)': 'glow($event)' },
})
export class App {
  readonly entered = signal(false);
  readonly resumeOpen = signal(false);
  readonly showTop = signal(false);

  onScroll() {
    this.showTop.set(window.scrollY > window.innerHeight);
  }

  toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** Makes the border glow of the card under the pointer follow it. */
  glow(event: PointerEvent) {
    const card = (event.target as HTMLElement).closest<HTMLElement>('.card');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--gx', `${event.clientX - box.left}px`);
    card.style.setProperty('--gy', `${event.clientY - box.top}px`);
  }
}
