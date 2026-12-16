# Abeeb Power Technology Technical Architecture

**Status:** Proposed for approval  
**Scope:** Architecture and implementation boundaries only. No application code or routes are changed by this document.

## 1. Architecture goals

The site must support seven primary page types, product-specific detail URLs, accurate business information, and a WhatsApp-first enquiry journey. It should remain easy to extend as products and approved installation projects are added, without adding a server or unnecessary packages.

The architecture follows the supplied PRD and the approved [design system](./DESIGN-SYSTEM.md). It retains the existing React, Vite, React Router, JavaScript, and CSS-token setup.

### Decisions

- Keep the website as a client-rendered React application.
- Use React Router for the seven page types and parameterized product details.
- Keep approved business content in `src/data/`; keep reusable browser logic in `src/lib/`.
- Use one shared product detail template driven by product records.
- Keep WhatsApp as the order and enquiry handoff. No cart, checkout, payment gateway, accounts, database, or backend are proposed.
- Add no dependencies for the proposed architecture.
- Keep page composition in `src/pages/` and shared UI in `src/components/`. Avoid moving existing files just to impose a deeper folder tree.

## 2. Current workspace assessment

The requested architecture is substantially present:

| Concern | Current implementation |
|---|---|
| Application entry | `src/main.jsx` mounts React and `BrowserRouter` |
| Route table and shared shell | `src/App.jsx` defines routes, skip link, header, footer, floating WhatsApp, and scroll reset |
| Primary page types | `src/pages/` contains Home, About, Products, Product Details, Installation Services, Projects, Contact, and Not Found |
| Product data and helpers | `src/data/products.js` contains categories, product records, lookup, and price formatting |
| Business configuration | `src/data/siteConfig.js` contains contact information, navigation, brand, and confirmation flags |
| Project and testimonial data | `src/data/projects.js` and `src/data/testimonials.js` |
| Shared presentation | `src/components/` contains Header, Footer, ProductCard, ProjectGallery, ContactForm, SEO, image/section/CTA pieces, and WhatsApp actions |
| WhatsApp messages and link handling | `src/lib/whatsapp.js` centralizes URL creation, message templates, input cleanup, and optional analytics events |
| Design foundations | `src/styles/tokens.css` and `src/styles/global.css` |
| Static hosting | Vite build output and the existing SPA rewrite configuration |

Some visual sections are currently composed directly inside page components. A testimonial card, a distinct service-card component, and a standalone product-detail layout are not yet shared components. Their boundaries are specified below; implementation or extraction requires approval.

The existing `Header.jsx` currently owns both the header shell and responsive navigation. The proposed `Navigation` boundary makes that responsibility explicit; it can remain colocated until implementation shows that extracting it improves reuse or testing.

## 3. Application structure

Retain the existing file locations and extend them only when a clear reusable need arises:

```text
src/
  App.jsx                         Route table and shared application shell
  main.jsx                        React entry, BrowserRouter, global styles
  pages/
    Home.jsx
    About.jsx
    Products.jsx
    ProductDetails.jsx            Shared template selected by :slug
    InstallationServices.jsx
    Projects.jsx
    Contact.jsx
    NotFound.jsx
  components/
    Header.jsx                    Site header shell and responsive menu state
    [Navigation.jsx]              Proposed reusable primary navigation
    Footer.jsx
    WhatsApp.jsx                  WhatsApp link and floating action
    Pieces.jsx                    Section heading, image slot, CTA section
    ProductCard.jsx
    ProjectGallery.jsx
    ContactForm.jsx
    Seo.jsx
    [ServiceCard.jsx]              Add when service cards are shared
    [TestimonialCard.jsx]          Add only when verified testimonials exist
    [ProductDetailLayout.jsx]      Extract only if detail presentation needs reuse
  data/
    siteConfig.js
    products.js
    projects.js
    testimonials.js
  lib/
    whatsapp.js
  styles/
    tokens.css
    global.css
```

Bracketed files are proposed additions, not existing files. Keep the current flat component structure unless the number of related components makes grouping materially easier to navigate.

### Dependency direction

