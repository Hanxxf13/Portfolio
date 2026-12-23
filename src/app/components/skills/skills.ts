import { Component, computed, signal } from '@angular/core';
import { SKILLS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-skills', imports: [Reveal], templateUrl: './skills.html' })
export class Skills {
  readonly tabs = ['All', ...SKILLS.map((g) => g.layer)];
  readonly tab = signal('All');
  readonly query = signal('');
  readonly list = computed(() =>
    SKILLS.filter((g) => this.tab() === 'All' || g.layer === this.tab())
      .flatMap((g) => g.items.map((name) => ({ name, group: g.layer })))
      .filter((s) => s.name.toLowerCase().includes(this.query().toLowerCase())),
  );

  search(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
