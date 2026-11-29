// usage: node scripts/bridge-stills.mjs <outPrefix> <frame,frame,...> [scale] [compositionId]
// BRIDGE_ENTRY=src/sandboxes/<name>/index.tsx renders a sandbox copy instead of the main project entry.
import fs from "node:fs";
import path from "node:path";

if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.TMPDIR = process.env.REMOTION_TMP;
}

import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const [prefix, frames, scale = "0.5", compositionId = "BridgeShort"] = process.argv.slice(2);
if (!prefix || !frames) {
  console.error("Usage: node scripts/bridge-stills.mjs <outPrefix> <frame,frame,...> [scale] [compositionId]");
  process.exit(1);
}

fs.mkdirSync(path.dirname(path.resolve(prefix)), { recursive: true });

const browserExecutable = process.env.CHROME_EXECUTABLE || undefined;
const gl = process.env.REMOTION_GL || "swangle";
const chromiumOptions = { gl };

const serveUrl = await bundle({
  entryPoint: path.resolve(process.env.BRIDGE_ENTRY || "src/index.ts"),
  publicDir: path.resolve("public"),
});

const composition = await selectComposition({
  serveUrl,
  id: compositionId,
  browserExecutable,
  chromiumOptions,
});

const onBrowserLog = (l) => {
  if (l.type === "error" || l.type === "warning") {
    console.log(`[${l.type}]`, l.text.slice(0, 300));
  }
};

for (const f of frames.split(",").map((s) => Number(s.trim()))) {
  const t0 = Date.now();
  const outPath = `${prefix}${f}.jpg`;
  await renderStill({
    composition,
    serveUrl,
    frame: f,
    output: outPath,
    imageFormat: "jpeg",
    jpegQuality: 88,
    scale: Number(scale),
    browserExecutable,
    chromiumOptions,
    timeoutInMilliseconds: 240000,
    onBrowserLog,
  });
  console.log("still", f, outPath, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