```text
main.jsx
  └── App.jsx
      ├── pages/ ──> components/
      ├── pages/ ──> data/
      ├── components/ ──> data/
      └── pages and components ──> lib/
```

Data modules must not import pages or UI components. Shared components receive content through props rather than embedding product, project, or testimonial facts. Pages compose those components and select data for their route.

## 4. Routes and page responsibilities

The seven primary page types include a single reusable Product Details template. Each product gets a URL, but does not require a separate hand-built page.

| Page type | Route | Main responsibility |
|---|---|---|
| Home | `/` | Introduce the business; feature products, installation, approved projects, and enquiry actions |
| About Us | `/about` | Explain verified company activity, customer groups, sourcing/production, and service coverage |
| Products | `/products` | Present categories and product records; show verified prices or “Request current price” |
| Product Details | `/products/:slug` | Look up one product and render its images, description, verified specifications, price, and enquiry action |
| Installation Services | `/solar-installation` | Explain confirmed installation services and invite a quote enquiry |
| Projects Gallery | `/projects` | Display real, approved project images and optional approved captions |
| Contact Us | `/contact` | Show approved contact channels and the validated WhatsApp handoff form |
| Not Found | `*` | Handle invalid routes and unknown product slugs |

The header navigation and footer links should derive from the same navigation data in `siteConfig.js`. Product detail routes remain outside the primary navigation and are reached from product cards and related links.

### Page composition

- **Home:** hero, verified trust highlights, product categories or featured products, installation introduction, real project preview, optional approved testimonials, final CTA.
- **About Us:** company overview, products and installation, accurate sourcing/production description, customer groups, coverage, CTA.
- **Products:** category navigation or grouping, product grid, price/availability only when confirmed, product-specific enquiry actions.
- **Product Details:** breadcrumb, product image/gallery, name and factual description, verified specifications, price fallback, confirmed warranty only, related products when available, WhatsApp enquiry.
- **Installation Services:** service overview, eligible customer groups, client-approved process, relevant real projects, coverage, quote CTA.
- **Projects Gallery:** real image collection, captions and categories only when approved, accessible image viewing, enquiry CTA.
- **Contact Us:** phone, WhatsApp, email, address and coverage from configuration; map only after pin verification; contact form with visible WhatsApp-send instructions.

## 5. Reusable component contracts

| Component | Responsibility and expected inputs |
|---|---|
| `Header` | Shared logo/header shell, mobile menu state, and WhatsApp CTA |
| `Navigation` | Primary route links from shared navigation data, active-route state, and mobile menu close behavior; may initially remain inside `Header` |
| `Footer` | Shared page links and approved phone, WhatsApp, email, address, and coverage data |
| `SectionHeading` | Heading and optional introductory copy; use semantic heading levels |
| `Hero` / page hero | Reusable visual frame with page-specific heading, concise supporting text, optional image, and one or two actions; content remains owned by each page |
| `ProductCard` | One product record; shows image placeholder when absent, verified details, price fallback, and product-specific WhatsApp message |
| `ProductDetailLayout` | Optional extracted layout for one product record; lookup and not-found handling stay at the route/page boundary |
| `ServiceCard` | One confirmed service offering; do not imply unapproved scope, timeline, capacity, savings, or outcomes |
| `ProjectGallery` | Approved project records; responsive thumbnails and keyboard-operable image viewer |
| `TestimonialCard` | A real, approved testimonial record only; omit the section or show a clearly non-testimonial empty state when data is absent |
| `CTASection` | Reusable conversion block receiving title, text, CTA label, message, and analytics event name |
| `WhatsAppLink` / floating action | Shared `waLink` utility, safe new-tab attributes, accessible label, optional analytics event |
| `ContactForm` | Client-side validation, input cleanup, clear field errors, and explicit WhatsApp handoff status; no implied server submission |
| `Seo` | Per-page title and description; canonical URL only when the production domain is verified |
| `Img` | Descriptive alt text, aspect ratio, lazy loading where appropriate, and neutral missing-image state |

Components remain presentation-focused. Route decisions, data lookup, and page-specific composition belong to pages; shared business facts belong to data modules.

## 6. Central data model

The existing JavaScript modules are the initial source of truth. No database or separate CMS is proposed.

### Company configuration — `siteConfig.js`

