// Workaround for @cloudflare/nimbus-docs check on Windows: its in-memory
// *.astro shim path uses backslashes while TypeScript normalizes paths to
// forward slashes, so the shim is never injected. Keeping the declaration on
// disk lets tsc and `nimbus-docs check` resolve .astro imports on every OS.
declare module "*.astro" {
  const component: any;
  export default component;
}
