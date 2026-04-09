#!/usr/bin/env bun
import { parseTailwindCssToPalette, requireInputPath } from "../common";

async function main(): Promise<void> {
  const inputPath = requireInputPath("./src/print-palette.ts <tailwind.css>", ".css");
  const css = await Bun.file(inputPath).text();
  const palette = parseTailwindCssToPalette(css);

  process.stdout.write(`${JSON.stringify(palette, null, 2)}\n`);
}

await main();
