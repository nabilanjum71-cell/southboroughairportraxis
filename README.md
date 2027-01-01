# southboroughairporttaxis.co.uk

Static site, deployed on Vercel. Every page is generated from data by one script.

## Edit and rebuild

1. Change data in `scripts/data.mjs` (towns, destinations, prices, FAQs), guides in `scripts/guides.mjs`, or the homepage body in `src/home-body.html`.
2. Rebuild everything (needs Node 18+):

   ```
   node scripts/build.mjs
   ```

   Optional: `GA_ID=G-XXXXXXX node scripts/build.mjs` adds Google Analytics to every page.
3. Preview locally: `node scripts/serve.mjs` then open http://localhost:4321
4. Commit and push; Vercel deploys the generated files as they are.

Generated output: `index.html`, `taxi/`, `taxi-to/`, `airport-taxi/`, `guides/`, `about/`, `privacy/`, `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `vercel.json` and `scripts/lastmod.json`. Don't edit those by hand — they are overwritten on every build.

Prices: route fare = destination base price (in `DESTS`) + £2 per km from Southborough (`km` in `TOWNS`).

## Route pages and redirects

Only the routes listed in `KEEP_ROUTES` (in `scripts/data.mjs`) get their own page. Every other town-to-destination fare is shown on its town page (`/airport-taxi/<town>/`), and the old route URL redirects there (301), set in the generated `vercel.json`. The same file redirects the bare domain to www. To bring a route page back, add its key to `KEEP_ROUTES` and rebuild.

## Dates

`scripts/lastmod.json` stores each page's last real change. A page keeps its date in the sitemap and its "Last updated" line unless its content changes, so commit this file with every build.
