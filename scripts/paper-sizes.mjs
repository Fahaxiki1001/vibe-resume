// CSS pixels use 96 dpi. Keep physical PDF dimensions in mm, without rounding.
export const PAPER_SIZES = Object.freeze({
  A4: Object.freeze({ width: 210, height: 297 }),
  A3: Object.freeze({ width: 297, height: 420 })
});

export function getPaperSize(value) {
  const name = String(value).toUpperCase();
  const size = PAPER_SIZES[name];
  if (!size) throw new Error(`Unsupported paper: ${value}. Choose A4 or A3.`);
  return { name, ...size, widthPx: size.width * 96 / 25.4, heightPx: size.height * 96 / 25.4 };
}

// Plain strings apply to every paper. A4/A3 maps select a demo-specific variant.
export function resolvePaperValue(value, paper) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const name = String(paper).toUpperCase();
    if (!Object.hasOwn(value, name)) throw new Error(`Missing ${name} value in per-paper setting.`);
    return value[name];
  }
  return value;
}
