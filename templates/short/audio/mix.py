# Mix for "alto-nivel-ingles": voice (gentle per-turn ride; the two inner thoughts of voz.mp3 are MUTED, see MUTES) + one original
# light bed (F major, 100 bpm) ducked under speech; it dissolves into dreamy vibes for the memory (f1200-1386). Quiet office tone.
# Synth SFX on cues of src/timeline.ts. Master -14.3 LUFS, 4x-oversampled limiter ~-1.1 dBTP, exactly TOTAL/30 s -> ../mix.wav
import json, os
import numpy as np
from scipy import ndimage, signal
from dsp import SR, TAU, ns, tt, dbg, rng, lp, hp, bp, fades, st, place, read_wav, write_wav, integrated, momentary, true_peak, modal, norm_to
from instruments import m2f, pad, pluck, glock, vibes

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
FPS, TOTAL = 30, 1980
MUTES = [(29.90, 35.40), (52.80, 55.90)]   # same windows as scripts/voice_data.py
DUR = TOTAL / FPS; N = ns(DUR)
TARGET, CEIL = -14.3, -1.15
# music identity of THIS video: change at least two of the three in every new Short (see SKILL.md, Sound identity)
BPM, KEY, PATTERN = 100, 0, [0, 2, 1, 3, 4, 2, 3, 1]   # tempo; semitones from F major; order of the plucked notes
BED_REL, SFX_REL, DUCK = -14.0, -8.0, -4.0   # music integrated vs voice (LU); SFX event peak vs voice; music dip under speech (dB)
fr = lambda f: f / FPS

# ---------------------------------------------------------------- voice
import subprocess
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(ROOT, "voz.mp3"), "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", os.path.join(HERE, "voice48.wav")], check=True)
v, sr = read_wav(os.path.join(HERE, "voice48.wav")); assert sr == SR
v = st(v[0])[:, :N]; v = np.pad(v, ((0, 0), (0, N - v.shape[1])))
tm = np.arange(N) / SR
for a, b in MUTES: v = v * np.interp(tm, [a - 0.04, a, b, b + 0.04], [1, 0, 0, 1])[None, :]
words = [w for w in json.load(open(os.path.join(ROOT, "words.json"), encoding="utf-8")) if not w.get("thought")]
ids = sorted({w["turn"] for w in words})
for w in words: w["turn"] = ids.index(w["turn"])   # spoken turns only

T0 = {}; T1 = {}
for w in words: T0.setdefault(w["turn"], w["s"]); T1[w["turn"]] = w["e"]
# level ride per turn (dB): 60 % of the way to the median turn; every change happens in the silence between two turns
LV = {k: integrated(v[:, ns(T0[k]): ns(T1[k])]) for k in T0}; LV = {k: x if np.isfinite(x) else None for k, x in LV.items()}; MED = float(np.median([x for x in LV.values() if x is not None])); LV = {k: MED if x is None else x for k, x in LV.items()}
RIDE = {k: float(np.clip(0.6 * (MED - x), -3, 5)) for k, x in LV.items()}
print("turns", {k: (round(LV[k], 1), round(RIDE[k], 1)) for k in LV})
kt, kv = [0.0], [RIDE.get(0, 0.0)]
for i in range(1, len(T0)):
    gap = T0[i] - T1[i - 1]; kt += [T1[i - 1] + gap * 0.55, T0[i] - min(0.05, gap * 0.15)]; kv += [RIDE.get(i - 1, 0.0), RIDE.get(i, 0.0)]
v = v * dbg(np.interp(np.arange(N) / SR, kt, kv))[None, :]

# ---------------------------------------------------------------- music bed
r = rng(7)
music = np.zeros((2, N + ns(6)))
def bed(t0, t1, bpm, prog, kick=True):
    buf = np.zeros_like(music); beat = 60 / bpm; bar = 4 * beat; i = 0
    while t0 + i * bar < t1 - 0.2:
        ch, tb = prog[i % len(prog)], t0 + i * bar
        place(buf, pad([m2f(m) for m in ch[:4]], bar + 0.2, vel=0.4, r=r, att=0.3, rel=0.6, warm=1400), tb)
        place(buf, pad([m2f(ch[0] - 12)], bar, vel=0.3, r=r, att=0.1, rel=0.4, warm=320), tb)
        for k, n in enumerate(PATTERN):
            place(buf, pluck(m2f(ch[n] + 12), vel=0.42 if k % 2 else 0.5, r=r, dur=0.6, bright=0.4), tb + k * beat / 2 + 0.005 * (k % 3), 0.5)
        place(buf, vibes(m2f(ch[4] + 12), 0.28, r, 1.2), tb + 3 * beat, 0.35)
        if kick:
            for bt in range(4):
                tk = tt(0.3); place(buf, fades(np.sin(TAU * (52 + 50 * np.exp(-tk / 0.025)) * tk) * np.exp(-tk / 0.1), 0.002, 0.03) * (0.4 if bt % 2 == 0 else 0.22), tb + bt * beat)
        i += 1
    return buf
