# Demo Winery and Bottling: demo wine shop (static site)

## About

Demo Winery and Bottling is a Kenyan wine brand built on Dodoma grapes from central Tanzania, East Africa's most established wine region. This site is a working demonstration of the brand's online store: it shows how the wines, the brand and the service would come together for customers in Kenya before a live store is built.

**What it demonstrates**
- **The brand and its range:** four bottle collections (Mbuyu, Kilele, Kanga and Shaba), sweet, dry and fortified wines, miniatures, value packs, gift sets, and mineral and sparkling water, each with photography, tasting notes and food pairings.
- **A complete shopping journey:** browse by style or collection, search and sort, preview products, fill a cart and run a checkout with M-Pesa or card.
- **Responsible alcohol retail:** an 18+ date of birth check on entry, identity checks at delivery, and a responsible drinking page.
- **Delivery across Kenya:** delivery zones, fees and times, shown on an animated route map with an order journey from payment to the door.
- **Trade and events:** a channel for hotels, restaurants, events and corporate gifts.
- **The story:** from the first vines in Dodoma in 1938 to bottling near Nairobi.

**What it aims to achieve**
- Show the customer experience and brand identity end to end, so they can be reviewed and refined before launch.
- Serve as a reference for building the production store, with its catalogue, delivery rules, payment flow and age checks already worked out.

This is a demonstration only. Products, prices and details are illustrative, no orders are processed and no payment is taken.

## How it is built

A plain static site: index.html (markup only), the css and js folders, the img folder (photos, the hero drone film hero.mp4 and the site icons in img/icons), favicon.ico, vercel.json and robots.txt.
No build step, no server code, no database. The cart and the age check are kept in the visitor's browser (localStorage).
Fonts load from Google Fonts, so viewing the site needs an internet connection.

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
  ui/                      hero slideshow, route maps (delivery, story), off-screen animation pausing, cart drawer, toast, modal, hover zoom, product preview, age gate
  events/                  click, keyboard, search/sort and form handlers
  router.js                hash routing (#shop, #p-..., #cart) and page setup
  main.js                  start-up; loaded last
```

The scripts are plain (non-module) scripts that share one global scope, so they must load in the order listed at the bottom of index.html: data and helpers first, main.js last.
Stylesheets are linked in the original cascade order; keep that order when adding rules.
Relative `url()` paths inside css files are resolved from the css file, so they point to `../../img/...`.

## Check it locally

From this folder: `python3 -m http.server 8000` (or any free port, such as 8008), then open http://localhost:8000

## Deploy on Vercel

Option A: GitHub then Vercel
1. In Vercel, choose Add New, Project, and import this GitHub repository.
2. Framework preset: Other. Leave the build command and output directory empty. Deploy.
3. Every push to `main` then deploys to production, and other branches get preview addresses.

Option B: Vercel CLI (needs Node.js)
1. Open a terminal in this folder.
2. Run `npx vercel` and sign in when asked. Accept the defaults: no framework, no build command, output directory `.` (this folder).
3. Run `npx vercel --prod` to get the production address, for example https://demo-winery.vercel.app

## After deploying
- Open the live address on a computer and on a phone. Enter a date of birth on the age check, play the drone film, open a product, add to cart and run the demo checkout.
- The site asks search engines not to index it (robots.txt, a noindex meta tag and header), but anyone with the address can open it. Vercel's Deployment Protection can add a password on paid plans.
