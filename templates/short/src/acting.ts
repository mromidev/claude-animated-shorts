// Acting: keyframes "at frame f, move to <value> over d frames" (numbers / XY tween, strings switch at f) + procedural life
// (breathing, sway, blinks) + voice-driven lip sync. Listeners and thinkers react with brows, eyes, head and posture only.
import { CLASS, CUE, DOOR, SPOT, TOTAL, clamp01, easeIn, easeOut, lin, mouthAt, speakerAt, speaks } from "./timeline";
import { CharPose, DEFAULT_POSE, Who, XY } from "./toon";

const NUMS = ["face", "lean", "headTilt", "headDY", "brow", "browAsym", "walk", "sweat", "ang", "flush", "x", "z", "lift", "drop", "sq", "sit", "pitch", "wind"] as const;
const XYS = ["hL", "hR", "look"] as const;
const STRS = ["handL", "handR", "eyes", "mouth", "mood"] as const;
type Num = (typeof NUMS)[number];
type Key = { f: number; d?: number; e?: "io" | "out" | "in" | "lin" } & Partial<Pick<CharPose, (typeof XYS)[number] | (typeof STRS)[number]>> & Partial<Record<Num, number>>;
type State = CharPose & { x: number; z: number; lift: number; drop: number; sq: number };
export type Acted = { pose: CharPose; x: number; z: number; lift: number; sq: number };

const EASE = { io: (t: number) => t * t * (3 - 2 * t), out: easeOut, in: easeIn, lin };
const evalTrack = (keys: Key[], f: number, base: State): State => {
  const out = { ...base } as unknown as Record<string, unknown>, B = base as unknown as Record<string, unknown>;
  const T = (k: Key) => EASE[k.e ?? "io"](clamp01((f - k.f + 1) / (k.d ?? 6)));
  for (const k of NUMS) { let v = B[k] as number; for (const key of keys) { const to = key[k]; if (to === undefined || key.f > f) continue; v += (to - v) * T(key); } out[k] = v; }
  for (const k of XYS) { let v = B[k] as XY; for (const key of keys) { const to = key[k]; if (to === undefined || key.f > f) continue; const t = T(key); v = [v[0] + (to[0] - v[0]) * t, v[1] + (to[1] - v[1]) * t]; } out[k] = v; }
  for (const k of STRS) for (const key of keys) if (key[k] !== undefined && key.f <= f) out[k] = key[k];
  return out as unknown as State;
};
const C = CUE;
const nod = (f: number, n = 10): Key[] => [{ f, d: 4, headDY: n }, { f: f + 5, d: 6, headDY: 0 }];
const hop = (f: number, h: number): Key[] => [{ f, d: 5, e: "out", lift: h }, { f: f + 5, d: 5, e: "in", lift: 0 }];
const look = (face: number, lx: number, ly = 0) => ({ face, look: [lx, ly] as XY });
const TO_I = look(0.5, 1), TO_A = look(-0.5, -1);
const SEAT = -0.27; // seated behind the table: the figure sinks, the table hides the legs

const REST = { hL: [438, 424] as XY, handL: "dot", hR: [562, 424] as XY, handR: "dot" } as const; // hands on the table top
const STAND = { hL: [380, 572] as XY, handL: "dot", hR: [620, 572] as XY, handR: "dot" } as const;

