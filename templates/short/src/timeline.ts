// Timeline for "alto-nivel-ingles": dialogue turns (voice.ts), cues (0-3 frames before the word), shots and camera.
// Two sets: "office" (present) and "class" (Alan's memory, f1200-1386). Inner thoughts have no turn: nobody's mouth moves.
import { MOUTH, Speaker, TURNS } from "./voice";
import type { Who } from "./toon";
export const FPS = 30;
export const TOTAL = 1980; // voice ends 64.51 s (f1935); 1.5 s tail

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;
export const lin = (t: number) => t;
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const speakerAt = (f: number): Speaker | null => TURNS.find((t) => f >= t.a && f <= t.b)?.speaker ?? null;
export const speaks = (who: Who, s: Speaker | null) => s !== null && s === who;
/** 0 closed / 1 half / 2 open, only for whoever has the turn */
export const mouthAt = (who: Who, f: number): 0 | 1 | 2 => (speaks(who, speakerAt(f)) ? (Number(MOUTH[f] ?? 0) as 0 | 1 | 2) : 0);

export const CUE = {
  nivel: 4, alto: 45, perfecto: 68, amigo: 121, friend: 176, bien: 199, usalo: 220, iam: 283, friend2: 292,
  casi: 351, iam2: 393, friends: 414, expr: 460, friendsS: 518, conS: 538, claro: 571, friends3: 595,
  bien2: 642, what: 692, myFav: 770, tvFriends: 808, movie: 820, spider: 868,
  think1: 896, dime: 1076, sabes: 1088, team: 1132, dots: 1175,
  past: 1200, tTeam: 1212, tSports: 1281, back: 1386,
  claro2: 1395, jugador: 1405, porCierto: 1451, delantero: 1526, laugh: 1553,
  think2: 1586, bueno: 1699, llamamos: 1736, noLlames: 1780, siguiente: 1814, pero: 1878, olviden: 1893,
} as const;

/** stage marks (x, z). Seated behind the table in the office; the last scene uses DOOR */
export const SPOT = { alan: [-0.53, 0], interviewer: [0.55, 0] } as const;
export const DOOR = [-3.3, 0.5] as const;
export const CLASS = { alan: [-0.62, 0.1], teacher: [0.6, -0.75] } as const;

type V3 = [number, number, number];
export type Pose = { p: V3; t: V3; cInf: number; fov: number };
const at = (p: V3, t: V3, cInf = 9, fov = 40): Pose => ({ p, t, cInf, fov });
type Move = [Pose, Pose];
export type SetId = "office" | "class";
export type Shot = { a: number; b: number; who: Who[]; cam: Move; set: SetId };
const BOTH: Who[] = ["alan", "interviewer"], A: Who[] = ["alan"], I: Who[] = ["interviewer"], MEM: Who[] = ["alan", "teacher"];
const frame = (x: number, z: number, d: number, y: number, push: number, side = 0.12, cInf = 10): Move => [
  at([x + side, y + 0.12, z + d], [x, y, z], cInf), at([x + side * 0.4, y + 0.1, z + d - push], [x, y, z], cInf + 1)];
const [AX, AZ] = SPOT.alan, [IX, IZ] = SPOT.interviewer;
const two = (d = 4.9, push = 0.25, side = 0.14) => frame(0.01, 0, d, 1.05, push, side, 6);
const al = (d = 3.0, push = 0.25, side = 0.12, y = 1.13) => frame(AX, AZ, d, y, push, side, 12);
const iv = (d = 3.0, push = 0.25, side = -0.12, y = 1.13) => frame(IX, IZ, d, y, push, side, 12);
const sh = (a: number, b: number, who: Who[], cam: Move, set: SetId = "office"): Shot => ({ a, b, who, cam, set });
export const SHOTS: Shot[] = [
  sh(0, 42, BOTH, two(4.95, 0.12)),              // "¿Nivel de inglés?"
  sh(42, 65, A, al(2.9, 0.15)),                 // "¡Alto!"
  sh(65, 173, I, iv(3.0, 0.25)),                // "Perfecto. ¿Cómo se dice «amigo»...?"
  sh(173, 196, A, al(2.9, 0.12, -0.1)),         // "¡Friend!"
  sh(196, 280, BOTH, two(4.9, 0.25, -0.14)),    // "Muy bien. Úsalo en una oración."
  sh(280, 348, A, al(3.0, 0.25)),               // "I am friend with three people."
  sh(348, 457, I, iv(3.0, 0.25)),               // "Casi... I am friends with three people"
  sh(457, 567, BOTH, two(4.9, 0.3)),            // "En esta expresión usamos friends, con S."
  sh(567, 639, A, al(3.0, 0.25, -0.1)),         // "Ah, claro. ¡Friends!"
  sh(639, 766, I, iv(3.1, 0.25, -0.12, 1.21)),                // "What is your favorite TV show or movie?"
  sh(766, 893, A, al(3.15, 0.25, 0.12, 1.22)),              // "My favorite TV show is Friends..."
  sh(893, 1066, I, iv(3.1, 0.4, 0.1)),          // inner thought 1 (silent)
  sh(1066, 1174, BOTH, two(4.9, 0.25, -0.14)),  // "¿Sabes qué significa a team player?"
  sh(1174, 1200, A, al(2.9, 0.3)),              // Alan thinks...
  sh(1200, 1278, MEM, [at([0.1, 1.42, 5.4], [0.0, 1.2, -0.3], 6), at([0.05, 1.4, 5.1], [0.02, 1.2, -0.3], 6)], "class"), // memory
  sh(1278, 1386, MEM, [at([0.02, 1.42, 5.05], [0.0, 1.2, -0.4], 6), at([-0.02, 1.4, 4.75], [0.0, 1.2, -0.4], 7)], "class"),
  sh(1386, 1449, A, al(3.0, 0.2)),              // "¡Claro! ¡Un jugador de equipo!"
  sh(1449, 1583, BOTH, two(4.9, 0.35)),         // "...muy bueno jugando de delantero. ¡Ja, ja, ja!"
  sh(1583, 1692, I, iv(3.1, 0.3, 0.1)),         // inner thought 2 (silent)
  sh(1692, 1776, BOTH, two(4.9, 0.25, -0.14)),  // "Bueno, Alan, nosotros te llamamos."
  sh(1776, 1866, I, iv(3.0, 0.25)),             // "No nos llames. ¡Siguiente!"
  // at the door: "¡Pero no se olviden de llamarme!"
  sh(1866, TOTAL, A, [at([DOOR[0] + 0.15, 1.42, DOOR[1] + 4.3], [DOOR[0], 1.37, DOOR[1]], 9), at([DOOR[0] + 0.05, 1.4, DOOR[1] + 4.1], [DOOR[0], 1.36, DOOR[1]], 10)]),
];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const onStage = (who: Who, f: number) => shotAt(f).who.includes(who);

const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const poseAt = (f: number): Pose => {
  const { a, b, cam: [A0, B0] } = shotAt(f);
  const k = clamp01((f - a) / (b - a)), p = mix(A0.p, B0.p, k), t = mix(A0.t, B0.t, k);
  p[2] -= 0.01 * Math.sin(f * 0.05); p[0] += 0.007 * Math.sin(f * 0.037); // breathing: never frozen
  return { p, t, cInf: lerp(A0.cInf, B0.cInf, k), fov: lerp(A0.fov, B0.fov, k) };
};
