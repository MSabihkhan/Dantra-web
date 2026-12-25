# Website

The landing page for the dental clinic software. Plain Astro, no tracking, no cookies.

```powershell
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`, which any static host can serve.

## Before it goes live
Everything is in `src/site.ts`:
1. `name`: Dantra.
2. `url`: the real address.
3. `whatsapp` or `email`: where the "Book a demo" buttons go.
4. `app`: the app's address, for the "Start free" and "Sign in" links. `price`: rupees a month, shown on `/pricing`.

Until 2 and 3 are filled in, the page tells search engines not to list it.

After it is live, add the address in Google Search Console and submit `/sitemap.xml`.

## The product video
`public/video/` has the film, its first picture and its captions. The project that makes it is kept in the `video` folder of the main app.

## Adding the Loom video
Paste the ID from the share link (`loom.com/share/THIS_PART`) into `loom.id` and set the upload date. The tour appears under the product video, and its search data is added by itself. Loom loads only when someone presses play.

## Pictures
`src/assets/` holds real screens of the app with made-up patients. `public/og.png` is the picture shown when the link is shared. It does not contain the name.
