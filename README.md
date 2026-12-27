# Amaraya 5.0.0 for Vercel

Extract the archive. Use a clean project folder, or replace the old app files. Do not keep the old root server.js or Dockerfile. Do not upload secrets. Commit the extracted files and directories, not the ZIP. The repository root should contain package.json, vercel.json, quota.js, build.mjs, api/plan.js and public/index.html. If inside a subfolder, set Vercel Root Directory to that folder.

Framework preset Other. Disable old overrides. Build command npm run build, output dist. No start command. Node 24. Deploy the new commit. Check that the build log says Ready: dist/index.html and 27 static assets. The homepage is static. Only POST /api/plan uses a server function.

For cloud generation configure ANTHROPIC_API_KEY (new private developer key), UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (read/write token for a shared Upstash Redis database) in Vercel Production and redeploy. Optional ANTHROPIC_MODEL overrides claude-haiku-4-5. Do not put secrets in public files. Without credentials, select Local routes. The homepage does not need any credentials.

One successful AI itinerary per browser profile per Ulaanbaatar calendar day. Anonymous browser IDs can be reset. Add hosting rate limits and billing controls before public use. 429 indicates an active or used reservation, 503 missing configuration or unavailable Redis, 502 provider failure. Check runtime logs without sharing secrets.

Run npm test for simulated provider checks. Run npm run build to generate dist. For a local static preview run python -m http.server 8000 --directory dist. The API requires a Vercel deployment or equivalent function runtime.

## Planner inquiries

The footer and itinerary offer detailed planning, booking help or both. The placeholder planner@amaraya.example enables copy-only preview mode. To activate email, set PLANNER_EMAIL to a public business email address in Vercel, then redeploy. The address is visible to visitors. Never put passwords or API keys in this variable. The visitor must send the draft in their email application. No request database or booking transaction is involved.

## Hybrid planner

Start with a sentence, or select a destination. Browser rules recognize common destinations, group sizes, interests, duration and some dates in English and Mongolian. Review the extracted details. For exact dates use the date controls. Flexible plans use day numbers and an optional month or season. The date fields used internally for counting flexible days are placeholders. No accommodation or travel is reserved. The original description and confirmed preferences go to Claude only on cloud generation. Avoid personal secrets in the input.

Select Local routes to test without credentials. There are 17 built-in destinations with varying route lengths. Other places use a general template without Claude. Each day displays a Google Maps embed for the selected stop. Full directions open externally. Maps and weather require internet access. Forecasts show the current week. Saved plans are browser-local. Shared links expose plan details to recipients. Review key facts before travel.

The supplied standalone preview is separate from the deployment. Upload the ZIP contents to your repository, not the preview HTML. Existing browser identifiers and the quota namespace are retained for upgrades on the same domain.

## V4 release notes

The homepage uses ten randomly chosen destination illustrations with no immediate repeat in the same browser. English and Mongolian copy is provided by the project owner. Before public launch, confirm the route reviews and booking services advertised in the hero. The demo only prepares an inquiry. It does not sell or book anything.

Monthly suggestions, interests and daily budgets are editable sample data in public/explore.js. Surprise me picks locally from this list. On the deployed version, Let AI choose & plan lets Claude choose from the filtered shortlist in the same request as the itinerary. The preview uses local selection only. Travel prices and recommended months are illustrative. Weekend and budget searches assume a return fare based on straight-line distance unless you enter a fare. No live fare or timetable API is connected.

Multi-city optimizes the open route over 2–7 stops while keeping the first city fixed. The distance is geographic and does not model actual roads, borders, flights or connections. Check transfers independently. Local plans beyond built-in route lengths use template days.

Nearby searches use Google Maps. Use HTTPS for location permission or type a city manually. The travel wallet holds text records only. Expenses, passport and checklist are browser-local, without cloud sync or encryption. Do not enter sensitive identity, payment or reservation credentials. AI, map and weather providers require internet connectivity. No live booking integration or credential is included.

## V5 navigation

Deploy the entire extracted project with the existing Vercel settings. The build produces 17 individual page directories and a homepage in dist. Host at the domain root. Desktop dropdowns group the tools under Explore, Plan, My trips and Services. A mobile bottom bar opens the same destinations. No admin panel is included. Travel service pages prepare inquiries only. The contact email is a placeholder until PLANNER_EMAIL is configured.

After npm run build, run python3 preview.py to create dist/Amaraya-V5-Preview.html for local review. It uses hash routes and local travel planning only. External maps and weather still require internet. The deployed site uses ordinary paths and supports AI with the server settings above.
