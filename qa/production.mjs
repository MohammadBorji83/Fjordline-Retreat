import { createRequire } from "node:module";
import { finished } from "node:stream/promises";
import { launch } from "./browser.mjs";
const require = createRequire(import.meta.url);
process.env.NODE_ENV = "production";
process.env.NEXT_TELEMETRY_DISABLED = "1";
const next = require("next");
const {
  createRequestResponseMocks,
} = require("next/dist/server/lib/mock-request");
export const origin = "http://localhost:3000";
const app = next({
  dev: false,
  dir: process.cwd(),
  hostname: "localhost",
  port: 3000,
});
await app.prepare();
const handler = app.getRequestHandler();
export async function serve(url, headers = {}, method = "GET") {
  const chunks = [];
  const { req, res } = createRequestResponseMocks({
    url,
    method,
    socket: new (require("node:net").Socket)(),
    headers: {
      ...headers,
      host: "localhost:3000",
      "accept-encoding": "identity",
    },
    resWriter: (chunk) => {
      chunks.push(Buffer.from(chunk));
      return true;
    },
  });
  const done = finished(res);
  await handler(req, res);
  await done;
  const mapped = Object.fromEntries(
    Object.entries(res.getHeaders())
      .filter(
        ([k]) =>
          ![
            "connection",
            "transfer-encoding",
            "content-length",
            "content-encoding",
          ].includes(k.toLowerCase()),
      )
      .map(([k, v]) => [k, String(v)]),
  );
  return {
    status: res.statusCode,
    headers: mapped,
    body: Buffer.concat(chunks),
  };
}
export const browser = await launch();
export const errors = [];
export async function open(
  width = 1440,
  height = 900,
  reducedMotion = "reduce",
  options = {},
) {
  const p = await browser.newPage({
    viewport: { width, height },
    reducedMotion,
    hasTouch: width < 500,
    ...options,
  });
  p.setDefaultTimeout(7500);
  p.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") errors.push(m.text());
  });
  p.on("pageerror", (e) => errors.push(String(e)));
  await p.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) {
      errors.push("external " + url.origin);
      return route.abort();
    }
    try {
      const result = await serve(
        url.pathname + url.search,
        request.headers(),
        request.method(),
      );
      if (result.status >= 400)
        errors.push([result.status, url.pathname + url.search]);
      await route.fulfill(result);
    } catch (error) {
      if (!p.isClosed()) {
        errors.push(String(error));
        await route.abort().catch(() => {});
      }
    }
  });
  return p;
}
export async function close() {
  await browser.close();
  await app.close();
}
