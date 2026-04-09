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

export type Palette = Record<string, Record<string, PaletteEntry>>;

export type Oklch = {
  l: number;
  c: number;
  h: number;
};
