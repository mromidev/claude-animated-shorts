// Callouts (NOINK layer: DOM above the 3D). 1080x1920 px, everything inside x 80..900, y 300..1420 (centre x = 490).
// Key English lines: FULL sentence on the main cream card (60 px / 800), Spanish below in a plum pill (40 px = 67 %), 34 px of air.
// Inner thoughts are thought bubbles (cloud + dots), never spoken. Teal = correct, terracotta = mistake / polite rejection.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PAL } from "./kit";
import { Badge, SHADOW, fontFamily, sp, usePop } from "./cardkit";
import { CUE as C, TOTAL } from "./timeline";

const TOP = 330, GAP = 34, CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const T: React.FC<{ c?: string; children: React.ReactNode }> = ({ c = PAL.teal, children }) => <span style={{ color: c }}>{children}</span>;
const Gloss: React.FC<{ at: number; children: React.ReactNode; size?: number }> = ({ at, children, size = 40 }) => {
  const f = useCurrentFrame(), k = sp(f, at, 14, 170);
  return <div style={{ background: "rgba(19,13,36,0.9)", color: PAL.cream, borderRadius: 22, padding: "10px 26px 12px", fontWeight: 600, fontSize: size,
    lineHeight: 1.22, maxWidth: 780, textAlign: "center", textWrap: "balance", boxShadow: "0 10px 26px rgba(19,13,36,0.4)", opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * 18}px)` }}>{children}</div>;
};
type CardP = { a: number; b: number; edge?: string; size?: number; es: React.ReactNode; esSize?: number; badge?: boolean; badgeAt?: number; children: React.ReactNode };
/** one beat: main card + Spanish gloss, on from frame a to b; the badge (check / cross) pops at badgeAt */
const Card: React.FC<CardP> = ({ a, b, edge = PAL.purple2, size = 60, es, esSize, badge, badgeAt = a, children }) => {
  const P = usePop(a, b); if (!P) return null;
  const k = badge === undefined ? 0 : sp(P.f, badgeAt), e = badge !== undefined && P.f >= badgeAt ? (badge ? PAL.teal : PAL.terra) : edge;
  return <div style={{ position: "absolute", left: 80, top: TOP, width: 820, display: "flex", flexDirection: "column", alignItems: "center", gap: GAP, ...P.style }}>
    <div style={{ position: "relative", background: PAL.cream, color: PAL.plum, border: `7px solid ${e}`, borderRadius: 38, padding: "20px 40px 22px", boxShadow: SHADOW, fontWeight: 800, fontSize: size,
      lineHeight: 1.14, letterSpacing: -1.2, maxWidth: 780, boxSizing: "border-box", textAlign: "center", textWrap: "balance" }}>
      {children}
      {k > 0.01 && <Badge ok={!!badge} size={70} style={{ position: "absolute", right: -18, top: -30, transform: `scale(${k})`, boxShadow: "0 6px 14px rgba(19,13,36,0.4)" }} />}
    </div>
    <Gloss at={a + 5} size={esSize}>{es}</Gloss>
  </div>;
};

/** the S that matters: teal, underlined, pops when it is said */
const Friends: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), k = sp(f, at, 9, 240), on = f >= at ? 1 + 0.2 * k * Math.max(0, 1 - (f - at) / 34) : 1;
  return <span style={{ color: PAL.teal, whiteSpace: "nowrap" }}>friend<span style={{ display: "inline-block", transformOrigin: "50% 80%", transform: `scale(${on})`, borderBottom: `7px solid ${PAL.teal}`, lineHeight: 0.95, letterSpacing: 0, margin: "0 5px 0 2px" }}>s</span></span>;
};

type BubbleP = { a: number; b: number; edge?: string; top?: number; w?: number; h?: number; size?: number; children: React.ReactNode };
/** clean thought bubble (cloud + three dots down to the head at x ~540); no voice, no lip sync */
const Bubble: React.FC<BubbleP> = ({ a, b, edge = PAL.violet, top = 316, w = 760, h = 270, size = 46, children }) => {
  const P = usePop(a + 5, b), f = useCurrentFrame(); if (f < a || f >= b) return null;
  const n = Math.round(w / 118), blobs: [number, number, number][] = [];
  for (let i = 0; i < n; i++) { const x = 70 + ((i + 0.5) / n) * (w - 140); blobs.push([x, 58 + 8 * Math.sin(i * 2.1), 58], [x, h - 58 - 8 * Math.sin(i * 1.7), 58]); }
  blobs.push([62, h / 2, 62], [w - 62, h / 2, 62]);
  const shape = (g: number, fill: string) => <g fill={fill}>{blobs.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy + 2.5 * Math.sin(f * 0.07 + i)} r={r + g} />)}<rect x={56 - g} y={50 - g} width={w - 112 + 2 * g} height={h - 100 + 2 * g} rx={50} /></g>;
  const out = interpolate(f, [b - 6, b], [1, 0], CL), dots = [[640, top + h + 84, 11], [660, top + h + 54, 16], [638, top + h + 18, 23]];
  return <>
    {dots.map(([cx, cy, r], i) => <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r + 2 * Math.sin(f * 0.09 + i), width: 2 * r, height: 2 * r, borderRadius: r, background: PAL.cream, border: `5px solid ${edge}`, boxSizing: "border-box", transform: `scale(${sp(f, a + i * 2)})`, opacity: out }} />)}
    {P && <div style={{ position: "absolute", left: 490 - w / 2, top, width: w, height: h, ...P.style, filter: "drop-shadow(0 16px 26px rgba(19,13,36,0.45))" }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{shape(0, edge)}{shape(-6, PAL.cream)}</svg>
      <div style={{ position: "absolute", inset: "0 50px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: PAL.plum, fontWeight: 700, fontSize: size, lineHeight: 1.22 }}><div>{children}</div></div>
    </div>}
  </>;
};

/** travel to / back from the memory: lavender veil with expanding rings (~0.6 s) */
const Travel: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame(), o = interpolate(f, [at - 9, at - 1, at + 1, at + 11], [0, 0.96, 0.96, 0], CL);
  if (o <= 0) return null;
  const t = (f - at + 9) / 20;
  return <AbsoluteFill style={{ opacity: o, background: "radial-gradient(circle at 50% 48%, #FCF8F2 0%, #E9D5FF 45%, #C9A9F2 100%)" }}>
    <svg width={1080} height={1920}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={540} cy={920} r={Math.max(0, (t * 1.5 - i * 0.16) * 1100)} fill="none" stroke={PAL.violet} strokeWidth={26 - i * 4} opacity={0.35} />)}</svg>
  </AbsoluteFill>;
};
/** soft lavender halo around the memory + tag */
const Memory: React.FC = () => {
  const f = useCurrentFrame(), P = usePop(C.past + 4, C.back - 4); if (f < C.past || f >= C.back) return null;
  return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 74% 62% at 50% 52%, rgba(252,248,242,0) 66%, rgba(244,232,250,0.5) 90%, rgba(233,213,255,0.85) 112%)" }} />
    {P && <div style={{ position: "absolute", left: 80, width: 820, top: 1346, display: "flex", justifyContent: "center", ...P.style }}>
      <span style={{ background: PAL.lavender, color: PAL.plum, fontWeight: 700, fontSize: 32, borderRadius: 18, padding: "8px 24px 10px", boxShadow: "0 8px 20px rgba(19,13,36,0.3)" }}>Recuerdo de Alan</span></div>}
  </>;
};

/** sfcenglish.com: last ~19.5 s (right after the memory), 0.4 s fade-in, 58 %, soft dark contour. Low centre: table / legs, never a face or card */
const Mark: React.FC = () => {
  const f = useCurrentFrame(), a = TOTAL - 584, o = interpolate(f, [a, a + 12], [0, 0.58], CL);
  if (o <= 0.004) return null;
  return <div style={{ position: "absolute", left: 80, width: 820, top: 1368, display: "flex", justifyContent: "center" }}>
    <span style={{ fontWeight: 600, fontSize: 36, letterSpacing: 0.5, lineHeight: 1.3, color: `rgba(252,248,242,${o})`, textShadow: `0 0 3px rgba(19,13,36,${o}), 0 0 2px rgba(19,13,36,${o}), 0 2px 8px rgba(19,13,36,${o})` }}>sfcenglish.com</span>
  </div>;
};

export const Cards: React.FC = () => {
  const f = useCurrentFrame(), said = f >= C.friend - 2, wrong = f >= C.casi - 2;
  return <div style={{ position: "absolute", inset: 0, fontFamily }}>
    <Memory />
    {/* hook */}
    <Card a={0} b={C.perfecto + 4} size={58} es="Entrevista de trabajo" badge={f >= C.alto - 2 ? true : undefined} badgeAt={C.alto - 2}><span style={{ whiteSpace: "nowrap" }}>Nivel de inglés: {f >= C.alto - 2 ? <T>¡ALTO!</T> : <span style={{ color: "rgba(30,18,53,0.3)" }}>¿...?</span>}</span></Card>
    <Card a={C.amigo - 3} b={C.usalo - 2} size={84} es="amigo" badge={said ? true : undefined} badgeAt={C.friend - 2}>{said ? <T>friend</T> : "¿...?"}</Card>
    {/* mistake -> correction */}
    <Card a={C.iam - 3} b={C.iam2 - 5} es="Soy amigo de tres personas." badge={wrong ? false : undefined} badgeAt={C.casi - 2}>I am {wrong ? <T c={PAL.terra}>friend</T> : "friend"} with<br />three people.</Card>
    <Card a={C.iam2 - 3} b={C.claro - 2} badge badgeAt={C.friends - 2} es={f >= C.expr - 2 ? <>En esta expresión: <b>friends</b>, con S</> : "Soy amigo de tres personas."}>I am <Friends at={f >= C.friendsS - 2 ? C.friendsS - 2 : C.friends - 2} /> with<br />three people.</Card>
    <Card a={C.friends3 - 3} b={C.bien2 + 6} size={92} es="¡Con S!" badge><Friends at={C.friends3 + 6} />!</Card>
    {/* favourites */}
    <Card a={C.what - 3} b={C.myFav - 4} es={<>¿Cuál es tu serie<br />o película favorita?</>}>What is your <T>favorite</T><br />TV show or movie?</Card>
    <Card a={C.myFav - 3} b={890} size={54} esSize={36} es={<>Mi serie favorita es Friends y mi<br />película favorita es Spider-Man.</>}>My favorite TV show is <T>Friends</T>, and my favorite movie is <T>Spider-Man</T>!</Card>
    <Bubble a={C.think1 + 3} b={1064}>Bueno… lo hizo bien.<br />Hay que darle una<br />última oportunidad.</Bubble>
    <Card a={C.team - 3} b={1173} size={84} es="¿Qué significa?">a team player</Card>
    <Bubble a={C.dots} b={C.past - 1} w={520} h={190} top={400} size={52}>team player…?</Bubble>
    {/* memory */}
    <Card a={C.tTeam - 2} b={C.tSports - 4} size={96} es="equipo"><T>team</T></Card>
    <Card a={C.tSports - 3} b={C.back - 8} size={84} es="equipo deportivo">sports <T>team</T></Card>
    {/* literal answer, then the real meaning */}
    <Card a={C.claro2 - 2} b={C.porCierto + 24} size={84} es="¿Un jugador de equipo?">a team player</Card>
    <Card a={C.porCierto + 25} b={1580} size={84} esSize={38} es={<>Alguien que trabaja bien<br />en equipo (¡no es fútbol!)</>}>a <T>team player</T></Card>
    <Bubble a={C.think2} b={1690} edge={PAL.terra} h={230} size={52}>Este no sabe<br />nada de inglés…</Bubble>
    {/* polite rejection */}
    <Card a={C.llamamos - 3} b={C.siguiente - 5} es={<>Nosotros te llamamos.<br />No nos llames.</>} edge={PAL.terra}>We’ll call you.<br /><T c={PAL.terra}>Don’t call us.</T></Card>
    <Card a={C.siguiente - 3} b={1864} size={92} es="¡Siguiente!" edge={PAL.terra}>Next!</Card>
    <Card a={C.pero - 3} b={TOTAL + 10} es="¡Pero no se olviden de llamarme!">But don’t <T>forget</T><br />to call me!</Card>
    <Mark />
    <Travel at={C.past} /><Travel at={C.back} />
  </div>;
};