F, Dm, Bb, C = [[m + KEY for m in ch] for ch in ([41, 53, 57, 60, 65], [38, 50, 57, 62, 65], [46, 53, 58, 62, 65], [48, 55, 60, 64, 67])]
tg = np.arange(N) / SR; tl = np.arange(music.shape[1]) / SR
gate = lambda a, b, fi, fo: np.interp(tl, [a, a + fi, b - fo, b], [0, 1, 1, 0])
P0, P1 = fr(1200), fr(1386)   # the memory: plucks and kick give way to dreamy vibes over a soft pad
g_past = np.interp(tl, [P0 - 0.35, P0 + 0.15, P1 - 0.2, P1 + 0.2], [1, 0, 0, 1])
music += bed(0.0, DUR, BPM, [F, Dm, Bb, C]) * g_past[None, :]
mem = np.zeros_like(music)
for k, ch in enumerate(([53, 57, 60, 64], [50, 53, 57, 60], [46, 53, 57, 62])):
    t0 = P0 - 0.2 + k * 2.2; place(mem, pad([m2f(m + KEY) for m in ch], 2.5, vel=0.45, r=r, att=0.4, rel=0.9, warm=1100), t0)
    for q, n in enumerate((0, 2, 3, 1)): place(mem, vibes(m2f(ch[n] + 12 + KEY), 0.32, r, 1.4), t0 + 0.2 + q * 0.5, 0.4)
music += mem * (1 - g_past)[None, :]
music = music[:, :N]; fo = ns(0.6)

# duck under speech (keyed from words.json)
ctrl = 1000; nc = int(DUR * ctrl) + 2; va = np.zeros(nc)
for w in words: va[max(0, int((w["s"] - 0.08) * ctrl)): int((w["e"] + 0.15) * ctrl)] = 1
env = np.zeros(nc); e = 0.0; ka, kr = 1 - np.exp(-1 / (0.07 * ctrl)), 1 - np.exp(-1 / (0.45 * ctrl))
for i in range(nc): e += (va[i] - e) * (ka if va[i] > e else kr); env[i] = e
music *= dbg(np.interp(np.arange(N) / SR, np.arange(nc) / ctrl, DUCK * env))[None, :]
music *= dbg(integrated(v) + BED_REL - integrated(music))

# ---------------------------------------------------------------- SFX
def pop(f0=820, dur=0.11, big=1.0):
    t = tt(dur); fq = f0 * (0.72 + 0.28 * np.exp(-t / 0.025))
    y = np.sin(np.cumsum(TAU * fq / SR)) * np.exp(-t / 0.035) + hp(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.002) * 0.15
    return fades(y * big, 0.001, 0.02)
def whoosh(dur=0.55, lo=300, hi=2600):
    n = ns(dur); t = np.arange(n) / n; envw = np.sin(np.pi * t) ** 2
    a, b = bp(r.standard_normal(n), lo, lo * 3), bp(r.standard_normal(n), hi / 3, hi)
    y = a * (1 - t) + b * t
    return widen_st(fades(y * envw, 0.01, 0.05))
def widen_st(x):
    d = ns(0.012); return np.stack([x, np.concatenate([np.zeros(d), x[:-d]])])
def ding():
    y = np.zeros(ns(1.6)); g1 = glock(m2f(84), 0.6, r, 1.4); y[: len(g1)] += g1
    g2 = glock(m2f(91), 0.5, r, 1.3); i = ns(0.075); y[i: i + len(g2)] += g2[: len(y) - i]
    return y
def buzz():
    t = tt(0.32); y = sum(signal.sawtooth(TAU * f * t) for f in (98, 104.5)) * 0.5
    return fades(lp(y, 900) * (1 - np.exp(-t / 0.01)) * np.exp(-t / 0.16), 0.003, 0.04)
def clink(k):
    rr = rng(100 + k); f = 2900 * (1 + 0.25 * rr.uniform(-1, 1))
    return modal(0.35, [(f, 1.0, 0.06), (f * 1.73, 0.5, 0.04), (f * 2.61, 0.3, 0.025)], rr) * (0.5 + 0.5 * rr.uniform())
def shimmer():
    y = np.zeros(ns(1.8))
    for k, m in enumerate([65, 69, 72, 77]):
        g = vibes(m2f(m + 12), 0.4, r, 1.2); i = ns(k * 0.07); y[i: i + len(g)] += g[: len(y) - i]
    return y

