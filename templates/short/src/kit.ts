// Shared 3D helpers: palette, materials, canvas textures, unlit camera-facing character billboards.
import * as THREE from "three";
import { actAt, blinkAt } from "./acting";
import { DESIGN, Who, drawToon } from "./toon";

export const PAL = {
  plumDeep: "#130D24", plum: "#1E1235", navy: "#20264A", cream: "#FCF8F2", lavender: "#E9D5FF",
  purple: "#8C30E8", purple2: "#6C3CC5", violet: "#B76AFF", teal: "#1FA398", terra: "#C9644B",
};
export const std = (color: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });
export const glow = (color: string, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });
export const hash = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
export const radialTex = (inner: string, outer: string) => canvasTex(256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** soft editorial paper grain over a flat colour (deterministic speckles + fibres) */
export const paperTex = (base: string, rep: [number, number], k = 0.06) => {
  const t = canvasTex(512, 512, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { const l = hash(i) > 0.5; g.fillStyle = l ? `rgba(255,248,235,${k * hash(i + 1)})` : `rgba(10,6,20,${k * 1.4 * hash(i + 2)})`; g.fillRect(hash(i + 3) * 512, hash(i + 4) * 512, 1 + 2 * hash(i + 5), 1 + 2 * hash(i + 6)); }
    for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(255,248,235,${k * 0.8})`; g.lineWidth = 1; g.beginPath(); const x = hash(i + 9) * 512, y = hash(i + 11) * 512; g.moveTo(x, y); g.quadraticCurveTo(x + 10, y + 6, x + 18 * hash(i + 13), y + 14); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep);
  return t;
};

export class ToonSprite {
  canvas = document.createElement("canvas");
  g: CanvasRenderingContext2D;
  line = document.createElement("canvas");
  tex: THREE.CanvasTexture;
  mesh: THREE.Mesh;
  shadow: THREE.Mesh;
  static W = 1.75; static SS = 2;
  constructor(public who: Who, shadowTex: THREE.Texture, public size: number) {
    const H = (ToonSprite.W * DESIGN.h) / DESIGN.w;
    this.canvas.width = DESIGN.w * ToonSprite.SS; this.canvas.height = DESIGN.h * ToonSprite.SS;
    this.g = this.canvas.getContext("2d")!; this.line.width = this.canvas.width; this.line.height = this.canvas.height;
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const geo = new THREE.PlaneGeometry(ToonSprite.W, H);
    geo.translate(0, H / 2 - ((DESIGN.h - DESIGN.sole) / DESIGN.h) * H, 0);
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.04, depthWrite: true, fog: false, side: THREE.DoubleSide }));
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 40), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, color: "#0b0714", opacity: 0.55 }));
    this.shadow.rotation.x = -Math.PI / 2;
  }
  /** subtle dark contour around the silhouette, painted behind the figure */
  outline() {
    const l = this.line.getContext("2d")!, g = this.g, W = this.canvas.width, H = this.canvas.height, r = 3.2 * ToonSprite.SS;
    l.globalCompositeOperation = "source-over"; l.clearRect(0, 0, W, H); l.drawImage(this.canvas, 0, 0); l.globalCompositeOperation = "source-in"; l.fillStyle = "#221530"; l.fillRect(0, 0, W, H);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "destination-over";
    for (let i = 0; i < 12; i++) g.drawImage(this.line, Math.cos(i * Math.PI / 6) * r, Math.sin(i * Math.PI / 6) * r);
    g.restore();
  }
  update(f: number, cam: THREE.Camera) {
    const a = actAt(this.who, f), S = this.size;
    drawToon(this.g, this.who, a.pose, f, blinkAt(this.who, f), ToonSprite.SS);
    this.outline();
    this.tex.needsUpdate = true;
    this.mesh.position.set(a.x, a.lift, a.z);
    this.mesh.scale.set(S / Math.sqrt(a.sq), S * a.sq, 1);
    this.mesh.rotation.y = Math.atan2(cam.position.x - a.x, cam.position.z - a.z);
    const s = S * (1 - Math.min(0.5, a.lift * 0.9)) * (a.pose.sit > 0.5 ? 0.75 : 1);
    this.shadow.position.set(a.x + 0.02, 0.016, a.z + 0.02);
    this.shadow.scale.set(s, 0.45 * s, 1);
    return a;
  }
}

