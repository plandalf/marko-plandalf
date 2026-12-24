import {
  JSDOM,
  VirtualConsole,
} from "../.sandbox/checks/node_modules/jsdom/lib/api.js";
import { build } from "../.sandbox/checks/node_modules/esbuild/lib/main.js";
import assert from "node:assert/strict";
for (const path of ["buy", "inline", "timer", "plain", "update"]) {
  const url = "http://127.0.0.1:19210/" + path;
  const errors = [];
  const channels = [];
  const dom = new JSDOM(await (await fetch(url)).text(), {
    url,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole()
      .on("jsdomError", (e) => errors.push(e.message))
      .on("error", (e) => errors.push(String(e))),
  });
  const { window: w } = dom;
  w.MessageChannel = class extends MessageChannel {
    constructor() {
      super();
      w.addEventListener("unload", () => this.port1.close());
      channels.push(this);
    }
  };
  const doc = w.document;
  for (const node of doc.querySelectorAll("script[type=module]")) {
    const out = await build({
      entryPoints: [".sandbox/school/dist/public" + new URL(node.src).pathname],
      write: false,
      bundle: true,
      format: "iife",
    });
    w.eval(out.outputFiles[0].text);
  }
  await new Promise((r) => setTimeout(r, 40));
  if (path === "update") {
    doc.querySelector("#change").click();
    await new Promise((r) => setTimeout(r, 40));
    assert.equal(
      doc.querySelector("[data-plandalf-present]").dataset.plandalfPresent,
      "second",
    );
  }
  assert.deepEqual(errors, []);
  assert.equal(
    doc.querySelectorAll('script[src$="plandalf-sdk.js"]').length,
    path === "plain" ? 0 : 1,
  );
  w.close();
  for (const channel of channels) channel.port1.close();
  console.log("resumed", path);
}
