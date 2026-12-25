// Alan (anchor, alan_suit outfit), the interviewer and the teacher (flashback): flat geometric characters drawn with Canvas2D
// every frame from a pose. Design canvas 1000 wide, body centre x = 500, soles y = 958.
// The teacher wears NO earrings, necklace, rings or bracelets (BRIEF): bare ears, plain buttoned collar. Interviewer: plain suit.
// Lip sync: `say` = 0 closed (the acting mouth shows) / 1 half / 2 open, with a shape per mood.
const DARK = "#2b1d2b", MOUTH = "#5a1f2a", TONGUE = "#c8606a";
const SOLE = 958, TOP = 70, CX = 500, SIT = 100;
export const DESIGN = { w: 1000, h: 1000 + TOP, sole: SOLE + TOP };

export type Eyes = "dot" | "lid" | "shock" | "happy" | "closed" | "wide" | "squint" | "roll";
export type Mouth = "dash" | "smile" | "grin" | "o" | "smirk" | "frown" | "wavy";
export type Mood = "warm" | "stern" | "angry" | "worry";
export type Hand = "cross" | "dot" | "thumb" | "point" | "open" | "flat" | "phone" | "hide" | "palm" | "phoneDown" | "n1" | "n2" | "n3" | "n4" | "chin" | "book" | "up" | "bill";
export type XY = [number, number];
export type CharPose = {
  face: number; lean: number; headTilt: number; headDY: number;
  hL: XY; hR: XY; handL: Hand; handR: Hand;
  eyes: Eyes; look: XY; mouth: Mouth; brow: number; browAsym: number;
  walk: number; sweat: number; ang: number; flush: number; say: 0 | 1 | 2; mood: Mood; sit: number; pitch: number; wind: number;
};
export type Who = "alan" | "interviewer" | "teacher";
const boy = (w: Who) => w !== "teacher";
type Look = {
  skin: string; skinSh: string; hair: string; hairSh: string; top: string; topSh: string; leg: string; legSh: string; shoe: string; sole: string;
  sh: number; hip: number; hipY: number; fem: boolean;
};
export const LOOKS: Record<Who, Look> = {
  alan: { skin: "#D48F5E", skinSh: "#b06f43", hair: "#2a201d", hairSh: "#1a1312", top: "#2E3A6E", topSh: "#222B56", leg: "#28325F", legSh: "#1c2449", shoe: "#1d2340", sole: "#12162b", sh: 104, hip: 82, hipY: 636, fem: false },
  // interviewer: 50-ish, greying side-parted hair, warm grey suit, white shirt, plain brick tie
  interviewer: { skin: "#EBC09C", skinSh: "#CB9A76", hair: "#8C8792", hairSh: "#6A6572", top: "#8B8480", topSh: "#6F6866", leg: "#6F6866", legSh: "#5a5453", shoe: "#3a2c2a", sole: "#241a1a", sh: 108, hip: 88, hipY: 636, fem: false },
  // teacher: chestnut hair in a low bun, bare ears, camel blazer over a buttoned cream shirt, dark trousers
  teacher: { skin: "#E8B48F", skinSh: "#C78E6A", hair: "#6B3F2B", hairSh: "#4C2B1D", top: "#B98A5A", topSh: "#97693F", leg: "#3A3F5C", legSh: "#2a2e47", shoe: "#2c2433", sole: "#1b1622", sh: 88, hip: 78, hipY: 616, fem: true },
};
export const restL = (w: Who): XY => [CX - LOOKS[w].sh - 22, 566];
export const restR = (w: Who): XY => [CX + LOOKS[w].sh + 22, 566];
export const DEFAULT_POSE: CharPose = {
  face: 0, lean: 0, headTilt: 0, headDY: 0, hL: [384, 566], hR: [616, 566], handL: "dot", handR: "dot",
  eyes: "dot", look: [0, 0], mouth: "smile", brow: 0, browAsym: 0, walk: 0, sweat: 0, ang: 0, flush: 0, say: 0, mood: "warm", sit: 0, pitch: 0, wind: 0,
};
const HEAD = { cy: 176, a: 112, b: 124 };
const L1 = 124, L2 = 118;
type G = CanvasRenderingContext2D;

const hexmix = (a: string, b: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
/** flat two-tone fill: shade crescent on the lower right */
const duo = (g: G, path: () => void, fill: string, shade: string, dx = -13, dy = -9) => {
  path(); g.fillStyle = shade; g.fill();
  g.save(); path(); g.clip(); g.translate(dx, dy); path(); g.fillStyle = fill; g.fill(); g.restore();
};
const poly = (g: G, pts: XY[], w: number, c: string) => {
  g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p);
  g.lineWidth = w; g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; g.stroke();
};
const ell = (g: G, x: number, y: number, rx: number, ry: number, c: string, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = c; g.fill(); };
const arc = (g: G, x: number, y: number, r: number, a: number, b: number, w: number, c = DARK) => { g.beginPath(); g.arc(x, y, r, a * Math.PI, b * Math.PI); g.lineWidth = w; g.strokeStyle = c; g.lineCap = "round"; g.stroke(); };
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

