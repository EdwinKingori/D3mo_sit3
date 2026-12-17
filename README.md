# Demo Winery and Bottling: demo wine shop (static site)

A plain static site: index.html, the img folder (photos and the hero drone film hero.mp4), vercel.json and robots.txt.
No build step, no server code, no database. The cart and the age check are kept in the visitor's browser (localStorage).
Fonts load from Google Fonts, so the presenting laptop needs internet.

## Deploy on Vercel (about 5 minutes)

Option A: Vercel CLI (needs Node.js)
1. Open a terminal in this folder (unzip demo-shop-site.zip first).
2. Run `npx vercel` and sign in when asked. Accept the defaults: no framework, no build command, output directory `.` (this folder).
3. Run `npx vercel --prod` to get the production address, for example https://demo-winery.vercel.app

Option B: GitHub then Vercel
1. Create a new private GitHub repository and upload the contents of this folder (not the zip).
2. In Vercel, choose Add New, Project, import that repository. Framework preset: Other. Leave build and output settings empty. Deploy.

## Before the presentation
- Open the live address on the presenting laptop and on a phone. Enter a date of birth on the age check, play the drone film, open a product, add to cart and run the demo checkout.
- The site asks search engines not to index it (robots.txt, a noindex meta tag and header), but anyone with the address can open it. Share the address only with the people who should see it. Vercel's Deployment Protection can add a password on paid plans.
- To update later: replace the files and run `npx vercel --prod` again, or push to the GitHub repository.

## Check it locally
From this folder: `python3 -m http.server 8000`, then open http://localhost:8000
