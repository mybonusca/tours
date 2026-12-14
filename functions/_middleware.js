// 301 the production pages.dev hostname to the canonical domain,
// preserving path and query string. Exact-host match only, so preview
// deployments (<hash>.tours-6mb.pages.dev) and the custom domain are untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "tours-6mb.pages.dev") {
    url.protocol = "https:";
    url.hostname = "tours.mybonus.ca";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