const headPath = (g: G, face: number, jaw: number) => {
  const N = 80; g.beginPath();
  for (let i = 0; i <= N; i++) {
    const th = (i / N) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), n = 2.35;
    let X = Math.sign(c) * Math.pow(Math.abs(c), 2 / n); const Y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    X *= (1 - jaw * Math.max(0, Y) ** 1.6) * (1 + 0.05 * face * Math.sign(X) * Math.max(0, Y + 0.3));
    const x = CX + HEAD.a * X, y = HEAD.cy + HEAD.b * Y;
    if (i) g.lineTo(x, y); else g.moveTo(x, y);
  }
  g.closePath();
};

const ik = (S: XY, H: XY, out: number): { E: XY; H: XY } => {
  let dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy);
  const max = L1 + L2 - 0.5, min = 46;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  if (d < min) { const k = min / Math.max(d, 1e-3); dx *= k; dy *= k; d = min; }
  const phi = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const e1: XY = [S[0] + L1 * Math.cos(phi + al), S[1] + L1 * Math.sin(phi + al)], e2: XY = [S[0] + L1 * Math.cos(phi - al), S[1] + L1 * Math.sin(phi - al)];
  const k = 1 / (1 + Math.exp(-((e1[0] - e2[0]) * out + 1.3 * (e1[1] - e2[1])) / 22));
  return { E: [e2[0] + (e1[0] - e2[0]) * k, e2[1] + (e1[1] - e2[1]) * k], H: [S[0] + dx, S[1] + dy] };
};

/** Alan's phone, screen towards the viewer */
const drawPhone = (g: G, H: XY) => {
  g.save(); g.translate(H[0], H[1] - 46); g.rotate(-0.08);
  rr(g, -34, -58, 68, 116, 12); g.fillStyle = "#1c1d2b"; g.fill();
  rr(g, -28, -50, 56, 98, 7); g.fillStyle = "#E9D5FF"; g.fill();
  g.fillStyle = "#6C3CC5"; g.fillRect(-28, -50, 56, 36);
  ell(g, 0, -32, 11, 11, "#FCF8F2"); ell(g, -14, 34, 9, 9, "#C9644B"); ell(g, 14, 34, 9, 9, "#1FA398");
  rr(g, -18, -4, 36, 8, 4); g.fillStyle = "#b9a4e0"; g.fill();
  g.restore();
};

