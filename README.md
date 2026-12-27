# Roamly V2.1

Password-free travel planner with optional Claude generation. All images are illustrations generated for this project. Source and deployable frontend are included. No package dependencies or build step.

## Run locally on Windows, macOS or Linux

1. Install Node.js 24. Extract the ZIP. Open a terminal inside the folder containing package.json.
2. Run npm test and npm start. Open http://localhost:3000 in your browser. Use Ctrl+C to stop.
3. For optional Claude support, copy .env.example to .env and fill it privately before starting. On Windows PowerShell use Copy-Item .env.example .env and then notepad .env. Restart after changes. Do not share that file. Never type a provider key in the planner.

## Vercel deployment

1. Extract this archive. Put the contents of the folder with package.json at the root of a private GitHub repository. Include all project files, especially quota.js, public, api and vercel.json. Keep .env out of Git.
2. In Vercel choose Add New Project and import that repository. Select Other for the framework. Use Node 24, no build command and public as the output directory. The /api/plan function runs on the server. Deploy the whole project, not just public.
3. Add the server variables below in project settings for Production and redeploy after changing them. Use HTTPS. No visitor password is required.
4. Open Plan my trip and choose Claude AI. A successful plan uses today’s allowance. A later visit in that browser defaults to unlimited local routes. A local label means the plan was generated without Claude.

## Daily allowance

One successful Claude itinerary per browser profile per Ulaanbaatar calendar day (UTC+8). Counts against the start date of the request. An anonymous random ID is stored in localStorage. The server reserves a hashed ID with an atomic Redis SET NX EXAT before calling Claude. Concurrent duplicates receive HTTP 429. Handled provider errors and invalid output release the reservation. An interrupted function or storage outage may leave the reservation until midnight. Local routes never consume it.

Without accounts a user can reset browser storage, use a different browser or device, or change their ID. This is a convenience quota, not strong abuse protection. Before public launch configure hosting rate limits on POST /api/plan and provider spending controls. Use HTTPS. Provider charges may apply even for failed generations.

## Server settings

- ANTHROPIC_API_KEY holds a fresh Anthropic developer API key from https://platform.claude.com/ with Messages API access and available billing. A display name like Roamly V2.1 is optional. Revoke exposed credentials and check usage. Never commit keys or put them in public files.
- UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are the REST URL and read/write token for one Upstash Redis database shared across your Vercel instances. Create a database at https://console.upstash.com/ and copy these two REST values privately into your hosting settings. Keep the token server-side. Use separate databases for testing and production. An unavailable store blocks paid generation.
- For single-server local testing only, set ROAMLY_LOCAL_DIR=.quota instead of Redis. The directory must be writable and persistent. Expired date directories can be removed manually. Vercel always uses Redis.
- ANTHROPIC_MODEL optionally overrides claude-haiku-4-5. Select a Messages API model available to your account. Check provider spending limits and usage.

Without a provider key and quota storage the site still offers local planning. For service errors check the host's function status. 429 means the daily reservation already exists, 503 means configuration missing, 502 means upstream failure, timeout or invalid output. Try shorter trips or check model availability. Do not log request headers.

## Docker alternative

Run docker build -t roamly-v2 . and docker run --rm -p 3000:3000 --env-file .env roamly-v2 from the project directory. For local-only mode omit --env-file .env. Use a TLS reverse proxy when hosting.

## Features and limits

- Select MN or EN before planning. Place names and some dates retain their original language. Local routes use English interest keywords. Local mode uses no AI. Eight destinations have local routes. Longer stays and other destinations receive generic templates when AI is unavailable.
- Claude receives destination, dates, party size, budget, pace, interests and language. Do not enter sensitive information. Itinerary suggestions require verification. Budget breakdowns are targets excluding airfare.
- Weather requests send a city name and coordinates to Open-Meteo. Check the returned city for ambiguous names. This is a current seven-day forecast, independent of trip dates. Before commercial use review https://open-meteo.com/en/pricing and configure an appropriate plan.
- Each day's route opens Google Maps. External travel sites handle live price comparisons and bookings. Confirm dates, origin and guests on each site.
- Save trip stores data only in this browser. Share encodes trip details in the URL fragment. Links are readable by recipients and cannot be revoked. Long links may be truncated by messaging apps. Use PDF / Print and choose Save as PDF in your device print dialog as an alternative.
- npm test uses simulated Redis and Claude responses and tests Shenzhen local generation. No paid requests occur in tests. Live APIs and deployment require separate verification.
