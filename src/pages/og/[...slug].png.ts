// @see https://docs.astro.build/en/guides/endpoints/#static-file-endpoints
// @see https://github.com/vercel/satori
// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md

import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import satori from "satori";
import { initWasm, Resvg } from "@resvg/resvg-wasm";
import sharp from "sharp";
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
let fontCache: {
  sans: Buffer;
  mono: Buffer;
  grotesk700: Buffer;
  grotesk400: Buffer;
} | null = null;

async function getWasm() {
  if (!wasmInitialized) {
    const wasmPath = path.resolve("./node_modules/@resvg/resvg-wasm/index_bg.wasm");
    const wasmBuffer = await fs.readFile(wasmPath);
    await initWasm(wasmBuffer);
    wasmInitialized = true;
  }
}

async function getFonts() {
  if (!fontCache) {
    const [sans, mono, grotesk700, grotesk400] = await Promise.all([
      fs.readFile(path.resolve("./node_modules/@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff")),
      fs.readFile(path.resolve("./node_modules/@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff")),
      fs.readFile(path.resolve("./node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff")),
      fs.readFile(path.resolve("./node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff")),
    ]);
    fontCache = { sans, mono, grotesk700, grotesk400 };
  }
  return fontCache;
}

interface ShowcaseOgProps {
  variant: "showcase";
  title: string;
  description: string;
  coverPaths: string[];
}

interface EditorialOgProps {
  variant: "editorial";
  title: string;
  subtitle: string;
}

type OgProps = ShowcaseOgProps | EditorialOgProps;

async function loadCoverDataUrl(relPath: string): Promise<string> {
  const png = await sharp(path.resolve("./public", relPath))
    .resize({ width: 320, height: 480, fit: "cover" })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

async function renderShowcaseOg(props: ShowcaseOgProps) {
  const fonts = await getFonts();
  const covers = await Promise.all(props.coverPaths.map(loadCoverDataUrl));

  const bgSvg =
    `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">` +
    `<defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">` +
    `<circle cx="12" cy="12" r="1.5" fill="#ff3d6b"/>` +
    `</pattern></defs>` +
    `<rect width="1200" height="630" fill="#f7f0e8"/>` +
    `<rect width="1200" height="630" fill="url(#dots)"/>` +
    `<circle cx="48" cy="72" r="16" fill="#ff3d6b" fill-opacity="0.22"/>` +
    `<rect x="1124" y="64" width="20" height="20" transform="rotate(14 1134 74)" fill="#ffd600" fill-opacity="0.30"/>` +
    `<polygon points="44,440 24,454 42,468" fill="#ff3d6b" fill-opacity="0.22"/>` +
    `<circle cx="1156" cy="316" r="10" fill="#ffd600" fill-opacity="0.30"/>` +
    `<polygon points="1164,536 1136,550 1160,566" fill="#7b2fbe" fill-opacity="0.25"/>` +
    `<rect x="52" y="556" width="16" height="16" transform="rotate(-12 60 564)" fill="#00b4d8" fill-opacity="0.25"/>` +
    `</svg>`;
  const bgDataUrl = `data:image/svg+xml;base64,${Buffer.from(bgSvg).toString("base64")}`;

  const markup = {
    type: "div",
    props: {
      style: {
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: "#f7f0e8",
        fontFamily: "Space Grotesk",
      },
      children: [
        {
          type: "img",
          props: {
            src: bgDataUrl,
            width,
            height,
            style: { position: "absolute", top: 0, left: 0, width: `${width}px`, height: `${height}px` },
          },
        },
        {
          type: "div",
          props: {
            style: {
              position: "relative",
              display: "flex",
              width: "1050px",
              height: "410px",
            },
            children: [
              {
                type: "div",
                props: {
                  style: {
                    position: "absolute",
                    top: "12px",
                    left: "12px",
                    width: "1050px",
                    height: "410px",
                    backgroundColor: "#00b4d8",
                  },
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    position: "relative",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "1050px",
                    height: "410px",
                    padding: "44px 48px",
                    backgroundColor: "#ffffff",
                    border: "3px solid #111111",
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          width: "390px",
                        },
                        children: [
                          {
                            type: "div",
                            props: {
                              style: {
                                fontFamily: "Space Grotesk",
                                fontWeight: 700,
                                fontSize: "84px",
                                lineHeight: 0.95,
                                letterSpacing: "-0.03em",
                                color: "#111111",
                              },
                              children: props.title,
                            },
                          },
                          {
                            type: "div",
                            props: {
                              style: {
                                fontFamily: "Space Grotesk",
                                fontWeight: 400,
                                fontSize: "23px",
                                lineHeight: 1.4,
                                color: "#222222",
                                marginTop: "18px",
                              },
                              children: props.description,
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
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "18px",
                        },
                        children: covers.map((src) => ({
                          type: "div",
                          props: {
                            style: {
                              position: "relative",
                              display: "flex",
                              width: "164px",
                              height: "246px",
                            },
                            children: [
                              {
                                type: "div",
                                props: {
                                  style: {
                                    position: "absolute",
                                    top: "6px",
                                    left: "6px",
                                    width: "164px",
                                    height: "246px",
                                    backgroundColor: "#00b4d8",
                                  },
                                },
                              },
                              {
                                type: "div",
                                props: {
                                  style: {
                                    position: "relative",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    width: "164px",
                                    height: "246px",
                                    border: "2px solid #111111",
                                    backgroundColor: "#111111",
                                  },
                                  children: [
                                    {
                                      type: "img",
                                      props: {
                                        src,
                                        width: 160,
                                        height: 242,
                                        style: { width: "160px", height: "242px", objectFit: "cover" },
                                      },
                                    },
                                  ],
                                },
                              },
                            ],
                          },
                        })),
                      },
                    },
                  ],
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    position: "absolute",
                    top: "-12px",
                    right: "-12px",
                    width: "26px",
                    height: "26px",
                    backgroundColor: "#ffd600",
                    border: "3px solid #111111",
                  },
                },
              },
            ],
          },
        },
      ],
    },
  };

  return satori(markup as any, {
    width,
    height,
    fonts: [
      { name: "Space Grotesk", data: fonts.grotesk700, weight: 700, style: "normal" },
      { name: "Space Grotesk", data: fonts.grotesk400, weight: 400, style: "normal" },
    ],
  });
}