Owns the business name, tagline, owner when appropriate, confirmed domain, phone display and `tel:` value, WhatsApp international digits, email, approved address/map link, service coverage, social links, logo path, and primary navigation.

Unconfirmed values must remain `null` or absent and must not be presented as confirmed. In particular, warranty years/coverage and the reported founding year require confirmation before public display.

### Products — `products.js`

Each product record should support:

- Stable `slug` used by `/products/:slug`, unique within the catalogue.
- `category` referencing a known category slug.
- Name and factual short/long descriptions.
- Optional image paths and descriptive alt text.
- Optional verified specifications as `{ label, value }` entries.
- `price` as a numeric NGN amount or `null`.
- Optional verified availability and warranty details.
- Optional related product slugs, validated against existing records.

`price === null` means “Request current price”; it must never render as zero or a fabricated amount. Adding a product should require a data entry and approved assets, not a new route or page component.

### Projects — `projects.js`

Each project uses a stable `id`, real image path, descriptive `alt`, and optional approved title, location, category, and caption. Missing metadata stays `null`. Only real Abeeb Power work may appear as a completed project.

### Testimonials — `testimonials.js`

Each entry requires an approved quote and permission to publish, plus only the supplied customer name, role, or image. An empty array means no testimonial claim is rendered. Do not generate sample or placeholder testimonials.

### Services

Installation is currently the primary service and is composed on its page. Add a dedicated `services.js` data module only if the client confirms multiple distinct service offerings that need listing and reuse. Do not turn proposed process steps into established business promises without confirmation.

## 7. Integrations and data flow

### WhatsApp conversion

All CTA variants and the form use `src/lib/whatsapp.js` and the single configured international number. The helper URL-encodes message text. Product messages include the product name and displayed price when present; installation messages may include visitor-entered location; form messages contain only the fields needed for the visitor's own WhatsApp draft.

The contact form validates and cleans values in the browser, opens WhatsApp with a prefilled message, and tells the visitor they must press Send. There is no claim of message delivery, storage, email submission, or order completion.

### Other external services

- Phone and email use `tel:` and `mailto:` links from configuration.
- A map link/embed is conditional on the client verifying the exact pin.
- Analytics events are optional and only fire when an approved analytics integration is present; no tracking ID or analytics dependency is included by this proposal.
- No payment, CRM, inventory, authentication, or server integration is required for the initial release.

## 8. SEO, accessibility, performance, and deployment

- Give every page a unique title, description, single clear H1, semantic heading hierarchy, and meaningful image alt text.
- Continue using the existing `Seo` component; canonical URLs require a confirmed domain. The current client-rendered SPA updates metadata in the browser, so indexing expectations should be checked before launch. Pre-rendering or static generation is a separate decision and is not included here.
- Maintain the existing SPA hosting rewrite so direct navigation to nested routes resolves to `index.html`.
- Keep image ratios/dimensions stable; lazy-load below-the-fold media and never lazy-load the actual largest-contentful hero image by default.
- Maintain keyboard-operable navigation, gallery controls, visible focus, labelled forms, contrast, reduced-motion support, and a non-obstructive floating WhatsApp action.
- Validate and constrain form values before including them in the WhatsApp draft. Do not put credentials or private keys in browser code.

## 9. Extension and quality gates

Adding catalogue content should follow this path:

1. Add or update a verified product record and category in `products.js`.
2. Add approved files under the existing public image locations and reference them from the record.
3. Confirm product cards and `/products/:slug` resolve from data without adding a page-specific route.
4. Confirm missing price/specification/image states remain truthful and usable.
5. Test product enquiry text, navigation, accessibility, responsive layouts, and production build.

Before launch, verify all seven page types, unknown routes/slugs, internal links, form errors and successful handoff, WhatsApp number/message content, real assets, mobile layouts, metadata, contact details, and the production build. Client-dependent facts and assets remain tracked in [CLIENT-INPUT-CHECKLIST.md](./CLIENT-INPUT-CHECKLIST.md).

## 10. Approval boundary

This document records the proposed architecture only. No components, routes, data models, dependencies, or application files are added or refactored in this phase. Implementation begins only after the architecture is approved.
