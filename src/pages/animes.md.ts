/**
 * Plain Markdown representation of the Animes page.
 *
 * @see https://docs.astro.build/en/guides/endpoints/#static-file-endpoints
 */
import type { APIRoute } from "astro";
import { anime } from "@/data/library";

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = [
    `# Animes`,
    ``,
    `Anime series and animated films I've watched.`,
    ``,
    ...anime.map((item, index) => `${index + 1}. [${item.title}](${item.url})`),
    ``,
    `---`,
    ``,
    `Navigation: [Library](/library.md) · [Animes](/animes.md) · [Books](/books.md) · [Home](/index.md)`,
  ].join("\n");

  return new Response(lines, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
