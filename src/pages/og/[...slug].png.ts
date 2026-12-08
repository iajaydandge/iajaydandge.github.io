// @see https://docs.astro.build/en/guides/endpoints/#static-file-endpoints
// @see https://github.com/vercel/satori
// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md

import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import satori from "satori";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import fs from "node:fs/promises";
import path from "node:path";

export const prerender = true;

const width = 1200;
const height = 630;

// Colors aligned with src/styles/global.css light theme tokens
const BG_COLOR = "#faf9f5";
const FG_COLOR = "#161616";
const MUTED_FG_COLOR = "rgba(22, 22, 22, 0.65)";
const FOOTER_FG_COLOR = "rgba(22, 22, 22, 0.48)";

let wasmInitialized = false;
let fontCache: { sans: Buffer; mono: Buffer } | null = null;

async function getWasm() {
  if (!wasmInitialized) {
    const wasmPath = path.resolve("./node_modules/@resvg/resvg-wasm/index_bg.wasm");
    const wasmBuffer = await fs.readFile(wasmPath);
    await initWasm(wasmBuffer);
    wasmInitialized = true;
  }
}

async function getFonts(): Promise<{ sans: Buffer; mono: Buffer }> {
  if (!fontCache) {
    const [sans, mono] = await Promise.all([
      fs.readFile(path.resolve("./node_modules/@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff")),
      fs.readFile(path.resolve("./node_modules/@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff")),
    ]);
    fontCache = { sans, mono };
  }
  return fontCache;
}

export async function getStaticPaths() {
  const posts = await getCollection("blog");
  const paths = posts.map((post) => ({
    params: { slug: post.id.replace(/\.mdx$/, "") },
    props: {
      title: post.data.title,
      subtitle: "Ajay Dandge",
    },
  }));

  paths.push({
    params: { slug: "home" },
    props: {
      title: "Ajay Dandge",
      subtitle: "Software & AI Engineer",
    },
  });

  return paths;
}

export async function GET(context: APIContext) {
  await getWasm();
  const fonts = await getFonts();
  const { title, subtitle } = context.props as { title: string; subtitle: string };
  const titleFontSize = title.length > 52 ? "48px" : "56px";

  const markup = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        width: `${width}px`,
        height: `${height}px`,
        padding: "76px 80px 64px 80px",
        backgroundColor: BG_COLOR,
      },
      children: [
        {
          type: "div",
          props: {
            style: { display: "flex", height: "12px" },
          },
        },
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "1020px",
            },
            children: [
              {
                type: "h2",
                props: {
                  style: {
                    margin: 0,
                    fontFamily: "Geist",
                    fontWeight: 500,
                    fontSize: titleFontSize,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",
                    color: FG_COLOR,
                  },
                  children: title,
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    fontFamily: "Geist",
                    fontWeight: 500,
                    fontSize: "24px",
                    lineHeight: 1.3,
                    color: MUTED_FG_COLOR,
                  },
                  children: subtitle,
                },
              },
            ],
          },
        },
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              alignItems: "center",
              fontFamily: "Geist Mono",
              fontWeight: 400,
              fontSize: "20px",
              letterSpacing: "0.01em",
              color: FOOTER_FG_COLOR,
            },
            children: "ajaydandge.dev",
          },
        },
      ],
    },
  };

  const svg = await satori(markup as any, {
    width,
    height,
    fonts: [
      {
        name: "Geist",
        data: fonts.sans,
        weight: 500,
        style: "normal",
      },
      {
        name: "Geist Mono",
        data: fonts.mono,
        weight: 400,
        style: "normal",
      },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
  });

  const pngBuffer = resvg.render().asPng();

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
