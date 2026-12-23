import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import { reducedMotion } from '../../shared/motion';
import { runPortrait } from './portrait.effect';

@Component({ selector: 'app-portrait', templateUrl: './portrait.html' })
export class Portrait implements OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private stop?: () => void;

  constructor() {
    afterNextRender(() => {
      this.stop = runPortrait(this.canvas().nativeElement, 'portrait.jpg', reducedMotion());
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
