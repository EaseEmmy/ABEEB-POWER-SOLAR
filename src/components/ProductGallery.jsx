import { useState } from "react";
import { Img } from "./Pieces";

export default function ProductGallery({ product }) {
  const [activeImage, setActiveImage] = useState(0);
  const activeSrc = product.images[activeImage];

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <Img
          key={activeSrc}
          src={activeSrc}
          alt={`${product.name}, product view ${activeImage + 1}`}
          ratio="1 / 1"
          label={`${product.name} product image unavailable`}
        />
      </div>
      {product.images.length > 1 && (
        <div className="product-gallery-thumbnails" role="group" aria-label={`${product.name} product photos`}>
          {product.images.map((src, index) => (
            <button
              className="product-gallery-thumbnail"
              type="button"
              key={src}
              aria-label={`Show product photo ${index + 1}`}
              aria-pressed={activeImage === index}
              onClick={() => setActiveImage(index)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
