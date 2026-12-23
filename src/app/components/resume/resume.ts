import { Component, ElementRef, afterNextRender, output, viewChild } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

/** Resume popup. The pages are images so that they also show on phones. */
@Component({
  selector: 'app-resume',
  template: `
    <dialog #box class="resume" aria-label="Resume" (close)="closed.emit()">
      <header>
        <a class="btn solid" [href]="file" download>Download PDF</a>
        <button type="button" class="btn" (click)="box.close()">Close</button>
      </header>
      <img src="resume-1.jpg" alt="Resume of Mohammed Haneef M A, page 1" />
      <img src="resume-2.jpg" alt="Resume of Mohammed Haneef M A, page 2" />
    </dialog>
  `,
})
export class Resume {
  readonly closed = output<void>();
  readonly file = PROFILE.resume;
  private readonly box = viewChild.required<ElementRef<HTMLDialogElement>>('box');

  constructor() {
    afterNextRender(() => this.box().nativeElement.showModal());
  }
}
