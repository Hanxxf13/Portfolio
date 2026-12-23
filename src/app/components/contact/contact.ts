import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal';

type ProfileWithContact = typeof PROFILE & {
  phone?: string;
  whatsapp?: string;
};

@Component({ selector: 'app-contact', imports: [Reveal], templateUrl: './contact.html' })
export class Contact {
  readonly profile: ProfileWithContact = PROFILE;
  readonly year = new Date().getFullYear();

  readonly phone = (this.profile.phone ?? '').trim();
  readonly whatsappDisplay = '+91 9353732851';

  get whatsappUrl(): string {
    const rawWhatsapp = (this.profile.whatsapp ?? '').replace(/\D/g, '');
    if (!rawWhatsapp) {
      return '';
    }
    const text = encodeURIComponent(`Hi ${this.profile.firstName}, I saw your portfolio.`);
    return `https://wa.me/${rawWhatsapp}?text=${text}`;
  }

  send(event: Event) {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(String(data.get('message')));
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
  }
}
