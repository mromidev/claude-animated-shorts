"""Limpia un proyecto de SFC English YA APROBADO por el usuario.
Uso: python -X utf8 limpiar.py <proyecto>            solo muestra lo que borraria
     python -X utf8 limpiar.py <proyecto> --borrar   lo borra
     --conservar-cache   no toca la cache compartida (hay otro video o serie a medias)
Borra: cache de Remotion, bundles, tmp, qa y stills de out/, e imagenes de prueba con nombre conocido.
Nunca toca: videos, audio, out/parts, codigo, entregas ni miniaturas. Las imagenes dudosas se conservan y se listan."""
import os, re, shutil, stat, subprocess, sys
from pathlib import Path

DIRS = re.compile(r"^(\.bundle.*|tmp|qa(_.*)?|stills)$", re.I)
IMG = re.compile(r"^([sxu]_?\d.*|(sheet|stills_review|hoja|seams|uniones|pops|pv|vista|check|chk)([_-].*)?)\.(jpe?g|png)$", re.I)
RENDER = r"remotion|parts\.mjs|stills\.mjs|mini\.mjs|render.*\.mjs|chrome-headless-shell|ffmpeg"


def link(p):
    return bool(os.stat(p, follow_symlinks=False).st_file_attributes & 0x400)


def long(p):
    return "\\\\?\\" + os.path.abspath(p)


def size(p):
    if p.is_file():
        return p.stat().st_size
    return sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(long(p)) for f in fs)


def rendering():
    q = ("Get-CimInstance Win32_Process -ErrorAction Stop | Where-Object { $_.Name -match '^(node|ffmpeg|remotion|chrome-headless-shell)' "
         f"-and \"$($_.Name) $($_.CommandLine)\" -match '{RENDER}' }} | ForEach-Object {{ \"$($_.ProcessId) $($_.Name)\" }}")
    r = subprocess.run(["powershell", "-NoProfile", "-Command", q], capture_output=True, text=True, timeout=50)
    if r.returncode or r.stderr.strip():
        sys.exit("No pude comprobar si hay renders en marcha; no borro nada.\n" + r.stderr)
    return r.stdout.split("\n") if r.stdout.strip() else []


def outs(root):
    for d, ds, _ in os.walk(root):
        ds[:] = [x for x in ds if x not in ("node_modules", ".git", "src", "public") and not link(os.path.join(d, x))]
        if "out" in ds:
            ds.remove("out")
            yield Path(d) / "out"


def plan(root):
    kill, doubt = [], []
    for out in outs(root):
        thumbs = out.parent.name.lower() in ("miniatura", "miniaturas")
        for d, ds, fs in os.walk(out):
            for x in list(ds):
                p = Path(d) / x
                if link(p) or x == "parts":
                    ds.remove(x)
                elif DIRS.match(x) and not (thumbs and not re.match(r"^(\.bundle.*|tmp)$", x, re.I)):
                    ds.remove(x); kill.append(p)
            for f in fs:
                p = Path(d) / f
                if f == ".bundle.stamp":
                    kill.append(p)
                elif p.suffix.lower() in (".jpg", ".jpeg", ".png") and not thumbs:
                    (kill if IMG.match(f) else doubt).append(p)
    nm = root / "node_modules"
    if nm.exists() and "--conservar-cache" not in sys.argv:
        real = Path(os.path.realpath(nm)); cache = real / ".cache" / "webpack"
        if "SFCenglish-Videos" in real.parts and cache.is_dir() and not link(cache):
            kill.append(cache)
    return kill, doubt


def main():
    args = [a for a in sys.argv[1:] if a not in ("--borrar", "--conservar-cache")]
    if len(args) != 1:
        sys.exit(__doc__)
    root = Path(args[0]).resolve(); parts = root.parts
    i = parts.index("SFCenglish-Videos") if "SFCenglish-Videos" in parts else -1
    if i < 0 or len(parts) < i + 3 or parts[i + 1] not in ("shorts", "horizontales") or not (root / "package.json").is_file():
        sys.exit(f"No es un proyecto de video: {root}")
    finals = [p for g in ("*.mp4", "out/final.mp4", "out/*/final.mp4", "ENTREGA/*.mp4", "SUBIR-A-YOUTUBE/*.mp4") for p in root.glob(g) if p.stat().st_size]
    if not finals:
        sys.exit("No encuentro el video final; no borro nada.")
    kill, doubt = plan(root); total = 0
    for p in kill:
        n = size(p); total += n
        print(f"{n/1e6:8.1f} MB  {p}")
    print(f"TOTAL {total/1e6:.0f} MB")
    for p in doubt:
        print("SE CONSERVA, revisar:", p)
    if "--borrar" not in sys.argv:
        print("Solo es una lista: no se ha borrado nada."); return
    run = rendering()
    if run:
        sys.exit("Hay un render en marcha; no borro nada: " + ", ".join(x.strip() for x in run if x.strip()))

    def force(fn, path, _):
        os.chmod(path, stat.S_IWRITE); fn(path)
    bad = []
    for p in kill:
        try:
            shutil.rmtree(long(p), onerror=force) if p.is_dir() else os.remove(long(p))
        except OSError as e:
            bad.append(f"{p}: {e}")
    if not all(p.is_file() for p in finals):
        bad.append("FALTA UN VIDEO FINAL")
    if bad:
        sys.exit("ERRORES:\n" + "\n".join(bad))
    print("Borrado. Videos finales comprobados:", len(finals))


main()
