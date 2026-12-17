# Demo Winery and Bottling: demo wine shop (static site)

A plain static site: index.html (markup only), the css and js folders, the img folder (photos and the hero drone film hero.mp4), vercel.json and robots.txt.
No build step, no server code, no database. The cart and the age check are kept in the visitor's browser (localStorage).
Fonts load from Google Fonts, so the presenting laptop needs internet.

## Project layout

```
index.html                 page markup; links the stylesheets and scripts below
css/
  base.css                 design tokens, reset, typography, buttons, header
  layout/                  page banner, shared page sections and footer, content helpers
  components/              cart, age gate, product preview and hover zoom
  pages/                   home (hero film, slideshow, best sellers), shop, product, trade, delivery, story
js/
  lib/stack-table-labels.js  mobile table labels (loaded in <head>)
  utils/                   DOM helper, price formatting, product image paths
  data/                    products, collections, shop filters, delivery zones
  state/store.js           cart, last order, shop filter/search/sort, totals (saved to localStorage)
  views/                   one file per page; each returns the page HTML
  ui/                      hero slideshow, route maps (delivery, story), cart drawer, toast, modal, hover zoom, product preview, age gate
  events/                  click, keyboard, search/sort and form handlers
  router.js                hash routing (#shop, #p-..., #cart) and page setup
  main.js                  start-up; loaded last
```

The scripts are plain (non-module) scripts that share one global scope, so they must load in the order listed at the bottom of index.html: data and helpers first, main.js last.
Stylesheets are linked in the original cascade order; keep that order when adding rules.
Relative `url()` paths inside css files are resolved from the css file, so they point to `../../img/...`.

## Deploy on Vercel (about 5 minutes)

Option A: Vercel CLI (needs Node.js)
1. Open a terminal in this folder (unzip demo-shop-site.zip first).
2. Run `npx vercel` and sign in when asked. Accept the defaults: no framework, no build command, output directory `.` (this folder).
3. Run `npx vercel --prod` to get the production address, for example https://demo-winery.vercel.app

Option B: GitHub then Vercel
1. Create a new private GitHub repository and upload the contents of this folder (not the zip), including the css and js folders.
2. In Vercel, choose Add New, Project, import that repository. Framework preset: Other. Leave build and output settings empty. Deploy.

## Before the presentation
- Open the live address on the presenting laptop and on a phone. Enter a date of birth on the age check, play the drone film, open a product, add to cart and run the demo checkout.
- The site asks search engines not to index it (robots.txt, a noindex meta tag and header), but anyone with the address can open it. Share the address only with the people who should see it. Vercel's Deployment Protection can add a password on paid plans.
- To update later: replace the files and run `npx vercel --prod` again, or push to the GitHub repository.

## Check it locally
From this folder: `python3 -m http.server 8000`, then open http://localhost:8000
