/**
 * Plain Markdown representation of the Books page.
 *
 * @see https://docs.astro.build/en/guides/endpoints/#static-file-endpoints
 */
import type { APIRoute } from "astro";
import { books } from "@/data/library";

export const prerender = true;

export const GET: APIRoute = () => {
  const lines = [
    `# Books`,
    ``,
    `Books and manga volumes I've read.`,
    ``,
    ...books.map(
      (item, index) => `${index + 1}. [${item.title}](${item.url}) — ${item.author}`
    ),
    ``,
    `---`,
    ``,
    `Navigation: [Library](/library.md) · [Animes](/animes.md) · [Books](/books.md) · [Home](/index.md)`,
  ].join("\n");

  return new Response(lines, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
