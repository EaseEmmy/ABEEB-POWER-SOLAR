import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo";
import NotFound from "./NotFound";
import { Img } from "../components/Pieces";
import { WhatsAppLink } from "../components/WhatsApp";
import { getProduct, formatPrice } from "../data/products";
import { siteConfig as s } from "../data/siteConfig";
import { messages } from "../lib/whatsapp";

export default function ProductDetails() {
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;
  const price = p.price != null ? formatPrice(p.price) : null;
  return (
    <>
      <Seo title={p.name} path={`/products/${p.slug}`} description={`${p.name} from ${s.name}. ${p.description}`} />
      <section className="section">
        <div className="container split">
          <div>
            <Img src={p.images[0]} alt={p.name} />
            {p.images.slice(1).map((src, i) => <Img key={src} src={src} alt={`${p.name} view ${i + 2}`} />)}
          </div>
          <div>
            <p className="small"><Link to="/products">← All products</Link></p>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            <p className="price">{price ?? "Request current price"}</p>
            {p.specs.length > 0 && (
              <dl className="specs">{p.specs.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>
            )}
            <p className="small">Warranty: {s.warranty.years} years. Coverage details are confirmed when you enquire. Service available across Nigeria.</p>
            <WhatsAppLink message={messages.product(p.name, price)} event="whatsapp_product_click">Enquire on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
