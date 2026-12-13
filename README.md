# Raha Spa Bengaluru website

Static website (HTML, CSS, JavaScript). No build step is needed to view it: open `index.html` in a browser.

## Folders

| Path | What it is |
|---|---|
| `index.html`, `attention.html`, `specialization.html`, `profiles.html`, `venue.html`, `direction.html` | Main pages |
| `treatments/` | One page per treatment (generated) |
| `locations/` | One page per Bengaluru area (generated) |
| `styles.css` | All styles |
| `script.js` | Home page behaviour (slider, booking form, popup) |
| `pages.js` | Behaviour for the other pages (menu, filters, contact form) |
| `profiles.js` | Therapist cards on the profiles page |
| `assets/img/` | Web-sized photos |
| `assets/logo/` | Logo emblem and icon |
| `Models-photos/` | Therapist photos |
| `tools/` | Scripts and data that generate pages and SEO |

## Updating content

Edit the data, then rebuild everything with one command:

```
node tools/build-seo.js
```

- Treatment text, prices and durations: `tools/treatments-data.js`
- Area pages: `tools/location-areas.js`
- Website address (domain): `tools/site-config.js`
- Page titles and descriptions: `tools/build-seo.js`