const drawHand = (g: G, H: XY, E: XY, kind: Hand, side: -1 | 1, c: string, sh: string) => {
  const r = Math.atan2(H[1] - E[1], H[0] - E[0]), at = (a: number, d: number): XY => [H[0] + Math.cos(r + a) * d, H[1] + Math.sin(r + a) * d];
  if (kind === "open") { for (const a of [-0.62, -0.22, 0.18, 0.55]) poly(g, [at(a, 12), at(a, 45)], 14, c); poly(g, [H, at(side * 1.25, 34)], 14, c); ell(g, H[0], H[1], 25, 25, c); }
  else if (kind === "point") { poly(g, [H, at(0, 56)], 15, c); ell(g, H[0], H[1], 24, 24, c); arc(g, ...at(0.5, 10), 9, 0, 1, 4, sh); }
  else if (kind === "thumb") { poly(g, [[H[0], H[1] - 6], [H[0] - side * 3, H[1] - 48]], 18, c); rr(g, H[0] - 26, H[1] - 24, 52, 48, 20); g.fillStyle = c; g.fill(); for (const y of [-8, 5]) poly(g, [[H[0] - 6, H[1] + y], [H[0] + 14, H[1] + y]], 4, sh); }
  else if (kind === "flat") { // open hand resting on the chest, fingers across it
    for (let i = 0; i < 4; i++) poly(g, [[H[0] - side * 8, H[1] - 13 + i * 10], [H[0] - side * (46 - Math.abs(i - 1.2) * 6), H[1] - 24 + i * 11]], 12.5, i === 3 ? hexmix(c, sh, 0.35) : c);
    poly(g, [[H[0], H[1] - 8], [H[0] - side * 14, H[1] - 38]], 13, c); ell(g, H[0], H[1], 24, 23, c);
    for (let i = 0; i < 3; i++) poly(g, [[H[0] - side * 18, H[1] - 11 + i * 10], [H[0] - side * 38, H[1] - 17 + i * 11]], 2.5, sh);
  }
  else if (kind === "up") { rr(g, H[0] - 22, H[1] - 53, 44, 84, 20); g.fillStyle = sh; g.fill(); rr(g, H[0] - 17, H[1] - 48, 34, 74, 16); g.fillStyle = c; g.fill(); poly(g, [[H[0], H[1] - 34], [H[0], H[1] - 12]], 4, sh); }
  else if (kind === "phone") {
    drawPhone(g, H);
    rr(g, H[0] - 24, H[1] - 22, 48, 42, 17); g.fillStyle = sh; g.fill(); rr(g, H[0] - 22, H[1] - 24, 44, 40, 15); g.fillStyle = c; g.fill();
    poly(g, [[H[0] - side * 18, H[1] - 14], [H[0] - side * 22, H[1] - 50]], 14, c); // thumb on the side of the phone
  }
  else if (kind === "bill") { // stylised $100 note held up by one corner, face to the viewer
    g.save(); g.translate(H[0] + side * 6, H[1] - 58); g.rotate(-side * 0.14);
    rr(g, -86, -44, 172, 88, 10); g.fillStyle = "#4F8F62"; g.fill(); rr(g, -80, -38, 160, 76, 7); g.fillStyle = "#A9D6A5"; g.fill();
    g.beginPath(); g.ellipse(0, 0, 28, 30, 0, 0, Math.PI * 2); g.fillStyle = "#7FBF85"; g.fill(); g.lineWidth = 3; g.strokeStyle = "#4F8F62"; g.stroke();
    g.fillStyle = "#24513A"; g.font = "800 30px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", 0, 2);
    g.font = "800 24px sans-serif"; g.fillText("100", -54, -18); g.fillText("100", 54, 20); g.restore();
    rr(g, H[0] - 24, H[1] - 22, 48, 42, 17); g.fillStyle = sh; g.fill(); rr(g, H[0] - 22, H[1] - 24, 44, 40, 15); g.fillStyle = c; g.fill();
    poly(g, [[H[0] - side * 4, H[1] - 16], [H[0] - side * 8, H[1] - 44]], 14, c);
  }
  else if (kind === "book") { g.save(); g.translate(H[0] - side * 4, H[1] - 34); g.rotate(side * 0.12); rr(g, -62, -82, 124, 160, 10); g.fillStyle = "#3d557f"; g.fill(); rr(g, -62, -82, 116, 152, 10); g.fillStyle = "#4E6A9C"; g.fill(); rr(g, -36, -50, 66, 34, 6); g.fillStyle = "#FCF8F2"; g.fill(); g.restore(); ell(g, H[0], H[1], 23, 21, c); for (const y of [-8, 4]) poly(g, [[H[0], H[1] + y], [H[0] - side * 20, H[1] + y - 2]], 10, c); }
  else if (kind[0] === "n") { // counting: n fingers straight up, the rest folded
    const n = Number(kind[1]), fx = [-21, -7, 7, 21].map((v) => H[0] - side * v);
    for (let i = 0; i < n; i++) poly(g, [[fx[i], H[1] - 10], [fx[i] - side * (i - 1.5) * 5, H[1] - 58 + Math.abs(i - 1) * 4]], 12, c);
    rr(g, H[0] - 26, H[1] - 22, 52, 46, 19); g.fillStyle = c; g.fill();
    poly(g, [[H[0] + side * 20, H[1] - 2], [H[0] + side * 4, H[1] - 6]], 13, sh);
  }
  else if (kind === "chin") { rr(g, H[0] - 24, H[1] - 24, 48, 44, 18); g.fillStyle = c; g.fill(); poly(g, [[H[0] - 8, H[1] - 16], [H[0] - 8, H[1] - 44]], 14, c); }
  else if (kind === "palm") { // palm facing up, fingers pointing outwards (the SIX SEVEN gesture)
    g.save(); g.translate(H[0], H[1]); g.scale(1.28, 1.28); g.translate(-H[0], -H[1]);
    for (let i = 0; i < 4; i++) poly(g, [[H[0] + side * 14, H[1] - 2], [H[0] + side * (64 - Math.abs(i - 1.3) * 6), H[1] + 12 - i * 11]], 10.5, i === 0 ? sh : c);
    poly(g, [[H[0] - side * 4, H[1] - 4], [H[0] - side * 10, H[1] - 36]], 14, c);
    ell(g, H[0] + side * 4, H[1] + 4, 32, 19, sh); ell(g, H[0] + side * 4, H[1] - 2, 31, 16, c); ell(g, H[0] + side * 8, H[1] - 6, 19, 6, hexmix(c, "#ffffff", 0.22)); g.restore();
  }
  else if (kind === "phoneDown") { // phone lowered along the thigh
    g.save(); g.translate(H[0] + side * 6, H[1] + 34); g.rotate(side * 0.16); rr(g, -22, -42, 44, 88, 9); g.fillStyle = "#1c1d2b"; g.fill(); rr(g, -16, -35, 32, 74, 5); g.fillStyle = "#4a4468"; g.fill(); g.restore();
    ell(g, H[0], H[1], 24, 24, c); for (const y of [4, 16]) poly(g, [[H[0] - 16, H[1] + y], [H[0] + 12, H[1] + y + 2]], 11, y === 4 ? c : sh);
  }
  else if (kind === "hide") { ell(g, H[0] - side * 2, H[1] - 4, 25, 21, sh); ell(g, H[0] - side * 3, H[1] - 6, 23, 19, c); for (const y of [-10, 0]) poly(g, [[H[0] - side * 8, H[1] + y], [H[0] - side * 22, H[1] + y + 3]], 3.5, sh); }
  else ell(g, H[0], H[1], 24, 24, c);
};

