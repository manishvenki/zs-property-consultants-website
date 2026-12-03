# ZS Property Consultants

**Property Expertise. Professional Guidance. Trusted Management.**

[![React](https://img.shields.io/badge/React-19.3.1-171717?style=flat-square&logo=react&logoColor=D4AF37)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-171717?style=flat-square&logo=typescript&logoColor=D4AF37)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.1-171717?style=flat-square&logo=vite&logoColor=D4AF37)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-171717?style=flat-square&logo=tailwindcss&logoColor=D4AF37)](https://tailwindcss.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_React-1.86.0-171717?style=flat-square)](https://lucide.dev/)
[![Motion](https://img.shields.io/badge/Motion-14.14.0-171717?style=flat-square)](https://motion.dev/)

**Repository:** [https://github.com/manishvenki/zs-property-consultants-website](https://github.com/manishvenki/zs-property-consultants-website)

![ZS Property Consultants Homepage](docs/screenshots/homepage.png)

An official corporate website for **ZS Property Consultants**, a property and real estate consultancy based in Bengaluru, Karnataka, India, showcasing its property services, consultancy activities, client coordination, and approved property initiatives—built with React, TypeScript, Vite, and Tailwind CSS under a Modern South Indian Luxury visual identity.

---

## Project Overview

This repository delivers a static, frontend-only corporate website for **ZS Property Consultants**, focused exclusively on **Property & Real Estate Consultancy** in Bengaluru, Karnataka, India. It is intentionally architected without a backend server, database, CRM, or property marketplace, prioritizing clear property guidance, accessible navigation, an interactive office location map, and direct WhatsApp and email enquiry channels.

---

## Company Background

Operating from Bharathinagar in central Bengaluru (`#162, Seppings Road, Bharathinagar, Bengaluru, Karnataka – 560001, India`), **ZS Property Consultants** provides structured property consultancy and real estate guidance across residential and commercial property engagements. The firm emphasizes transparent dialogue, accurate property information coordination, and attentive support from initial discovery through documentation readiness and registration assistance—without acting as formal legal counsel or guaranteeing financial returns.

---

## Website Objectives

- **Establish Property Consultancy Identity:** Communicate ZS Property Consultants' positioning, advisory scope, vision, and mission clearly across desktop, tablet, and mobile viewports.
- **Clarify Approved Property Services:** Present all seven property consultancy services and six property coordination areas with transparent scope boundaries.
- **Present Approved Property Initiatives:** Showcase **ZS Connect**, an official property coordination initiative under ZS Property Consultants, accurately reflecting its development status.
- **Enable Direct Property Enquiries:** Provide a validated frontend enquiry workflow that prepares structured WhatsApp and email drafts alongside an interactive Google Maps office locator and one-click **Get Directions** link.
- **Maintain Static Deployment Readiness:** Deploy cleanly as a pure static bundle to Vercel, Netlify, or Cloudflare Pages with zero environment secrets or backend dependencies.

---

## Website Sections

| Section | Anchor | Component | Purpose |
| :--- | :--- | :--- | :--- |
| **Home (Hero)** | `#home` | [Hero.tsx](src/components/Hero.tsx) | Architectural twilight hero communicating property & real estate consultancy positioning |
| **About Us** | `#about` | [AboutSection.tsx](src/sections/AboutSection.tsx) | Company background, consultancy philosophy pillars, Vision, and Mission |
| **Our Services** | `#services` | [ServicesSection.tsx](src/sections/ServicesSection.tsx) | All seven approved property consultancy services with expandable scope notes and enquiry pre-selection |
| **What We Manage** | `#management` | [ManagementSection.tsx](src/sections/ManagementSection.tsx) | Six property coordination areas covering enquiries, buyer/seller alignment, site visits, and documentation |
| **Our Products** | `#products` | [ProductsSection.tsx](src/sections/ProductsSection.tsx) | Property initiatives section featuring **ZS Connect** (`In Development`) |
| **ZS Connect** | `#zs-connect` | [ZSConnectSection.tsx](src/sections/ZSConnectSection.tsx) | Dedicated overview of the official **ZS Connect** property coordination initiative |
| **Why Choose ZS** | `#why-choose-us` | [WhyChooseUsSection.tsx](src/sections/WhyChooseUsSection.tsx) | Six principle-led property consultancy commitments |
| **Contact & Map** | `#contact` / `#visit-office` | [ContactSection.tsx](src/components/ContactSection.tsx) | Office contact details, validated property enquiry form, and interactive Google Map |

---

## Services Offered

Defined centrally in [src/data/services.ts](src/data/services.ts):

1. **Property Buying Assistance** — Requirement discovery, location shortlisting, coordinated site visits, and structured offer communication across Bengaluru.
2. **Property Selling Assistance** — Property information organization, enquiry screening, guided viewing schedules, and transparent owner updates.
3. **Property Resale** — Secondary-market coordination for residential and commercial property transfers and handover alignment.
4. **Property Investment Consultancy** — Objective Bengaluru micro-market context and use-case evaluation (informational guidance only; no return guarantees).
5. **Property Documentation** — Administrative checklist organization, supporting record tracking, and structured handover coordination (not legal representation).
6. **Property Registration Assistance** — Pre-registration readiness, appointment scheduling, logistical coordination, and post-registration tracking support.
7. **General Property Consultation** — Exploratory one-on-one discussions covering Bengaluru locality options, property process timelines, and next steps.

---

## Key Implemented Features

- **Official Badge Branding & Favicons:** Renders [ZS Property Consultants Badge.png](src/logo/ZS%20Property%20Consultants%20Badge.png) with `object-contain` across the navbar, footer, and contact card, paired with `16×16`, `32×32`, `180×180` Apple touch icons, multi-resolution `favicon.ico`, and a `1200×630` Open Graph card ([og-image.png](public/og-image.png)).
- **Sticky Three-Zone Navigation:** Desktop navbar ([Navbar.tsx](src/components/Navbar.tsx)) featuring brand lockup (left), active-tracked section links (center), and **Business Enquiry** CTA (right), plus a mobile overlay drawer with `Escape` key handling, click-outside backdrop dismissal, and background scroll locking.
- **Floating Back-to-Top Control:** Reusable [BackToTopButton.tsx](src/components/BackToTopButton.tsx) appearing after scrolling `300px`, layered at `z-30` with desktop hover tooltip and `prefers-reduced-motion` support.
- **Accessible Motion & Optimized Media:** [MotionReveal.tsx](src/components/MotionReveal.tsx) respects system reduced-motion preferences, [SafeImage.tsx](src/components/SafeImage.tsx) serves WebP images with progressive JPEG fallbacks and error states, and below-the-fold sections lazy-load via `React.lazy`.
- **SEO, Manifest & Structured Data:** Configured in [index.html](index.html) with page title (`ZS Property Consultants | Property & Real Estate Consultancy in Bengaluru`), property consultancy meta description, `theme-color` (`#171717`), `robots`, Open Graph, Twitter/X card tags, `manifest.webmanifest`, and verified `RealEstateAgent` JSON-LD structured data.

---

## Interactive Map Integration

The **Visit Our Office** section inside [src/components/ContactSection.tsx](src/components/ContactSection.tsx) renders an interactive map of the Bengaluru office alongside complete contact details and a direct **Get Directions** button.

![Interactive Google Map Integration](docs/screenshots/map-integration.png)

### Implementation Details

- **Map Provider & Library:** Uses a standard public **Google Maps** `<iframe>` embed with zero third-party mapping NPM packages and zero Google Maps API keys required.
- **How the Map Is Rendered:** Rendered inside `#visit-office` in [src/components/ContactSection.tsx](src/components/ContactSection.tsx) using a responsive container (`lg:col-span-7` alongside a `lg:col-span-5` office card) with `w-full`, `h-[320px] sm:h-[380px] lg:h-full lg:min-h-[400px]`, `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, `allowFullScreen`, and an accessible `title` attribute.
- **Location & Coordinate Configuration:** Stored centrally in [src/data/siteConfig.ts](src/data/siteConfig.ts) under `siteConfig.contact.details`:
  - `fullAddress`: `#162, Seppings Road, Bharathinagar, Bengaluru, Karnataka – 560001, India.`
  - `googleMapsUrl`: `https://maps.app.goo.gl/zP6ai9B2p2BdtfiFA`
  - `googleMapsEmbedUrl`: `https://maps.google.com/maps?q=12.9916397,77.6096267&z=17&output=embed` (coordinates `12.9916397, 77.6096267` resolved directly from the supplied Google Maps share link for `#162, Seppings Rd, Bharathinagar, Bengaluru`).
- **Pins & Controls:** Displays the red Google Maps location marker directly on Seppings Road along with Google Maps zoom controls, satellite/map layer toggle, fullscreen toggle, and "Open in Maps" link.
- **Get Directions Action:** The **Get Directions** CTA button opens the exact supplied link (`https://maps.app.goo.gl/zP6ai9B2p2BdtfiFA`) in a new tab with `target="_blank"` and `rel="noopener noreferrer"`.
- **Responsive Behavior:** Uses a 12-column desktop grid (`5/7` split) that stacks vertically on mobile viewports (`< lg`) with a full-width map and zero horizontal overflow.

---

## Business Enquiry Workflow

Implemented in [src/components/BusinessEnquiryForm.tsx](src/components/BusinessEnquiryForm.tsx) and [src/lib/contactHelpers.ts](src/lib/contactHelpers.ts):

1. **Enquiry Inputs & Validation:** Collects `Full Name` (required), `Enquiry Area` (8 selectable categories, pre-fillable from Services and ZS Connect CTAs), `Phone Number`, `Email Address`, and `Requirement / Message` (required, minimum 15 characters). `validateEnquiryForm()` enforces at least one valid contact method (10–15 digit phone number or valid email address), highlights invalid inputs, clears inline errors dynamically as fields are corrected, and focuses the first invalid field on failed validation.
2. **Conditional Contact Buttons:**
   - **Phone number only** → Displays **Enquire via WhatsApp**.
   - **Email address only** → Displays **Enquire via Email**.
   - **Both supplied** → Displays both **Enquire via WhatsApp** and **Enquire via Email**.
   - **Neither supplied** → Displays both actions so attempting either triggers inline contact-method validation.
3. **Visitor Confirmation & Privacy:** Submitting never transmits data automatically and never stores customer information in `localStorage`, `sessionStorage`, or cookies. Form inputs remain preserved in React state if the visitor returns from WhatsApp or their email client, and a confirmation panel reminds the visitor to press **Send** in their chosen application alongside a **Copy Enquiry Details** fallback button.

---

## WhatsApp Integration

- **Configured Business Number:** `917676896491` (stored centrally in `siteConfig.contact.details.whatsappNumber` and normalized to digits-only international format by `normalizeWhatsAppNumber()`).
- **URL Construction:** `buildWhatsAppUrl()` builds `https://wa.me/917676896491?text=...` using `encodeURIComponent()` with the structured greeting, visitor name, selected enquiry area, phone, email, and requirement message.
- **Cross-Device Compatibility:** Supports WhatsApp mobile apps on iOS/Android as well as WhatsApp Web on desktop browsers, and requires the visitor to review and press **Send** inside WhatsApp.

---

## Email Integration

- **Configured Business Email:** `zspropertyconsultants76@gmail.com` (stored centrally in `siteConfig.contact.details.email`).
- **Draft Generation:** `buildMailtoUrl()` constructs a `mailto:zspropertyconsultants76@gmail.com?subject=...&body=...` link using `encodeURIComponent()` with subject `New Business Enquiry | ZS Property Consultants` and the structured plain-text enquiry body.
- **Manual Send Confirmation:** Opens the visitor's default email client as a prepared draft so the visitor reviews and clicks **Send** directly; a **Copy Enquiry Details** fallback (with selectable plain-text view if clipboard permissions are restricted) is also provided.

---

## Design System and Theme 03

**Theme 03 — Modern South Indian Luxury**

| Element | Specification |
| :--- | :--- |
| **Charcoal Black** | `#171717` (elevated surface `#202020`) |
| **Royal Gold** | `#D4AF37` (hover accent `#C29B27`) |
| **Ivory** | `#F5F0E6` (soft card surface `#FAF7F2`) |
| **Slate Grey** | `#777777` |
| **Primary Headings** | `Playfair Display` (Google Fonts) |
| **Body & UI Copy** | `Poppins` (Google Fonts) |
| **Visual Rhythm** | Strictly alternating Charcoal and Ivory sections with architectural hairline rules |

---

## Technology Stack

| Layer | Package / Tool | Version (`package.json`) |
| :--- | :--- | :--- |
| UI Framework | `react`, `react-dom` | `^19.3.1` |
| Language | `typescript` | `^7.0.2` |
| Build Tool & Dev Server | `vite`, `@vitejs/plugin-react` | `^8.4.1`, `^6.3.1` |
| Styling | `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` |
| Icons | `lucide-react` | `^1.86.0` |
| Motion & Reduced Motion | `motion` (`motion/react`) | `^14.14.0` |

---

## Project Architecture

- **Data-Driven Configuration (`src/data/`):** All business identity, contact details, Google Maps URLs, service definitions, management areas, products, and ZS Connect content live in typed TypeScript modules so non-structural updates require zero component edits.
- **Pure Helper Layer (`src/lib/`):** Validation, plain-text enquiry formatting, WhatsApp URL building, and `mailto:` draft generation are isolated in pure, side-effect-free TypeScript functions ([contactHelpers.ts](src/lib/contactHelpers.ts)).
- **Section & Component Separation (`src/sections/` & `src/components/`):** Page sections compose reusable UI primitives (`SectionHeading`, `MotionReveal`, `SafeImage`, `ServiceCard`, `ProductCard`, `BrandMark`, `BusinessEnquiryForm`, `BackToTopButton`) under [App.tsx](src/App.tsx) wrapped in `<MotionConfig reducedMotion="user">`.
- **Scroll-Aware Navigation Hook (`src/hooks/`):** [useActiveSection.ts](src/hooks/useActiveSection.ts) tracks section bounding positions and page bottom boundaries to keep navbar active states accurate during manual scrolling and smooth anchor jumps.

---

## Folder Structure

```text
docs/
  screenshots/                         # Verified production desktop & mobile screenshots
public/
  images/                              # WebP & progressive JPEG architectural photography
  _headers                             # Security headers for Netlify & Cloudflare Pages
  _redirects                           # SPA fallback rewrite for Cloudflare Pages
  apple-touch-icon.png                 # 180x180 official badge touch icon
  favicon-16x16.png                    # 16x16 official badge favicon
  favicon-32x32.png                    # 32x32 official badge favicon
  favicon.ico                          # Multi-size ICO (16x16 + 32x32) from official badge
  manifest.webmanifest                 # Web app manifest referencing official badge icons
  og-image.png                         # 1200x630 branded Open Graph / X social card
  robots.txt                           # Search crawler directives
  sitemap.xml                          # Domain-ready sitemap placeholder
src/
  components/
    BackToTopButton.tsx                # Floating circular Back-to-Top button
    BrandMark.tsx                      # Official ZS badge logo + wordmark lockup
    BusinessEnquiryForm.tsx            # Validated enquiry form (WhatsApp, Email, Copy)
    ContactSection.tsx                 # Contact channels, enquiry form, & Visit Our Office map
    Footer.tsx                         # Footer with navigation, address, phone, email, disclaimer
    Hero.tsx                           # Architectural hero section
    MotionReveal.tsx                   # Reduced-motion-aware scroll entrance wrapper
    Navbar.tsx                         # Sticky responsive desktop/mobile navigation bar
    ProductCard.tsx                    # Product / initiative card (vertical & horizontal)
    SafeImage.tsx                      # Picture/WebP lazy-loading image with fallback UI
    SectionHeading.tsx                 # Editorial heading with Royal Gold hairline accent
    ServiceCard.tsx                    # Expandable service card with Enquire CTA
  data/
    management.ts                      # Six operational management areas
    navigation.ts                      # Seven navigation anchor items
    products.ts                        # Active products & digital initiatives (ZS Connect)
    services.ts                        # Six consultancy service definitions
    siteConfig.ts                      # Brand, logo, About copy, contact, & Google Maps config
    whyChooseUs.ts                     # Six trust pillars
    zsConnect.ts                       # ZS Connect showcase content
  hooks/
    useActiveSection.ts                # Active section scroll listener
  lib/
    contactHelpers.ts                  # Form validation, mailto:, & WhatsApp URL builders
  logo/
    ZS Property Consultants Badge.png  # Official unmodified company badge asset
  sections/
    AboutSection.tsx
    ManagementSection.tsx
    ProductsSection.tsx
    ServicesSection.tsx
    WhyChooseUsSection.tsx
    ZSConnectSection.tsx
  styles/
    index.css                          # Tailwind CSS v4 @theme tokens & accessibility base styles
  App.tsx                              # Root app with lazy-loaded below-the-fold sections
  main.tsx
.env.example                           # Environment guidance (no secrets required)
index.html                             # SEO metadata, JSON-LD, favicons, & Google Fonts
netlify.toml                           # Netlify build, SPA redirect, & header config
package.json                           # Project dependencies & npm scripts
tsconfig.json                          # Strict TypeScript config
vercel.json                            # Vercel build, SPA rewrite, & header config
vite.config.ts                         # Vite plugins, LAN host, chunking, & build output
```

---

## Screenshots Gallery

All screenshots below were captured directly from the running production build (`npm run build` + `vite preview`) using headless Chromium at desktop (`1440×900`) and mobile (`390×844`) viewports.

| Section | Preview |
| :--- | :--- |
| **Homepage** | ![Homepage](docs/screenshots/homepage.png) |
| **About Us** | ![About Us](docs/screenshots/about.png) |
| **Our Services** | ![Services](docs/screenshots/services.png) |
| **What We Manage** | ![What We Manage](docs/screenshots/what-we-manage.png) |
| **Our Products** | ![Our Products](docs/screenshots/products.png) |
| **ZS Connect** | ![ZS Connect](docs/screenshots/zs-connect.png) |
| **Interactive Map** | ![Map Integration](docs/screenshots/map-integration.png) |
| **Contact & Enquiry Form** | ![Contact Section](docs/screenshots/contact.png) |
| **Mobile Homepage (`390×844`)** | ![Mobile Homepage](docs/screenshots/mobile-homepage.png) |

<details>
<summary>View Desktop Full-Page Screenshot</summary>

![Full-Page Desktop View](docs/screenshots/full-page.png)

</details>

---

## Local Development Setup

### Prerequisites

- **Node.js** `18+` (verified on `v20.20.0`)
- **npm** `9+` (verified on `11.7.0`)

### Clone, Install, and Start

```bash
git clone https://github.com/manishvenki/zs-property-consultants-website.git

cd zs-property-consultants-website

npm install

npm run dev
```

Available scripts from [package.json](package.json):

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server (`0.0.0.0:5173`, `strictPort: true`) |
| `npm run typecheck` | Run TypeScript static type checking (`tsc --noEmit`) |
| `npm run build` | Type-check and compile the production static bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build (`0.0.0.0:4173`) |
| `npm run preview:network` | Explicitly serve the production preview on `0.0.0.0:4173` for LAN devices |

---

## Local Network Access

[vite.config.ts](vite.config.ts) binds both the development server (`port: 5173`) and preview server (`port: 4173`) to `0.0.0.0` so phones, tablets, and laptops on the same Wi-Fi/LAN can access the live site.

```bash
npm run dev -- --host 0.0.0.0
```

When Vite starts, it detects your computer's local IPv4 address dynamically and prints both local and LAN URLs:

```text
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

- **Find Your IPv4 Manually:** Run `ipconfig` (Windows), `ipconfig getifaddr en0` (macOS), or `hostname -I` (Linux).
- **Firewall & Wi-Fi Isolation:** Keep both devices on the same private Wi-Fi network (not a guest Wi-Fi with AP/Client Isolation enabled). If inbound connections are blocked on Windows, allow ports `5173` / `4173` for the **Private** firewall profile rather than disabling the firewall, and never expose the development server to the public internet.

---

## Environment Configuration

This project uses **zero required `.env` environment variables** and requires **no API keys or secrets** (see [.env.example](.env.example)). All business identity, official contact channels, map links, services, and initiative metadata are configured in source-controlled TypeScript data files:

- [src/data/siteConfig.ts](src/data/siteConfig.ts) — Official badge import, phone (`+91 76768 96491`), email (`zspropertyconsultants76@gmail.com`), WhatsApp (`917676896491`), office address, and Google Maps URLs.
- [src/data/services.ts](src/data/services.ts) — Consultancy service items.
- [src/data/products.ts](src/data/products.ts) — Digital initiatives catalog.
- [src/data/zsConnect.ts](src/data/zsConnect.ts) — **ZS Connect** project details and status.

---

## Production Build

Run TypeScript validation and build the optimized static bundle:

```bash
npm run typecheck
npm run build
```

The production build outputs static assets (HTML, hashed CSS/JS bundles, official badge asset, favicons, Open Graph image, and architectural photography) into `dist/`. Preview the production build locally before deploying:

```bash
npm run preview
```

---

## Deployment Guide

Because `dist/` is a self-contained static site with no server runtime, deploy directly to any static hosting provider:

- **Vercel:** Configured via [vercel.json](vercel.json) (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, security headers included).
- **Netlify:** Configured via [netlify.toml](netlify.toml) (`command = "npm run build"`, `publish = "dist"`, security headers included).
- **Cloudflare Pages:** Set build command to `npm run build` and output directory to `dist` ([public/\_headers](public/_headers) supplies security headers and [public/\_redirects](public/_redirects) handles SPA fallback rewrites).

Before launching on a custom production domain, update the canonical URL placeholder in [index.html](index.html) and [public/sitemap.xml](public/sitemap.xml).

---

## Security and Privacy Notes

- **No Client-Side Storage of Customer Data:** The Business Enquiry Form never writes personal details to `localStorage`, `sessionStorage`, or cookies.
- **No Automated Transmission:** Enquiries are never sent automatically in the background; visitors explicitly review and press **Send** inside WhatsApp or their default email client.
- **Safe External Linking & Framing:** External links (`WhatsApp`, `Get Directions`, external project URLs) use `rel="noopener noreferrer"`; the Google Maps iframe uses `referrerPolicy="no-referrer-when-downgrade"`.
- **Response Security Headers:** Configured across [vercel.json](vercel.json), [netlify.toml](netlify.toml), and [public/\_headers](public/_headers) (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## Future Development

- Update `siteConfig.contact.details.businessHours` in [src/data/siteConfig.ts](src/data/siteConfig.ts) once final office consultation timings are confirmed.
- Update the canonical domain in [index.html](index.html) and [public/sitemap.xml](public/sitemap.xml) when the custom domain goes live.
- Publish confirmed **ZS Connect** milestones and set `externalProjectUrl` in [src/data/zsConnect.ts](src/data/zsConnect.ts) as the project progresses beyond development.

---

## Project Information

| Detail | Value |
| :--- | :--- |
| **Company** | ZS Property Consultants |
| **Industry** | Property & Real Estate Consultancy |
| **Positioning** | Property Expertise. Professional Guidance. Trusted Management. |
| **Location** | `#162, Seppings Road, Bharathinagar, Bengaluru, Karnataka – 560001, India` |
| **Business Phone & WhatsApp** | `+91 76768 96491` |
| **Official Email** | `zspropertyconsultants76@gmail.com` |
| **Google Maps Directions** | [Open in Google Maps](https://maps.app.goo.gl/zP6ai9B2p2BdtfiFA) |
| **Repository** | [manishvenki/zs-property-consultants-website](https://github.com/manishvenki/zs-property-consultants-website) |

---

## License and Copyright

&copy; 2026 **ZS Property Consultants**. All rights reserved. Proprietary corporate website and brand assets (`ZS Property Consultants Badge.png`).
