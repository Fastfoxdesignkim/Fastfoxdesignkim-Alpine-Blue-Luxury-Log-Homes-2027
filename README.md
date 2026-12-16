# Alpine Blue Log Homes — website

Plain HTML/CSS/JS. No build step, no framework. Hosted on Vercel.

## Pages
- `index.html` — homepage (all sections)
- `floor-plans/cascade.html`, `summit.html`, `echo-lake.html` — live at `/floor-plans/cascade` etc.
- `privacy.html` — privacy policy (template — have the client review)
- `404.html` — "page not found"

## Common edits
- **Text:** open the `.html` file on GitHub → pencil icon → edit → Commit. Vercel updates the live site in about a minute.
- **Google Analytics ID:** `js/analytics.js`, line 5 — replace `G-XXXXXXXXXX`.
- **Colors / fonts / spacing:** `css/styles.css` (the blue is `--blue: #2753d2` at the top).
- **Domain:** if the final domain isn't `www.alpineblueloghomes.com`, find-and-replace it in every `.html` file, `sitemap.xml`, `robots.txt`, and `llms.txt`.

## SEO / AI-search files
- `sitemap.xml` — submit in Google Search Console
- `robots.txt` — lets search engines crawl everything
- `llms.txt` — plain-language summary for AI tools like ChatGPT
- Each page includes business structured data (schema.org) in its `<head>`

## Before launch
- Photos currently load from Base44 (`media.base44.com`). Move them into an `images/` folder here so the site doesn't depend on Base44.
- Replace `CA License #XXXXXX` (in the footer of every page).
- Confirm testimonials, stats (100+, 20+, 100%), phone, email, and vendor-plan permission.