// ------------------------------------------------------------------ Alan: over-confident candidate
const ALAN: Key[] = [
  { f: 0, d: 1, x: SPOT.alan[0], z: SPOT.alan[1], drop: SEAT, ...REST, ...TO_I, eyes: "dot", mouth: "smile", mood: "warm", brow: 0.8 },
  // "¡Alto!"
  { f: C.alto - 3, d: 5, e: "out", ...look(0.25, 0.4), hR: [660, 270], handR: "thumb", eyes: "happy", brow: 1.3, headTilt: -5 }, ...hop(C.alto - 1, 0.03),
  { f: 66, d: 8, ...REST, ...TO_I, eyes: "dot", headTilt: 0, mouth: "smile" },
  // "¡Friend!"
  { f: C.friend - 3, d: 5, e: "out", ...look(0.3, 0.5), hR: [664, 260], handR: "n1", eyes: "happy", brow: 1.4, headTilt: 5 }, ...hop(C.friend - 1, 0.03),
  { f: 196, d: 8, ...REST, ...TO_I, eyes: "dot", headTilt: 0 }, ...nod(C.usalo + 4, 8),
  // "I am friend with three people."
  { f: C.iam - 3, d: 6, ...look(0.25, 0.4), hL: [440, 408], handL: "flat", brow: 1.1, headTilt: 4 },
  { f: 307, d: 6, hR: [664, 260], handR: "n3", eyes: "happy", headTilt: -4, mouth: "grin" }, { f: 340, d: 6, eyes: "dot" },
  // corrected (two-shot): listens, a little embarrassed
  { f: 400, d: 6, ...REST, ...TO_I, eyes: "wide", mouth: "dash", headTilt: 0, brow: 1.3, sweat: 0.4 }, ...nod(C.friendsS + 4, 9), { f: C.conS, d: 6, eyes: "dot", mouth: "wavy" },
  // "Ah, claro. ¡Friends!"
  { f: C.claro - 3, d: 6, e: "out", hL: [404, 120], handL: "dot", eyes: "squint", mouth: "wavy", flush: 0.7, sweat: 0.6, headTilt: -7, ...look(0.2, 0.4) },
  { f: C.friends3 - 3, d: 6, hL: [438, 424], hR: [664, 262], handR: "n1", eyes: "happy", flush: 0.35, sweat: 0, headTilt: 4, brow: 1.3 }, ...hop(C.friends3 - 1, 0.03),
  { f: 640, d: 8, ...REST, ...TO_I, eyes: "dot", mouth: "smile", flush: 0, headTilt: 0 },
  // "My favorite TV show is Friends, and my favorite movie is Spider-Man!"
  { f: C.myFav - 3, d: 6, ...look(0.3, 0.5), hR: [648, 380], handR: "palm", brow: 1.1, headTilt: 4 },
  { f: C.tvFriends - 3, d: 5, e: "out", hR: [664, 270], handR: "thumb", eyes: "happy", headTilt: -4 },
  { f: C.movie, d: 7, hL: [344, 380], handL: "palm", hR: [562, 424], handR: "dot", eyes: "dot", headTilt: 3 },
  { f: C.spider - 3, d: 5, e: "out", hL: [330, 250], handL: "open", hR: [670, 250], handR: "open", eyes: "happy", mouth: "grin", brow: 1.4 }, ...hop(C.spider - 1, 0.05),
  { f: 1040, d: 8, ...REST, ...TO_I, eyes: "dot", mouth: "smile", headTilt: 0, brow: 0.9 },
  { f: C.team + 4, d: 8, browAsym: 0.8, mouth: "dash", headTilt: 5 },
  // thinks
  { f: 1172, d: 7, hR: [548, 306], handR: "chin", ...look(0.15, 0.4, -0.9), eyes: "dot", mouth: "dash", browAsym: 0.7, headTilt: 7, brow: 1.0 },
  // memory: sitting at his old desk, quietly watching the teacher (mouth always shut)
  { f: C.past, d: 1, x: CLASS.alan[0], z: CLASS.alan[1], ...REST, ...look(0.65, 1, -0.2), eyes: "wide", mouth: "smile", browAsym: 0, brow: 1.2, headTilt: -3 },
  { f: 1232, d: 8, eyes: "dot", brow: 0.9 }, ...nod(1252, 8), { f: 1300, d: 8, headTilt: 5 }, ...nod(1340, 8), { f: 1356, d: 8, eyes: "happy" },
  // "¡Claro! ¡Un jugador de equipo!"
  { f: C.back, d: 1, x: SPOT.alan[0], z: SPOT.alan[1], ...REST, ...look(0.25, 0.4), headTilt: 0 },
  { f: C.claro2 - 4, d: 5, e: "out", hR: [664, 250], handR: "n1", eyes: "happy", mouth: "grin", brow: 1.5 }, ...hop(C.claro2 - 1, 0.05),
  { f: C.jugador - 1, d: 8, hR: [650, 380], handR: "palm", eyes: "dot", headTilt: 4 }, { f: 1438, d: 5, hR: [664, 270], handR: "thumb", eyes: "happy" },
  // "Por cierto, soy muy bueno jugando de delantero. ¡Ja, ja, ja!"
  { f: C.porCierto - 2, d: 7, ...TO_I, hL: [438, 408], handL: "flat", hR: [562, 424], handR: "dot", eyes: "lid", mouth: "smirk", brow: 1.3, headTilt: -5 },
  { f: C.delantero - 4, d: 6, hL: [438, 424], handL: "dot", hR: [656, 290], handR: "thumb", eyes: "happy", headTilt: 5 },
  { f: C.laugh - 3, d: 5, pitch: 0.4, mouth: "grin", lean: -3 }, ...[1553, 1564, 1575].flatMap((f) => [...nod(f, 8), ...hop(f, 0.025)]),
  { f: 1690, d: 1, ...REST, ...TO_I, pitch: 0, lean: 0, headTilt: 0, eyes: "dot", mouth: "smile", brow: 1 },
  { f: C.llamamos + 8, d: 7, eyes: "wide", mouth: "o", brow: 1.5 },
  // at the door, standing: "¡Pero no se olviden de llamarme!"
  { f: 1862, d: 1, x: DOOR[0], z: DOOR[1], drop: 0, ...STAND, ...look(0.45, 0.9), eyes: "dot", mouth: "frown", brow: 1.2, ang: -0.6, mood: "worry", headTilt: -4 },
  { f: C.pero - 3, d: 6, hL: [350, 420], handL: "palm" }, { f: C.olviden - 3, d: 7, e: "out", hR: [668, 330], handR: "phone", headTilt: 5, eyes: "wide" },
  { f: 1925, d: 8, hL: [380, 572], handL: "dot" }, { f: 1937, d: 7, eyes: "dot", mouth: "wavy", headTilt: -6, sweat: 0.5 }, { f: 1955, d: 8, hR: [660, 310], look: [0.2, 0.3], headTilt: 3 },
];

