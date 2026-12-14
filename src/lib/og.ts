import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import satori, { type SatoriOptions } from "satori";
import sharp from "sharp";
import { OG_HEIGHT, OG_WIDTH } from "./og-size";

// Social share images, drawn at build time. Colors match the tokens in global.css.
export const ogColors = {
  midnight: "#0e1017",
  ivory: "#f2f0eb",
  muted: "#9c9b9a",
  lavender: "#b5a4fa",
};

interface Node {
  type: string;
  props: { style?: object; children?: unknown; [name: string]: unknown };
}

/** A small stand-in for JSX. Satori needs `display: flex` on every box, so it is the default. */
export const box = (style: object, ...children: (Node | string)[]): Node => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children: children.length === 1 ? children[0] : children },
});

export const image = (src: string, width: number, height: number, style: object): Node => ({
  type: "img",
  props: { src, width, height, style },
});

// Satori reads static WOFF files, not the variable WOFF2 files the site uses.
const require = createRequire(`${process.cwd()}/package.json`);
const font = async (name: string, file: string, weight: 400 | 600) => ({
  name,
  data: await readFile(require.resolve(file)),
  weight,
  style: "normal" as const,
});
const fonts = Promise.all([
  font("Space Grotesk", "@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff", 400),
  font("Space Grotesk", "@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff", 600),
  font("JetBrains Mono", "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff", 400),
]);

/** Puts the content on the midnight background and returns a PNG response. */
export async function ogResponse(...children: Node[]): Promise<Response> {
  const frame = box(
    {
      width: "100%",
      height: "100%",
      boxSizing: "border-box",
      padding: 72,
      color: ogColors.ivory,
      backgroundColor: ogColors.midnight,
      fontFamily: "Space Grotesk",
    },
    ...children,
  );
  const options: SatoriOptions = { width: OG_WIDTH, height: OG_HEIGHT, fonts: await fonts };
  const svg = await satori(frame as Parameters<typeof satori>[0], options);
  const png = await sharp(Buffer.from(svg)).png({ palette: false }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}

/** The "gp." wordmark. */
export const wordmark = (size: number) =>
  box(
    { fontSize: size, fontWeight: 600, letterSpacing: "-0.02em" },
    box({}, "gp"),
    box({ color: ogColors.lavender }, "."),
  );
