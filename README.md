# Abeeb Power Technology

Responsive React website for Abeeb Power Technology. The site presents the company's products and installation services, and routes enquiries to WhatsApp.

## Run locally

```powershell
npm install
npm run dev
npm run build
```

## Deployment

The `main` branch deploys to GitHub Pages at
`https://easeemmy.github.io/ABEEB-POWER-SOLAR/` using `.github/workflows/deploy.yml`.
The workflow builds the app with its repository base path and adds a `404.html` fallback so
direct links to client-side routes work.

## Project map

- `src/pages/` contains the seven page types: Home, About, Products, Product Details, Installation Services, Projects, and Contact.
- `src/components/` contains shared navigation, forms, cards, gallery, SEO, and WhatsApp components.
- `src/data/` is the source of truth for business, product, project, and testimonial content.
- `src/lib/` contains shared helpers, including the WhatsApp URL builder.
- `public/assets/` contains the supplied brand logo and is the location for approved static assets.
- `PROJECT-ARCHITECTURE-ROADMAP.md` contains the supplied implementation roadmap.
- `TECHNICAL-ARCHITECTURE.md` documents the current architecture and proposed reusable boundaries.
- `CLIENT-INPUT-CHECKLIST.md` tracks confirmed business information and items still needing approval.
- `DESIGN-SYSTEM.md` documents the visual system; `src/styles/tokens.css` is its reusable token source.

## Client assets and confirmations

The supplied logo is installed at `public/assets/logo.png`. A transparent export is recommended for the final header and favicon. The product and installation photos described in the roadmap were not included with the supplied files; missing images remain neutral placeholders until those originals are provided.

Product prices, specifications, availability, warranty scope, founding year, final domain, map pin, social links, approved testimonials, and project captions remain unconfirmed. Keep these out of published claims until verified.

## Notes

- This is a client-rendered SPA; hosting must rewrite application routes to `index.html`.
- `public/_redirects` contains the Netlify rewrite.
- WhatsApp messages open prefilled; visitors must press Send themselves.
- No server, checkout, or analytics are configured.
