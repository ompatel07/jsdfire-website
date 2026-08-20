# JS Fire &amp; System Production — Website

Static website (plain HTML/CSS/JS, no build step). Upload the whole folder to any
web host / cPanel `public_html` and it works. Blue &amp; white theme matched to the JS brand mark.

---

## 1. Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, brand marquee, highlights, about, product preview, services, presence, process, certifications, clients, chairman's message, contact form |
| `about.html` | Company profile, philosophy, chairman's message, capability, presence, memberships, FAQ |
| `products.html` | Full catalogue — 21 systems with category filter + make-wise reference table |
| `services.html` | Design, supply, installation, testing, AMC, consultancy, turnkey; working methodology; sectors |
| `projects.html` | Completed projects (prequalification list) and client sectors |
| `contact.html` | Contact details, enquiry form, branches, map |

## 2. Folder structure

```
index.html, about.html, products.html, services.html, projects.html, contact.html
assets/
  css/style.css          base styling + design tokens (colours live at the top)
  css/enhance.css        visual layer — aurora hero, blueprint, fire classes,
                         impact rings, alert band, card shine, reveal variants
  js/main.js             nav drawer, reveal animation, counters, product filter,
                         accordion, enquiry form -> WhatsApp
  js/enhance.js          rotating headline, hero tilt, blueprint hotspots,
                         impact-ring arcs, spark particles
  logo/
    js-logo.svg          brand mark used in header/footer (vector recreation)
    favicon.svg          browser tab icon
    js-logo-source.png   the logo lifted from the company profile PDF (watermarked — reference only)
  products/              original high-resolution product images (source files)
    opt/                 web-optimised .webp + .jpg actually used by the pages
  brands/                Kirloskar, Kanex, Asian Tubes, Tata Pipes, AAAG, GST
  memberships/           FSAI, BNI, MSME, ISO, AIFSSCB
```

**Images:** the pages load `assets/products/opt/*.webp` with a `.jpg` fallback.
Together they weigh about **1.3 MB instead of 28 MB**, so the site loads fast on mobile data.
The originals in `assets/products/*.png` are kept only as source files — they are not
downloaded by visitors and may be moved out of the upload if you want a smaller deployment.

## 3. Adding a new product image

1. Drop the high-resolution file into `assets/products/`.
2. Create the web versions (max 1280px wide) as `assets/products/opt/<name>.webp` and `.jpg`.
3. In `products.html`, replace the placeholder block:

```html
<div class="prod__soon"> … </div>
```

with:

```html
<picture>
  <source srcset="assets/products/opt/<name>.webp" type="image/webp">
  <img src="assets/products/opt/<name>.jpg" alt="Describe the product" loading="lazy">
</picture>
```

## 4. Enquiry form

The form has **no server**. On submit it opens WhatsApp (`+91 96646 28409`) with all the
fields pre-filled, and shows a confirmation message. Nothing is stored anywhere.

To switch to email delivery instead, sign up for a free form service (Formspree, Web3Forms,
FormSubmit) and change `<form id="enquiryForm">` to post to their endpoint, then remove the
form handler in `assets/js/main.js` (section 7).

## 4b. Interactive building schematic

`index.html` contains a hand-drawn SVG cross-section with 10 numbered hotspots.
Each hotspot is a `<button class="hot">` carrying its own content:

```html
<button class="hot" style="left:50%;top:51.3%"
        data-title="Automatic Sprinkler Network"
        data-text="Upright, pendent, sidewall…"
        data-ico='<svg …></svg>'>5</button>
```

`left`/`top` are percentages of the schematic. To move a marker, change those two
numbers. To add one, copy a button and give it the next number. All markers must
stay inside `<div class="blueprint__stage">` — that element is what the
percentages are measured against.

## 5. Changing colours

Everything comes from the CSS variables at the top of `assets/css/style.css`:

```css
--navy:#062043;   --blue:#0b63c9;   --cyan:#16b0e8;   --tint:#f2f7fd;
```

## 6. Contact details appear in

Top bar, header, contact section, footer and the WhatsApp links of every page.
Search for `9664628409` across the HTML files to update the number everywhere.

---

## 7. Still to be supplied by the client

### Photographs missing from the product catalogue
These two cards currently show a styled "photo to be added" placeholder:

1. **Wireless fire alarm system** — panel + radio detectors/call points
2. **Dry powder &amp; water mist system** — skid, nozzles or an installed system

Nice to have (currently using images taken from the company profile PDF, which are low resolution):

3. Fire pump set (main / jockey / diesel engine pump) — a real site photo
4. Sprinkler heads &amp; flexible droppers — a real site photo
5. Foam extinguishing system
6. Deluge system (the current image is a schematic, not a photo)

### Branding &amp; credentials
7. **Original JS logo file** (PNG/AI/SVG, no watermark) — the header currently uses a vector
   recreation because the only copy available was the watermarked one in the profile PDF
8. **ISO certificate** image/PDF — so "ISO Certified" can link to the actual certificate
9. **Tyco / Simplex distributor authorisation letter** — strong proof point for the home page
10. FSAI, BNI, MSME registration certificates (optional, for a credentials page)

### Client &amp; project material
11. **Client logos** (Kusum Polyplast, Chiripal Poly Films, Prerana Chemical, Mahalaxmi Rubtech,
    Ratnamani Healthcare, Fastrack Dellcomm) — the projects page shows initials-based cards
    until real logos arrive
12. **Site photographs** of completed installations — panels, pump rooms, hydrant lines
13. Written permission to name clients publicly, if not already given
14. Any **awards** received, with photo/certificate, year and awarding body — no awards were
    found in the material supplied, so no awards section was invented

### Optional
15. Chairman / team photographs for the About page
16. Office exterior &amp; interior photos
17. Google Maps exact pin for the Ghatlodiya office (the map currently searches the address)
18. Social media links (LinkedIn / Facebook / Instagram) for the footer
