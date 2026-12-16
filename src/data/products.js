// Category-level entries only: no specifications, brands or prices have been supplied.
// Add real products here. price: number (₦) or null → shows "Request current price".
export const categories = [
  { slug: "lithium-batteries", name: "Lithium Batteries", blurb: "Energy storage for homes, businesses and institutions." },
  { slug: "inverters", name: "Solar Inverters", blurb: "Inverters to convert and manage solar power." },
  { slug: "solar-charge-controllers", name: "Solar Charge Controllers", blurb: "Controllers that regulate charging from solar panels." },
];

export const products = [
  {
    slug: "lithium-batteries",
    category: "lithium-batteries",
    name: "Lithium Batteries",
    description: "Lithium batteries for solar power systems. Message us with your power needs and we will advise on available options.",
    price: null,
    availability: null,
    specs: [], // [{ label: "Capacity", value: "..." }] — only verified specs
    images: [],
  },
  {
    slug: "inverters",
    category: "inverters",
    name: "Solar Inverters",
    description: "Inverters for homes and businesses. Tell us what you need to power and we will share suitable options.",
    price: null,
    availability: null,
    specs: [],
    images: [],
  },
  {
    slug: "solar-charge-controllers",
    category: "solar-charge-controllers",
    name: "Solar Charge Controllers",
    description: "Solar charge controllers for regulating battery charging. Ask us which type fits your system.",
    price: null,
    availability: null,
    specs: [],
    images: [],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const formatPrice = (n) => "₦" + Number(n).toLocaleString("en-NG");
