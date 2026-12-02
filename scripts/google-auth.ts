// @see https://developers.google.com/identity/protocols/oauth2/service-account
// @see https://github.com/iajaydandge/iajaydandge.github.io/blob/main/AGENTS.md

import { createSign } from "node:crypto";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

const TOKEN_URL = "https://oauth2.googleapis.com/token";

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
}

export function resolveHomePath(filePath: string): string {
  return filePath.startsWith("~/") ? join(homedir(), filePath.slice(2)) : filePath;
}

/** Computes YYYY-MM-DD start/end dates from either explicit bounds or a day lookback window. */
export function resolveDateRange(opts: { start?: string; end?: string; days: number }): {
  startDate: string;
  endDate: string;
} {
  const endObj = opts.end ? new Date(`${opts.end}T00:00:00Z`) : new Date();
  const startObj = opts.start ? new Date(`${opts.start}T00:00:00Z`) : new Date(endObj);
  if (!opts.start) {
    startObj.setUTCDate(endObj.getUTCDate() - opts.days);
  }
  return {
    startDate: startObj.toISOString().slice(0, 10),
    endDate: endObj.toISOString().slice(0, 10),
  };
}

/** Processes items with bounded concurrency while preserving input order. */
export async function mapConcurrent<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function runWorker(): Promise<void> {
    while (nextIndex < items.length) {
      const current = nextIndex++;
      results[current] = await worker(items[current]);
    }
  }

  const poolSize = Math.min(Math.max(1, concurrency), Math.max(1, items.length));
  await Promise.all(Array.from({ length: poolSize }, () => runWorker()));
  return results;
}

function toBase64Url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

/** Exchanges an explicit Google Service Account JSON key file for an OAuth 2.0 Bearer token. */
export async function getAccessToken(keyPath: string, scope: string): Promise<string> {
  const raw = await readFile(resolveHomePath(keyPath), "utf8");
  const key = JSON.parse(raw) as ServiceAccountKey;

  if (!key.client_email || !key.private_key) {
    throw new Error("Invalid service account JSON: missing client_email or private_key.");
  }

  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = toBase64Url(
    JSON.stringify({
      iss: key.client_email,
      scope,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    })
  );

  const unsignedJwt = `${header}.${claims}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  const signature = toBase64Url(signer.sign(key.private_key));
  const assertion = `${unsignedJwt}.${signature}`;

  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token error (${res.status}): ${data.error_description || JSON.stringify(data)}`);
  }

  return data.access_token;
}

/** Performs an authenticated JSON request against a Google REST API endpoint. */
export async function googleFetch<T>(url: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const message = (data as { error?: { message?: string } })?.error?.message || text;
    throw new Error(`Google API error (${res.status}): ${message}`);
  }
  return data as T;
}
