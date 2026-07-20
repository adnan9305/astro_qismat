# AstroQismat — Premium Astrology Brand Website

**Tagline:** *Your Destiny Begins Here*

A static, framework-free (HTML5 / CSS3 / Vanilla JS) marketing website for AstroQismat, a premium astrology consultation brand. This site does **not** sell products directly — its job is to build trust, explain services, and drive leads and bookings. All shopping happens on a separate Shopify store, linked from the **Store** menu item and CTA buttons.

---

## 1. File Structure

```
astroqismat/
├── index.html              Homepage
├── about.html               About page
├── services.html            Services page
├── store.html                Store redirect page
├── contact.html              Contact page
├── assets/
│   ├── css/
│   │   ├── style.css         Core styles, design tokens, components
│   │   └── responsive.css    Media queries / mobile breakpoints
│   ├── js/
│   │   ├── main.js           Nav, modal, forms, FAQ, testimonial slider
│   │   └── animations.js     Scroll reveal, parallax, stars, cursor glow
│   └── images/                (placeholder — add real photography/artwork here)
└── README.md
```

No build step is required. Every page is plain HTML that links directly to the shared CSS/JS files, so the whole folder can be uploaded as-is to any static host (Netlify, Vercel, cPanel, S3, GitHub Pages, etc.) or handed to a developer to template into a CMS.

---

## 2. Connecting Your Shopify Store

This site intentionally contains **no product pages, cart, or checkout** — those live on Shopify. To connect your real store:

1. Open `assets/js/main.js`.
2. Find this line near the top of the file:
   ```js
   const SHOPIFY_STORE_URL = "https://your-shopify-store-url.com";
   ```
3. Replace the placeholder with your real Shopify storefront URL, e.g.
   ```js
   const SHOPIFY_STORE_URL = "https://astroqismat.myshopify.com";
   ```

Every element with the attribute `data-shopify-link` (currently the **Visit Shopify Store** button on `store.html`) will automatically use this URL and open it in a new tab. You do not need to edit any HTML files to update the store link.

The **Store** navigation link itself points to `store.html` (an internal landing page explaining the redirect); the big gold CTA button on that page is what sends visitors to Shopify.

---

## 3. Booking Consultation Flow

Every "Book Consultation" button opens a lightweight modal (`#bookingModal`) with a simple form (name, phone, service, preferred date). On submit, it currently shows an in-page confirmation message — no data is sent anywhere yet.

To connect it to a real backend, form service (e.g. Formspree, Google Sheets via Apps Script), or CRM:

- Open `assets/js/main.js` → `initBookingModal()` and `initContactForm()`.
- Replace the `e.preventDefault(); ... setTimeout(...)` demo logic with a `fetch()` call to your endpoint.

---

## 4. Customization Notes

- **Colors, fonts, spacing** are defined as CSS custom properties at the top of `assets/css/style.css` under `:root`. Change a value once and it updates across every page.
- **Fonts** are loaded from Google Fonts in the `<head>` of each page (Cinzel, Playfair Display, Inter). Swap the `<link>` tags if you prefer to self-host fonts.
- **Zodiac wheel / constellation graphics** are hand-coded inline SVG (no image files needed), so they stay crisp at any size and are easy to recolor by editing `stroke`/`fill` values.
- **Images folder** (`assets/images/`) is currently empty — the design uses SVG illustrations and gradients in place of photography so the site works out of the box. Drop in real photos/product shots and reference them from the HTML where desired.

---

## 5. Browser & Accessibility Notes

- Pure HTML/CSS/JS — no framework, no build tools, no dependencies beyond Google Fonts.
- Respects `prefers-reduced-motion` (disables parallax, cursor glow, and shortens transitions).
- Visible keyboard focus states on all interactive elements.
- Mobile-first responsive breakpoints in `responsive.css` (tested down to ~360px width).

---

## 6. Client Documentation

A full brand & UI documentation Word file (`AstroQismat_Website_Documentation.docx`) is provided separately, covering brand identity, color palette, typography, sitemap, wireframes, component library, animation guide, SEO strategy, and the future Shopify integration guide.
