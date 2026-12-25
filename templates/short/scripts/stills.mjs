// usage: node scripts/stills.mjs <outPrefix> <frame,frame,...> [scale] [propsJson]
// Bundles once and reuses ONE browser for every still (several browsers at once crashed pages on this machine).
import fs from "node:fs";
import path from "node:path";
if (process.env.REMOTION_TMP) { fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true }); process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP; }
const { bundle } = await import("@remotion/bundler");
const { openBrowser, renderStill, selectComposition } = await import("@remotion/renderer");
const [prefix, frames, scale = "0.5", props = "{}"] = process.argv.slice(2);
const inputProps = JSON.parse(props);
const browserExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe", chromiumOptions = { gl: "angle" };
fs.mkdirSync(path.dirname(prefix), { recursive: true });
// the bundle is cached in out/.bundle and rebuilt only when src/ or public/ changed
const cache = path.resolve("out/.bundle"), stampFile = path.resolve("out/.bundle.stamp");
const stamp = ["src", "public"].flatMap((d) => fs.readdirSync(d).sort().map((n) => { const st = fs.statSync(path.join(d, n)); return `${d}/${n}:${st.size}:${st.mtimeMs}`; })).join("|");
const fresh = fs.existsSync(stampFile) && fs.existsSync(path.join(cache, "index.html")) && fs.readFileSync(stampFile, "utf8") === stamp;
const t00 = Date.now();
const serveUrl = fresh ? cache : await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), outDir: cache });
fs.writeFileSync(stampFile, stamp);
console.log(fresh ? "bundle cached" : `bundled ${((Date.now() - t00) / 1000).toFixed(1)}s`);
const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
const onBrowserLog = (l) => { if ((l.type === "error" || l.type === "warning") && !/deprecated|PCFSoftShadowMap/.test(l.text)) console.log(`[${l.type}]`, l.text.slice(0, 300)); };
try {
  const composition = await selectComposition({ serveUrl, id: "ShortVideo", puppeteerInstance, browserExecutable, chromiumOptions, inputProps });
  for (const f of frames.split(",").map(Number)) {
    const t0 = Date.now();
    await renderStill({ composition, serveUrl, frame: f, output: `${prefix}${String(f).padStart(4, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 88,
      scale: Number(scale), puppeteerInstance, browserExecutable, chromiumOptions, inputProps, timeoutInMilliseconds: 180000, onBrowserLog, logLevel: "error" });
    console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
  }
} finally { await puppeteerInstance.close({ silent: true }); }