const along = (A: XY, B: XY, k: number): XY => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
const off = (p: XY, x: number, y: number): XY => [p[0] + x, p[1] + y];
const butt = (g: G, A: XY, B: XY, w: number, c: string) => { g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineCap = "butt"; g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
/** long sleeves: purple raglan (Alan home), hoodie, cardigans */
const sleeveC = (L: Look): [string, string] => [L.top, L.topSh];
const drawSleeve = (g: G, S: XY, E: XY, W: XY, L: Look) => { const [c, s] = sleeveC(L), w = L.fem ? 44 : 48; poly(g, [off(S, 5, 7), off(E, 5, 7), off(W, 3, 4)], w + 4, s); poly(g, [S, E, W], w, c); };
const drawArm = (g: G, S: XY, A: { E: XY; H: XY }, kind: Hand, side: -1 | 1, L: Look) => {
  const { E, H } = A, d = Math.hypot(H[0] - E[0], H[1] - E[1]) || 1, u: XY = [(H[0] - E[0]) / d, (H[1] - E[1]) / d], cuff: XY = [H[0] - u[0] * 36, H[1] - u[1] * 36], [c, s] = sleeveC(L);
  const under = kind === "dot" || kind === "hide";
  if (under) drawHand(g, H, E, kind, side, L.skin, L.skinSh);
  drawSleeve(g, S, E, cuff, L); if (!L.fem) { const q = off(cuff, u[0] * 16, u[1] * 16); butt(g, off(cuff, u[0] * 4, u[1] * 4), q, L.fem ? 42 : 46, "#FBF8F2"); butt(g, off(cuff, -u[0] * 8, -u[1] * 8), off(cuff, u[0] * 6, u[1] * 6), L.fem ? 47 : 50, hexmix(c, s, 0.55)); }
  if (L.fem) poly(g, [cuff, off(cuff, u[0] * 10, u[1] * 10)], 44, c); // plain blazer sleeve: nothing that could read as a bracelet
  if (!under) drawHand(g, H, E, kind, side, L.skin, L.skinSh);
};

const drawTalk = (g: G, mx: number, my: number, s: 1 | 2, mood: Mood) => {
  const big = s === 2, w = { warm: big ? 36 : 28, stern: big ? 26 : 23, angry: big ? 42 : 34, worry: big ? 20 : 17 }[mood], h = { warm: big ? 44 : 19, stern: big ? 34 : 14, angry: big ? 42 : 22, worry: big ? 32 : 15 }[mood];
  const path = () => {
    g.beginPath();
    if (mood === "warm") { g.moveTo(mx - w, my - 10); g.lineTo(mx + w, my - 10); g.bezierCurveTo(mx + w, my - 10 + h * 1.2, mx - w, my - 10 + h * 1.2, mx - w, my - 10); }
    else if (mood === "angry") g.roundRect(mx - w, my - 12, w * 2, h, 13);
    else g.ellipse(mx, my - 8 + h / 2, w, h / 2, 0, 0, Math.PI * 2);
    if (mood !== "angry") g.closePath(); // after roundRect it would leave a dot in the corner
  };
  path(); g.lineWidth = 7; g.strokeStyle = MOUTH; g.lineJoin = "round"; g.stroke(); g.fillStyle = MOUTH; g.fill();
  g.save(); path(); g.clip();
  if (big) ell(g, mx, my - 4 + h, w * 0.66, h * 0.36, TONGUE);
  if (mood === "warm" || mood === "angry") { g.fillStyle = "#fff"; g.fillRect(mx - w - 4, my - 14, 2 * w + 8, big ? 14 : 9); }
  if (mood === "angry" && big) g.fillRect(mx - w - 4, my - 12 + h - 9, 2 * w + 8, 12);
  g.restore();
};

const drawFace = (g: G, who: Who, p: CharPose, blink: boolean, L: Look, skin: string, skinSh: string) => {
  const cy = HEAD.cy - p.pitch * 17, fx = CX + p.face * 30, sp = 41 * (1 - 0.16 * Math.abs(p.face)), ey = cy - 2;
  const eyes = blink && p.eyes !== "happy" && p.eyes !== "shock" ? "closed" : p.eyes, lx = p.look[0], ly = p.look[1];
  ell(g, fx - sp - 22, cy + 38, 19, 12, hexmix(skin, "#e8735f", L.fem ? 0.38 : 0.22)); ell(g, fx + sp + 22, cy + 38, 19, 12, hexmix(skin, "#e8735f", L.fem ? 0.38 : 0.22));
  for (const s of [-1, 1]) {
    const ex = fx + s * sp;
    if (eyes === "dot") { ell(g, ex + lx * 7, ey + ly * 6, 12, 17, DARK); ell(g, ex + lx * 7 - 4, ey + ly * 6 - 6, 4, 4, "#fff"); }
    else if (eyes === "happy") arc(g, ex, ey + 10, 18, 1.1, 1.9, 9);
    else if (eyes === "closed") arc(g, ex, ey - 6, 16, 0.15, 0.85, 8);
    else if (eyes === "roll") { // eye roll: whites, pupils pushed up under a heavy lid
      g.save(); g.beginPath(); g.rect(ex - 31, ey - 20, 62, 50); g.clip();
      ell(g, ex, ey, 27, 27, "#fff"); ell(g, ex + 3 * s, ey - 16, 12, 12, DARK); g.restore();
      poly(g, [[ex - 27, ey - 20], [ex + 27, ey - 20]], 7, DARK);
    }
    else {
      const r = eyes === "shock" ? 33 : 27, pr = eyes === "shock" ? 9 : 12, cut = eyes === "lid" ? 0.1 : eyes === "squint" ? 0.3 : 1, low = eyes === "squint" ? 0.36 : 1;
      g.save(); g.beginPath(); g.rect(ex - r - 4, ey - r * cut, 2 * r + 8, r * (cut + low)); g.clip();
      ell(g, ex, ey, r, r, "#fff"); ell(g, ex + lx * (r - pr - 2), ey + ly * (r - pr - 4) * (cut < 1 ? 0.4 : 1), pr, pr, DARK); g.restore();
      if (cut < 1) poly(g, [[ex - r, ey - r * cut], [ex + r, ey - r * cut]], 7, DARK);
      if (low < 1) poly(g, [[ex - r * 0.9, ey + r * low], [ex + r * 0.9, ey + r * low]], 5, skinSh);
    }
  }
  if (!boy(who)) for (const s of [-1, 1]) { const ex = fx + s * sp + (eyes === "dot" ? lx * 7 : 0); if (eyes === "dot") for (const k of [0, 1]) poly(g, [[ex + s * (8 + k * 3), ey - 12 + k * 6], [ex + s * (19 + k * 3), ey - 20 + k * 9]], 4, DARK); }
  // nose
  const nx = fx + p.face * 12, big = L.fem ? 0.8 : 1;
  g.beginPath(); g.ellipse(nx + p.face * 5, cy + 30, 14 * big, 10 * big, 0, 0, Math.PI * 2); g.fillStyle = skinSh; g.fill();
  // brows (ang > 0 pulls the inner ends down into a V, < 0 lifts them)
  const by = cy - 47 - p.brow * 15 + Math.max(0, p.ang) * 10;
  for (const s of [-1, 1]) {
    const ex = fx + s * sp * 1.03, lift = s * p.browAsym * 14, inn = p.ang * 13, w = 24;
    poly(g, [[ex - s * w, by - lift + inn], [ex + s * w, by - lift + 2 - inn * 0.7 - (lift > 0 ? 6 : 0)]], boy(who) ? 13 : 9, hexmix(L.hairSh, "#6b4a2a", 0.45));
  }
  // mouth
  const mx = fx + p.face * 10, my = cy + 72;
  if (p.say > 0) drawTalk(g, mx, my, p.say as 1 | 2, p.mood);
  else if (p.mouth === "dash") poly(g, [[mx - 18, my], [mx + 18, my]], 8, MOUTH);
  else if (p.mouth === "smile") arc(g, mx, my - 22, 27, 0.18, 0.82, 8, MOUTH);
  else if (p.mouth === "frown") arc(g, mx, my + 24, 26, 1.2, 1.8, 8, MOUTH);
  else if (p.mouth === "smirk") { g.beginPath(); g.moveTo(mx - 22, my + 2); g.quadraticCurveTo(mx + 6, my + 12, mx + 25, my - 10); g.lineWidth = 8; g.strokeStyle = MOUTH; g.lineCap = "round"; g.stroke(); }
  else if (p.mouth === "wavy") { g.beginPath(); g.moveTo(mx - 27, my); g.quadraticCurveTo(mx - 14, my - 12, mx, my); g.quadraticCurveTo(mx + 14, my + 12, mx + 27, my); g.lineWidth = 8; g.strokeStyle = MOUTH; g.lineCap = "round"; g.stroke(); }
  else if (p.mouth === "o") ell(g, mx, my + 2, 16, 20, MOUTH);
  else {
    const path = () => { g.beginPath(); g.moveTo(mx - 46, my - 15); g.lineTo(mx + 46, my - 15); g.quadraticCurveTo(mx + 42, my + 34, mx, my + 34); g.quadraticCurveTo(mx - 42, my + 34, mx - 46, my - 15); g.closePath(); };
    path(); g.lineWidth = 7; g.strokeStyle = MOUTH; g.lineJoin = "round"; g.stroke(); g.fillStyle = "#fff"; g.fill(); poly(g, [[mx - 40, my + 6], [mx + 40, my + 6]], 3, "#d9cfd8");
  }
};

const breeze = (g: G, p: CharPose, f: number, k: number) => { if (p.wind > 0) { const s = p.wind * k * (0.3 + 0.1 * Math.sin(f * 0.16)), y = HEAD.cy - 40; g.transform(1, -0.05 * p.wind * k, s, 1, -s * y, 0.05 * p.wind * k * CX); } };
const drawHairBack = (g: G, who: Who, p: CharPose, L: Look, f: number) => {
  if (who === "teacher") { const fs = p.face > 0 ? -1 : 1, y = HEAD.cy; void f; duo(g, () => { g.beginPath(); g.ellipse(CX + fs * 92, y + 84, 46, 42, 0, 0, Math.PI * 2); }, L.hair, L.hairSh, -6, -6); }
};

const drawHair = (g: G, who: Who, p: CharPose, L: Look, f: number) => {
  const cy = HEAD.cy, fs = boy(who) ? 1 : p.face >= 0 ? 1 : -1, X = (u: number) => CX + fs * u;
  void f;
  if (who === "teacher") { // smooth hair combed back from a side parting into the bun; ears bare, no earrings
    duo(g, () => {
      g.beginPath(); g.moveTo(X(-116), cy + 2); g.bezierCurveTo(X(-142), cy - 80, X(-100), cy - 156, X(-10), cy - 160); g.bezierCurveTo(X(90), cy - 164, X(142), cy - 90, X(116), cy + 2);
      g.quadraticCurveTo(X(108), cy - 48, X(76), cy - 74); g.quadraticCurveTo(X(10), cy - 84, X(-44), cy - 116); g.quadraticCurveTo(X(-66), cy - 74, X(-98), cy - 48); g.quadraticCurveTo(X(-110), cy - 26, X(-116), cy + 2); g.closePath();
    }, L.hair, L.hairSh, 7, 7);
    for (const [x0, y0, x1, y1] of [[-24, -140, 62, -134], [40, -112, 100, -92], [-98, -92, -62, -134]]) { g.beginPath(); g.moveTo(X(x0), cy + y0); g.quadraticCurveTo(X((x0 + x1) / 2), cy + Math.min(y0, y1) - 8, X(x1), cy + y1); g.lineWidth = 6; g.strokeStyle = "#8F5B40"; g.lineCap = "round"; g.stroke(); }
  }
  else if (who === "interviewer") { // short greying hair, side parting, slightly receding
    for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X(e * 117), cy + 16); g.quadraticCurveTo(X(e * 126), cy - 44, X(e * 100), cy - 96); g.lineTo(X(e * 84), cy - 76); g.quadraticCurveTo(X(e * 104), cy - 30, X(e * 104), cy + 8); g.closePath(); g.fillStyle = "#A9A4AE"; g.fill(); }
    duo(g, () => {
      g.beginPath(); g.moveTo(X(-110), cy - 52); g.bezierCurveTo(X(-128), cy - 120, X(-86), cy - 152, X(-46), cy - 150); g.bezierCurveTo(X(10), cy - 178, X(100), cy - 170, X(116), cy - 110);
      g.quadraticCurveTo(X(122), cy - 76, X(110), cy - 52); g.quadraticCurveTo(X(98), cy - 86, X(70), cy - 92); g.quadraticCurveTo(X(0), cy - 92, X(-50), cy - 122); g.quadraticCurveTo(X(-72), cy - 90, X(-94), cy - 80); g.closePath();
    }, L.hair, L.hairSh, 6, 8);
    for (const [x0, y0, x1, y1] of [[-24, -140, 50, -146], [20, -116, 92, -116]]) { g.beginPath(); g.moveTo(X(x0), cy + y0); g.quadraticCurveTo(X((x0 + x1) / 2), cy + y1 - 8, X(x1), cy + y1); g.lineWidth = 6; g.strokeStyle = "#B5B0BA"; g.lineCap = "round"; g.stroke(); }
  }
  else if (boy(who)) { // textured crop: short sides, soft volume on top, choppy fringe
    for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X(e * 118), cy + 14); g.quadraticCurveTo(X(e * 124), cy - 40, X(e * 104), cy - 88); g.lineTo(X(e * 88), cy - 62); g.quadraticCurveTo(X(e * 104), cy - 22, X(e * 106), cy + 10); g.closePath(); g.fillStyle = "#4a372e"; g.fill(); }
    duo(g, () => {
      g.beginPath(); g.moveTo(X(-112), cy - 30); g.quadraticCurveTo(X(-136), cy - 96, X(-92), cy - 136); g.lineTo(X(-84), cy - 150); g.quadraticCurveTo(X(-56), cy - 158, X(-40), cy - 160); g.lineTo(X(-28), cy - 174);
      g.quadraticCurveTo(X(14), cy - 178, X(34), cy - 164); g.lineTo(X(52), cy - 172); g.quadraticCurveTo(X(92), cy - 158, X(100), cy - 138); g.lineTo(X(116), cy - 138); g.quadraticCurveTo(X(134), cy - 84, X(114), cy - 30);
      g.lineTo(X(98), cy - 74); g.lineTo(X(80), cy - 60); g.lineTo(X(66), cy - 84); g.lineTo(X(38), cy - 62); g.lineTo(X(26), cy - 84); g.lineTo(X(-8), cy - 60); g.lineTo(X(-18), cy - 82);
      g.lineTo(X(-50), cy - 58); g.lineTo(X(-60), cy - 78); g.lineTo(X(-90), cy - 56); g.closePath();
    }, L.hair, "#1a1312", 6, 8);
    for (const [x0, y0, x1, y1] of [[-78, -118, -30, -138], [-20, -112, 34, -140], [44, -108, 84, -126]]) { g.beginPath(); g.moveTo(X(x0), cy + y0); g.quadraticCurveTo(X((x0 + x1) / 2), cy + y1 - 4, X(x1), cy + y1); g.lineWidth = 7; g.strokeStyle = "#54423a"; g.lineCap = "round"; g.stroke(); }
  }
};