// ------------------------------------------------------------------ interviewer: patient, then not
const INTERVIEWER: Key[] = [
  { f: 0, d: 1, x: SPOT.interviewer[0], z: SPOT.interviewer[1], drop: SEAT, ...REST, ...TO_A, eyes: "dot", mouth: "smile", mood: "warm", brow: 0.7, hL: [352, 392], handL: "palm", browAsym: 0.5, headTilt: -4 },
  { f: 40, d: 8, ...REST, browAsym: 0, headTilt: 0 },
  // "Perfecto. ¿Cómo se dice «amigo» en inglés?"
  { f: C.perfecto - 3, d: 6, ...look(-0.3, -0.5), hR: [656, 290], handR: "thumb", brow: 1 },
  { f: 90, d: 8, hR: [562, 424], handR: "dot", hL: [348, 384], handL: "palm", ...TO_A, headTilt: -5, browAsym: 0.6 }, ...nod(C.amigo, 7),
  { f: 172, d: 8, ...REST, browAsym: 0, headTilt: 0 },
  // "Muy bien. Úsalo en una oración."
  ...nod(C.bien, 9), { f: C.usalo - 3, d: 6, hL: [350, 330], handL: "n1", brow: 1.1, headTilt: 4 }, { f: 276, d: 8, ...REST, headTilt: 0 },
  // "Casi... Se dice: I am friends with three people."
  { f: C.casi - 4, d: 6, ...look(-0.35, -0.6), hL: [350, 384], handL: "palm", eyes: "squint", mouth: "wavy", headTilt: -7, brow: 0.8 },
  { f: C.iam2 - 8, d: 7, eyes: "dot", hL: [438, 424], handL: "dot", hR: [656, 270], handR: "n1", headTilt: 0, mouth: "smile", brow: 1 }, ...nod(C.friends, 9),
  // "En esta expresión usamos friends, con S."
  { f: C.expr - 2, d: 7, ...TO_A, hR: [562, 424], handR: "dot", hL: [350, 384], handL: "palm" }, { f: C.friendsS - 3, d: 6, hL: [350, 300], handL: "n1", brow: 1.2 }, ...nod(C.friendsS, 8), ...nod(C.conS, 8),
  { f: 570, d: 8, ...REST },
  // "Bien. Ahora dime: What is your favorite TV show or movie?"
  ...nod(C.bien2, 9), { f: C.bien2 + 8, d: 7, ...look(-0.35, -0.6), hL: [350, 384], handL: "palm", headTilt: -4 },
  { f: C.what - 3, d: 7, hR: [650, 384], handR: "palm", browAsym: 0.5, headTilt: 4 }, { f: 766, d: 8, ...REST, browAsym: 0, headTilt: 0 },
  // inner thought 1: hand on chin, eyes up to the bubble, mouth shut
  { f: 893, d: 1, ...look(0.1, 0.1), mouth: "dash", eyes: "dot" }, { f: 896, d: 9, hL: [452, 306], handL: "chin", ...look(0.15, 0.4, -0.9), headTilt: 6, browAsym: 0.7, brow: 1 },
  ...nod(948, 6), { f: 975, d: 10, ...look(-0.1, -0.3, -0.9), headTilt: -4 }, { f: 1022, d: 10, mouth: "smirk", ...look(0.05, 0.1, -0.7), browAsym: 0.3 }, ...nod(1036, 7),
  // "Y dime, ¿sabes qué significa a team player?"
  { f: 1066, d: 1, ...REST, ...TO_A, mouth: "smile", headTilt: 0, browAsym: 0 }, { f: C.sabes - 3, d: 7, hL: [350, 384], handL: "palm", headTilt: -5, browAsym: 0.6 }, ...nod(C.team + 14, 7),
  { f: 1386, d: 1, ...REST, ...TO_A, headTilt: 0, browAsym: 0.4, mouth: "dash" },
  { f: C.porCierto + 14, d: 8, eyes: "wide", brow: 1.4 }, { f: C.delantero + 6, d: 7, eyes: "lid", brow: 0.4, headTilt: 5 }, { f: C.laugh + 8, d: 6, eyes: "roll" },
  // inner thought 2: annoyed, arms crossed, mouth shut
  { f: 1583, d: 1, ...look(0.05, -0.2), handL: "cross", handR: "cross", mouth: "frown", eyes: "lid", brow: 0.1, ang: 0.6, headTilt: -4 },
  { f: 1606, d: 8, ...look(0.12, 0.3, -0.9), headTilt: 5 }, { f: 1640, d: 8, eyes: "roll" }, { f: 1660, d: 8, eyes: "closed", headDY: 9 },
  // "Bueno, Alan, nosotros te llamamos. No nos llames. ¡Siguiente!" - polite smile
  { f: 1692, d: 1, ...REST, ...TO_A, headDY: 0, eyes: "dot", mouth: "smile", ang: 0, brow: 0.7, headTilt: 0, mood: "warm" },
  { f: C.llamamos - 3, d: 7, hL: [436, 408], handL: "flat", headTilt: -4 }, { f: C.noLlames - 3, d: 6, e: "out", ...look(-0.3, -0.6), hL: [346, 300], handL: "up", eyes: "lid", headTilt: 4, ang: 0.3 },
  { f: C.siguiente - 4, d: 6, ...REST, e: "out", eyes: "dot", ...look(0.35, 0.8), ang: 0, brow: 1.2, headTilt: 0, hR: [668, 240], handR: "open" }, { f: 1845, d: 8, ...REST, mouth: "dash", eyes: "closed" },
];

