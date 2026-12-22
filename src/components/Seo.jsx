import { useEffect } from "react";
import { siteConfig } from "../data/siteConfig";

const setMeta = (attr, key, value) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute("content", value);
};

export default function Seo({ title, description, path = "/" }) {
  useEffect(() => {
    const full = `${title} | ${siteConfig.name}`;
    document.title = full;
    setMeta("name", "description", description);
    setMeta("property", "og:title", full);
    setMeta("property", "og:description", description);
    if (siteConfig.domain) {
      const basePath = import.meta.env.BASE_URL;
      const url = `https://${siteConfig.domain}${basePath}${path.replace(/^\//, "")}`;
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      link.href = url;
      setMeta("property", "og:url", url);
    }
  }, [title, description, path]);
  return null;
}
