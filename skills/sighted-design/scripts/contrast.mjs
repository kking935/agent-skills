#!/usr/bin/env node
// WCAG contrast ratio between two colours, with the pass/fail lines for text and for
// controls. Optional third argument: the opacity of the first colour over the second.
//
//   node contrast.mjs '#6B6258' '#FBF7F0'        -> 5.60:1
//   node contrast.mjs '#6B6258' '#FBF7F0' 0.6    -> the same text at 60% opacity
//
// No dependencies.
const [fg, bg, alphaArg] = process.argv.slice(2);
if (!fg || !bg) {
  console.error("usage: node contrast.mjs <foreground-hex> <background-hex> [opacity 0-1]");
  process.exit(2);
}

function parse(hex) {
  let h = hex.replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) throw new Error(`not a hex colour: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function luminance([r, g, b]) {
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

try {
  const back = parse(bg);
  const alpha = alphaArg === undefined ? 1 : Number(alphaArg);
  if (!(alpha >= 0 && alpha <= 1)) throw new Error("opacity must be between 0 and 1");
  const front = parse(fg).map((v, i) => Math.round(v * alpha + back[i] * (1 - alpha)));
  const [hi, lo] = [luminance(front), luminance(back)].sort((a, b) => b - a);
  const ratio = (hi + 0.05) / (lo + 0.05);
  const verdict = (min) => (ratio >= min ? "pass" : "FAIL");
  console.log(`${ratio.toFixed(2)}:1`);
  console.log(`  body text (needs 4.5)            ${verdict(4.5)}`);
  console.log(`  large text, 24px or 19px bold (3)  ${verdict(3)}`);
  console.log(`  controls, icons, focus rings (3)   ${verdict(3)}`);
} catch (e) {
  console.error(e.message);
  process.exit(2);
}