// ------------------------------------------------------------------ teacher (memory)
const TEACHER: Key[] = [
  { f: 0, d: 1, x: CLASS.teacher[0], z: CLASS.teacher[1], hL: [400, 560], handL: "dot", hR: [600, 560], handR: "dot", ...look(-0.35, -0.7), eyes: "dot", mouth: "smile", mood: "warm", brow: 0.9 },
  { f: C.tTeam - 3, d: 7, hL: [352, 330], handL: "n1", headTilt: -3 }, ...nod(1246, 7), { f: 1243, d: 7, hL: [350, 410], handL: "palm", headTilt: 4 },
  { f: C.tSports - 3, d: 7, hL: [400, 560], handL: "dot", hR: [650, 320], handR: "n2", headTilt: -4 }, { f: 1328, d: 8, hR: [650, 410], handR: "palm", headTilt: 3 }, ...nod(1350, 8),
  { f: 1372, d: 8, hR: [600, 560], handR: "dot", eyes: "happy", headTilt: 0 },
];

const TRACKS: Record<Who, Key[]> = { alan: ALAN, interviewer: INTERVIEWER, teacher: TEACHER };
for (const k of Object.values(TRACKS)) k.sort((a, b) => a.f - b.f);
const BASE: State = { ...DEFAULT_POSE, x: 0, z: 0, lift: 0, drop: 0, sq: 1 };
const hash = (i: number) => { const s = Math.sin(i * 91.17 + 3.3) * 43758.5453; return s - Math.floor(s); };
const SEED: Record<Who, number> = { alan: 3, interviewer: 6, teacher: 9 };

export const blinkAt = (who: Who, f: number) => {
  let t = 20 + SEED[who] * 9;
  for (let i = 0; t < Math.min(TOTAL, f + 5); i++) { if (f >= t && f < t + 4) return true; t += 82 + Math.floor(hash(i + SEED[who] * 50) * 30); }
  return false;
};
const voiceK = (who: Who, f: number) => { let s = 0; for (let i = -2; i <= 2; i++) s += mouthAt(who, Math.max(0, f + i)); return s / 10; };

export const actAt = (who: Who, f: number): Acted => {
  const v = evalTrack(TRACKS[who], f, BASE), ph = SEED[who] * 0.63, vk = voiceK(who, f);
  // seated: low hands are lifted onto the table top
  const up = (h: XY): XY => [h[0], h[1] - (v.drop < -0.01 ? 38 * clamp01((h[1] - 320) / 60) : 0)];
  const pose: CharPose = {
    ...v, say: mouthAt(who, f), hL: up(v.hL), hR: up(v.hR),
    // the talking mouth replaces grin/o/smirk shapes while speaking
    mouth: speaks(who, speakerAt(f)) && ["grin", "o", "smirk", "wavy", "frown"].includes(v.mouth) ? (v.mood === "warm" ? "smile" : "dash") : v.mouth,
    lean: v.lean + 0.7 * Math.sin(f * 0.045 + ph), headDY: v.headDY - 5 * vk,
    headTilt: v.headTilt + 1.1 * Math.sin(f * 0.06 + ph * 1.3) + vk * 1.5 * Math.sin(f * 0.33),
  };
  return { pose, x: v.x, z: v.z, lift: v.lift + v.drop, sq: v.sq * (1 + 0.008 * Math.sin(f * 0.11 + ph)) };
};
