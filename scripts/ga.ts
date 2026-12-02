// @see https://developers.google.com/analytics/devguides/reporting/data/v1
// @see https://developers.google.com/analytics/devguides/config/admin/v1
// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md

import { parseArgs } from "node:util";
import { getAccessToken, googleFetch, resolveDateRange } from "./google-auth";

const ADMIN_BASE = "https://analyticsadmin.googleapis.com/v1beta";
const DATA_BASE = "https://analyticsdata.googleapis.com/v1beta";
const READONLY_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";

interface CliOptions {
  command: string;
  keyPath: string;
  propertyId?: string;
  days: number;
  start?: string;
  end?: string;
  limit: number;
  dimensions: string[];
  metrics: string[];
  pagePrefix?: string;
  orderBy?: string;
  json: boolean;
}

interface AccountSummariesResponse {
  accountSummaries?: Array<{
    displayName: string;
    propertySummaries?: Array<{
      property: string;
      displayName: string;
    }>;
  }>;
}

interface ReportResponse {
  rows?: Array<{
    dimensionValues?: Array<{ value: string }>;
    metricValues?: Array<{ value: string }>;
  }>;
}

const COMMAND_DOCS: Record<string, string> = {
  properties: `ga.ts properties — List GA4 accounts and numeric Property IDs visible to this key.
Requires "Google Analytics Admin API" enabled in Google Cloud Console.

Example:
  bun scripts/ga.ts properties --key "C:\\path\\to\\key.json" --json`,

  summary: `ga.ts summary — One-shot site snapshot: totals + top pages + top referrers + top countries.

Options:
  -p, --property <id>   Numeric GA4 property ID (auto-detected if only 1 property exists)
  -d, --days <n>        Lookback window in days (default: 28)
      --start <date>    Explicit start date YYYY-MM-DD
      --end <date>      Explicit end date YYYY-MM-DD

Example:
  bun scripts/ga.ts summary -k "C:\\path\\to\\key.json" --days 7 --json`,

  report: `ga.ts report — Run a custom GA4 Data API historical report sorted descending by metric.

Options:
  -p, --property <id>   Numeric GA4 property ID (auto-detected if only 1 exists)
  -d, --days <n>        Lookback window in days (default: 28)
      --start <date>    Explicit start date YYYY-MM-DD (overrides --days)
      --end <date>      Explicit end date YYYY-MM-DD (default: today)
      --dim <list>      Comma-separated dimensions (default: pagePath)
      --metrics <list>  Comma-separated metrics (default: activeUsers,screenPageViews)
      --page <prefix>   Filter pagePath starting with <prefix> (e.g., /blog/)
      --order-by <m>    Metric to sort descending (default: first metric)
  -l, --limit <n>       Max rows (default: 25)

Example:
  bun scripts/ga.ts report -k "C:\\path\\to\\key.json" --page /blog/ --days 30 --json`,

  realtime: `ga.ts realtime — Query live visitors and screens/pages over the last 30 minutes.

Options:
  -p, --property <id>   Numeric GA4 property ID (auto-detected if only 1 exists)
      --dim <list>      Comma-separated dimensions (default: unifiedScreenName)
      --metrics <list>  Comma-separated metrics (default: activeUsers)

Example:
  bun scripts/ga.ts realtime -k "C:\\path\\to\\key.json" --json`,
};

function printHelp(command?: string): void {
  if (command && COMMAND_DOCS[command]) {
    console.log(COMMAND_DOCS[command]);
    return;
  }

  console.log(`Google Analytics 4 CLI (self-contained, requires explicit --key path; no env fallback)

Setup prerequisites:
  1. Enable "Google Analytics Data API" and "Google Analytics Admin API" in Google Cloud Console.
  2. Grant the service account email "Viewer" access in GA4 -> Admin -> Property Access Management.
  3. Note: Data API uses the numeric Property ID (e.g. 123456789), not the G-XXXXXXXX measurement ID.
     Run 'properties' to discover your numeric ID automatically.

Usage:
  bun scripts/ga.ts <command> --key <path-to-key.json> [options]
  bun scripts/ga.ts <command> --help

Commands:
  properties            List GA4 properties and numeric IDs accessible to this key
  summary               Totals, top pages, top sources, and top countries in one call
  report                Custom historical report (runReport)
  realtime              Live activity in the last 30 minutes (runRealtimeReport)

Global options:
  -k, --key <path>      Path to Google Service Account JSON key (required; never read from env)
  -p, --property <id>   Numeric GA4 property ID (auto-detected if only 1 property exists)
      --json            Print structured JSON to stdout (recommended for agents)
  -h, --help            Show general help or '<command> --help' for command details`);
}

