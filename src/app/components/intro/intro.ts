import { Component, ElementRef, OnDestroy, afterNextRender, output, viewChild } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { reducedMotion } from '../../shared/motion';

@Component({ selector: 'app-intro', templateUrl: './intro.html' })
export class Intro implements OnDestroy {
  readonly enter = output<void>();
  readonly name = PROFILE.name.replace(' M A', '\u00a0M\u00a0A');
  private readonly dots = viewChild.required<ElementRef<HTMLCanvasElement>>('dots');
  private frame = 0;

  constructor() {
    afterNextRender(() => this.reveal());
  }

  /** Draws the portrait as dots that grow from the top down. */
  private reveal() {
    const canvas = this.dots().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const image = new Image();
    image.onload = () => {
      const { width, height } = canvas;
      const cell = 5;
      const sample = document.createElement('canvas');
      sample.width = width / cell;
      sample.height = height / cell;
      const small = sample.getContext('2d')!;
      small.drawImage(image, 0, 0, sample.width, sample.height);
      const pixels = small.getImageData(0, 0, sample.width, sample.height).data;
      const start = performance.now();
      const draw = (now: number) => {
        const t = reducedMotion() ? 1 : Math.min(1, (now - start) / 1800);
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = '#e9eaec';
        for (let y = 0; y < sample.height; y++) {
          const grow = Math.min(1, Math.max(0, t * 2 - y / sample.height));
          for (let x = 0; x < sample.width; x++) {
            const light = pixels[(y * sample.width + x) * 4] / 255;
            ctx.beginPath();
            ctx.arc(x * cell + cell / 2, y * cell + cell / 2, (light * grow * cell) / 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (t < 1) this.frame = requestAnimationFrame(draw);
      };
      this.frame = requestAnimationFrame(draw);
    };
    image.src = 'portrait.jpg';
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.frame);
  }
}