export async function getStaticPaths() {
  const posts = await getCollection("blog");
  const paths: Array<{ params: { slug: string }; props: OgProps }> = posts.map((post) => ({
    params: { slug: post.id.replace(/\.mdx$/, "") },
    props: {
      variant: "editorial",
      title: post.data.title,
      subtitle: "Ajay Dandge",
    },
  }));

  paths.push(
    {
      params: { slug: "home" },
      props: {
        variant: "editorial",
        title: "Ajay Dandge",
        subtitle: "Software & AI Engineer",
      },
    },
    {
      params: { slug: "animes" },
      props: {
        variant: "showcase",
        title: "Animes.",
        description: "Anime I've watched.",
        coverPaths: [
          "images/library/animes/naruto.webp",
          "images/library/animes/attack-on-titan.webp",
          "images/library/animes/your-name.webp",
        ],
      },
    },
    {
      params: { slug: "books" },
      props: {
        variant: "showcase",
        title: "Books.",
        description: "Books I've read.",
        coverPaths: [
          "images/library/books/harry-potter-and-the-philosophers-stone.webp",
          "images/library/books/the-alchemist.webp",
          "images/library/books/kagurabachi-vol-1.webp",
        ],
      },
    }
  );

  return paths;
}

export async function GET(context: APIContext) {
  await getWasm();
  const props = context.props as OgProps;

  if (props.variant === "showcase") {
    const svg = await renderShowcaseOg(props);
    const resvg = new Resvg(svg, { fitTo: { mode: "width", value: width } });
    const pngBuffer = resvg.render().asPng();
    return new Response(new Uint8Array(pngBuffer), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const fonts = await getFonts();
  const { title, subtitle } = props;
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