const drawSweat = (g: G, k: number, f: number, side: number) => {
  for (let i = 0; i < 2; i++) {
    const t = ((f + i * 17) % 34) / 34, x = CX + side * (132 + i * 20 + t * 14), y = HEAD.cy - 64 + i * 34 + t * 84, r = 13 * k * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08));
    if (r < 1.5) continue;
    g.beginPath(); g.moveTo(x, y - r * 1.9); g.quadraticCurveTo(x + r * 1.1, y - r * 0.3, x + r, y + r * 0.2); g.arc(x, y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r * 1.1, y - r * 0.3, x, y - r * 1.9); g.closePath();
    g.fillStyle = "#bfe3f7"; g.fill();
  }
};
const torsoPath = (g: G, S: number, H: number, Y: number, waist: number) => {
  g.beginPath(); g.moveTo(CX - 40, 296); g.lineTo(CX + 40, 296); g.bezierCurveTo(CX + S * 0.86, 300, CX + S + 8, 322, CX + S + 4, 372);
  g.bezierCurveTo(CX + S - waist, 460, CX + H - waist + 8, 500, CX + H + 6, Y - 16); g.quadraticCurveTo(CX + H + 4, Y, CX + H - 16, Y);
  g.lineTo(CX - H + 16, Y); g.quadraticCurveTo(CX - H - 4, Y, CX - H - 6, Y - 16);
  g.bezierCurveTo(CX - H + waist - 8, 500, CX - S + waist, 460, CX - S - 4, 372); g.bezierCurveTo(CX - S - 8, 322, CX - S * 0.86, 300, CX - 40, 296); g.closePath();
};

