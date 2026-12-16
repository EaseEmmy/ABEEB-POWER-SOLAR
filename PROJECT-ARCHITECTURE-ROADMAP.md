# Abeeb Power Technology — Step-by-Step Architecture & Build Roadmap

## 1. Product definition

Build a seven-page, responsive solar-energy business website for Abeeb Power Technology. The website uses the Voltzen website as a design reference for section rhythm and conversion structure, while preserving Abeeb Power's own brand, facts, images, and WhatsApp-first sales journey.

### Primary outcome
Increase qualified product and installation enquiries through WhatsApp.

### Not in scope
- Online checkout
- Payment gateway
- Customer accounts
- Shopping cart
- Inventory management
- Automatic order fulfilment
- Fabricated reviews, case studies, or business statistics

## 2. Reference analysis and adaptation

Reference: https://voltzen.framer.website/?via=diversekit

The reference page includes a solar-focused hero, company introduction, service cards, a multi-step solar process, pricing plans, project gallery, maintenance/support content, testimonials, and a blog/insights area.

### Adaptation map

| Voltzen pattern | Abeeb Power adaptation |
|---|---|
| Solar hero | Abeeb hero with `Light Up Everything` and WhatsApp CTA |
| Who we are | Verified company introduction |
| Service cards | Product categories and installation service |
| How it works | Proposed enquiry-to-installation process, confirm with client |
| Pricing plans | Product catalogue with verified NGN prices or `Request current price` |
| Project showcase | Real Abeeb installation photos only |
| Maintenance/support | Confirmed after-sales support; do not promise unverified services |
| Testimonials | Real approved customer feedback only; otherwise omit/empty state |
| Blog | Optional later phase, only with a content owner and publishing plan |

## 3. Seven-page information architecture

```text
Home
├── About Us
├── Products
│   └── Product Detail (reusable dynamic template)
├── Installation Services
├── Projects / Installation Gallery
└── Contact Us
```

The seven primary page types are Home, About, Products, Product Details, Installation Services, Projects, and Contact. Dynamic product detail URLs may exist for each verified product.

### Navigation

Desktop:
- Logo
- Home
- About
- Products
- Installation
- Projects
- Contact
- Primary `Chat on WhatsApp` CTA

Mobile:
- Logo
- Accessible menu toggle
- Navigation drawer/panel
- Persistent WhatsApp action where it does not obstruct content

## 4. Page-level architecture

### Home
1. Header/navigation
2. Hero headline, short value proposition, primary WhatsApp CTA, secondary product CTA
3. Trust strip using only verified facts: 2-year warranty (coverage to be confirmed), nationwide enquiry/service coverage, competitive pricing, after-sales support
4. Product category cards: lithium batteries, inverters, solar charge controllers
5. Installation services feature
6. How the process works
7. Featured real projects
8. Why choose Abeeb Power
9. Testimonials only when approved
10. Final CTA
11. Footer

### About
1. Page hero
2. Company overview
3. What the business supplies and installs
4. Product sourcing/production explanation
5. Customer groups served
6. Competitive pricing and after-sales support
7. Nationwide coverage
8. CTA

### Products
1. Page introduction
2. Category filters or category sections
3. Product grid
4. Price or `Request current price`
5. Product details link
6. WhatsApp enquiry CTA

### Product detail template
1. Breadcrumbs
2. Product image/gallery
3. Name and verified description
4. Price or `Request current price`
5. Verified specifications
6. Confirmed warranty note
7. WhatsApp enquiry with product-specific message
8. Related products, if real data exists

### Installation Services
1. Service hero
2. Service overview
3. Customer/property types
4. Proposed installation journey, subject to client confirmation
5. Relevant real project images
6. Nationwide enquiry coverage
7. Request a quote CTA

### Projects
1. Gallery introduction
2. Real client project photos
3. Approved captions/location/project types only
4. Accessible image viewer/lightbox
5. WhatsApp CTA

### Contact
1. Contact details
2. Contact form
3. WhatsApp and phone actions
4. Email action
5. Verified map/location
6. Service coverage note

## 5. System architecture

### Preferred approach

