# ZS Property Consultants — Corporate Website

Official frontend corporate website for **ZS Property Consultants**, a real-estate consultancy based in Bengaluru, Karnataka, India.

Designed with a **Modern South Indian Luxury** aesthetic (Theme 03), this static web application communicates the consultancy's corporate identity, property advisory services, operational coordination areas, and the official **ZS Connect** initiative—without any backend, database, property marketplace, or browser-side customer data storage.

![ZS Property Consultants Homepage](docs/screenshots/homepage.png)

---

## Website Showcase

| Services Overview | Official ZS Connect Project |
| :---: | :---: |
| ![Our Services Section](docs/screenshots/services.png) | ![ZS Connect Section](docs/screenshots/zs-connect.png) |

| Contact & Business Enquiry | Mobile Responsive View |
| :---: | :---: |
| ![Contact & Business Enquiry Section](docs/screenshots/contact.png) | ![Mobile Homepage Layout](docs/screenshots/mobile.png) |

---

## Key Highlights

- **Corporate Presence & Architecture**: Eight alternating Charcoal (`#171717`) and Ivory (`#F5F0E6`) sections covering Home, About Us, Our Services, What We Manage, Our Products & Digital Initiatives, ZS Connect, Why Choose ZS, and Contact Us.
- **Official Brand Integration**: Displays the official `ZS Property Consultants Badge.png` asset cleanly across the sticky desktop/mobile navbar, footer, contact office card, and browser favicon.
- **Premium Navigation & Floating Back-to-Top**: Sticky three-zone header with active section tracking, accessible mobile overlay drawer (Escape, click-outside dismissal, and scroll lock), and a floating circular **Back to Top** button ([BackToTopButton.tsx](src/components/BackToTopButton.tsx)).
- **Frontend-Only Business Enquiry Workflow**:
  - Client-side validation requiring Full Name, Enquiry Area, Requirement/Message, and at least one valid contact method (Phone Number or Email Address).
  - Conditional **Enquire via WhatsApp** (`https://wa.me/917676896491?text=...`) and **Enquire via Email** (`mailto:zspropertyconsultants76@gmail.com?subject=...&body=...`) actions based on the visitor's provided contact details, plus a **Copy Enquiry Details** fallback.
  - Strictly privacy-preserving: never saves enquiry inputs in `localStorage`, `sessionStorage`, or cookies, and clearly informs visitors to press **Send** in WhatsApp or their email client.
- **LAN Device Testing Ready**: Configured in [vite.config.ts](vite.config.ts) to bind on `0.0.0.0` so mobile and tablet devices on the same Wi-Fi network can preview the site directly.

---

## Brand Identity (Theme 03 — Premium South Indian Luxury)

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Charcoal Black** | `#171717` | Primary dark surfaces, header, footer, primary dark ink |
| **Royal Gold** | `#D4AF37` | Hairline rules, active navigation accents, primary CTAs |
| **Ivory** | `#F5F0E6` | Light section backgrounds and primary text on dark surfaces |
| **Slate Grey** | `#777777` | Secondary body copy on light backgrounds |
| **Heading Typography** | `Playfair Display` | Editorial display titles and section headings |
| **Body Typography** | `Poppins` | Body text, navigation links, forms, and UI labels |

---

## Technology Stack

Verified directly against [package.json](package.json):

- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`)
- **TypeScript** (`^7.0.2`)
- **Vite** (`^8.4.1`) & **@vitejs/plugin-react** (`^6.3.1`)
- **Tailwind CSS** (`^4.3.5`) via `@tailwindcss/vite`
- **Lucide React** (`^1.86.0`) for UI icons
- **Motion** (`^14.14.0`, `motion/react`) with `prefers-reduced-motion` support

---

## Project Structure

```text
docs/
  screenshots/                         # Verified desktop & mobile screenshots for README
public/
  images/                              # Centralized architectural photography assets
  logos/                               # Optional directory for additional logo assets
  _headers                             # Security headers for Netlify / Cloudflare Pages
  favicon.ico                          # Legacy favicon fallback
  robots.txt                           # Search crawler directives
  sitemap.xml                          # Base sitemap (update canonical URL before launch)
src/
  components/
    BackToTopButton.tsx                # Floating Back-to-Top button with scroll visibility
    BrandMark.tsx                      # Official ZS badge logo + brand wordmark component
    BusinessEnquiryForm.tsx            # Validated frontend enquiry form (WhatsApp, Email, Copy)
    ContactSection.tsx                 # Consultancy office channels & enquiry form layout
    Footer.tsx                         # Corporate footer with navigation & advisory disclaimer
    Hero.tsx                           # Hero banner with architectural backdrop & CTAs
    MotionReveal.tsx                   # Subtle scroll reveal respecting reduced-motion settings
    Navbar.tsx                         # Sticky responsive navigation with active state & mobile drawer
    ProductCard.tsx                    # Product / digital initiative card (vertical & horizontal)
    SafeImage.tsx                      # Lazy-loading image component with layout-safe fallback
    SectionHeading.tsx                 # Editorial section header with Royal Gold accent
    ServiceCard.tsx                    # Expandable consultancy service card
  data/
    management.ts                      # "What We Manage" operational coordination areas
    navigation.ts                      # Header & footer navigation links
    products.ts                        # Products & digital initiatives catalog
    services.ts                        # Six core property consultancy services
    siteConfig.ts                      # Central brand, logo, About copy, & contact configuration
    whyChooseUs.ts                     # "Why Choose ZS" trust pillars
    zsConnect.ts                       # Official ZS Connect project details
  hooks/
    useActiveSection.ts                # Scroll-position hook for active navigation highlight
  lib/
    contactHelpers.ts                  # Validation, mailto:, and WhatsApp URL builders
  logo/
    ZS Property Consultants Badge.png  # Official company badge logo asset
  sections/
    AboutSection.tsx
    ManagementSection.tsx
    ProductsSection.tsx
    ServicesSection.tsx
    WhyChooseUsSection.tsx
    ZSConnectSection.tsx
  styles/
    index.css                          # Tailwind v4 theme tokens & base accessibility styles
  App.tsx
  main.tsx
