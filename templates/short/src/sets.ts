// Two sets. Office: navy-plum wall over warm walnut panelling, dusk window, bookshelf with cream/teal/terracotta binders, a walnut
// meeting table in front of the two seats, and a door on the left. Classroom (memory): cream walls, slate board, wooden desk.
import * as THREE from "three";
import { PAL, canvasTex, hash, paperTex, radialTex, std } from "./kit";

const kit = (r: THREE.Object3D) => {
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; r.add(q); return q; };
  return {
    add,
    box: (w: number, h: number, d: number, m: THREE.Material, x: number, y0: number, z: number) => add(new THREE.BoxGeometry(w, h, d), m, x, y0 + h / 2, z),
    cyl: (rt: number, rb: number, h: number, m: THREE.Material, x: number, y0: number, z: number) => add(new THREE.CylinderGeometry(rt, rb, h, 24), m, x, y0 + h / 2, z),
    ball: (rad: number, m: THREE.Material, x: number, y: number, z: number) => add(new THREE.SphereGeometry(rad, 20, 14), m, x, y, z),
    plane: (w: number, h: number, m: THREE.Material, x: number, y: number, z: number) => { const q = add(new THREE.PlaneGeometry(w, h), m, x, y, z); q.castShadow = false; return q; },
  };
};
const planks = (base: string, dark: string, rep: [number, number]) => {
  const t = canvasTex(512, 512, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(30,14,10,${0.05 + 0.12 * hash(i)})`; g.fillRect(0, i * 64, 512, 64); g.fillStyle = dark; g.fillRect(0, i * 64, 512, 3); g.fillRect(hash(i + 5) * 480, i * 64, 3, 64); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t;
};
/** dusk skyline seen through the window */
const cityTex = () => canvasTex(512, 640, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 640); gr.addColorStop(0, "#20264A"); gr.addColorStop(0.45, "#5a4a7a"); gr.addColorStop(0.75, "#D08A78"); gr.addColorStop(1, "#F2C49A");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 640);
  for (let l = 0; l < 2; l++) for (let i = 0; i < 9; i++) {
    const w = 50 + 34 * hash(i + l * 9), h = 130 + 210 * hash(i * 3 + l) - l * 60, x = i * 60 - 20 + l * 22; g.fillStyle = l ? "#2a2c55" : "#4a4272"; g.fillRect(x, 640 - h, w, h);
    for (let a = 0; a < 4; a++) for (let b = 0; b < h / 26 - 1; b++) if (hash(i * 31 + a * 7 + b * 3 + l) > 0.55) { g.fillStyle = "#F6CE8E"; g.fillRect(x + 8 + a * (w / 4.6), 640 - h + 12 + b * 26, 7, 11); }
  }
});
const boardTex = () => canvasTex(1024, 512, (g) => {
  g.fillStyle = "#2F4550"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(255,255,255,${0.018 + 0.02 * hash(i)})`; g.lineWidth = 26; g.beginPath(); g.moveTo(hash(i + 2) * 1024, hash(i + 4) * 512); g.lineTo(hash(i + 6) * 1024, hash(i + 8) * 512); g.stroke(); }
  g.strokeStyle = "#F4EFE4"; g.fillStyle = "#F4EFE4"; g.lineWidth = 8; g.lineCap = "round";
  // chalk drawing: a team of three holding hands + a ball
  for (let k = 0; k < 3; k++) {
    const x = 370 + k * 120, y = 225; g.beginPath(); g.arc(x, y, 28, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(x, y + 28); g.lineTo(x, y + 130); g.moveTo(x - 60, y + 90); g.lineTo(x, y + 58); g.lineTo(x + 60, y + 90); g.moveTo(x - 30, y + 200); g.lineTo(x, y + 130); g.lineTo(x + 30, y + 200); g.stroke();
  }
  g.beginPath(); g.arc(270, 395, 32, 0, 7); g.stroke(); g.beginPath(); g.arc(270, 395, 11, 0, 7); g.fill();
  for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; g.beginPath(); g.moveTo(270 + 11 * Math.cos(a), 395 + 11 * Math.sin(a)); g.lineTo(270 + 30 * Math.cos(a), 395 + 30 * Math.sin(a)); g.lineWidth = 5; g.stroke(); }
});

