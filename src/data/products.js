// Product information below is transcribed from supplied product images.
// Confirm specifications, price, availability and warranty terms with Abeeb Power.
// price: number (₦) or null → shows "Request current price".
import { publicAsset } from "./siteConfig";

export const categories = [
  { slug: "lithium-batteries", name: "Lithium Batteries", blurb: "Energy storage for homes, businesses and institutions." },
  { slug: "inverters", name: "Solar Inverters", blurb: "Inverters to convert and manage solar power." },
  { slug: "solar-charge-controllers", name: "Solar Charge Controllers", blurb: "Controllers that regulate charging from solar panels." },
];

export const products = [
  {
    slug: "lithium-batteries",
    category: "lithium-batteries",
    brand: "CyperOcean",
    name: "CyperOcean 12V 314Ah LiFePO₄ Battery",
    description: "A deep-cycle LiFePO₄ battery advertised with a 200A battery management system for solar energy storage.",
    price: null,
    availability: null,
    specs: [
      { label: "Chemistry", value: "LiFePO₄" },
      { label: "Nominal voltage", value: "12V" },
      { label: "Capacity", value: "314Ah" },
      { label: "Energy", value: "4,019Wh" },
      { label: "Battery management system", value: "200A BMS" },
      { label: "Advertised cycle life", value: "6,000+ cycles at 80% DoD" },
      { label: "Advertised service life", value: "10 years" },
      { label: "Advertised protections", value: "Over-voltage, over-current, short-circuit, over-charge, over-discharge and temperature" },
    ],
    images: [
      "/images/products/lithium-battery-01.jpg",
      "/images/products/lithium-battery-02.jpg",
      "/images/products/lithium-battery-03.jpg",
      "/images/products/lithium-battery-04.jpg",
      "/images/products/lithium-battery-06.jpg",
    ],
  },
  {
    slug: "inverters",
    category: "inverters",
    brand: "Haisic",
    name: "Haisic 1.5kVA All-in-One Hybrid Solar System",
    description: "An all-in-one hybrid system combining a solar inverter with an integrated lithium-ion battery.",
    price: null,
    availability: null,
    specs: [
      { label: "System type", value: "All-in-one hybrid solar system" },
      { label: "Inverter rating", value: "1.5kVA" },
      { label: "Integrated battery", value: "4kWh lithium-ion" },
      { label: "Battery voltage", value: "12V" },
    ],
    images: [
      "/images/products/solar-inverter-01.jpg",
      "/images/products/solar-inverter-02.jpg",
      "/images/products/solar-inverter-03.jpg",
      "/images/products/solar-inverter-04.jpg",
    ],
  },
  {
    slug: "solar-charge-controllers",
    category: "solar-charge-controllers",
    brand: "IASX",
    name: "IASX 60A MPPT Solar Charge Controller",
    description: "An MPPT charge controller with automatic 12V, 24V, 36V and 48V system recognition and an LCD display.",
    price: null,
    availability: null,
    specs: [
      { label: "Controller type", value: "MPPT" },
      { label: "Rated current", value: "60A" },
      { label: "System voltage", value: "12V / 24V / 36V / 48V auto" },
      { label: "Display", value: "LCD screen" },
      { label: "Connections", value: "Solar / Battery / Load" },
      { label: "Advertised protections", value: "Overcharge and overload" },
      { label: "Dimensions", value: "185 × 195 × 70mm" },
    ],
    images: [
      "/images/products/charge-controller-06.jpg",
      "/images/products/charge-controller-01.jpg",
      "/images/products/charge-controller-02.jpg",
      "/images/products/charge-controller-03.jpg",
      "/images/products/charge-controller-04.jpg",
      "/images/products/charge-controller-05.jpg",
    ],
  },
].map((product) => ({
  ...product,
  images: product.images.map(publicAsset),
}));

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const formatPrice = (n) => "₦" + Number(n).toLocaleString("en-NG");
