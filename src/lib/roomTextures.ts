import * as THREE from "three";

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createOakFloorTextures() {
  const size = 1024;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d")!;

  const rand = mulberry32(4201);
  const rows = 8;
  const rowH = size / rows;

  cCtx.fillStyle = "#b59169";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#7a7a7a";
  rCtx.fillRect(0, 0, size, size);

  for (let row = 0; row < rows; row++) {
    const y = row * rowH;
    const cols = 3;
    const offset = (row % 2) * (size / (cols * 2));
    for (let col = -1; col <= cols; col++) {
      const plankW = size / cols;
      const x = col * plankW + offset;

      const hueShift = (rand() - 0.5) * 18;
      const r = Math.round(182 + hueShift);
      const g = Math.round(145 + hueShift * 0.8);
      const b = Math.round(104 + hueShift * 0.6);

      cCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      cCtx.fillRect(x + 1, y + 1, plankW - 2, rowH - 2);

      const roughVal = Math.round(108 + (rand() - 0.5) * 28);
      rCtx.fillStyle = `rgb(${roughVal}, ${roughVal}, ${roughVal})`;
      rCtx.fillRect(x + 1, y + 1, plankW - 2, rowH - 2);

      for (let gLine = 0; gLine < 26; gLine++) {
        const gy = y + 3 + rand() * (rowH - 6);
        const alpha = 0.04 + rand() * 0.09;
        cCtx.strokeStyle =
          rand() > 0.4 ? `rgba(92, 62, 34, ${alpha})` : `rgba(226, 195, 152, ${alpha})`;
        cCtx.lineWidth = 1 + rand() * 1.5;
        cCtx.beginPath();
        cCtx.moveTo(x + 2, gy);
        cCtx.bezierCurveTo(
          x + plankW * 0.33,
          gy + (rand() - 0.5) * 6,
          x + plankW * 0.66,
          gy + (rand() - 0.5) * 6,
          x + plankW - 2,
          gy
        );
        cCtx.stroke();

        bCtx.strokeStyle = `rgba(110, 110, 110, ${alpha * 1.4})`;
        bCtx.lineWidth = 1;
        bCtx.beginPath();
        bCtx.moveTo(x + 2, gy);
        bCtx.lineTo(x + plankW - 2, gy);
        bCtx.stroke();
      }

      cCtx.strokeStyle = "rgba(62, 44, 26, 0.42)";
      cCtx.lineWidth = 2;
      cCtx.strokeRect(x, y, plankW, rowH);

      bCtx.strokeStyle = "#222222";
      bCtx.lineWidth = 2.5;
      bCtx.strokeRect(x, y, plankW, rowH);
    }
  }

  const configure = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4.5, 3.2);
    tex.anisotropy = 16;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    map: configure(colorCanvas, true),
    bumpMap: configure(bumpCanvas, false),
    roughnessMap: configure(roughCanvas, false),
  };
}

export function createPlasterWallTextures() {
  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;

  const rand = mulberry32(9107);

  cCtx.fillStyle = "#e2ded5";
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const radius = 16 + rand() * 54;
    const light = rand() > 0.5;

    const grad = cCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, light ? "rgba(244, 241, 235, 0.08)" : "rgba(196, 190, 179, 0.08)");
    grad.addColorStop(1, "rgba(226, 222, 213, 0)");
    cCtx.fillStyle = grad;
    cCtx.beginPath();
    cCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    cCtx.fill();

    const bGrad = bCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    bGrad.addColorStop(0, light ? "rgba(148, 148, 148, 0.14)" : "rgba(108, 108, 108, 0.14)");
    bGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    bCtx.fill();
  }

  const configure = (canvas: HTMLCanvasElement, isColor: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 1.5);
    tex.anisotropy = 8;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    map: configure(colorCanvas, true),
    bumpMap: configure(bumpCanvas, false),
  };
}

/** Soft feathered volumetric sunbeam shaft texture (zero sharp edges) */
export function createSunbeamTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const vert = ctx.createLinearGradient(0, 0, 0, 512);
  vert.addColorStop(0, "rgba(255, 250, 232, 0.85)");
  vert.addColorStop(0.55, "rgba(255, 245, 212, 0.35)");
  vert.addColorStop(1, "rgba(255, 245, 212, 0)");
  ctx.fillStyle = vert;
  ctx.fillRect(0, 0, 256, 512);

  // Soft horizontal feathering mask
  ctx.globalCompositeOperation = "destination-in";
  const horiz = ctx.createLinearGradient(0, 0, 256, 0);
  horiz.addColorStop(0, "rgba(0,0,0,0)");
  horiz.addColorStop(0.28, "rgba(0,0,0,1)");
  horiz.addColorStop(0.72, "rgba(0,0,0,1)");
  horiz.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = horiz;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Soft 3-pane sunlit window projection across the oak floor */
export function createWindowFloorGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, 512, 512);

  // Soft radial fade envelope
  const panes = [
    { x: 56, y: 44, w: 120, h: 416 },
    { x: 196, y: 44, w: 120, h: 416 },
    { x: 336, y: 44, w: 120, h: 416 },
  ];

  ctx.filter = "blur(14px)";
  for (const p of panes) {
    const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.w + 90, p.y);
    grad.addColorStop(0, "rgba(255, 249, 226, 0.72)");
    grad.addColorStop(0.65, "rgba(255, 244, 210, 0.35)");
    grad.addColorStop(1, "rgba(255, 244, 210, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(p.x, p.y, p.w, p.h);
  }
  ctx.filter = "none";

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
