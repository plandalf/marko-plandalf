import { settings, checkElement } from "./options.js";
export * from "./options.js";
export { escape } from "./render.js";
export function check(file, config) {
  try {
    settings(config);
  } catch (e) {
    throw Error(file + ": " + e.message);
  }
  for (const [kind, input] of Object.entries(config?.elements ?? {}))
    checkElement(file, kind, input);
  return config;
}
