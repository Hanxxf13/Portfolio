import { Component, ElementRef, OnDestroy, afterNextRender, viewChild } from '@angular/core';
import { reducedMotion } from '../../shared/motion';

const FRAGMENT = `
precision mediump float;
uniform vec2 size, mouse;
uniform float time;
void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float shift = (mouse.x - 0.5) * 0.8;
  float a = 0.55 + 0.14 * sin(uv.x * 4.0 + time * 0.5 + shift * 3.0) + 0.06 * sin(uv.x * 9.0 - time * 0.7);
  float b = 0.40 + 0.18 * sin(uv.x * 3.0 - time * 0.35 - shift * 2.0) + (mouse.y - 0.5) * 0.15;
  float silver = exp(-pow((uv.y - a) * 7.0, 2.0));
  float violet = exp(-pow((uv.y - b) * 6.0, 2.0));
  vec3 color = vec3(0.020) + silver * vec3(0.16, 0.17, 0.20) + violet * vec3(0.15, 0.04, 0.22);
  gl_FragColor = vec4(color, 1.0);
}`;

/** Moving light bands behind the page, drawn with WebGL. */
@Component({
  selector: 'app-aurora',
  template: '<canvas #canvas class="aurora" aria-hidden="true"></canvas>',
})
export class Aurora implements OnDestroy {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private cleanup?: () => void;

  constructor() {
    afterNextRender(() => this.start());
  }

  private start() {
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    const program = gl.createProgram()!;
    const add = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    };
    add(gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }');
    add(gl.FRAGMENT_SHADER, FRAGMENT);
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const size = gl.getUniformLocation(program, 'size');
    const time = gl.getUniformLocation(program, 'time');
    const mouse = gl.getUniformLocation(program, 'mouse');
    let x = 0.5;
    let y = 0.5;
    let frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX / window.innerWidth;
      y = 1 - e.clientY / window.innerHeight;
    };
    const draw = (now: number) => {
      // Half resolution is enough for a soft background and saves battery.
      const w = Math.ceil(canvas.clientWidth / 2);
      const h = Math.ceil(canvas.clientHeight / 2);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(size, w, h);
      gl.uniform2f(mouse, x, y);
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reducedMotion()) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    window.addEventListener('pointermove', move, { passive: true });
    this.cleanup = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }

  ngOnDestroy() {
    this.cleanup?.();
  }
}
