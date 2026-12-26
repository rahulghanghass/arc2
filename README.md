# Anshu Road Carriers, website v2 (ARC2)

A static website for Anshu Road Carriers, a road transport company in Hyderabad that moves full truck loads across India.

Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

```
index.html, services.html, fleet.html, about.html, contact.html, 404.html
css/styles.css   all styles
js/main.js       menu, quote forms (send to WhatsApp), motion
brand/           logo, icons and the link preview image
docs/DESIGN.md   design direction, colours, type and motion
```

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000/index.html. Links use clean URLs (`/services`), which Cloudflare serves; on the local server open the `.html` files directly.

## Publish

Connect this repo to Cloudflare (Workers & Pages, import from GitHub). `wrangler.jsonc` serves the folder as it is, with no build command.
It has no domain attached; the live anshuroadcarriers.in keeps running from the ARC repo until the domain is moved.

The quote forms open WhatsApp to +91 88863 44681 with the details filled in. Change `WHATSAPP_NUMBER` in `js/main.js` to change it.
