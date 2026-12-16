import { siteConfig } from "../data/siteConfig";

export const waLink = (message) =>
  `https://wa.me/${siteConfig.whatsapp.intl}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: "Hello Abeeb Power Technology, I visited your website and would like to make an enquiry. Please assist me.",
  product: (name, price) =>
    `Hello Abeeb Power Technology, I'm interested in ${name}. Please share the current price, specifications, and availability.` +
    (price ? ` The listed price I saw is ${price}.` : ""),
  installation: (location = "[your location]") =>
    `Hello Abeeb Power Technology, I'm interested in solar installation. My location is ${location}. Please let me know how to proceed with an assessment and quotation.`,
  contact: (f) =>
    `Hello Abeeb Power Technology. My name is ${f.name}. Phone: ${f.phone}. Email: ${f.email || "-"}. Enquiry type: ${f.type}. Product/service: ${f.interest || "-"}. Location: ${f.location}. Message: ${f.message}. I submitted this enquiry through your website.`,
};

// Fires a GA event only if analytics has been configured by the client.
export const track = (event) => {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", event);
};

export const clean = (s, max = 500) =>
  String(s ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