function parseCli(): CliOptions {
  const rawArgs = process.argv.slice(2);
  const { values, positionals } = parseArgs({
    args: rawArgs,
    allowPositionals: true,
    options: {
      key: { type: "string", short: "k" },
      property: { type: "string", short: "p" },
      days: { type: "string", short: "d", default: "28" },
      start: { type: "string" },
      end: { type: "string" },
      limit: { type: "string", short: "l", default: "25" },
      dim: { type: "string" },
      metrics: { type: "string" },
      page: { type: "string" },
      "order-by": { type: "string" },
      json: { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
  });

  const [command] = positionals;
  if (values.help || !command) {
    printHelp(command);
    process.exit(0);
  }

  if (!values.key) {
    throw new Error(
      "Missing required --key <path-to-key.json> argument. Run 'bun scripts/ga.ts --help' for setup details."
    );
  }

  const defaultDims = command === "realtime" ? "unifiedScreenName" : "pagePath";
  const defaultMetrics = command === "realtime" ? "activeUsers" : "activeUsers,screenPageViews";

  return {
    command,
    keyPath: values.key,
    propertyId: values.property?.replace(/^properties\//, ""),
    days: Number.parseInt(values.days || "28", 10),
    start: values.start,
    end: values.end,
    limit: Number.parseInt(values.limit || "25", 10),
    dimensions: (values.dim || defaultDims).split(",").map((s) => s.trim()).filter(Boolean),
    metrics: (values.metrics || defaultMetrics).split(",").map((s) => s.trim()).filter(Boolean),
    pagePrefix: values.page,
    orderBy: values["order-by"],
    json: Boolean(values.json),
  };
}

async function fetchProperties(token: string): Promise<Array<{ id: string; name: string; account: string }>> {
  const data = await googleFetch<AccountSummariesResponse>(`${ADMIN_BASE}/accountSummaries`, token);
  const items: Array<{ id: string; name: string; account: string }> = [];

  for (const acc of data.accountSummaries || []) {
    for (const prop of acc.propertySummaries || []) {
      items.push({
        id: prop.property.replace(/^properties\//, ""),
        name: prop.displayName,
        account: acc.displayName,
      });
    }
  }
  return items;
}

async function resolvePropertyId(opts: CliOptions, token: string): Promise<string> {
  if (opts.propertyId) {
    return opts.propertyId;
  }

  const props = await fetchProperties(token);
  if (props.length === 1) {
    return props[0].id;
  }
  if (props.length === 0) {
    throw new Error(
      "No GA4 properties found. Grant the service account Viewer role in GA4 -> Admin -> Property Access Management, or pass --property <numeric-id>."
    );
  }

  const list = props.map((p) => `  ${p.id} (${p.name})`).join("\n");
  throw new Error(`Multiple GA4 properties found; pass --property <id>:\n${list}`);
}

async function listProperties(token: string, rawJson: boolean): Promise<void> {
  const props = await fetchProperties(token);
  if (rawJson) {
    console.log(JSON.stringify(props, null, 2));
    return;
  }
  if (props.length === 0) {
    console.log("No GA4 properties found. Ensure Analytics Admin API is enabled and Viewer role is granted.");
    return;
  }
  for (const p of props) {
    console.log(`${p.id} — ${p.name} (${p.account})`);
  }
}

function normalizeRows(
  data: ReportResponse,
  dimensions: string[],
  metrics: string[]
): Array<Record<string, string | number>> {
  return (data.rows || []).map((row) => {
    const entry: Record<string, string | number> = {};
    dimensions.forEach((dim, idx) => {
      entry[dim] = row.dimensionValues?.[idx]?.value || "";
    });
    metrics.forEach((metric, idx) => {
      const raw = row.metricValues?.[idx]?.value || "0";
      const parsed = Number(raw);
      entry[metric] = Number.isNaN(parsed) ? raw : parsed;
    });
    return entry;
  });
}

async function executeReport(
  token: string,
  propertyId: string,
  params: {
    startDate?: string;
    endDate?: string;
    dimensions: string[];
    metrics: string[];
    limit: number;
    pagePrefix?: string;
    orderBy?: string;
    realtime?: boolean;
  }
): Promise<Array<Record<string, string | number>>> {
  const method = params.realtime ? "runRealtimeReport" : "runReport";
  const sortMetric = params.orderBy || params.metrics[0];

  const body: Record<string, unknown> = {
    dimensions: params.dimensions.map((name) => ({ name })),
    metrics: params.metrics.map((name) => ({ name })),
    limit: params.limit,
    orderBys: sortMetric ? [{ metric: { metricName: sortMetric }, desc: true }] : undefined,
  };

  if (!params.realtime && params.startDate && params.endDate) {
    body.dateRanges = [{ startDate: params.startDate, endDate: params.endDate }];
  }

  if (params.pagePrefix) {
    body.dimensionFilter = {
      filter: {
        fieldName: "pagePath",
        stringFilter: {
          matchType: "BEGINS_WITH",
          value: params.pagePrefix,
          caseSensitive: false,
        },
      },
    };
  }

  const data = await googleFetch<ReportResponse>(`${DATA_BASE}/properties/${propertyId}:${method}`, token, {
    method: "POST",
    body: JSON.stringify(body),
  });

  return normalizeRows(data, params.dimensions, params.metrics);
}

async function runSummary(opts: CliOptions, token: string): Promise<void> {
  const propertyId = await resolvePropertyId(opts, token);
  const { startDate, endDate } = resolveDateRange({ start: opts.start, end: opts.end, days: opts.days });
  const totalMetrics = ["activeUsers", "sessions", "screenPageViews"];
  const breakdownMetrics = ["activeUsers", "screenPageViews"];

  const [totalsRows, topPages, topSources, topCountries] = await Promise.all([
    executeReport(token, propertyId, {
      startDate,
      endDate,
      dimensions: [],
      metrics: totalMetrics,
      limit: 1,
    }),
    executeReport(token, propertyId, {
      startDate,
      endDate,
      dimensions: ["pagePath"],
      metrics: breakdownMetrics,
      limit: 15,
    }),
    executeReport(token, propertyId, {
      startDate,
      endDate,
      dimensions: ["sessionSourceMedium"],
      metrics: ["activeUsers", "sessions"],
      limit: 10,
    }),
    executeReport(token, propertyId, {
      startDate,
      endDate,
      dimensions: ["country"],
      metrics: ["activeUsers", "screenPageViews"],
      limit: 10,
    }),
  ]);

  const result = {
    propertyId,
    startDate,
    endDate,
    totals: totalsRows[0] || { activeUsers: 0, sessions: 0, screenPageViews: 0 },
    topPages,
    topSources,
    topCountries,
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log(`GA4 Summary (property=${propertyId}, ${startDate} to ${endDate}):`);
  console.log(`Totals: ${JSON.stringify(result.totals)}\n`);
  console.log("Top Pages:");
  for (const row of topPages) {
    console.log(`  ${row.pagePath} — users=${row.activeUsers}, views=${row.screenPageViews}`);
  }
  console.log("\nTop Sources:");
  for (const row of topSources) {
    console.log(`  ${row.sessionSourceMedium} — users=${row.activeUsers}, sessions=${row.sessions}`);
  }
  console.log("\nTop Countries:");
  for (const row of topCountries) {
    console.log(`  ${row.country} — users=${row.activeUsers}, views=${row.screenPageViews}`);
  }
}

async function runCustomReport(opts: CliOptions, token: string, realtime: boolean): Promise<void> {
  const propertyId = await resolvePropertyId(opts, token);
  const { startDate, endDate } = resolveDateRange({ start: opts.start, end: opts.end, days: opts.days });
  const rows = await executeReport(token, propertyId, {
    startDate,
    endDate,
    dimensions: opts.dimensions,
    metrics: opts.metrics,
    limit: opts.limit,
    pagePrefix: opts.pagePrefix,
    orderBy: opts.orderBy,
    realtime,
  });

  if (opts.json) {
    const payload = realtime
      ? { propertyId, realtime: true, rows }
      : { propertyId, startDate, endDate, rows };
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  if (rows.length === 0) {
    console.log("No rows returned.");
    return;
  }

  for (const row of rows) {
    const dims = opts.dimensions.map((d) => row[d]).join(" | ");
    const mets = opts.metrics.map((m) => `${m}=${row[m]}`).join(", ");
    console.log(`${dims || "(total)"}\n  ${mets}`);
  }
}

async function main(): Promise<void> {
  const opts = parseCli();
  const token = await getAccessToken(opts.keyPath, READONLY_SCOPE);

  switch (opts.command) {
    case "properties":
      await listProperties(token, opts.json);
      break;
    case "summary":
      await runSummary(opts, token);
      break;
    case "report":
      await runCustomReport(opts, token, false);
      break;
    case "realtime":
      await runCustomReport(opts, token, true);
      break;
    default:
      throw new Error(`Unknown command '${opts.command}'. Run 'bun scripts/ga.ts --help' for valid commands.`);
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
