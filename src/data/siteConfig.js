// Single source of truth for business facts. Edit here, not in components.
// Anything not confirmed by the client stays null/flagged — never invent values.
export const publicAsset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const siteConfig = {
  name: "Abeeb Power Technology",
  tagline: "Light Up Everything.",
  owner: "Olatinde Abeeb",
  domain: "easeemmy.github.io",
  phone: { display: "07041749302", tel: "+2347041749302" },
  whatsapp: { display: "08027887020", intl: "2348027887020" },
  email: "abeebpowersolution@gmail.com",
  address: "22 Oshodi Road, Oshodi, Lagos, Nigeria",
  mapUrl: null, // TODO: verified Google Maps link/pin
  coverage: "All 36 states in Nigeria",
  warranty: { years: 2, confirmed: false }, // TODO: confirm what the warranty covers
  foundedYear: null, // TODO: confirm "14" (2014 or 14 years?)
  social: {}, // TODO: add when supplied
  logoSrc: publicAsset("/assets/logo.png"),
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/solar-installation", label: "Installation" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];
