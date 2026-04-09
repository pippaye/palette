#!/usr/bin/env bun
import { THEME_CONFIG } from "../theme.config.ts";
import {
  createDrawioTheme,
  createMatplotlibTheme,
  createTheme,
  loadPaletteFromJsonFile,
  requireInputPath,
} from "../common";

type RGB = {
  r: number;
  g: number;
  b: number;
};

type Swatch = {
  label: string;
  hex: string;
  purpose: string;
};

function parseHex(hex: string): RGB {
  const value = hex.replace(/^#/, "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function ansiBackground(color: RGB): string {
  return `\x1b[48;2;${color.r};${color.g};${color.b}m`;
}

function resetAnsi(): string {
  return "\x1b[0m";
}

function renderInlineSwatch(fillHex: string, borderHex: string): string {
  const fill = parseHex(fillHex);
  const border = parseHex(borderHex);

  return [
    ansiBackground(border),
    " ",
    ansiBackground(fill),
    "      ",
    ansiBackground(border),
    " ",
    resetAnsi(),
  ].join("");
}

function printSection(title: string, swatches: Swatch[]): void {
  process.stdout.write(`${title}:\n`);

  for (const swatch of swatches) {
    const swatchBlock = renderInlineSwatch(swatch.hex, "#cad5e2");
    process.stdout.write(
      `  ${swatchBlock} ${swatch.label.padEnd(14, " ")} ${swatch.hex}  ${swatch.purpose}\n`,
    );
  }
}

async function main(): Promise<void> {
  const inputPath = requireInputPath("./src/preview-theme.ts <palette.json>", ".json");
  const palette = await loadPaletteFromJsonFile(inputPath);
  const theme = createTheme(palette, THEME_CONFIG);
  const drawio = createDrawioTheme(theme, THEME_CONFIG);
  const matplotlib = createMatplotlibTheme(theme, THEME_CONFIG);

  const surfaceSwatches: Swatch[] = [
    { label: "bgCanvas", hex: theme.roles.surface.canvas.value.hex, purpose: "figure/page background" },
    { label: "bgSurface", hex: theme.roles.surface.panel.value.hex, purpose: "plot panel and default card fill" },
    { label: "bgMuted", hex: theme.roles.surface.muted.value.hex, purpose: "muted panels and secondary blocks" },
    { label: "fgPrimary", hex: theme.roles.text.primary.value.hex, purpose: "main text, titles, high-contrast labels" },
  ];

  const accentSwatches: Swatch[] = [
    { label: "borderSubtle", hex: theme.roles.border.subtle.value.hex, purpose: "light separators and grid-adjacent lines" },
    { label: "borderDefault", hex: theme.roles.border.default.value.hex, purpose: "axes, boxes, regular outlines" },
    { label: "accentPrimary", hex: theme.semanticColors.accentPrimary.value.hex, purpose: "primary highlight and emphasized nodes" },
    { label: "accentSecondary", hex: theme.semanticColors.accentSecondary.value.hex, purpose: "secondary accent and cool-tone emphasis" },
  ];

  const statusSwatches: Swatch[] = [
    { label: "success", hex: theme.roles.status.success.value.hex, purpose: "positive results and success state" },
    { label: "warning", hex: theme.roles.status.warning.value.hex, purpose: "caution, warnings, noteworthy alerts" },
    { label: "danger", hex: theme.roles.status.danger.value.hex, purpose: "errors, failures, critical emphasis" },
    { label: "info", hex: theme.roles.status.info.value.hex, purpose: "informational callouts and links" },
  ];

  const seriesSwatches: Swatch[] = matplotlib.seriesColors.map((hex, index) => ({
    label: `series${index + 1}`,
    hex,
    purpose: `categorical data series ${index + 1}`,
  }));

  const drawioSwatches: Swatch[] = [
    { label: "nodeDefault", hex: drawio.tokens.nodeDefault.fillColor, purpose: "default draw.io node fill" },
    { label: "nodeAccent", hex: drawio.tokens.nodeAccent.fillColor, purpose: "highlighted draw.io node fill" },
    { label: "nodeMuted", hex: drawio.tokens.nodeMuted.fillColor, purpose: "secondary or de-emphasized node fill" },
    { label: "edgeDefault", hex: drawio.tokens.edgeDefault.strokeColor, purpose: "default connector and arrow stroke" },
  ];

  process.stdout.write(`Theme Preview: ${theme.meta.name}\n`);
  process.stdout.write(`Family ${theme.meta.family} | Variant ${theme.meta.variant} | Use ${theme.meta.intendedUse}\n`);
  process.stdout.write("Each entry shows semantic role first, then hex, then intended usage in diagrams and figures.\n");
  printSection("Surface", surfaceSwatches);
  printSection("Accent", accentSwatches);
  printSection("Status", statusSwatches);
  printSection("Series 1-4", seriesSwatches.slice(0, 4));
  printSection("Series 5-8", seriesSwatches.slice(4, 8));
  printSection("Draw.io", drawioSwatches);
  process.stdout.write("\n");
  process.stdout.write(`Matplotlib: axes face ${matplotlib.axes.facecolor} (plot background), grid ${matplotlib.grid.color} (guide lines), text ${matplotlib.text.primaryColor} (titles/body)\n`);
  process.stdout.write(`Draw.io: nodeDefault fill ${drawio.tokens.nodeDefault.fillColor}, nodeAccent fill ${drawio.tokens.nodeAccent.fillColor}, edge stroke ${drawio.tokens.edgeDefault.strokeColor}\n`);
}

await main();
