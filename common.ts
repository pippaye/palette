export const STANDARD_COLOR_SCALES = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
] as const;

export const COLOR_SCALES = ["DEFAULT", ...STANDARD_COLOR_SCALES] as const;

export const SEMANTIC_COLOR_KEYS = [
  "bgCanvas",
  "bgSurface",
  "bgMuted",
  "fgPrimary",
  "fgSecondary",
  "fgMuted",
  "fgInverse",
  "borderSubtle",
  "borderDefault",
  "borderStrong",
  "accentPrimary",
  "accentSecondary",
  "accentTertiary",
  "success",
  "warning",
  "danger",
  "info",
  "series1",
  "series2",
  "series3",
  "series4",
  "series5",
  "series6",
  "series7",
  "series8",
] as const;

export type StandardColorScale = (typeof STANDARD_COLOR_SCALES)[number];
export type ColorScale = (typeof COLOR_SCALES)[number];
export type PaletteColorName = string;
export type ThemeVariant = "light";
export type ThemeFamily = "nord";
export type ThemeIntendedUse = "paper-figure";
export type SemanticColorKey = (typeof SEMANTIC_COLOR_KEYS)[number];
export type MatplotlibRcParamValue = string | number | boolean;

export type RGB = {
  r: number;
  g: number;
  b: number;
};

export type PaletteEntry = {
  oklch: string;
  hex: string;
  rgb: RGB;
};

export type PaletteColor = Partial<Record<ColorScale, PaletteEntry>>;
export type Palette = Record<PaletteColorName, PaletteColor>;

export type Oklch = {
  l: number;
  c: number;
  h: number;
};

export type PaletteRef = {
  color: string;
  scale: ColorScale;
};

export type PaletteRefString = `${string}-${ColorScale}`;

export type SemanticColorDefinition = {
  key: SemanticColorKey;
  source: PaletteRef;
  value: PaletteEntry;
};

export type SemanticColors = Record<SemanticColorKey, SemanticColorDefinition>;

export type SurfaceRoles = {
  canvas: SemanticColorDefinition;
  panel: SemanticColorDefinition;
  muted: SemanticColorDefinition;
};

export type TextRoles = {
  primary: SemanticColorDefinition;
  secondary: SemanticColorDefinition;
  muted: SemanticColorDefinition;
  inverse: SemanticColorDefinition;
};

export type BorderRoles = {
  subtle: SemanticColorDefinition;
  default: SemanticColorDefinition;
  strong: SemanticColorDefinition;
};

export type StatusRoles = {
  info: SemanticColorDefinition;
  success: SemanticColorDefinition;
  warning: SemanticColorDefinition;
  danger: SemanticColorDefinition;
};

export type ChartRoles = {
  categorical: SemanticColorDefinition[];
  sequential: SemanticColorDefinition[];
  diverging: SemanticColorDefinition[];
};

export type DrawioBaseRoles = {
  fill: SemanticColorDefinition;
  stroke: SemanticColorDefinition;
  font: SemanticColorDefinition;
};

export type ThemeRoles = {
  surface: SurfaceRoles;
  text: TextRoles;
  border: BorderRoles;
  status: StatusRoles;
  chart: ChartRoles;
  drawioBase: DrawioBaseRoles;
};

export type ThemeMeta = {
  name: string;
  variant: ThemeVariant;
  family: ThemeFamily;
  intendedUse: ThemeIntendedUse;
};

export type SemanticColorRef = SemanticColorKey;
export type SemanticColorRefList = SemanticColorKey[];

export type MatplotlibThemeMappings = {
  figure: {
    facecolor: SemanticColorRef;
    edgecolor: SemanticColorRef;
  };
  axes: {
    facecolor: SemanticColorRef;
    edgecolor: SemanticColorRef;
    labelcolor: SemanticColorRef;
    titlecolor: SemanticColorRef;
    tickcolor: SemanticColorRef;
  };
  grid: {
    color: SemanticColorRef;
  };
  text: {
    primaryColor: SemanticColorRef;
    secondaryColor: SemanticColorRef;
    mutedColor: SemanticColorRef;
    inverseColor: SemanticColorRef;
  };
  legend: {
    facecolor: SemanticColorRef;
    edgecolor: SemanticColorRef;
    labelcolor: SemanticColorRef;
    titlecolor: SemanticColorRef;
  };
  chart: {
    categorical: SemanticColorRefList;
    sequential: SemanticColorRefList;
    diverging: SemanticColorRefList;
  };
};

export type DrawioNodeThemeMappings = {
  fillColor: SemanticColorRef;
  strokeColor: SemanticColorRef;
  fontColor: SemanticColorRef;
};

