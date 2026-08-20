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
| `projects.html` | Full 18-client prequalification record with locations and systems delivered |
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
  brands/                Honeywell, Kirloskar, Kanex, Lubi, Asian Tubes, Tata Pipes,
                         Jindal, NewAge, Safex, AAAG, GST
  clients/               ONGC, Adani, Piramal, Tirex, RBZ Jewellers
  memberships/           FSAI, BNI, MSME, ISO 9001:2015, AIFSSCB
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

### Client logos — 13 of 18 still missing
Supplied and live: **ONGC, Adani, Piramal School of Leadership, Tirex, RBZ Jewellers.**
Still needed to complete the wall:

Kusum Polyplast · Chiripal Poly Films · Prerana Chemical · Mahalaxmi Rubtech ·
Ratnamani Healthcare · Fastrack Dealcomm · Jindal Worldwide · Siemens Energy ·
Poddar Pigment · Pharmamax Healthcare · TCI Express · Wonder Cement · Om Logistics

Drop each into `assets/clients/<name>.png` (roughly 220px tall, white or transparent
background) and add one `<figure class="logo-cell">` line to the wall in `index.html`
and `projects.html`.

### Photographs missing from the product catalogue
Two cards show a styled "photo to be added" placeholder:

1. **Wireless fire alarm system** — panel + radio detectors/call points
2. **Dry powder & water mist system** — skid, nozzles or an installed system

Low-resolution (taken from the profile PDF) and worth replacing with real site photos:
fire pump set, sprinkler heads & flexible droppers, foam system, deluge system.

### Branding & credentials
3. **Original JS logo file** (PNG/AI/SVG, no watermark) — the header uses a vector
   recreation because the only available copy is watermarked
4. **ISO 9001:2015 certificate** scan — so the badge can link to the real document
5. Site photographs of completed installations

### Decisions to confirm
6. **Dealership claims are now removed site-wide.** Both the "Authorised Tyco Distributor —
   Gujarat Region" banner *and* the Ansul "Dealer for Gujarat" line were taken down. If the
   Ansul dealership should stay, say so — it is a genuine selling point.
7. **Jaydip Suthar was removed** from the contacts. He appeared in the older profile but not
   the updated one; Amit Bamaniya (+91 70467 13724) was added in his place.
8. **BNI is still shown** in the credentials wall. The updated profile's "Proud Member Of"
   page lists only MSME, FSAI, AIFSSCB and ISO — BNI comes from the email signature and the
   earlier gallery. Confirm whether it should stay.
9. **Contact-person names are deliberately not published.** The profile lists a contact
   person per client (Maulik Patel, Amarjit Singh, etc.); publishing third-party staff names
   on a public site is a privacy risk, so only company and location are shown.
10. **ONGC, Tirex and RBZ Jewellers have no location or system detail** in any document —
    they are listed by name only. Send the details and they will match the other rows.
11. Any **awards**, with photo, year and awarding body — none were found in the material,
    so no awards section was invented.

### Optional
12. Chairman / team photographs, office photos
13. Google Maps exact pin for the Ghatlodia office
14. Social media links for the footer
