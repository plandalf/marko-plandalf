import { settings } from "./options.js";
import { render, escape } from "./render.js";

// Each server render has its own global object. Never share state between requests.
const used = new WeakSet();
const sent = new WeakSet();
export function element(context, kind, input) {
  const html = render(kind, input, input.shop);
  used.add(context);
  return html;
}
export function script(context, input) {
  const { host, everywhere } = settings(input.shop);
  if ((!everywhere && !used.has(context)) || sent.has(context)) return "";
  sent.add(context);
  return `<script async${input.nonce ? ' nonce="' + escape(input.nonce) + '"' : ""} src="https://${host}/js/plandalf-sdk.js"></script>`;
}
// An element can first appear after the document has resumed.
export function ensure(shop, nonce) {
  if (document.querySelector('script[src$="/js/plandalf-sdk.js"]')) return;
  const sdk = document.createElement("script");
  sdk.async = true;
  if (nonce) sdk.nonce = nonce;
  sdk.src = "https://" + settings(shop).host + "/js/plandalf-sdk.js";
  document.head.append(sdk);
}
