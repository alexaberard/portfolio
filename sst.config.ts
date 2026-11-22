/// <reference path="./.sst/platform/config.d.ts" />

const getConfig = () => {
  const domain = "alexa-berard.com";

  // prod serves the apex domain from the prod account's hosted zone.
  if ($app.stage === "prod") return { domain };

  // Every other stage gets its own subdomain inside the zone delegated to the dev account
  // (dev.alexa-berard.com). The "dev" stage uses that name itself; any other stage, such as
  // a PR or personal stage, becomes <stage>.dev.alexa-berard.com.
  // Stage names can contain characters that are invalid in a hostname, so sanitise them.
  const label = $app.stage
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return {
    domain: label === "dev" ? `dev.${domain}` : `${label}.dev.${domain}`,
  };
};

export default $config({
  app(input) {
    return {
      name: "portfolio",
      removal: input?.stage === "prod" ? "retain" : "remove",
      protect: ["prod"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    const config = getConfig();
    // Serves the Astro SSR app (Node standalone adapter) and its static assets.
    // Run `npm run build` first; the deployed package is the contents of dist/.
    const web = new sst.aws.WebFunction("Web", {
      bundle: "dist",
      entrypoint: "server/lambda.mjs",
      dev: {
        command: "astro dev --host localhost --port 8080",
        url: "http://localhost:8080",
      },
    });

    // WebFunction does not support `domain`, so CloudFront (with the custom domain and
    // certificate) is provided by a Router that forwards every request to the function.
    const router = new sst.aws.Router("Router", {
      domain: config.domain,
      routes: { "/*": web.url },
    });

    return { url: router.url, functionUrl: web.url };
  },
});