export class Office {
  root = new THREE.Group(); leaves: THREE.Object3D[] = [];
  constructor() {
    const { add, box, cyl, ball, plane } = kit(this.root), BZ = -2.4;
    const walnut = new THREE.MeshStandardMaterial({ map: planks("#9A6A48", "#6e4830", [1, 1]), roughness: 0.75 }), trim = std("#7A5238"), cream = std("#EFE6D8"), steel = std("#3a4060", { roughness: 0.5 });
    const floor = add(new THREE.PlaneGeometry(16, 10), new THREE.MeshStandardMaterial({ map: planks("#7d5a48", "#5a3f33", [4, 4]), roughness: 0.9 }), 0, 0, 1.5); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    // wall: muted navy-plum plaster, walnut wainscot, cream rail
    plane(16, 5, new THREE.MeshStandardMaterial({ map: paperTex("#4A4C78", [8, 3], 0.05), roughness: 0.95 }), 0, 2.5, BZ);
    for (let i = 0; i < 16; i++) box(0.92, 0.86, 0.05, walnut, -7.5 + i, 0.08, BZ + 0.03);
    box(16, 0.08, 0.1, trim, 0, 0.96, BZ + 0.05); box(16, 0.1, 0.12, trim, 0, 0, BZ + 0.05); box(16, 0.14, 0.14, cream, 0, 3.3, BZ + 0.05);
    // window behind Alan
    const wx = -0.95; plane(1.5, 1.75, new THREE.MeshBasicMaterial({ map: cityTex(), fog: false }), wx, 2.02, BZ + 0.02);
    for (const s of [-1, 1]) box(0.08, 1.91, 0.12, cream, wx + s * 0.79, 1.07, BZ + 0.05);
    box(0.045, 1.75, 0.08, cream, wx, 1.14, BZ + 0.05); box(1.66, 0.08, 0.12, cream, wx, 2.9, BZ + 0.05); box(1.8, 0.07, 0.24, cream, wx, 1.05, BZ + 0.1); box(1.5, 0.04, 0.07, cream, wx, 2.2, BZ + 0.05);
    // bookshelf behind the interviewer
    const sx = 1.25, cols = [PAL.terra, "#EFE6D8", PAL.teal, "#D9A65A", "#EFE6D8", "#5E6A9C", "#C7BBA8"].map((c) => std(c));
    box(1.9, 0.06, 0.42, trim, sx, 2.95, BZ + 0.22); for (const s of [-1, 1]) box(0.07, 2.95, 0.42, trim, sx + s * 0.93, 0, BZ + 0.22); box(1.8, 2.95, 0.03, std("#4e3527"), sx, 0, BZ + 0.05);
    for (let k = 0; k < 6; k++) {
      const y = 0.3 + k * 0.44; box(1.82, 0.045, 0.4, trim, sx, y, BZ + 0.22);
      if (k === 5) continue; let x = sx - 0.85, i = 0;
      while (x < sx + 0.75) {
        const j = k * 17 + i++, r = hash(j + 2); if (r > 0.86) { x += 0.16; continue; }
        const w = 0.055 + 0.05 * hash(j), h = 0.25 + 0.1 * hash(j + 5); box(w, h, 0.24, cols[Math.floor(hash(j + 9) * cols.length)], x + w / 2, y + 0.045, BZ + 0.26); x += w + 0.008;
      }
    }
    // framed certificate towards the door
    box(0.6, 0.46, 0.04, trim, -2.35, 1.75, BZ + 0.03); box(0.5, 0.36, 0.045, cream, -2.35, 1.8, BZ + 0.035); box(0.3, 0.03, 0.05, std(PAL.teal), -2.35, 2.02, BZ + 0.037); box(0.36, 0.02, 0.05, std("#b9ad9c"), -2.35, 1.93, BZ + 0.037);
    // door on the left (last scene): warm wood in a cream frame, brass handle
    const dx = -3.65; box(1.2, 2.5, 0.08, cream, dx, 0, BZ + 0.05); box(1.0, 2.38, 0.08, std("#B0713F"), dx, 0, BZ + 0.09); for (const y of [0.25, 1.3]) box(0.68, 0.8, 0.03, std("#9A6034"), dx, y, BZ + 0.14); ball(0.045, std("#D9B36A", { roughness: 0.4 }), dx + 0.4, 1.08, BZ + 0.18);
    // tall plant by the door
    cyl(0.2, 0.15, 0.38, std(PAL.terra), -2.55, 0, BZ + 0.55);
    for (let k = 0; k < 9; k++) { const l = add(new THREE.SphereGeometry(0.24, 14, 10), std(["#4F7A5A", "#5F8C62", "#6C9A6A"][k % 3]), -2.55 + 0.17 * Math.cos(k * 2.4), 0.62 + k * 0.075, BZ + 0.55 + 0.13 * Math.sin(k * 2.4)); l.scale.set(0.5, 1, 0.4); l.rotation.z = -0.7 * Math.cos(k * 2.4); this.leaves.push(l); }
    // high-back chairs just behind the figures
    for (const [x, c] of [[-0.53, "#C9B79E"], [0.55, "#3b3f5e"]] as const) { const b = add(new THREE.CapsuleGeometry(0.2, 0.42, 6, 20), std(c), x, 0.95, -0.24); b.scale.set(1.5, 1, 0.35); cyl(0.04, 0.04, 0.5, steel, x, 0.05, -0.22); }
    // meeting table in front of both
    box(2.9, 0.06, 0.72, new THREE.MeshStandardMaterial({ map: planks("#B57E54", "#a06c46", [1, 1]), roughness: 0.6 }), 0, 0.66, 0.5); box(2.7, 0.6, 0.05, std("#3A3F6B"), 0, 0.06, 0.74); box(2.7, 0.05, 0.06, std(PAL.teal), 0, 0.56, 0.755);
    // table props: CV, pen, mugs
    const cvTex = canvasTex(192, 256, (g) => { g.fillStyle = "#F7F1E6"; g.fillRect(0, 0, 192, 256); g.fillStyle = "#C9A27A"; g.fillRect(18, 18, 48, 56); g.fillStyle = "#20264A"; g.fillRect(80, 24, 90, 12); g.fillStyle = "#b5aa9a"; for (let i = 0; i < 9; i++) g.fillRect(18, 94 + i * 17, 100 + 56 * hash(i), 6); });
    const cv = plane(0.24, 0.32, new THREE.MeshBasicMaterial({ map: cvTex }), 0.86, 0.725, 0.6); cv.rotation.set(-Math.PI / 2, 0, 0.12);
    cyl(0.045, 0.04, 0.1, std("#F4EFE4"), 1.12, 0.72, 0.28); cyl(0.045, 0.04, 0.1, std(PAL.terra), -1.05, 0.72, 0.42);
    const pen = box(0.13, 0.012, 0.012, steel, 0.62, 0.725, 0.7); pen.rotation.y = 0.5;
    // warm pool of light on the wall
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), new THREE.MeshBasicMaterial({ map: radialTex("rgba(255,214,160,1)", "rgba(255,214,160,0)"), transparent: true, opacity: 0.2, depthWrite: false })); pool.position.set(0.1, 2.3, BZ + 0.5); this.root.add(pool);
  }
  update(f: number) { this.leaves.forEach((l, i) => { l.rotation.x = 0.03 * Math.sin(f * 0.03 + i); }); }
}

