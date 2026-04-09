import type { Oklch, Palette, PaletteEntry, RGB } from "../types/palette";

const DEFAULT_INPUT = "tailwind.css";
const DEFAULT_OUTPUT = "palette.json";

function getArgument(flag: string, fallback: string): string {
  const index = Bun.argv.indexOf(flag);
  return index >= 0 && Bun.argv[index + 1] ? Bun.argv[index + 1] : fallback;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function srgbToLinear(channel: number): number {
  if (channel <= 0.04045) {
    return channel / 12.92;
  }

  return ((channel + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(channel: number): number {
  const normalized = clamp(channel);

  if (normalized <= 0.0031308) {
    return 12.92 * normalized;
  }

  return 1.055 * normalized ** (1 / 2.4) - 0.055;
}

function round8bit(channel: number): number {
  return Math.round(clamp(channel) * 255);
}

function toHexChannel(channel: number): string {
  return channel.toString(16).padStart(2, "0");
}

function rgbToHex(rgb: RGB): string {
  return `#${toHexChannel(rgb.r)}${toHexChannel(rgb.g)}${toHexChannel(rgb.b)}`;
}

function expandShortHex(hex: string): string {
  if (hex.length === 4) {
    return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
  }

  return hex;
}

function parseHexColor(hex: string): RGB {
  const normalized = expandShortHex(hex.toLowerCase());
  const value = normalized.slice(1);

  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function oklchToRgb(oklch: Oklch): RGB {
  const angle = (oklch.h * Math.PI) / 180;
  const a = oklch.c * Math.cos(angle);
  const b = oklch.c * Math.sin(angle);

  const l_ = oklch.l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = oklch.l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = oklch.l - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  const rLinear = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLinear = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLinear = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  return {
    r: round8bit(linearToSrgb(rLinear)),
    g: round8bit(linearToSrgb(gLinear)),
    b: round8bit(linearToSrgb(bLinear)),
  };
}

function rgbToOklch(rgb: RGB): Oklch {
  const r = srgbToLinear(rgb.r / 255);
  const g = srgbToLinear(rgb.g / 255);
  const b = srgbToLinear(rgb.b / 255);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const labB = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const c = Math.sqrt(a * a + labB * labB);
  if (c < 1e-6) {
    return {
      l: L,
      c: 0,
      h: 0,
    };
  }

  const h = (Math.atan2(labB, a) * 180) / Math.PI;

  return {
    l: L,
    c,
    h: h < 0 ? h + 360 : h,
  };
}

function trimNumber(value: number, digits = 3): string {
  if (Math.abs(value) < 1e-12) {
    return "0";
  }

  return Number(value.toFixed(digits)).toString();
}

function formatOklch(oklch: Oklch): string {
  return `oklch(${trimNumber(oklch.l * 100, 3)}% ${trimNumber(oklch.c, 4)} ${trimNumber(oklch.h, 3)})`;
}

function parseOklchColor(value: string): { raw: string; parsed: Oklch } {
  const normalized = value.trim();
  const match = normalized.match(
    /^oklch\(\s*([0-9]*\.?[0-9]+)%\s+([0-9]*\.?[0-9]+)\s+([0-9]*\.?[0-9]+)\s*\)$/i,
  );

  if (!match) {
    throw new Error(`Unsupported oklch value: ${value}`);
  }

  return {
    raw: `oklch(${match[1]}% ${match[2]} ${match[3]})`,
    parsed: {
      l: Number.parseFloat(match[1]) / 100,
      c: Number.parseFloat(match[2]),
      h: Number.parseFloat(match[3]),
    },
  };
}

function parseColorValue(value: string): PaletteEntry {
  if (value.trim().startsWith("#")) {
    const rgb = parseHexColor(value.trim());
    return {
      oklch: formatOklch(rgbToOklch(rgb)),
      hex: rgbToHex(rgb),
      rgb,
    };
  }

  const oklch = parseOklchColor(value);
  const rgb = oklchToRgb(oklch.parsed);

  return {
    oklch: oklch.raw,
    hex: rgbToHex(rgb),
    rgb,
  };
}

function buildPalette(css: string): Palette {
  const palette: Palette = {};
  const pattern = /--color-([a-z0-9-]+)\s*:\s*([^;]+);/gi;

  for (const match of css.matchAll(pattern)) {
    const token = match[1];
    const value = match[2].trim();
    const parts = token.split("-");
    const maybeScale = parts.at(-1) ?? "";
    const hasScale = /^\d+$/.test(maybeScale);
    const color = hasScale ? parts.slice(0, -1).join("-") : token;
    const scale = hasScale ? maybeScale : "DEFAULT";

    palette[color] ??= {};
    palette[color][scale] = parseColorValue(value);
  }

  return palette;
}

async function main(): Promise<void> {
  const inputPath = getArgument("--input", DEFAULT_INPUT);
  const outputPath = getArgument("--output", DEFAULT_OUTPUT);
  const css = await Bun.file(inputPath).text();
  const palette = buildPalette(css);

  await Bun.write(outputPath, `${JSON.stringify(palette, null, 2)}\n`);

  console.log(`Generated ${outputPath}`);
  console.log(`Colors: ${Object.keys(palette).length}`);
}

await main();
