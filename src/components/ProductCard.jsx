import { Link } from "react-router-dom";
import { Img } from "./Pieces";
import { WhatsAppLink } from "./WhatsApp";
import { messages } from "../lib/whatsapp";
import { categories, formatPrice } from "../data/products";

function ProductArtwork({ category, name }) {
  const symbol = category === "lithium-batteries"
    ? <><rect x="6" y="6" width="12" height="14" rx="1.5" /><path d="M10 3.5h4M10 10h4M10 14h4M10 18h4" /></>
    : category === "inverters"
      ? <><rect x="4" y="5" width="16" height="14" rx="1.5" /><path d="M7.5 10.5c1.4-2.2 2.8 2.2 4.2 0s2.8 2.2 4.2 0M8 16h8" /></>
      : <><rect x="4" y="5" width="16" height="14" rx="1.5" /><circle cx="12" cy="12" r="3" /><path d="M12 7V5m0 14v-2m5-5h2M5 12h2" /></>;

  return (
    <div className={`product-artwork product-artwork-${category}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {symbol}
      </svg>
      <span className="product-artwork-name">{name}</span>
    </div>
  );
}

export default function ProductCard({ product: p, featured = false, horizontal = false }) {
  const price = p.price != null ? formatPrice(p.price) : null;
  const categoryName = categories.find((category) => category.slug === p.category)?.name ?? p.category;
  const image = p.images[0]
    ? <Img src={p.images[0]} alt={`${p.name} product image`} ratio="1 / 1" />
    : featured
      ? <ProductArtwork category={p.category} name={p.name} />
      : <Img src={null} alt="" ratio="4 / 3" label="Product photography to be added" />;

  return (
    <article className={`card product-card${featured ? " product-card-featured" : ""}${horizontal ? " product-card-horizontal" : ""}`}>
      {horizontal ? <div className="product-card-media">{image}</div> : featured ? (
        <div className="product-card-featured-media">
          {image}
          <Link className="product-card-quick-link" to={`/products/${p.slug}`} aria-label={`View ${p.name} details`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </Link>
        </div>
      ) : image}
      {horizontal ? (
        <div className="product-card-horizontal-body">
          <div className="product-card-horizontal-copy">
            <span className="product-card-category">{categoryName}</span>
            <p className="product-card-brand">{p.brand}</p>
            <h2><Link to={`/products/${p.slug}`}>{p.name}</Link></h2>
            <p>{p.description}</p>
          </div>
          <div className="product-card-purchase">
            <span className="product-card-price-label">Current price</span>
            <p className="price">{price ?? "Request current price"}</p>
            {p.availability && <p className="small">{p.availability}</p>}
            <Link className="product-card-details" to={`/products/${p.slug}`}>View product details</Link>
            <WhatsAppLink className="btn btn-navy" message={messages.product(p.name, price)} event="whatsapp_product_click">
              Enquire on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      ) : featured ? (
        <div className="product-card-featured-body">
          <p className="product-card-brand">{p.brand}</p>
          <h3><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
          <p className="product-card-featured-description">{p.description}</p>
          <div className="product-card-featured-purchase">
            <span className="price">{price ?? "Ask for current price"}</span>
            <WhatsAppLink className="btn btn-gold" message={messages.product(p.name, price)} event="whatsapp_product_click">
              Enquire
            </WhatsAppLink>
          </div>
        </div>
      ) : (
        <div className="card-body">
          <h3><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
          <p>{p.description}</p>
          <p className="price">{price ?? "Request current price"}</p>
          {p.availability && <p className="small">{p.availability}</p>}
          <div className="product-card-actions">
            <WhatsAppLink message={messages.product(p.name, price)} event="whatsapp_product_click">Enquire on WhatsApp</WhatsAppLink>
          </div>
        </div>
      )}
    </article>
  );
}