export type DrawioEdgeThemeMappings = {
  strokeColor: SemanticColorRef;
  fontColor: SemanticColorRef;
};

export type DrawioContainerThemeMappings = {
  fillColor: SemanticColorRef;
  strokeColor: SemanticColorRef;
  fontColor: SemanticColorRef;
};

export type DrawioTextThemeMappings = {
  fontColor: SemanticColorRef;
};

export type DrawioThemeMappings = {
  tokens: {
    nodeDefault: DrawioNodeThemeMappings;
    nodeAccent: DrawioNodeThemeMappings;
    nodeMuted: DrawioNodeThemeMappings;
    edgeDefault: DrawioEdgeThemeMappings;
    edgeMuted: DrawioEdgeThemeMappings;
    containerDefault: DrawioContainerThemeMappings;
    textDefault: DrawioTextThemeMappings;
  };
};

export type ThemeConfig = {
  meta: ThemeMeta;
  semanticColorSources: Record<SemanticColorKey, PaletteRefString>;
  matplotlib: MatplotlibThemeMappings;
  drawio: DrawioThemeMappings;
};

export type Theme = {
  meta: ThemeMeta;
  semanticColors: SemanticColors;
  roles: ThemeRoles;
};

export type MatplotlibFigureTheme = {
  facecolor: string;
  edgecolor: string;
};

export type MatplotlibAxesTheme = {
  facecolor: string;
  edgecolor: string;
  labelcolor: string;
  titlecolor: string;
  tickcolor: string;
  spinesTop: boolean;
  spinesRight: boolean;
};

export type MatplotlibGridTheme = {
  color: string;
  alpha: number;
  linestyle: string;
  linewidth: number;
};

export type MatplotlibTextTheme = {
  primaryColor: string;
  secondaryColor: string;
  mutedColor: string;
  inverseColor: string;
};

export type MatplotlibLegendTheme = {
  facecolor: string;
  edgecolor: string;
  labelcolor: string;
  titlecolor: string;
};

export type SeabornTheme = {
  style: "whitegrid";
  context: "paper";
  palette: string[];
};

export type MatplotlibTheme = {
  meta: ThemeMeta;
  figure: MatplotlibFigureTheme;
  axes: MatplotlibAxesTheme;
  grid: MatplotlibGridTheme;
  text: MatplotlibTextTheme;
  legend: MatplotlibLegendTheme;
  seriesColors: string[];
  rcParams: Record<string, MatplotlibRcParamValue>;
  seaborn: SeabornTheme;
};

export type DrawioNodeStyleToken = {
  fillColor: string;
  strokeColor: string;
  fontColor: string;
  strokeWidth: number;
  rounded: boolean;
  shadow: boolean;
  opacity: number;
  whiteSpace: "wrap";
  html: 1;
  style: string;
};

export type DrawioEdgeStyleToken = {
  strokeColor: string;
  fontColor: string;
  strokeWidth: number;
  rounded: boolean;
  dashed: boolean;
  endArrow: "block";
  endFill: boolean;
  curved: boolean;
  style: string;
};

export type DrawioContainerStyleToken = {
  fillColor: string;
  strokeColor: string;
  fontColor: string;
  strokeWidth: number;
  rounded: boolean;
  shadow: boolean;
  opacity: number;
  spacing: number;
  whiteSpace: "wrap";
  html: 1;
  style: string;
};

export type DrawioTextStyleToken = {
  fontColor: string;
  fontStyle: number;
  fontSize: number;
  style: string;
};

export type DrawioTheme = {
  meta: ThemeMeta;
  tokens: {
    nodeDefault: DrawioNodeStyleToken;
    nodeAccent: DrawioNodeStyleToken;
    nodeMuted: DrawioNodeStyleToken;
    edgeDefault: DrawioEdgeStyleToken;
    edgeMuted: DrawioEdgeStyleToken;
    containerDefault: DrawioContainerStyleToken;
    textDefault: DrawioTextStyleToken;
  };
};

export function requireInputPath(
  usage: string,
  expectedExtension: ".css" | ".json",
): string {
  const value = Bun.argv[2];

  if (!value) {
    throw new Error(`Missing required argument.\nUsage: ${usage}`);
  }

  if (!value.endsWith(expectedExtension)) {
    throw new Error(`Expected ${expectedExtension} input.\nUsage: ${usage}`);
  }

  return value;
}