sfx = np.zeros((2, N))
def thump_sit():
    t = tt(0.22); y = np.sin(np.cumsum(TAU * (70 + 70 * np.exp(-t / 0.025)) / SR)) * np.exp(-t / 0.06)
    return fades(y + lp(r.standard_normal(len(t)), 1400) * np.exp(-t / 0.03) * 0.35, 0.002, 0.03)
def step(): t = tt(0.08); return fades(lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.018), 0.002, 0.02)
def flutter():  # banknotes fanning open
    y = np.zeros(ns(0.3))
    for k in range(5):
        n = bp(r.standard_normal(ns(0.05)), 1800, 6500) * np.exp(-tt(0.05) / 0.012); i = ns(k * 0.034); y[i: i + len(n)] += n * (1 - k * 0.12)
    return y
def sigh(): t = np.arange(ns(0.5)) / ns(0.5); return bp(r.standard_normal(len(t)), 350, 1500) * np.sin(np.pi * t) ** 1.5 * (1 - 0.5 * t)
def slam():
    t = tt(0.6); y = np.sin(np.cumsum(TAU * (46 + 90 * np.exp(-t / 0.02)) / SR)) * np.exp(-t / 0.11)
    y += lp(r.standard_normal(len(t)), 2200) * np.exp(-t / 0.035) * 0.8 + bp(r.standard_normal(len(t)), 180, 700) * np.exp(-t / 0.16) * 0.35
    return fades(y, 0.001, 0.05)
def hit():   # low stab on the shout
    t = tt(0.7); return fades(lp(sum(signal.sawtooth(TAU * f * t) for f in (73.4, 77.8, 110.0)), 1100) * np.exp(-t / 0.2) * 0.35 + np.sin(TAU * 52 * t) * np.exp(-t / 0.15), 0.002, 0.06)
def rise(): t = tt(0.45); return fades(bp(r.standard_normal(len(t)), 500, 2600) * (t / t[-1]) ** 2 * 0.6 + np.sin(np.cumsum(TAU * (180 + 260 * (t / t[-1]) ** 2) / SR)) * (t / t[-1]) ** 2 * 0.25, 0.01, 0.03)
def rustle():
    y = np.zeros(ns(0.22))
    for k in range(4): n = bp(r.standard_normal(ns(0.06)), 1500, 5500) * np.exp(-tt(0.06) / 0.016); i = ns(k * 0.045); y[i: i + len(n)] += n * 0.8
    return y
def chime(m): return glock(m2f(m), 0.45, r, 0.9)
def wah(): # dull descending tone for "boring"
    t = tt(0.5); return fades(lp(signal.sawtooth(np.cumsum(TAU * (196 - 46 * t / t[-1]) / SR)), 700) * np.sin(np.pi * t / t[-1]) * 0.5, 0.02, 0.06)

def roll(d, fade):   # suitcase wheels on tile
    t = tt(d); y = bp(r.standard_normal(len(t)), 160, 900) * (0.6 + 0.4 * np.sign(np.sin(TAU * 7 * t)) * np.exp(-((t * 7) % 1) * 5))
    return fades(y * np.linspace(1, fade, len(t)), 0.05, 0.25)
def shh(): t = tt(0.32); return fades(bp(r.standard_normal(len(t)), 2600, 7500) * np.sin(np.pi * t / t[-1]) ** 0.7, 0.02, 0.06)
def drop(m): t = tt(0.3); return fades(np.sin(np.cumsum(TAU * m2f(m) * (1 - 0.45 * t / t[-1]) / SR)) * np.exp(-t / 0.12), 0.003, 0.04)
def crickets():
    t = tt(0.62); return fades(np.sin(TAU * 4300 * t) * (np.sin(TAU * 26 * t) > 0) * ((t % 0.31) < 0.17), 0.01, 0.03)

def murmur(d):  # colleagues chatting far away: syllable-like noise bursts, no words
    t = tt(d); return fades(bp(r.standard_normal(len(t)), 220, 900) * (0.35 + 0.65 * np.clip(np.sin(TAU * 3.1 * t + 2 * np.sin(TAU * 0.7 * t)), 0, 1)), 0.3, 0.4)
def steam(): t = tt(1.1); return fades(hp(r.standard_normal(len(t)), 3500) * np.sin(np.pi * t / t[-1]) ** 0.8, 0.1, 0.3)

def creak(): # old door hinge
    t = tt(0.55); f = 210 + 120 * t / t[-1] + 14 * np.sin(TAU * 9 * t); return fades(bp(signal.sawtooth(np.cumsum(TAU * f / SR)) * (0.4 + 0.6 * (np.sin(TAU * 23 * t) > 0)), 350, 2200) * np.sin(np.pi * t / t[-1]), 0.02, 0.08)
