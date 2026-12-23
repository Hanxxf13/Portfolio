import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

@Component({ selector: 'app-contact', imports: [Reveal], templateUrl: './contact.html' })
export class Contact {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();

  send(event: Event) {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(String(data.get('message')));
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
  }
}
