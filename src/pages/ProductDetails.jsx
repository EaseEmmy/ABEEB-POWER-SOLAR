import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import ProductGallery from "../components/ProductGallery";
import { WhatsAppLink } from "../components/WhatsApp";
import { getProduct, formatPrice } from "../data/products";
import { messages } from "../lib/whatsapp";

export default function ProductDetails() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  const price = p.price != null ? formatPrice(p.price) : null;
  return (
    <>
      <Seo title={p.name} path={`/products/${p.slug}`} description={`${p.name} from Abeeb Power Technology. ${p.description}`} />
      <section className="section">
        <div className="container split">
          <ProductGallery key={p.slug} product={p} />
          <div>
            <p className="small"><Link to="/products">← All products</Link></p>
            {p.brand && <p className="product-brand">{p.brand}</p>}
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            <p className="price">{price ?? "Request current price"}</p>
            {p.specs.length > 0 && (
              <dl className="specs">{p.specs.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>
            )}
            <p className="small">Specifications are transcribed from the supplied product images. Confirm the exact model, compatibility, price, availability and warranty terms with Abeeb Power before purchase.</p>
            <p className="small">Service enquiries are welcome from across Nigeria.</p>
            <WhatsAppLink message={messages.product(p.name, price)} event="whatsapp_product_click">Enquire on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
