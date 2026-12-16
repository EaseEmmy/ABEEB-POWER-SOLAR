import Seo from "../components/Seo";
import ProductCard from "../components/ProductCard";
import { CTASection } from "../components/Pieces";
import { categories, products } from "../data/products";
import { messages } from "../lib/whatsapp";

export default function Products() {
  return (
    <>
      <Seo title="Solar Products" path="/products" description="Lithium batteries, inverters and solar charge controllers from Abeeb Power Technology. Enquire on WhatsApp for current prices and availability." />
      <section className="page-hero"><div className="container"><h1>Solar products</h1><p className="lead">Lithium batteries, inverters and solar charge controllers. Prices are shown where confirmed; otherwise request the current price.</p></div></section>
      {categories.map((c) => (
        <section className="section" key={c.slug} aria-labelledby={c.slug}>
          <div className="container">
            <h2 id={c.slug}>{c.name}</h2>
            <p>{c.blurb}</p>
            <div className="grid-3">{products.filter((p) => p.category === c.slug).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
          </div>
        </section>
      ))}
      <CTASection title="Not sure what you need?" text="Tell us what you want to power and we will recommend options." message={messages.general} event="whatsapp_product_click" label="Ask on WhatsApp" />
    </>
  );
}
