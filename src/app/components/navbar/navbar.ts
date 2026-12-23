import { Component, ElementRef, signal, viewChild, output } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { scrollToSection } from '../../shared/motion';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  host: { '(window:scroll)': 'onScroll()' },
})
export class Navbar {
  readonly resume = output<void>();
  readonly logo = PROFILE.firstName.toUpperCase();
  readonly links = ['about', 'skills', 'projects', 'education', 'certifications', 'contact'];
  readonly open = signal(false);
  private readonly bar = viewChild.required<ElementRef<HTMLElement>>('bar');

  onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.bar().nativeElement.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  }

  go(id: string) {
    this.open.set(false);
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else scrollToSection(id);
  }
}
