/**
 * Frameless dot portrait: dots fly in once, then a scan light sweeps over them.
 * It does not react to the cursor.
 */
const W = 340;
const H = 432;
const GAP = 3;

interface Dot { x: number; y: number; tx: number; ty: number; light: number; fade: number; }

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function runPortrait(canvas: HTMLCanvasElement, src: string, still: boolean): () => void {
  const ctx = canvas.getContext('2d')!;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * ratio;
  canvas.height = H * ratio;
  ctx.scale(ratio, ratio);

  const dots: Dot[] = [];
  let frame = 0;
  let visible = true;

  const draw = (time: number) => {
    ctx.clearRect(0, 0, W, H);
    const scan = ((time / 18) % (H + 160)) - 80;
    const float = still ? 0 : Math.sin(time / 1100) * 3;

    for (const d of dots) {
      d.x += (d.tx - d.x) * 0.07;
      d.y += (d.ty - d.y) * 0.07;
      const glow = still ? 0 : Math.max(0, 1 - Math.abs(d.ty - scan) / 40);
      const shade = Math.round(Math.min(255, 55 + d.light * 195 + glow * 45));
      ctx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 8}, ${d.fade})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y + float, 0.3 + d.light * 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!still && visible) frame = requestAnimationFrame(draw);
  };

  const image = new Image();
  image.onload = () => {
    const buffer = document.createElement('canvas');
    buffer.width = W;
    buffer.height = H;
    const b = buffer.getContext('2d')!;
    b.drawImage(image, 0, 0, W, H);
    const pixels = b.getImageData(0, 0, W, H).data;

    for (let y = GAP / 2; y < H; y += GAP) {
      for (let x = GAP / 2; x < W; x += GAP) {
        const light = pixels[((y | 0) * W + (x | 0)) * 4] / 255;
        // Edges melt into the page, so no frame is needed.
        const fade = clamp((H - y) / 110) * clamp(x / 45) * clamp((W - x) / 45);
        if (light > 0.04 && fade > 0.02) {
          dots.push({
            tx: x, ty: y, light, fade,
            x: still ? x : Math.random() * W,
            y: still ? y : Math.random() * H,
          });
        }
      }
    }
    draw(0);
  };
  image.src = src;

  const observer = new IntersectionObserver(([entry]) => {
    const was = visible;
    visible = entry.isIntersecting;
    if (visible && !was && !still && dots.length) frame = requestAnimationFrame(draw);
  });
  observer.observe(canvas);

  return () => {
    image.onload = null;
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
