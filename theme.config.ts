import type { ThemeConfig } from "./src/common";

export const THEME_CONFIG: ThemeConfig = {
  meta: {
    name: "nord-paper",
    variant: "light",
    family: "nord",
    intendedUse: "paper-figure",
  },
  semanticColorSources: {
    bgCanvas: "white-50",
    bgSurface: "slate-50",
    bgMuted: "slate-100",
    fgPrimary: "slate-900",
    fgSecondary: "slate-700",
    fgMuted: "slate-500",
    fgInverse: "white-50",
    borderSubtle: "mist-200",
    borderDefault: "slate-300",
    borderStrong: "slate-500",
    accentPrimary: "blue-700",
    accentSecondary: "cyan-700",
    accentTertiary: "mauve-600",
    success: "emerald-700",
    warning: "amber-700",
    danger: "red-700",
    info: "blue-600",
    series1: "blue-700",
    series2: "cyan-700",
    series3: "emerald-700",
    series4: "amber-700",
    series5: "red-700",
    series6: "violet-700",
    series7: "taupe-600",
    series8: "mauve-600",
  },
  matplotlib: {
    figure: {
      facecolor: "bgCanvas",
      edgecolor: "bgCanvas",
    },
    axes: {
      facecolor: "bgSurface",
      edgecolor: "borderDefault",
      labelcolor: "fgSecondary",
      titlecolor: "fgPrimary",
      tickcolor: "fgSecondary",
    },
    grid: {
      color: "borderSubtle",
    },
    text: {
      primaryColor: "fgPrimary",
      secondaryColor: "fgSecondary",
      mutedColor: "fgMuted",
      inverseColor: "fgInverse",
    },
    legend: {
      facecolor: "bgCanvas",
      edgecolor: "borderSubtle",
      labelcolor: "fgSecondary",
      titlecolor: "fgPrimary",
    },
    chart: {
      categorical: [
        "series1",
        "series2",
        "series3",
        "series4",
        "series5",
        "series6",
        "series7",
        "series8",
      ],
      sequential: [
        "bgMuted",
        "accentSecondary",
        "info",
        "accentPrimary",
        "fgPrimary",
      ],
      diverging: [
        "info",
        "accentSecondary",
        "bgSurface",
        "warning",
        "danger",
      ],
    },
  },
  drawio: {
    tokens: {
      nodeDefault: {
        fillColor: "bgSurface",
        strokeColor: "borderDefault",
        fontColor: "fgPrimary",
      },
      nodeAccent: {
        fillColor: "accentPrimary",
        strokeColor: "accentPrimary",
        fontColor: "fgInverse",
      },
      nodeMuted: {
        fillColor: "bgMuted",
        strokeColor: "borderSubtle",
        fontColor: "fgSecondary",
      },
      edgeDefault: {
        strokeColor: "borderStrong",
        fontColor: "fgSecondary",
      },
      edgeMuted: {
        strokeColor: "borderSubtle",
        fontColor: "fgMuted",
      },
      containerDefault: {
        fillColor: "bgCanvas",
        strokeColor: "borderSubtle",
        fontColor: "fgSecondary",
      },
      textDefault: {
        fontColor: "fgPrimary",
      },
    },
  },
};
