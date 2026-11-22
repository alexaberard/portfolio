// Entrypoint for sst.aws.WebFunction. Copied to dist/server/lambda.mjs after `astro build`.
// WebFunction expects an HTTP server listening on AWS_LAMBDA_HTTP_ENDPOINT; Astro's
// Node standalone entry reads HOST and PORT, so map one to the other before importing it.
const endpoint = new URL(`http://${process.env.AWS_LAMBDA_HTTP_ENDPOINT}`);
process.env.HOST = endpoint.hostname;
process.env.PORT = endpoint.port;

await import("./entry.mjs");
