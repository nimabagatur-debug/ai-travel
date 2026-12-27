# Roamly 2.1.1 for Vercel

Extract the archive. Use a clean project folder, or replace the old app files. Do not keep the old root server.js or Dockerfile. Do not upload secrets. Commit the extracted files and directories, not the ZIP. The repository root should contain package.json, vercel.json, quota.js, build.mjs, api/plan.js and public/index.html. If inside a subfolder, set Vercel Root Directory to that folder.

Framework preset Other. Disable old overrides. Build command npm run build, output dist. No start command. Node 24. Deploy the new commit. Check that the build log says Ready: dist/index.html and seven static assets. The homepage is static. Only POST /api/plan uses a server function.

For cloud generation configure ANTHROPIC_API_KEY (new private developer key), UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (read/write token for a shared Upstash Redis database) in Vercel Production and redeploy. Optional ANTHROPIC_MODEL overrides claude-haiku-4-5. Do not put secrets in public files. Without credentials, select Local routes. The homepage does not need any credentials.

One successful AI itinerary per browser profile per Ulaanbaatar calendar day. Anonymous browser IDs can be reset. Add hosting rate limits and billing controls before public use. 429 indicates an active or used reservation, 503 missing configuration or unavailable Redis, 502 provider failure. Check runtime logs without sharing secrets.

Run npm test for simulated provider checks. Run npm run build to generate dist. For a local static preview run python -m http.server 8000 --directory dist. The API requires a Vercel deployment or equivalent function runtime.
