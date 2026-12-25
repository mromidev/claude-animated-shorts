// Shared card helpers (NOINK layer): pop-in/out, springs, check/cross badge.
import React from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { PAL } from "./kit";

export const { fontFamily } = loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin", "latin-ext"] });
export const SHADOW = "0 22px 50px rgba(19,13,36,0.55), 0 4px 12px rgba(19,13,36,0.35)";
const OUT = 6;

export const usePop = (a: number, b: number) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  const k = spring({ frame: f - a + 1, fps: 30, config: { damping: 12, stiffness: 180, mass: 0.7 } });
  const o = interpolate(f, [b - OUT, b], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { f, k, style: { opacity: Math.min(1, (f - a + 1) / 4) * o, transform: `translateY(${(1 - k) * 34 - (1 - o) * 14}px) scale(${0.84 + 0.16 * k})` } as React.CSSProperties };
};
export const sp = (f: number, at: number, damping = 11, stiffness = 210) => (f >= at ? spring({ frame: f - at + 1, fps: 30, config: { damping, stiffness, mass: 0.7 } }) : 0);

export const Badge: React.FC<{ ok: boolean; size: number; bg?: string; fg?: string; style?: React.CSSProperties }> = ({ ok, size, bg = ok ? PAL.teal : PAL.terra, fg = "#fff", style }) => (
  <div style={{ width: size, height: size, borderRadius: size, background: bg, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", ...style }}>
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 100 100" fill="none" stroke={fg} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round">
      {ok ? <path d="M12,54 L40,82 L88,22" /> : <path d="M18,18 L82,82 M82,18 L18,82" />}
    </svg>
  </div>
);

