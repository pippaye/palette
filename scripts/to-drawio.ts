#!/usr/bin/env bun
import { THEME_CONFIG } from "../theme.config.ts";
import {
  createDrawioTheme,
  createTheme,
  loadPaletteFromJsonFile,
  requireInputPath,
  type DrawioEdgeStyleToken,
  type DrawioNodeStyleToken,
  type DrawioTextStyleToken,
  type Palette,
  type PaletteEntry,
  type SemanticColorDefinition,
} from "../common";

const DEFAULT_FONT = "arial";
const EXCLUDED_COLORS = new Set(["black", "white"]);

type DrawioStyleObject = Record<string, string>;

type DrawioEditorConfig = {
  defaultFonts: string[];
  customPresetColors: string[];
  colorNames: Record<string, string>;
  defaultTextStyle: string;
  defaultVertexStyle: DrawioStyleObject;
  defaultEdgeStyle: DrawioStyleObject;
  styles: Array<{
    commonStyle?: {
      fontColor?: string;
      fillColor?: string;
      strokeColor?: string;
      gradientColor?: string;
    };
    vertexStyle?: Record<string, string>;
    edgeStyle?: Record<string, string>;
    graph?: {
      background?: string;
      gridColor?: string;
    };
  }>;
};

function toPresetHex(entry: PaletteEntry): string {
  return entry.hex.replace(/^#/, "").toUpperCase();
}

function formatPaletteName(color: string, scale: string): string {
  return scale === "DEFAULT" ? color : `${color}-${scale}`;
}

function toStyleValue(value: string | number | boolean): string {
  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }

  return String(value);
}

function omitStyleField<T extends { style: string }>(token: T): Omit<T, "style"> {
  const { style: _style, ...rest } = token;
  return rest;
}

function toStyleObject(
  token: Record<string, string | number | boolean>,
  extras: Record<string, string> = {},
): DrawioStyleObject {
  const result: DrawioStyleObject = {};

  for (const [key, value] of Object.entries(token)) {
    result[key] = toStyleValue(value);
  }

  return {
    ...result,
    ...extras,
  };
}

function appendColorName(
  colorNames: Record<string, string>,
  hex: string,
  name: string,
): void {
  const existing = colorNames[hex];

  if (!existing) {
    colorNames[hex] = name;
    return;
  }

  colorNames[hex] = existing.includes(name) ? existing : `${existing} / ${name}`;
}

function buildPaletteColorConfig(
  palette: Palette,
): Pick<DrawioEditorConfig, "customPresetColors" | "colorNames"> {
  const customPresetColors: string[] = [];
  const colorNames: Record<string, string> = {};
  const seenHex = new Set<string>();

  for (const [color, scales] of Object.entries(palette)) {
    if (EXCLUDED_COLORS.has(color)) {
      continue;
    }

    for (const [scale, entry] of Object.entries(scales)) {
      const hex = toPresetHex(entry);
      const name = formatPaletteName(color, scale);

      appendColorName(colorNames, hex, name);

      if (seenHex.has(hex)) {
        continue;
      }

      customPresetColors.push(hex);
      seenHex.add(hex);
    }
  }

  return {
    customPresetColors,
    colorNames,
  };
}

function buildSemanticColorAliases(
  semanticColors: Record<string, SemanticColorDefinition>,
  colorNames: Record<string, string>,
): Record<string, string> {
  const nextColorNames = { ...colorNames };

  for (const [key, definition] of Object.entries(semanticColors)) {
    const hex = toPresetHex(definition.value);
    appendColorName(nextColorNames, hex, key);
  }

  return nextColorNames;
}

function buildDefaultTextStyle(
  token: DrawioTextStyleToken,
  fontColor: string,
): string {
  return [
    "text",
    "html=1",
    "whiteSpace=wrap",
    "strokeColor=none",
    "fillColor=none",
    "align=center",
    "verticalAlign=middle",
    "rounded=0",
    `fontFamily=${DEFAULT_FONT}`,
    `fontColor=${fontColor}`,
    `fontSize=${token.fontSize}`,
    `fontStyle=${token.fontStyle}`,
  ].join(";") + ";";
}

function buildDefaultVertexStyle(token: DrawioNodeStyleToken): DrawioStyleObject {
  return toStyleObject(omitStyleField(token), {
    fontFamily: DEFAULT_FONT,
  });
}

function buildDefaultEdgeStyle(token: DrawioEdgeStyleToken): DrawioStyleObject {
  return toStyleObject(omitStyleField(token), {
    fontFamily: DEFAULT_FONT,
  });
}

async function main(): Promise<void> {
  const inputPath = requireInputPath("./src/print-drawio-config.ts <palette.json>", ".json");
  const palette = await loadPaletteFromJsonFile(inputPath);
  const theme = createTheme(palette, THEME_CONFIG);
  const drawioTheme = createDrawioTheme(theme, THEME_CONFIG);
  const paletteColors = buildPaletteColorConfig(palette);
  const colorNames = buildSemanticColorAliases(theme.semanticColors, paletteColors.colorNames);

  const config: DrawioEditorConfig = {
    defaultFonts: [DEFAULT_FONT],
    customPresetColors: paletteColors.customPresetColors,
    colorNames,
    defaultTextStyle: buildDefaultTextStyle(
      drawioTheme.tokens.textDefault,
      drawioTheme.tokens.textDefault.fontColor,
    ),
    defaultVertexStyle: buildDefaultVertexStyle(drawioTheme.tokens.nodeDefault),
    defaultEdgeStyle: buildDefaultEdgeStyle(drawioTheme.tokens.edgeDefault),
    styles: [
      {
        commonStyle: {
          fontColor: theme.roles.text.primary.value.hex,
          fillColor: theme.roles.surface.panel.value.hex,
          strokeColor: theme.roles.border.default.value.hex,
        },
        edgeStyle: {
          strokeColor: theme.roles.border.strong.value.hex,
          fontColor: theme.roles.text.secondary.value.hex,
        },
        graph: {
          background: theme.roles.surface.canvas.value.hex,
          gridColor: theme.roles.border.subtle.value.hex,
        },
      },
      {
        commonStyle: {
          fontColor: theme.roles.text.inverse.value.hex,
          fillColor: theme.semanticColors.accentPrimary.value.hex,
          strokeColor: theme.semanticColors.accentPrimary.value.hex,
        },
        edgeStyle: {
          strokeColor: theme.semanticColors.accentPrimary.value.hex,
          fontColor: theme.roles.text.secondary.value.hex,
        },
      },
      {
        commonStyle: {
          fontColor: theme.roles.text.secondary.value.hex,
          fillColor: theme.roles.surface.muted.value.hex,
          strokeColor: theme.roles.border.subtle.value.hex,
        },
        edgeStyle: {
          strokeColor: theme.roles.border.subtle.value.hex,
          fontColor: theme.roles.text.muted.value.hex,
        },
        graph: {
          background: theme.roles.surface.canvas.value.hex,
          gridColor: theme.roles.border.subtle.value.hex,
        },
      },
    ],
  };

  process.stdout.write(`${JSON.stringify(config, null, 2)}\n`);
}

await main();
