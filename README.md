# Website

The landing page for the dental clinic software. Plain Astro, no tracking, no cookies.

```powershell
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`, which any static host can serve.

## Before it goes live
Everything is in `src/site.ts`:
1. `name`: "Daant Desk" is only a working name.
2. `url`: the real address.
3. `whatsapp` or `email`: where the "Book a demo" buttons go.

Until 2 and 3 are filled in, the page tells search engines not to list it.

After it is live, add the address in Google Search Console and submit `/sitemap.xml`.

## Adding the Loom video
Paste the ID from the share link (`loom.com/share/THIS_PART`) into `loom.id` and set the upload date. The video section, menu link and search data appear by themselves. Loom loads only when someone presses play.

## Pictures
`src/assets/` holds real screens of the app with made-up patients. `public/og.png` is the picture shown when the link is shared. It does not contain the name.
