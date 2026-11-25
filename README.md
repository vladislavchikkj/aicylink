# AicyLink

Company website for AicyLink, built with Next.js 15 and Tailwind CSS 4. The homepage is statically rendered. Interactive product previews use Motion.

## Develop

```bash
npm install
npm run dev
```

## Editing content

Company details, products, team, roles, news and partners live in
[`src/content/site.ts`](src/content/site.ts). Entries marked `DEMO` are placeholders —
replace them with real data and set `site.demo` to `false`. While `demo` is `true`
the site is hidden from search engines (`noindex` + `robots.txt` disallow).

Legal pages in `src/app/legal/` contain template text and should be reviewed by a lawyer.

## Contact form

There is no backend: the form on `/contact` opens the visitor's email app with a
pre-filled message to `site.email`.

## Waitlist

App pages (`/apps/<slug>`) have an early-access waitlist. Sign-ups are posted to
`/api/waitlist`, which forwards them to the URL in `WAITLIST_WEBHOOK_URL`. The free
setup is a Google Sheet with an Apps Script:

1. Create a Google Sheet, then Extensions → Apps Script, and paste:

   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSheet().appendRow([d.createdAt, d.email, d.app, d.country]);
     return ContentService.createTextOutput("ok");
   }
   ```

2. Deploy → New deployment → Web app, "Execute as: Me", "Who has access: Anyone".
3. Copy the web app URL into `WAITLIST_WEBHOOK_URL` in Vercel (Settings → Environment
   Variables) and redeploy.

Without the variable the form shows an email fallback.

App page copy lives in [`src/content/apps.ts`](src/content/apps.ts).

## SEO and domain

The canonical address is `site.url` (default `https://aicylink.vercel.app`).
When a custom domain is connected, set `NEXT_PUBLIC_SITE_URL` in Vercel (or edit
`site.url`) and redeploy — sitemap, canonical links and social previews follow.

To verify the site in Google Search Console, choose the "HTML tag" method and paste
the `content` value into `site.googleVerification`.