First inspect the existing repository. Keep its current framework and deployment configuration if they are healthy. If no application exists, choose a lightweight modern component-based frontend such as React with TypeScript and a standard build tool. Do not add a backend or database for the initial release.

### Logical layers

1. **Presentation layer:** page routes and section composition.
2. **Component layer:** header, footer, cards, CTA, forms, gallery, navigation.
3. **Content layer:** business configuration, product data, project data, testimonials.
4. **Utility layer:** WhatsApp URL builder, form validation, SEO helpers.
5. **Static asset layer:** logo, product photos, project photos, icons.

### Suggested repository structure

```text
project-root/
├── AGENTS.md
├── README.md
├── .agents/
│   ├── rules/
│   └── skills/
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── products/
│   │   └── projects/
│   ├── icons/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── app/ or pages/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── sections/
│   │   ├── products/
│   │   ├── projects/
│   │   ├── forms/
│   │   └── shared/
│   ├── data/
│   │   ├── site-config
│   │   ├── products
│   │   ├── projects
│   │   └── testimonials
│   ├── lib/
│   │   ├── whatsapp
│   │   ├── validation
│   │   └── seo
│   ├── styles/
│   └── types/
└── package.json
```

Adapt the tree to the actual framework and repository conventions.

## 6. Content/data architecture

### Central site configuration

Store the business name, tagline, phone, WhatsApp digits, email, address, coverage statement, social links, and approved brand colours in one central configuration object.

### Product data

Each product record should support:
- stable ID
- slug
- name
- category
- short and long descriptions
- primary image and optional gallery
- verified specifications
- price in NGN or null
- optional stock status
- verified warranty text

Rendering rule: null price means `Request current price`. Do not invent price values.

### Project data

Each project record should contain only supplied and approved information. At minimum, use the real image and descriptive alt text. Location, project type, project title, and description remain optional until verified.

### Testimonials

No testimonial content was supplied. Build the component only if needed, but do not populate it with fictional customers or placeholder quotes that look real.

## 7. WhatsApp conversion architecture

### Number
- Local display: `08027887020`
- International digits: `2348027887020`
- Base URL: `https://wa.me/2348027887020`

### Single utility

Create one helper that:
1. Accepts a message string.
2. Encodes it safely using URL encoding.
3. Returns the `wa.me` URL with `?text=`.
4. Is reused by every CTA and form.

### Message contexts

General:
`Hello Abeeb Power Technology, I visited your website and would like to make an enquiry. Please assist me.`

Product:
`Hello Abeeb Power Technology, I am interested in [Product Name]. Please share the current price, specifications, availability, and delivery details.`

Installation:
`Hello Abeeb Power Technology, I am interested in solar installation. My location is [Location]. Please let me know how to proceed with an assessment and quotation.`

Contact form:
Include visitor name, phone, optional email, enquiry type, interest, location, and message.

### Form behaviour

- Validate required fields.
- Trim values.
- Build a readable message.
- Open WhatsApp in a new tab/window.
- Clearly tell the visitor to press Send in WhatsApp.
- Do not claim server storage or automatic delivery.

## 8. Asset architecture

Create the following asset locations:

```text
public/images/brand/
public/images/products/
public/images/projects/
public/icons/
```

Expected client assets:
- Abeeb Power logo with A monogram, orbital ring, lightning bolt.
- Product photo: `IMG_20251229_163901_691.jpg`
- Installation photo: `IMG-20261201-WA0001.jpg`

The files must be copied into the project from the user's supplied originals. Do not fabricate file contents or assume a screenshot is a clean logo export. Request transparent PNG/SVG for final production.

Use stock/illustrative imagery only as generic context, never as evidence of Abeeb Power's completed work.

## 9. Step-by-step execution plan

### Phase 0 — Repository reconnaissance
- Inspect project files and package scripts.
- Identify framework, routing, styling system, and deployment setup.
- Identify existing assets.
- Do not overwrite existing work.
- Deliver an implementation plan and list blockers.

**Exit gate:** Existing setup understood; no destructive changes made.

### Phase 1 — Content and asset model
- Create central site configuration.
- Define product/project/testimonial types or schemas.
- Add supplied assets to appropriate folders.
- Mark unknown product data as missing.
- Create a client-input checklist.