const drawClothes = (g: G, who: Who, L: Look, Y: number) => {
  const fill = (pts: XY[], c: string) => { g.beginPath(); g.moveTo(...pts[0]); for (const q of pts.slice(1)) g.lineTo(...q); g.closePath(); g.fillStyle = c; g.fill(); };
  const men = who !== "teacher", tie = who === "alan" ? "#5B2A78" : "#8E4636", tieSh = who === "alan" ? "#43205a" : "#6d3328", V = men ? 470 : 420;
  // shirt V, collar, tie (men) / buttoned cream shirt (teacher, no jewellery)
  fill([[CX - 52, 284], [CX + 52, 284], [CX, V]], "#FBF8F2");
  if (men) { fill([[CX - 13, 330], [CX + 13, 330], [CX + 22, V - 40], [CX, V + 6], [CX - 22, V - 40]], tie); fill([[CX + 2, 330], [CX + 13, 330], [CX + 22, V - 40], [CX, V + 6]], tieSh); fill([[CX - 18, 306], [CX + 18, 306], [CX + 12, 334], [CX - 12, 334]], tie); }
  else { poly(g, [[CX, 322], [CX, V]], 3, "#DDD2C2"); for (const y of [345, 378]) ell(g, CX, y, 4, 4, "#CDBFAB"); }
  for (const s of [-1, 1]) {
    fill([[CX + s * 6, 310], [CX + s * 34, 276], [CX + s * 58, 288], [CX + s * 34, 344]], "#FFFFFF"); poly(g, [[CX + s * 6, 310], [CX + s * 34, 344]], 3, "#D8D0C8");
    // lapels
    fill([[CX + s * 46, 284], [CX + s * 82, 300], [CX + s * 88, 356], [CX + s * 66, 364], [CX + s * 74, 384], [CX, V + 14], [CX, V - 4]], hexmix(L.top, "#ffffff", 0.07));
    poly(g, [[CX + s * 82, 300], [CX + s * 88, 356], [CX + s * 66, 364], [CX + s * 74, 384], [CX, V + 14]], 4, L.topSh); poly(g, [[CX + s * 46, 284], [CX, V - 4]], 4, L.topSh);
    rr(g, CX + s * 62 - 26, 546, 52, 16, 5); g.fillStyle = L.topSh; g.fill();
  }
  poly(g, [[CX, V + 14], [CX, Y - 26], [CX + 18, Y]], 4, L.topSh); for (const y of [V + 30, V + 84]) ell(g, CX + 12, y, 6, 6, hexmix(L.topSh, "#000000", 0.35));
  if (who === "alan") { fill([[CX + 56, 412], [CX + 62, 396], [CX + 76, 402], [CX + 92, 394], [CX + 96, 412]], "#FFFFFF"); poly(g, [[CX + 54, 414], [CX + 98, 410]], 7, L.topSh); }
};

