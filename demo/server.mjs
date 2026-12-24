import { createServer } from "node:http";
import { createMiddleware } from "@marko/run/adapter/middleware";
import { fetch } from "@marko/run/router";
import serve from "serve-static";
import { handle, csp } from "./src/editor.mjs";
const assets = serve("dist/public", { index: false });
const route = createMiddleware(fetch);
createServer(async (req, res) => {
  if (await handle(req, res)) return;
  res.setHeader(
    "Content-Security-Policy",
    csp().replace("script-src-elem ", "script-src-elem 'unsafe-inline' "),
  );
  assets(req, res, () => route(req, res));
}).listen(19210, "127.0.0.1");
