// @see https://developers.google.com/identity/protocols/oauth2/service-account
// @see https://developers.google.com/webmaster-tools/v1
// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md

import { parseArgs } from "node:util";
import { getAccessToken, googleFetch, mapConcurrent, resolveDateRange } from "./google-auth";

const DEFAULT_SITE = "sc-domain:ajaydandge.dev";
const DEFAULT_SITEMAP_URL = "https://ajaydandge.dev/sitemap.xml";
const WEBMASTERS_BASE = "https://www.googleapis.com/webmasters/v3";
const INSPECT_URL = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const READONLY_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const WRITE_SCOPE = "https://www.googleapis.com/auth/webmasters";

interface CliOptions {
  command: string;
  target?: string;
  keyPath: string;
  site: string;
  sitemapUrl: string;
  days: number;
  start?: string;
  end?: string;
  limit: number;
  dimensions: string[];
  pageFilter?: string;
  queryFilter?: string;
  json: boolean;
}

const COMMAND_DOCS: Record<string, string> = {
  sites: `gsc.ts sites — List verified Search Console properties accessible to this service account.

Example:
  bun scripts/gsc.ts sites --key "C:\\path\\to\\key.json" --json`,

  sitemaps: `gsc.ts sitemaps — List sitemaps registered on --site with last download time and counts.

Options:
  -s, --site <url>      Property ID (default: ${DEFAULT_SITE}, or URL-prefix like https://ajaydandge.dev/)

Example:
  bun scripts/gsc.ts sitemaps -k "C:\\path\\to\\key.json" --json`,

  "submit-sitemap": `gsc.ts submit-sitemap — Submit/refresh a sitemap in Search Console (uses full write scope).

Options:
  -s, --site <url>         Property ID (default: ${DEFAULT_SITE})
      --sitemap-url <url>  Sitemap URL to submit (default: ${DEFAULT_SITEMAP_URL})

Example:
  bun scripts/gsc.ts submit-sitemap -k "C:\\path\\to\\key.json"`,

  inspect: `gsc.ts inspect <url> — Query URL Inspection API for live indexing verdict, coverage state, and canonicals.

Output fields:
  verdict          PASS (indexed), NEUTRAL (excluded), FAIL (error)
  coverageState    Exact Search Console reason (e.g., "Submitted and indexed", "Crawled - currently not indexed")
  googleCanonical  Canonical URL selected by Google vs userCanonical
  lastCrawlTime    Timestamp of last Googlebot fetch

Example:
  bun scripts/gsc.ts inspect "https://ajaydandge.dev/" -k "C:\\path\\to\\key.json" --json`,

  audit: `gsc.ts audit — Fetch --sitemap-url and run URL Inspection on every listed URL in parallel.
Summarizes indexed vs notIndexed vs canonicalMismatches in one run.

Options:
  --sitemap-url <url>   Sitemap to audit (default: ${DEFAULT_SITEMAP_URL})
  -s, --site <url>      Property ID (default: ${DEFAULT_SITE})
  --json                Machine-readable summary + per-URL breakdown

Example:
  bun scripts/gsc.ts audit -k "C:\\path\\to\\key.json" --json`,

  query: `gsc.ts query — Query Search Analytics performance (clicks, impressions, CTR, average position).

Options:
  -d, --days <n>        Lookback window in days (default: 28)
      --start <date>    Explicit start date YYYY-MM-DD (overrides --days)
      --end <date>      Explicit end date YYYY-MM-DD (default: today)
      --dim <list>      Comma-separated dimensions: query,page,country,device,date (default: query,page)
      --page <text>     Filter rows where page contains <text>
      --query <text>    Filter rows where search query contains <text>
  -l, --limit <n>       Max rows (default: 25, max: 25000)

Example:
  bun scripts/gsc.ts query -k "C:\\path\\to\\key.json" --days 14 --dim page --json`,
};

