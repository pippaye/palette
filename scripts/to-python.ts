#!/usr/bin/env bun
import { THEME_CONFIG } from "../theme.config.ts";
import {
  createMatplotlibTheme,
  createTheme,
  loadPaletteFromJsonFile,
  requireInputPath,
} from "../common";

function toPythonLiteral(value: unknown, indent = 0): string {
  const currentIndent = " ".repeat(indent);
  const nextIndent = " ".repeat(indent + 4);

  if (value === null) {
    return "None";
  }

  if (typeof value === "string") {
    return JSON.stringify(value);
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "None";
  }

  if (typeof value === "boolean") {
    return value ? "True" : "False";
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }

    const items = value
      .map((item) => `${nextIndent}${toPythonLiteral(item, indent + 4)},`)
      .join("\n");

    return `[\n${items}\n${currentIndent}]`;
  }

  if (typeof value === "object") {
    const entries = Object.entries(value);

    if (entries.length === 0) {
      return "{}";
    }

    const items = entries
      .map(
        ([key, item]) =>
          `${nextIndent}${JSON.stringify(key)}: ${toPythonLiteral(item, indent + 4)},`,
      )
      .join("\n");

    return `{\n${items}\n${currentIndent}}`;
  }

  return "None";
}

function buildPythonThemeModuleSource(matplotlibTheme: unknown): string {
  const matplotlibThemeLiteral = toPythonLiteral(matplotlibTheme);

  return `from __future__ import annotations

from copy import deepcopy
from typing import Literal, TypedDict

ThemeVariant = Literal["light"]
ThemeFamily = Literal["nord"]
ThemeIntendedUse = Literal["paper-figure"]


class ThemeMeta(TypedDict):
    name: str
    variant: ThemeVariant
    family: ThemeFamily
    intendedUse: ThemeIntendedUse


class MatplotlibFigureTheme(TypedDict):
    facecolor: str
    edgecolor: str


class MatplotlibAxesTheme(TypedDict):
    facecolor: str
    edgecolor: str
    labelcolor: str
    titlecolor: str
    tickcolor: str
    spinesTop: bool
    spinesRight: bool


class MatplotlibGridTheme(TypedDict):
    color: str
    alpha: float
    linestyle: str
    linewidth: float


class MatplotlibTextTheme(TypedDict):
    primaryColor: str
    secondaryColor: str
    mutedColor: str
    inverseColor: str


class MatplotlibLegendTheme(TypedDict):
    facecolor: str
    edgecolor: str
    labelcolor: str
    titlecolor: str


class SeabornTheme(TypedDict):
    style: Literal["whitegrid"]
    context: Literal["paper"]
    palette: list[str]


class MatplotlibTheme(TypedDict):
    meta: ThemeMeta
    figure: MatplotlibFigureTheme
    axes: MatplotlibAxesTheme
    grid: MatplotlibGridTheme
    text: MatplotlibTextTheme
    legend: MatplotlibLegendTheme
    seriesColors: list[str]
    rcParams: dict[str, str | int | float | bool]
    seaborn: SeabornTheme


MATPLOTLIB_THEME: MatplotlibTheme = ${matplotlibThemeLiteral}


def get_matplotlib_theme() -> MatplotlibTheme:
    return deepcopy(MATPLOTLIB_THEME)


__all__ = [
    "MatplotlibTheme",
    "MATPLOTLIB_THEME",
    "get_matplotlib_theme",
]
`;
}

async function main(): Promise<void> {
  const inputPath = requireInputPath("./src/print-python-theme-module.ts <palette.json>", ".json");
  const palette = await loadPaletteFromJsonFile(inputPath);
  const theme = createTheme(palette, THEME_CONFIG);
  const matplotlibTheme = createMatplotlibTheme(theme, THEME_CONFIG);

  process.stdout.write(buildPythonThemeModuleSource(matplotlibTheme));
}

await main();