def clap(): return bp(r.standard_normal(ns(0.07)), 900, 4200) * np.exp(-tt(0.07) / 0.013)
def record(): # needle-scratch stop on the hard cut
    t = tt(0.22); return fades(bp(r.standard_normal(len(t)), 700, 3800) * np.abs(np.sin(TAU * (9 - 12 * t) * t)) * (1 - t / t[-1]), 0.002, 0.03)

events = [(0, pop(820), -9, "hook card"), (43, ding(), -12, "¡ALTO!"), (174, chime(84), -12, "friend"),
  (349, buzz(), -13, "wrong"), (412, chime(86), -12, "friends"), (516, chime(88), -13, "con S"), (593, ding(), -11, "Friends!"),
  (866, shimmer(), -12, "Spider-Man"), (899, pop(560, 0.14), -10, "bubble"), (902, pop(700, 0.12), -12, "bubble"),
  (1175, pop(620, 0.12), -11, "bubble"), (1190, whoosh(0.7), -11, "travel"), (1198, shimmer(), -12, "memory"), (1377, whoosh(0.6), -11, "back"),
  (1476, chime(84), -14, "real meaning"), (1586, pop(480, 0.16), -9, "bubble"), (1600, drop(58), -13, "annoyed"), (1640, sigh(), -15, "sigh"),
  (1778, drop(62), -14, "no nos llames"), (1811, pop(760), -10, "Next!"), (1864, creak(), -16, "door"), (1940, drop(60), -13, "sad"), (1952, drop(55), -13, "sad")]
events += [(f, pop(900, 0.08), -16, "card") for f in (118, 280, 390, 689, 767, 1129, 1210, 1278, 1393, 1733, 1875)]
# level: the loudest single event sits SFX_REL under the voice's integrated loudness; per-event rel applied first
peak_ref = max(np.abs(st(x)).max() for _, x, _, _ in events)
for f, x, rel, lab in events:
    place(sfx, (st(x) if np.ndim(x) == 1 else x) / peak_ref * dbg(rel), fr(f))
M = momentary(sfx); sfx *= dbg(integrated(v) + SFX_REL - np.nanmax(M[np.isfinite(M)]))

# ---------------------------------------------------------------- master
ar = rng(21); amb = lp(hp(np.stack([ar.standard_normal(N), ar.standard_normal(N)]), 120), 900)   # quiet room tone
amb = amb * dbg(integrated(v) - 31 - integrated(amb))
amb[:, -fo:] *= np.linspace(1, 0.3, fo)
premix = v + music + sfx + amb
def limiter(x, ceil_db=CEIL, look=0.003, rel=0.08):
    c = dbg(ceil_db); n = x.shape[1]
    up = np.abs(signal.resample_poly(x, 4, 1, axis=-1)).max(0)
    pk = np.pad(up, (0, max(0, 4 * n - len(up))))[: 4 * n].reshape(n, 4).max(1)
    g = ndimage.minimum_filter1d(np.minimum(1.0, c / np.maximum(pk, 1e-12)), 2 * ns(look) + 1, mode="nearest")
    gg = 1.0; k = 1 - np.exp(-1 / (rel * SR))
    gg_arr = g.copy()
    idx = np.flatnonzero(g < 1.0)
    if len(idx):  # release only after reduced samples
        for i in range(idx[0], min(n, idx[-1] + ns(rel * 8))):
            gg = min(g[i], gg + (1 - gg) * k); gg_arr[i] = gg
    gg_arr = np.minimum(ndimage.uniform_filter1d(gg_arr, 2 * ns(look) + 1, mode="nearest"), 1.0)
    return x * gg_arr[None, :], gg_arr
g = TARGET - integrated(premix)
for _ in range(4):   # limiting costs a little loudness: correct the input gain until the output lands on target
    mix, gr = limiter(premix * dbg(g))
    if true_peak(mix) > CEIL + 0.05: mix, _ = limiter(mix, CEIL - 0.1)
    e = TARGET - integrated(mix); g += e
    if abs(e) < 0.04: break
mix = mix[:, :N]; assert mix.shape[1] == N
write_wav(os.path.join(ROOT, "mix.wav"), mix)
s = lambda x: f"{integrated(x):6.1f}"
print(f"mix {N} samples = {N / SR:.3f} s | I {s(mix)} LUFS | TP {true_peak(mix):.2f} dBTP | max GR {-20 * np.log10(gr.min()):.2f} dB")
print(f"stems (pre-master gain) voice {s(v)} music {s(music)} sfx {s(sfx)} | events {len(events)}")
