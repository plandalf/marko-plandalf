# Plandalf for Marko

Setup guide with screenshots: https://plandalf.com/docs/frameworks/marko

Place a Buy button, an inline Checkout or a Deadline timer in Marko. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

[Source](https://github.com/plandalf/marko-plandalf) · MIT · Tested with Marko 6.6.1 and Marko Run 0.12.2 on Node 24.15.0.

## Start a Marko Run site

Use Node 24. Replace YOUR-ORG and course with your shop and slug.

```sh
npm create marko@latest school -- --template basic --yes
cd school
npm install -D @marko/run@0.12
npm install https://github.com/plandalf/marko-plandalf/releases/download/v1.0.0/marko-plandalf-1.0.0.tgz
```

Create `src/shop.ts`.

```ts
import { check } from "marko-plandalf"
export default check("src/shop.ts", {
  host: "YOUR-ORG.plandalf.dev", mode: "test", everywhere: false,
  elements: { buy: { link: "course", label: "Buy now" } }
})
```

Replace `src/routes/+page.marko` with this.

```marko
import shop from "../shop.js"
<plandalf-buy shop=shop ...shop.elements.buy/>
<plandalf-script shop=shop/>
```

Run `npm pkg set prebuild="node src/shop.ts"` once, then `npm run build && npm start`. Visit http://localhost:3000. Keep static elements in the checked object so a missing or invalid link stops the build. Use the same shop on every tag and place the script tag last, including on plain pages if loading everywhere. For inline Checkouts and Deadline timers insert these lines before the script.

```marko
<plandalf-inline shop=shop link="course"/>
<plandalf-timer shop=shop timer="spring"/>
```

## Loading and settings

The browser loads https://HOST/js/plandalf-sdk.js asynchronously once on pages with an element. Load on every page also loads it on plain pages. There is no server request to Plandalf and no API key. The default host is admin.plandalf.dev. Use your shop’s own subdomain of plandalf.dev for Deadline timers. [Content security policy](https://plandalf.com/docs/help/troubleshooting#csp).

Mode defaults to Live. For Test, add your site’s address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account. Without both the checkout is live even when you choose Test.

Use a Checkout link or its final slug for link. Use a Timer slug for timer. For a Buy button set label (Button text), frame (modal, slideout, bottom or fullscreen), size (standard, compact, wide or fullscreen), align (left, center or right), optional timer and css (CSS class). The starter style is used until you enter your own class. For a Deadline timer choose frame inline, bar or banner. Omit mode to use the site default, or choose live or test for a Checkout.

Restore the original page and remove any other Plandalf tags, delete src/shop.ts, run `npm pkg delete scripts.prebuild && npm uninstall marko-plandalf`, rebuild, restart and clear cached HTML. Run `npm test` in the library repository.