function printHelp(command?: string): void {
  if (command && COMMAND_DOCS[command]) {
    console.log(COMMAND_DOCS[command]);
    return;
  }

  console.log(`Google Search Console CLI (self-contained, requires explicit --key path; no env fallback)

Setup prerequisites:
  1. Enable "Google Search Console API" in Google Cloud Console.
  2. Grant the service account email access in Search Console -> Settings -> Users and permissions.
     (Restricted is enough for all read commands; Full is required only for submit-sitemap.)

Usage:
  bun scripts/gsc.ts <command> --key <path-to-key.json> [options]
  bun scripts/gsc.ts <command> --help

Commands:
  sites                 List properties and permission levels accessible to this key
  sitemaps              List submitted sitemaps and indexed counts
  submit-sitemap        Submit or refresh sitemap.xml in Search Console
  inspect <url>         Inspect indexing status, canonicals, and last crawl for one URL
  audit                 Batch-inspect all URLs in live sitemap.xml and group issues
  query                 Query clicks, impressions, CTR, and position

Global options:
  -k, --key <path>      Path to Google Service Account JSON key (required; never read from env)
  -s, --site <url>      Search Console property ID (default: ${DEFAULT_SITE})
      --json            Print structured JSON to stdout (recommended for agents)
  -h, --help            Show general help or '<command> --help' for command details`);
}