export function resolvePaletteRef(
  palette: Palette,
  reference: PaletteRef,
): PaletteEntry {
  const color = palette[reference.color];

  if (!color) {
    throw new Error(`Unknown palette color "${reference.color}"`);
  }

  const entry = color[reference.scale];

  if (!entry) {
    throw new Error(
      `Missing palette entry "${reference.color}.${reference.scale}"`,
    );
  }

  return entry;
}

export function parsePaletteRef(value: PaletteRefString): PaletteRef {
  const parts = value.split("-");
  const scale = parts.at(-1);

  if (!scale || !COLOR_SCALES.includes(scale as ColorScale)) {
    throw new Error(`Invalid palette reference "${value}"`);
  }

  const color = parts.slice(0, -1).join("-");

  if (!color) {
    throw new Error(`Invalid palette reference "${value}"`);
  }

  return {
    color,
    scale: scale as ColorScale,
  };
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
  return `oklch(${trimNumber(oklch.l * 100, 3)}% ${trimNumber(
    oklch.c,
    4,
  )} ${trimNumber(oklch.h, 3)})`;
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

export function parseTailwindCssToPalette(css: string): Palette {
  const palette: Palette = {};
  const pattern = /--color-([a-z0-9-]+)\s*:\s*([^;]+);/gi;

  for (const match of css.matchAll(pattern)) {
    const token = match[1];
    const value = match[2].trim();
    const parts = token.split("-");
    const maybeScale = parts.at(-1) ?? "";
    const hasScale = /^\d+$/.test(maybeScale);
    const color = hasScale ? parts.slice(0, -1).join("-") : token;
    const entry = parseColorValue(value);

    palette[color] ??= {};

    if (!hasScale && (color === "black" || color === "white")) {
      for (const scale of STANDARD_COLOR_SCALES) {
        palette[color][scale] = entry;
      }

      continue;
    }

    const scale = hasScale ? maybeScale : "DEFAULT";
    palette[color][scale] = entry;
  }

  return palette;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRgb(value: unknown): value is RGB {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.r === "number" &&
    typeof value.g === "number" &&
    typeof value.b === "number"
  );
}

function isPaletteEntry(value: unknown): value is PaletteEntry {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.oklch === "string" &&
    typeof value.hex === "string" &&
    isRgb(value.rgb)
  );
}

export function assertPalette(
  value: unknown,
  source: string,
): asserts value is Palette {
  if (!isRecord(value)) {
    throw new Error(`Palette at ${source} must be a JSON object`);
  }

  for (const [color, scales] of Object.entries(value)) {
    if (!isRecord(scales)) {
      throw new Error(`Palette color "${color}" at ${source} must be an object`);
    }

    for (const [scale, entry] of Object.entries(scales)) {
      if (!isPaletteEntry(entry)) {
        throw new Error(
          `Palette entry "${color}.${scale}" at ${source} must match { oklch, hex, rgb }`,
        );
      }
    }
  }
}

export async function loadPaletteFromJsonFile(path: string): Promise<Palette> {
  const data = await Bun.file(path).json();
  assertPalette(data, path);
  return data;
}

function pick(
  semanticColors: SemanticColors,
  key: SemanticColorKey,
): SemanticColorDefinition {
  return semanticColors[key];
}

export function createSemanticColors(
  palette: Palette,
  config: ThemeConfig,
): SemanticColors {
  const semanticColors = {} as SemanticColors;

  for (const key of SEMANTIC_COLOR_KEYS) {
    const source = parsePaletteRef(config.semanticColorSources[key]);
    semanticColors[key] = {
      key,
      source,
      value: resolvePaletteRef(palette, source),
    };
  }

  return semanticColors;
}

export function createThemeRoles(semanticColors: SemanticColors): ThemeRoles {
  return {
    surface: {
      canvas: pick(semanticColors, "bgCanvas"),
      panel: pick(semanticColors, "bgSurface"),
      muted: pick(semanticColors, "bgMuted"),
    },
    text: {
      primary: pick(semanticColors, "fgPrimary"),
      secondary: pick(semanticColors, "fgSecondary"),
      muted: pick(semanticColors, "fgMuted"),
      inverse: pick(semanticColors, "fgInverse"),
    },
    border: {
      subtle: pick(semanticColors, "borderSubtle"),
      default: pick(semanticColors, "borderDefault"),
      strong: pick(semanticColors, "borderStrong"),
    },
    status: {
      info: pick(semanticColors, "info"),
      success: pick(semanticColors, "success"),
      warning: pick(semanticColors, "warning"),
      danger: pick(semanticColors, "danger"),
    },
    chart: {
      categorical: [
        pick(semanticColors, "series1"),
        pick(semanticColors, "series2"),
        pick(semanticColors, "series3"),
        pick(semanticColors, "series4"),
        pick(semanticColors, "series5"),
        pick(semanticColors, "series6"),
        pick(semanticColors, "series7"),
        pick(semanticColors, "series8"),
      ],
      sequential: [
        pick(semanticColors, "bgMuted"),
        pick(semanticColors, "accentSecondary"),
        pick(semanticColors, "info"),
        pick(semanticColors, "accentPrimary"),
        pick(semanticColors, "fgPrimary"),
      ],
      diverging: [
        pick(semanticColors, "info"),
        pick(semanticColors, "accentSecondary"),
        pick(semanticColors, "bgSurface"),
        pick(semanticColors, "warning"),
        pick(semanticColors, "danger"),
      ],
    },
    drawioBase: {
      fill: pick(semanticColors, "bgSurface"),
      stroke: pick(semanticColors, "borderDefault"),
      font: pick(semanticColors, "fgPrimary"),
    },
  };
}