**Exit gate:** All displayed content is traceable to supplied facts or clearly marked as pending.

### Phase 2 — Design foundation
- Define colour, typography, spacing, container, radius, shadow, and breakpoint tokens.
- Build button variants and card primitives.
- Establish image ratios.
- Define dark and light section patterns.

**Exit gate:** A consistent design system is visible before page-by-page build.

### Phase 3 — Shared application shell
- Implement header and responsive navigation.
- Implement footer.
- Implement WhatsApp floating action.
- Implement reusable CTA section.
- Implement page container and section wrappers.

**Exit gate:** Navigation works at mobile and desktop sizes.

### Phase 4 — Core pages
Build in this order:
1. Home
2. Products
3. Product detail template
4. Installation Services
5. Projects
6. About
7. Contact

Build each page from reusable sections. Do not fill missing content with invented claims.

**Exit gate:** All required routes render and have correct page titles/headings.

### Phase 5 — Functional integrations
- Central WhatsApp URL helper.
- Product-specific WhatsApp messages.
- Installation quote message.
- Contact form validation and WhatsApp handoff.
- Click-to-call and click-to-email.
- Gallery/lightbox keyboard and touch support.
- Google Maps only after exact location verification.

**Exit gate:** Every interaction has been manually tested.

### Phase 6 — SEO, accessibility, performance
- Page-specific title and description.
- Semantic headings and landmarks.
- Image alt text.
- Sitemap and robots.txt.
- Canonical URL after domain is known.
- Open Graph metadata.
- Structured data only for verified facts.
- Image optimisation and lazy loading.
- Keyboard, focus, contrast, reduced-motion checks.
- Core Web Vitals review.

**Exit gate:** No major accessibility, SEO, or performance blocker remains.

### Phase 7 — Quality assurance
- Test all seven page types.
- Test all internal links.
- Test all WhatsApp messages and number.
- Test form edge cases.
- Test mobile/tablet/desktop widths.
- Check image loading and broken assets.
- Check browser console.
- Run lint/typecheck/test/build scripts available in project.

**Exit gate:** Production build succeeds and critical user journeys work.

### Phase 8 — Client review and launch preparation
- Present staging preview.
- Collect product prices/specifications and warranty confirmation.
- Confirm founding year.
- Confirm domain.
- Confirm address/map pin.
- Replace temporary logo asset with clean export.
- Obtain approval for testimonials/project captions.
- Prepare deployment checklist.

**Exit gate:** Client approvals and launch dependencies are documented.

### Phase 9 — Deployment and handoff
Only after explicit approval:
- Deploy using the existing hosting workflow.
- Connect the approved domain.
- Verify HTTPS.
- Test production URLs and WhatsApp links.
- Submit sitemap to Search Console when access is available.
- Provide source code and maintenance notes.

## 10. Responsive and interaction acceptance tests

- Header navigation is usable with keyboard and touch.
- No horizontal page overflow at 320px and above.
- Product cards stack correctly on small screens.
- Images preserve intended aspect ratios.
- Floating WhatsApp action does not cover form controls or key content.
- WhatsApp links open the correct number.
- Product message contains correct product name.
- Contact form rejects missing required fields.
- Form handoff includes all relevant entered details.
- Visitor is told to press Send in WhatsApp.
- Gallery can be opened and closed accessibly.
- Reduced-motion preference is respected.

## 11. Outstanding client inputs

- Exact company founding year (questionnaire says `14`).
- Final domain name (email address was mistakenly supplied as preferred website name).
- Clean transparent PNG or SVG logo.
- Product names, brands, capacities, specifications, and actual prices.
- Confirmation of warranty scope and exclusions.
- Product stock/availability policy.
- More real installation photographs.
- Approved project captions and locations.
- Genuine testimonials and publishing permission.
- Clarification of certification/licence response (`f`).
- Verified Google Maps pin.
- Confirmation of phone/WhatsApp contact details.
- Social media links.

## 12. Launch definition

The website is launch-ready when the seven primary page types are complete, all content is accurate, the WhatsApp journey works, mobile/desktop layouts pass QA, SEO fundamentals are present, the production build succeeds, the client approves the content, and domain/assets are confirmed.