index.html
netlify.toml
package.json
tsconfig.json
vercel.json
vite.config.ts
```

---

## Local Setup & Development

### Prerequisites

- **Node.js** `18+` (verified on Node `v20.20.0`)
- **npm** `9+` (verified on npm `11.7.0`)

### Installation & Available Scripts

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (listens on 0.0.0.0:5173)
npm run dev

# 3. Run TypeScript type checks
npm run typecheck

# 4. Build production bundle (outputs static site to dist/)
npm run build

# 5. Preview the production build locally
npm run preview

# 6. Preview the production build on your local Wi-Fi / LAN (0.0.0.0:4173)
npm run preview:network
```

---

## Run on the Local Network

You can run **ZS Property Consultants** on one host computer and test it live on phones, tablets, or other laptops connected to the same local Wi-Fi or LAN network.

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server (or LAN Preview)

```bash
npm run dev
```

Vite is configured in [vite.config.ts](vite.config.ts) to bind to `0.0.0.0` on port `5173` (`strictPort: true`). When the server starts, Vite detects your machine's local IPv4 address and displays both URLs in the terminal:

```text
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

To preview the production bundle over your local network instead of the dev server:

```bash
npm run build
npm run preview:network
```

This serves `dist/` on `0.0.0.0:4173` (`http://192.168.x.x:4173/`).

### 3. Find the Host Computer's IPv4 Address (If Needed)

Because local DHCP IP addresses can change when switching networks, verify your current IPv4 address using:

- **Windows (PowerShell / Command Prompt):**
  ```powershell
  ipconfig
  ```
  Check the **IPv4 Address** under your active **Wireless LAN adapter Wi-Fi** or **Ethernet** section (for example, `192.168.1.6`).
- **macOS:**
  ```bash
  ipconfig getifaddr en0
  ```
- **Linux:**
  ```bash
  hostname -I
  ```

### 4. Access the Website From a Mobile Device

1. Connect your mobile device to the **exact same Wi-Fi network / subnet** as the host computer.
2. Open a browser on your mobile device and navigate to the `Network` URL displayed by Vite (e.g., `http://192.168.x.x:5173`).

### 5. Network, Firewall, and Troubleshooting

- **Same Local Network Required:** Keep the server on your private local network only. Do **not** expose the Vite development server to the public internet (for example, via router port forwarding).
- **Allow Port Access in Your Firewall (Do Not Disable the Firewall):** If devices cannot reach the URL, add inbound allow rules for the Private network profile:
  ```powershell
  New-NetFirewallRule -DisplayName "Vite Local Dev (5173)" -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow -Profile Private
  New-NetFirewallRule -DisplayName "Vite Local Preview (4173)" -Direction Inbound -Protocol TCP -LocalPort 4173 -Action Allow -Profile Private
  ```
  Also ensure your Windows Wi-Fi connection profile is set to **Private** rather than **Public**.
- **Guest Wi-Fi & AP/Client Isolation:** Guest networks, corporate Wi-Fi, and some mobile hotspots enable **Client / AP Isolation**, which blocks device-to-device traffic. Use a standard private Wi-Fi network for local device testing.

---

## Configuring Business Content & Assets

- **Contact & Brand Settings ([src/data/siteConfig.ts](src/data/siteConfig.ts))**: Update `phoneDisplay`, `phoneHref` (`+917676896491`), `email` (`zspropertyconsultants76@gmail.com`), `whatsappNumber` (`917676896491`), Bengaluru office street address, consultation hours, or swap the imported `officialBadgeLogo` asset.
- **Services ([src/data/services.ts](src/data/services.ts))**: Edit service descriptions, focus areas, and advisory scope notes.
- **Products & Initiatives ([src/data/products.ts](src/data/products.ts))**: Extend `productsData` as new confirmed initiatives are introduced (supported statuses: `'In Development'`, `'Under Maintenance'`, `'Coming Soon'`, `'Available'`).
- **ZS Connect ([src/data/zsConnect.ts](src/data/zsConnect.ts))**: Update confirmed project highlights, status, or set `externalProjectUrl` when a dedicated portal URL launches.
- **SEO Files**: Update the canonical domain in [public/sitemap.xml](public/sitemap.xml) before production launch.

---

## Deployment

`npm run build` outputs a fully static site to `dist/` with no backend dependency:

- **Vercel**: Auto-configured via [vercel.json](vercel.json) (`npm run build` → `dist`).
- **Netlify**: Auto-configured via [netlify.toml](netlify.toml) (`npm run build` → `dist`).
- **Cloudflare Pages**: Build command `npm run build`, output directory `dist` (security headers provided in [public/_headers](public/_headers)).