function parseCli(): { opts: CliOptions; wantsJsonError: boolean } {
  const rawArgs = process.argv.slice(2);
  const wantsJsonError = rawArgs.includes("--json");

  const { values, positionals } = parseArgs({
    args: rawArgs,
    allowPositionals: true,
    options: {
      key: { type: "string", short: "k" },
      site: { type: "string", short: "s", default: DEFAULT_SITE },
      "sitemap-url": { type: "string", default: DEFAULT_SITEMAP_URL },
      days: { type: "string", short: "d", default: "28" },
      start: { type: "string" },
      end: { type: "string" },
      limit: { type: "string", short: "l", default: "25" },
      dim: { type: "string", default: "query,page" },
      page: { type: "string" },
      query: { type: "string" },
      json: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });

  const [command, target] = positionals;

  if (values.help || !command) {
    printHelp(command);
    process.exit(0);
  }

  if (!values.key) {
    throw new Error(
      "Missing required --key <path-to-key.json> argument. Run 'bun scripts/gsc.ts --help' for setup details."
    );
  }

  return {
    wantsJsonError,
    opts: {
      command,
      target,
      keyPath: values.key,
      site: values.site || DEFAULT_SITE,
      sitemapUrl: values["sitemap-url"] || DEFAULT_SITEMAP_URL,
      days: Number.parseInt(values.days || "28", 10),
      start: values.start,
      end: values.end,
      limit: Number.parseInt(values.limit || "25", 10),
      dimensions: (values.dim || "query,page").split(",").map((s) => s.trim()).filter(Boolean),
      pageFilter: values.page,
      queryFilter: values.query,
      json: Boolean(values.json),
    },
  };
}

async function listSites(token: string, rawJson: boolean): Promise<void> {
  const data = await googleFetch<{ siteEntry?: Array<{ siteUrl: string; permissionLevel: string }> }>(
    `${WEBMASTERS_BASE}/sites`,
    token
  );

  if (rawJson) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  const sites = data.siteEntry || [];
  if (sites.length === 0) {
    console.log("No properties found. Add the service account email in Search Console -> Settings -> Users.");
    return;
  }

  for (const site of sites) {
    console.log(`${site.siteUrl} (${site.permissionLevel})`);
  }
}

async function listSitemaps(token: string, site: string, rawJson: boolean): Promise<void> {
  const encodedSite = encodeURIComponent(site);
  const data = await googleFetch<{
    sitemap?: Array<{
      path: string;
      lastDownloaded?: string;
      warnings?: string;
      errors?: string;
      contents?: Array<{ type: string; submitted?: string; indexed?: string }>;
    }>;
  }>(`${WEBMASTERS_BASE}/sites/${encodedSite}/sitemaps`, token);

  if (rawJson) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  for (const item of data.sitemap || []) {
    console.log(`\n${item.path}`);
    console.log(`  lastDownloaded: ${item.lastDownloaded || "never"}`);
    console.log(`  errors: ${item.errors || "0"}, warnings: ${item.warnings || "0"}`);
    for (const c of item.contents || []) {
      console.log(`  ${c.type}: submitted=${c.submitted || "0"}, indexed=${c.indexed || "0"}`);
    }
  }
}

async function submitSitemap(token: string, opts: CliOptions): Promise<void> {
  const encodedSite = encodeURIComponent(opts.site);
  const encodedFeed = encodeURIComponent(opts.sitemapUrl);
  await googleFetch(`${WEBMASTERS_BASE}/sites/${encodedSite}/sitemaps/${encodedFeed}`, token, {
    method: "PUT",
  });

  if (opts.json) {
    console.log(JSON.stringify({ submitted: true, site: opts.site, sitemapUrl: opts.sitemapUrl }, null, 2));
    return;
  }
  console.log(`Submitted ${opts.sitemapUrl} for ${opts.site}`);
}

interface IndexStatusResult {
  verdict?: string;
  coverageState?: string;
  lastCrawlTime?: string;
  googleCanonical?: string;
  userCanonical?: string;
  pageFetchState?: string;
  indexingState?: string;
  robotsTxtState?: string;
}

interface InspectResponse {
  inspectionResult?: {
    indexStatusResult?: IndexStatusResult;
  };
}

async function inspectSingleUrl(token: string, site: string, inspectionUrl: string): Promise<IndexStatusResult> {
  const data = await googleFetch<InspectResponse>(INSPECT_URL, token, {
    method: "POST",
    body: JSON.stringify({
      inspectionUrl,
      siteUrl: site,
      languageCode: "en-US",
    }),
  });
  return data.inspectionResult?.indexStatusResult || {};
}

async function inspectOne(opts: CliOptions, token: string): Promise<void> {
  if (!opts.target) {
    throw new Error("Missing <url>. Example: bun scripts/gsc.ts inspect https://ajaydandge.dev/ -k key.json");
  }
  const status = await inspectSingleUrl(token, opts.site, opts.target);
  console.log(JSON.stringify({ url: opts.target, ...status }, null, 2));
}

async function fetchSitemapUrls(sitemapUrl: string): Promise<string[]> {
  const res = await fetch(sitemapUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap (${res.status}): ${sitemapUrl}`);
  }
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function runAudit(opts: CliOptions, token: string): Promise<void> {
  const urls = await fetchSitemapUrls(opts.sitemapUrl);
  const inspected = await mapConcurrent(urls, 4, async (url) => {
    try {
      const status = await inspectSingleUrl(token, opts.site, url);
      return { url, status, error: null as string | null };
    } catch (err) {
      return { url, status: null as IndexStatusResult | null, error: (err as Error).message };
    }
  });

  const indexed: Array<{ url: string; lastCrawlTime?: string; coverageState?: string }> = [];
  const notIndexed: Array<{ url: string; verdict?: string; coverageState?: string; pageFetchState?: string }> = [];
  const canonicalMismatches: Array<{ url: string; userCanonical?: string; googleCanonical?: string }> = [];
  const errors: Array<{ url: string; error: string }> = [];

  for (const item of inspected) {
    if (item.error || !item.status) {
      errors.push({ url: item.url, error: item.error || "Unknown error" });
      continue;
    }

    const { verdict, coverageState, lastCrawlTime, pageFetchState, userCanonical, googleCanonical } = item.status;
    if (verdict === "PASS") {
      indexed.push({ url: item.url, lastCrawlTime, coverageState });
    } else {
      notIndexed.push({ url: item.url, verdict, coverageState, pageFetchState });
    }

    if (userCanonical && googleCanonical && userCanonical !== googleCanonical) {
      canonicalMismatches.push({ url: item.url, userCanonical, googleCanonical });
    }
  }

  const summary = {
    site: opts.site,
    sitemapUrl: opts.sitemapUrl,
    totalUrls: urls.length,
    counts: {
      indexed: indexed.length,
      notIndexed: notIndexed.length,
      canonicalMismatches: canonicalMismatches.length,
      errors: errors.length,
    },
    notIndexed,
    canonicalMismatches,
    errors,
    indexed,
  };

  if (opts.json) {
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  console.log(
    `Audit (${urls.length} URLs): indexed=${indexed.length}, notIndexed=${notIndexed.length}, canonicalMismatches=${canonicalMismatches.length}, errors=${errors.length}`
  );
  if (notIndexed.length > 0) {
    console.log("\nNot Indexed:");
    for (const item of notIndexed) {
      console.log(`  [${item.verdict || "UNKNOWN"}] ${item.url} — ${item.coverageState || "Unknown"}`);
    }
  }
  if (canonicalMismatches.length > 0) {
    console.log("\nCanonical Mismatches:");
    for (const item of canonicalMismatches) {
      console.log(`  ${item.url}: declared=${item.userCanonical} vs google=${item.googleCanonical}`);
    }
  }
}

async function queryAnalytics(opts: CliOptions, token: string): Promise<void> {
  const { startDate, endDate } = resolveDateRange({ start: opts.start, end: opts.end, days: opts.days });
  const encodedSite = encodeURIComponent(opts.site);

  const filters: Array<{ dimension: string; operator: string; expression: string }> = [];
  if (opts.pageFilter) {
    filters.push({ dimension: "page", operator: "contains", expression: opts.pageFilter });
  }
  if (opts.queryFilter) {
    filters.push({ dimension: "query", operator: "contains", expression: opts.queryFilter });
  }

  const body: Record<string, unknown> = {
    startDate,
    endDate,
    dimensions: opts.dimensions,
    rowLimit: opts.limit,
  };
  if (filters.length > 0) {
    body.dimensionFilterGroups = [{ groupType: "and", filters }];
  }

  const data = await googleFetch<{
    rows?: Array<{
      keys: string[];
      clicks: number;
      impressions: number;
      ctr: number;
      position: number;
    }>;
  }>(`${WEBMASTERS_BASE}/sites/${encodedSite}/searchAnalytics/query`, token, {
    method: "POST",
    body: JSON.stringify(body),
  });

  const rows = (data.rows || []).map((row) => ({
    keys: row.keys,
    clicks: row.clicks,
    impressions: row.impressions,
    ctrPct: Number((row.ctr * 100).toFixed(2)),
    position: Number(row.position.toFixed(1)),
  }));

  if (opts.json) {
    console.log(JSON.stringify({ site: opts.site, startDate, endDate, dimensions: opts.dimensions, rows }, null, 2));
    return;
  }

  if (rows.length === 0) {
    console.log(`No search analytics rows for ${startDate} to ${endDate}.`);
    return;
  }

  console.log(`Search Analytics (${startDate} to ${endDate}):\n`);
  for (const row of rows) {
    console.log(
      `${row.keys.join(" | ")}\n  clicks=${row.clicks}, impressions=${row.impressions}, ctr=${row.ctrPct}%, pos=${row.position}`
    );
  }
}

async function main(): Promise<void> {
  const { opts } = parseCli();
  const scope = opts.command === "submit-sitemap" ? WRITE_SCOPE : READONLY_SCOPE;
  const token = await getAccessToken(opts.keyPath, scope);

  switch (opts.command) {
    case "sites":
      await listSites(token, opts.json);
      break;
    case "sitemaps":
      await listSitemaps(token, opts.site, opts.json);
      break;
    case "submit-sitemap":
      await submitSitemap(token, opts);
      break;
    case "inspect":
      await inspectOne(opts, token);
      break;
    case "audit":
      await runAudit(opts, token);
      break;
    case "query":
      await queryAnalytics(opts, token);
      break;
    default:
      throw new Error(`Unknown command '${opts.command}'. Run 'bun scripts/gsc.ts --help' for valid commands.`);
  }
}

main().catch((err: Error) => {
  const wantsJson = process.argv.includes("--json");
  if (wantsJson) {
    console.error(JSON.stringify({ error: err.message }));
  } else {
    console.error(`Error: ${err.message}`);
  }
  process.exit(1);
});