export class Classroom {
  root = new THREE.Group();
  constructor() {
    const { add, box, ball, plane } = kit(this.root), BZ = -2.4, wood = std("#A9744C"), cream = std("#F4EADB"), leg = std("#8A5C3E");
    const floor = add(new THREE.PlaneGeometry(16, 10), new THREE.MeshStandardMaterial({ map: planks("#B98D68", "#94694a", [4, 4]), roughness: 0.9 }), 0, 0, 1.5); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
    plane(16, 5, new THREE.MeshStandardMaterial({ map: paperTex("#DCCBB4", [8, 3], 0.04), roughness: 0.95 }), 0, 2.5, BZ);
    box(16, 0.9, 0.04, std("#7F8FA6"), 0, 0, BZ + 0.02); box(16, 0.06, 0.08, cream, 0, 0.9, BZ + 0.03);
    // board
    box(3.1, 1.6, 0.06, wood, 0.05, 1.12, BZ + 0.04); plane(2.94, 1.44, new THREE.MeshStandardMaterial({ map: boardTex(), roughness: 0.95 }), 0.05, 1.92, BZ + 0.08); box(2.6, 0.05, 0.16, wood, 0.05, 1.08, BZ + 0.12);
    for (const [x, c] of [[-0.4, "#ffffff"], [-0.28, "#F0C27A"]] as const) box(0.09, 0.025, 0.025, std(c), x, 1.13, BZ + 0.14);
    // teacher's table with books and a globe
    box(1.0, 0.05, 0.5, wood, 1.75, 0.72, -1.5); for (const s of [-1, 1]) box(0.06, 0.72, 0.44, leg, 1.75 + s * 0.44, 0, -1.5);
    [PAL.terra, PAL.teal, "#EFE6D8"].forEach((c, i) => box(0.3 - i * 0.03, 0.055, 0.22, std(c), 1.6, 0.77 + i * 0.056, -1.45)); ball(0.13, std("#6E9BC0"), 1.98, 0.98, -1.5); box(0.12, 0.05, 0.12, wood, 1.98, 0.77, -1.5);
    // Alan's pupil desk + chair back
    box(1.05, 0.05, 0.5, std("#C08A5C"), -0.62, 0.67, 0.5); for (const s of [-1, 1]) box(0.05, 0.67, 0.42, std("#5b6684"), -0.62 + s * 0.48, 0, 0.5); box(0.95, 0.62, 0.03, wood, -0.62, 0.03, 0.7);
    box(0.62, 0.36, 0.04, wood, -0.62, 0.85, -0.16); const nb = box(0.3, 0.02, 0.22, std("#FCF8F2"), -0.62, 0.72, 0.56); nb.rotation.y = 0.1; const pc = box(0.16, 0.014, 0.014, std(PAL.terra), -0.34, 0.725, 0.58); pc.rotation.y = 0.6;
  }
}
