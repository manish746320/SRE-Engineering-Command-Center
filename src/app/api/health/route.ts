export async function GET() {
  const health = {
    status: "ok",
    scope: "portfolio-application-only",
    service: "manish-sre-portfolio",
    environment: process.env.NODE_ENV,
    version: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
    checkedAt: new Date().toISOString(),
  };

  return Response.json(health, {
    status: 200,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
