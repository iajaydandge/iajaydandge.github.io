// @see https://docs.astro.build/en/reference/configuration-reference/
// @see https://docs.astro.build/en/guides/deploy/cloudflare/
// @see https://docs.astro.build/en/guides/integrations-guide/mdx/
// @see https://docs.astro.build/en/guides/styling/#tailwind-css
// @see https://docs.astro.build/en/guides/markdown-content/#shiki-configuration

import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

function rehypeTableWrap() {
  return (tree) => {
    function iterate(node) {
      if (!node || !node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === "element" && child.tagName === "table") {
          node.children[i] = {
            type: "element",
            tagName: "div",
            properties: { className: ["overflow-x-auto", "my-6"] },
            children: [child],
          };
        } else {
          iterate(child);
        }
      }
    }
    iterate(tree);
  };
}

const site = process.env.SITE_URL || "https://ajaydandge.dev";

export default defineConfig({
  site,
  output: "static",
  integrations: [mdx()],
  markdown: {
    rehypePlugins: [rehypeTableWrap],
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