/** arms crossed over the chest: upper arms down to the elbows, forearms crossing, each hand gripping the other arm */
const drawCross = (g: G, S: number, L: Look) => {
  const SL: XY = [CX - S + 14, 344], SR: XY = [CX + S - 14, 344], EL: XY = [CX - S - 26, 398], ER: XY = [CX + S + 26, 398] /* seated: forearms above the table top */;
  const arm = (Sh: XY, E: XY, H: XY) => { drawSleeve(g, Sh, E, H, L); ell(g, H[0] + Math.sign(H[0] - E[0]) * 24, H[1] - 4, 22, 20, L.skin); };
  arm(SL, EL, [CX + S - 34, 352]); arm(SR, ER, [CX - S + 34, 374]);
};

/** draw one character into g (already sized to DESIGN * ss) */
export const drawToon = (g: G, who: Who, p: CharPose, f: number, blink: boolean, ss: number) => {
  const L = LOOKS[who], fem = L.fem;
  g.setTransform(ss, 0, 0, ss, 0, TOP * ss);
  g.clearRect(0, -TOP, DESIGN.w, DESIGN.h);
  const fs = p.face >= 0 ? 1 : -1, bob = p.walk * Math.abs(Math.sin(f * 0.3)) * 10, lw = fem ? 44 : 50, sy = p.sit * SIT;
  const ls = p.sit > 0.5 ? -1 : fs; // seated: knees always towards the door
  for (const s of (ls > 0 ? [1, -1] : [-1, 1]) as (-1 | 1)[]) { // legs (far leg first when seated)
    const ph = f * 0.3 + (s > 0 ? Math.PI : 0), hip: XY = [CX + s * 37, L.hipY - 26 - bob + sy];
    let ax = CX + s * 40 + Math.sin(ph) * 52 * p.walk, ay = SOLE - 22 - Math.max(0, Math.cos(ph)) * 34 * p.walk;
    let knee: XY = [(hip[0] + ax) / 2 + fs * 10 * p.walk + s * 2, (hip[1] + ay) / 2];
    if (p.sit > 0.5) { const far = s === ls ? 1 : 0; knee = [hip[0] + ls * (150 - far * 18), hip[1] + 24 - far * 10]; ax = knee[0] + ls * 18; ay = SOLE - 22 - far * 12; }
    poly(g, [off(hip, 4, 0), off(knee, 4, 0), [ax + 4, ay - 18]], lw + 8, L.legSh); poly(g, [hip, knee, [ax - 1, ay - 18]], lw, L.leg);
    if (p.sit > 0.5) ell(g, knee[0] + ls * 6, knee[1] - 2, lw * 0.56, lw * 0.54, s === ls ? L.legSh : L.leg);
    const shoeH = 30;
    rr(g, ax - 36 + ls * 13, ay - 8, 72, shoeH, 14); g.fillStyle = L.shoe; g.fill();
    rr(g, ax - 36 + ls * 13, ay + shoeH - 18, 72, 12, 5); g.fillStyle = L.sole; g.fill();
  }
  g.save(); g.translate(0, -bob + sy);
  g.translate(CX, 620); g.rotate((p.lean * Math.PI) / 180); g.translate(-CX, -620);
  const S = L.sh, H = L.hip, Y = L.hipY, waist = fem ? 12 : 0;
  const headT = () => { g.translate(CX, 300); g.rotate((p.headTilt * Math.PI) / 180); g.translate(-CX, -300 + p.headDY); };
  g.save(); headT(); drawHairBack(g, who, p, L, f); g.restore();
  rr(g, CX - 31, 262, 62, 70, 22); g.fillStyle = L.skinSh; g.fill(); // neck
  duo(g, () => torsoPath(g, S, H, Y, waist), L.top, L.topSh, -20, -6);
  g.save(); torsoPath(g, S, H, Y, waist); g.clip(); drawClothes(g, who, L, Y);
  g.restore();
  // head
  const skin = hexmix(L.skin, "#e8604e", p.flush * 0.34), skinSh = hexmix(L.skinSh, "#c04838", p.flush * 0.34);
  g.save(); headT();
  for (const s of [-1, 1]) { ell(g, CX + s * 112 - p.face * 9, HEAD.cy + 12, 21, 27, skinSh); ell(g, CX + s * 110 - p.face * 9, HEAD.cy + 10, 15, 20, skin); }
  duo(g, () => headPath(g, p.face, fem ? 0.2 : 0.17), skin, skinSh, -11, -8);
  drawFace(g, who, p, blink, L, skin, skinSh);
  drawHair(g, who, p, L, f);
  if (p.sweat > 0.02) drawSweat(g, p.sweat, f, -fs || 1);
  g.restore();
  const SL: XY = [CX - S + 14, 344], SR: XY = [CX + S - 14, 344];
  if (p.handL === "cross" || p.handR === "cross") drawCross(g, S, L);
  else { drawArm(g, SL, ik(SL, p.hL, -1), p.handL, -1, L); drawArm(g, SR, ik(SR, p.hR, 1), p.handR, 1, L); }
  g.restore();
  // light: a breath of lamp warmth on top, plum falloff towards the feet
  g.globalCompositeOperation = "source-atop";
  const gr = g.createLinearGradient(0, 40, 0, 958); gr.addColorStop(0, "rgba(255,190,120,0.07)"); gr.addColorStop(0.45, "rgba(60,36,90,0.0)"); gr.addColorStop(1, "rgba(30,18,53,0.2)");
  g.fillStyle = gr; g.fillRect(0, -TOP, DESIGN.w, DESIGN.h); g.globalCompositeOperation = "source-over";
};