export function createTheme(palette: Palette, config: ThemeConfig): Theme {
  const semanticColors = createSemanticColors(palette, config);

  return {
    meta: config.meta,
    semanticColors,
    roles: createThemeRoles(semanticColors),
  };
}

export function resolveSemanticColor(
  theme: Theme,
  key: SemanticColorRef,
): SemanticColorDefinition {
  return theme.semanticColors[key];
}

export function resolveSemanticHex(
  theme: Theme,
  key: SemanticColorRef,
): string {
  return resolveSemanticColor(theme, key).value.hex;
}

export function resolveSemanticHexList(
  theme: Theme,
  keys: SemanticColorRefList,
): string[] {
  return keys.map((key) => resolveSemanticHex(theme, key));
}

export function createMatplotlibTheme(
  theme: Theme,
  config: ThemeConfig,
): MatplotlibTheme {
  const { meta } = theme;
  const mappings = config.matplotlib;
  const seriesColors = resolveSemanticHexList(theme, mappings.chart.categorical);

  const figure = {
    facecolor: resolveSemanticHex(theme, mappings.figure.facecolor),
    edgecolor: resolveSemanticHex(theme, mappings.figure.edgecolor),
  };

  const axes = {
    facecolor: resolveSemanticHex(theme, mappings.axes.facecolor),
    edgecolor: resolveSemanticHex(theme, mappings.axes.edgecolor),
    labelcolor: resolveSemanticHex(theme, mappings.axes.labelcolor),
    titlecolor: resolveSemanticHex(theme, mappings.axes.titlecolor),
    tickcolor: resolveSemanticHex(theme, mappings.axes.tickcolor),
    spinesTop: false,
    spinesRight: false,
  };

  const grid = {
    color: resolveSemanticHex(theme, mappings.grid.color),
    alpha: 0.7,
    linestyle: "-",
    linewidth: 0.8,
  };

  const text = {
    primaryColor: resolveSemanticHex(theme, mappings.text.primaryColor),
    secondaryColor: resolveSemanticHex(theme, mappings.text.secondaryColor),
    mutedColor: resolveSemanticHex(theme, mappings.text.mutedColor),
    inverseColor: resolveSemanticHex(theme, mappings.text.inverseColor),
  };

  const legend = {
    facecolor: resolveSemanticHex(theme, mappings.legend.facecolor),
    edgecolor: resolveSemanticHex(theme, mappings.legend.edgecolor),
    labelcolor: resolveSemanticHex(theme, mappings.legend.labelcolor),
    titlecolor: resolveSemanticHex(theme, mappings.legend.titlecolor),
  };

  return {
    meta,
    figure,
    axes,
    grid,
    text,
    legend,
    seriesColors,
    rcParams: {
      "figure.facecolor": figure.facecolor,
      "figure.edgecolor": figure.edgecolor,
      "axes.facecolor": axes.facecolor,
      "axes.edgecolor": axes.edgecolor,
      "axes.labelcolor": axes.labelcolor,
      "axes.titlecolor": axes.titlecolor,
      "axes.grid": true,
      "axes.spines.top": axes.spinesTop,
      "axes.spines.right": axes.spinesRight,
      "xtick.color": axes.tickcolor,
      "ytick.color": axes.tickcolor,
      "grid.color": grid.color,
      "grid.alpha": grid.alpha,
      "grid.linestyle": grid.linestyle,
      "grid.linewidth": grid.linewidth,
      "legend.facecolor": legend.facecolor,
      "legend.edgecolor": legend.edgecolor,
      "savefig.facecolor": figure.facecolor,
      "savefig.edgecolor": figure.edgecolor,
      "text.color": text.primaryColor,
      "font.family": "DejaVu Sans",
      "pdf.fonttype": 42,
      "ps.fonttype": 42,
      "svg.fonttype": "none",
    },
    seaborn: {
      style: "whitegrid",
      context: "paper",
      palette: seriesColors,
    },
  };
}

