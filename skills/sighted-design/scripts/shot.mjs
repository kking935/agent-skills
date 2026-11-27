#!/usr/bin/env node
// Screenshots one page in headless Chrome at phone and desktop size, in light and dark.
//
//   node shot.mjs <url> <output-prefix> [phone|desktop|both] [light|dark|both] [--wait=6000] [--width=320]
//
// Writes <prefix>-phone-light.png, <prefix>-phone-dark.png, <prefix>-desktop-light.png and
// <prefix>-desktop-dark.png (whichever were asked for) and prints each path.
//
//   phone    375x812 at 2x, touch, like an iPhone
//   desktop  1280x900
//   --width  override the width of every shot (for example 320 to check reflow)
//   --wait   milliseconds to wait after loading before the picture is taken (default 6000;
//            a dev server compiling a page for the first time needs it)
//
// Light and dark are the emulated system setting (prefers-color-scheme). Each run uses a
// throwaway Chrome profile, so nothing is signed in and no saved preference applies.
// No dependencies: it talks to Chrome's debugging port directly. Needs Node 22 or newer
// and Chrome, Chromium or Edge. Set CHROME_PATH if yours is somewhere unusual.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const args = process.argv.slice(2);
const flags = Object.fromEntries(
  args.filter((a) => a.startsWith("--")).map((a) => a.slice(2).split("="))
);
const [url, prefix, sizes = "both", modes = "both"] = args.filter((a) => !a.startsWith("--"));
if (!url || !prefix) {
  console.error(
    "usage: node shot.mjs <url> <output-prefix> [phone|desktop|both] [light|dark|both] [--wait=6000] [--width=320]"
  );
  process.exit(2);
}

const CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/snap/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);
const chromePath = CANDIDATES.find((p) => existsSync(p));
if (!chromePath) {
  console.error("No Chrome, Chromium or Edge found. Set CHROME_PATH to the browser's executable.");
  process.exit(2);
}

const wait = Number(flags.wait ?? 6000);
const SIZES = {
  phone: { width: 375, height: 812, deviceScaleFactor: 2, mobile: true },
  desktop: { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false },
};
if (flags.width) for (const s of Object.values(SIZES)) s.width = Number(flags.width);
const wantSizes = sizes === "both" ? ["phone", "desktop"] : [sizes];
const wantModes = modes === "both" ? ["light", "dark"] : [modes];
if (wantSizes.some((s) => !SIZES[s]) || wantModes.some((m) => m !== "light" && m !== "dark")) {
  console.error("size must be phone, desktop or both; mode must be light, dark or both");
  process.exit(2);
}

mkdirSync(dirname(prefix), { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "shot-"));
const port = 9300 + Math.floor(Math.random() * 600);
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--user-data-dir=${profile}`,
    `--remote-debugging-port=${port}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function pageSocket() {
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = targets.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("Chrome did not start");
}

let exitCode = 0;
try {
  const ws = new WebSocket(await pageSocket());
  await new Promise((res, rej) => ((ws.onopen = res), (ws.onerror = rej)));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && waiting.has(msg.id)) {
      const { res, rej } = waiting.get(msg.id);
      waiting.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    }
  };
  const send = (method, params = {}) =>
    new Promise((res, rej) => {
      waiting.set(++id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send("Page.enable");
  for (const size of wantSizes) {
    for (const mode of wantModes) {
      await send("Emulation.setDeviceMetricsOverride", SIZES[size]);
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-color-scheme", value: mode }],
      });
      await send("Page.navigate", { url });
      await sleep(wait);
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      const out = `${prefix}-${size}-${mode}.png`;
      writeFileSync(out, Buffer.from(data, "base64"));
      console.log(out);
    }
  }
  ws.close();
} catch (e) {
  console.error("shot failed:", e.message);
  exitCode = 1;
} finally {
  chrome.kill();
  await sleep(300);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {}
}
process.exit(exitCode);
