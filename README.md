# SOUR RIOT — Launch Package

Production static site. Deploys to Netlify with one drag-and-drop. All content is
in static HTML so Google indexes it without running JavaScript; the cart and
illustrations layer on top.

---

## 1. EDIT BEFORE LAUNCH (2 things, one file)

Open `assets/app.js` and change the top two lines:

```js
var WHATSAPP = "919999999999";    // your number — country code, no +
var RAZORPAY_KEY = "rzp_test_XXXX"; // your Razorpay key id
```

That's it. The WhatsApp number auto-applies to every button on the site
(cart checkout + all "Notify Me" + contact links). You don't need to edit it anywhere else.

> Razorpay: get your key id from dashboard.razorpay.com → Settings → API Keys.
> Until you add a live key, "Pay Online" runs in Razorpay test mode. WhatsApp checkout works immediately.

---

## 2. DEPLOY TO NETLIFY

1. Go to netlify.com → log in.
2. Drag the **whole `sourriot-site` folder** onto the deploy area.
3. It goes live on a temporary URL instantly.
4. Domain settings → add `sourriot.com` (your DNS is already pointed, so this just attaches it).

To update later: drag the folder again, or connect a GitHub repo for auto-deploys.

---

## 3. THE OTHER HALF OF SEO (only you can do these — they matter more than the code)

The site is fully optimised on-page. Rankings now come from **off-page** signals:

- **Google Search Console** (free, do this day one): search.google.com/search-console
  → add sourriot.com → submit `https://sourriot.com/sitemap.xml`. This tells Google to index you.
- **Google Business Profile**: business.google.com → create a listing for Sour Riot, Bengaluru.
  This is the single biggest lever for "pickles bangalore" type searches.
- **Instagram bio**: put sourriot.com in your @sour_riot bio link. Real traffic = ranking signal.
- **Backlinks over time**: local food blogs, Bangalore food directories, any press or
  marketplace listing that links back. A handful of quality links moves the needle a lot early on.

Realistic expectation: you'll own **"sour riot"** and **"sour riot pickles"** within weeks.
Generic terms like "sour" or "riot" alone are not winnable and aren't worth chasing.

---

## 4. LAUNCHING SERIES TWO LATER (The Usual Suspects)

When a Known Associate is ready to sell:

1. In `assets/app.js`, add it to `CATALOG` with its price.
2. In `index.html`, move its card out of the "The Usual Suspects" section into the
   "First Offenders" grid: remove `class="card soon"` → `class="card"`, delete the
   `<span class="stamp">` line, and swap the `<a class="notify">` for the price + ADD button
   (copy the structure from any First Offenders card).
3. Add a matching `Product` entry to the JSON-LD `ItemList`.

---

## FILES

```
sourriot-site/
├── index.html            ← the site (all content + SEO + schema)
├── 404.html              ← branded not-found page
├── robots.txt            ← lets crawlers in, points to sitemap
├── sitemap.xml           ← submit this to Search Console
├── site.webmanifest      ← PWA / add-to-homescreen
├── netlify.toml          ← security headers + asset caching
└── assets/
    ├── style.css         ← all styling
    ├── app.js            ← cart, illustrations, interactions  ← EDIT TOP 2 LINES
    ├── og-image.png      ← social share preview (WhatsApp/IG/Twitter)
    └── icon-192 / 512 / 180.png
```