function serializeDrawioStyle(
  token: Record<string, string | number | boolean>,
): string {
  return Object.entries(token)
    .map(([key, value]) => {
      if (typeof value === "boolean") {
        return `${key}=${value ? 1 : 0};`;
      }

      return `${key}=${value};`;
    })
    .join("");
}

function createNodeToken(
  token: Omit<DrawioNodeStyleToken, "style">,
): DrawioNodeStyleToken {
  return {
    ...token,
    style: serializeDrawioStyle(token),
  };
}

function createEdgeToken(
  token: Omit<DrawioEdgeStyleToken, "style">,
): DrawioEdgeStyleToken {
  return {
    ...token,
    style: serializeDrawioStyle(token),
  };
}

function createContainerToken(
  token: Omit<DrawioContainerStyleToken, "style">,
): DrawioContainerStyleToken {
  return {
    ...token,
    style: serializeDrawioStyle(token),
  };
}

function createTextToken(
  token: Omit<DrawioTextStyleToken, "style">,
): DrawioTextStyleToken {
  return {
    ...token,
    style: serializeDrawioStyle(token),
  };
}

export function createDrawioTheme(
  theme: Theme,
  config: ThemeConfig,
): DrawioTheme {
  const { meta } = theme;
  const mappings = config.drawio.tokens;

  return {
    meta,
    tokens: {
      nodeDefault: createNodeToken({
        fillColor: resolveSemanticHex(theme, mappings.nodeDefault.fillColor),
        strokeColor: resolveSemanticHex(theme, mappings.nodeDefault.strokeColor),
        fontColor: resolveSemanticHex(theme, mappings.nodeDefault.fontColor),
        strokeWidth: 1.25,
        rounded: true,
        shadow: false,
        opacity: 100,
        whiteSpace: "wrap",
        html: 1,
      }),
      nodeAccent: createNodeToken({
        fillColor: resolveSemanticHex(theme, mappings.nodeAccent.fillColor),
        strokeColor: resolveSemanticHex(theme, mappings.nodeAccent.strokeColor),
        fontColor: resolveSemanticHex(theme, mappings.nodeAccent.fontColor),
        strokeWidth: 1.5,
        rounded: true,
        shadow: false,
        opacity: 100,
        whiteSpace: "wrap",
        html: 1,
      }),
      nodeMuted: createNodeToken({
        fillColor: resolveSemanticHex(theme, mappings.nodeMuted.fillColor),
        strokeColor: resolveSemanticHex(theme, mappings.nodeMuted.strokeColor),
        fontColor: resolveSemanticHex(theme, mappings.nodeMuted.fontColor),
        strokeWidth: 1,
        rounded: true,
        shadow: false,
        opacity: 100,
        whiteSpace: "wrap",
        html: 1,
      }),
      edgeDefault: createEdgeToken({
        strokeColor: resolveSemanticHex(theme, mappings.edgeDefault.strokeColor),
        fontColor: resolveSemanticHex(theme, mappings.edgeDefault.fontColor),
        strokeWidth: 1.2,
        rounded: true,
        dashed: false,
        endArrow: "block",
        endFill: true,
        curved: true,
      }),
      edgeMuted: createEdgeToken({
        strokeColor: resolveSemanticHex(theme, mappings.edgeMuted.strokeColor),
        fontColor: resolveSemanticHex(theme, mappings.edgeMuted.fontColor),
        strokeWidth: 1,
        rounded: true,
        dashed: true,
        endArrow: "block",
        endFill: true,
        curved: true,
      }),
      containerDefault: createContainerToken({
        fillColor: resolveSemanticHex(theme, mappings.containerDefault.fillColor),
        strokeColor: resolveSemanticHex(
          theme,
          mappings.containerDefault.strokeColor,
        ),
        fontColor: resolveSemanticHex(theme, mappings.containerDefault.fontColor),
        strokeWidth: 1,
        rounded: true,
        shadow: false,
        opacity: 100,
        spacing: 12,
        whiteSpace: "wrap",
        html: 1,
      }),
      textDefault: createTextToken({
        fontColor: resolveSemanticHex(theme, mappings.textDefault.fontColor),
        fontStyle: 0,
        fontSize: 12,
      }),
    },
  };
}
