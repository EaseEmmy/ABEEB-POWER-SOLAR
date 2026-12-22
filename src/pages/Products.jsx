import { useState } from "react";
import Seo from "../components/Seo";
import ProductCard from "../components/ProductCard";
import { CTASection } from "../components/Pieces";
import { categories, products } from "../data/products";
import { messages } from "../lib/whatsapp";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const normalizedSearch = search.trim().toLowerCase();
  const visibleProducts = products
    .filter((product) => activeCategory === "all" || product.category === activeCategory)
    .filter((product) => {
      if (!normalizedSearch) return true;
      return `${product.brand} ${product.name} ${product.description}`.toLowerCase().includes(normalizedSearch);
    });

  if (sortOrder === "name-ascending") {
    visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder === "name-descending") {
    visibleProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

  const hasActiveFilters = activeCategory !== "all" || search !== "" || sortOrder !== "featured";
  function resetFilters() {
    setActiveCategory("all");
    setSearch("");
    setSortOrder("featured");
  }

  return (
    <>
      <Seo title="Solar Products" path="/products" description="Browse lithium batteries, inverters and solar charge controllers from Abeeb Power Technology. Filter the catalog and enquire on WhatsApp for current prices and availability." />
      <section className="page-hero">
        <div className="container">
          <h1>Shop solar products</h1>
          <p className="lead">Shop batteries, hybrid solar systems and controllers. Ask us for current prices.</p>
        </div>
      </section>
      <section className="product-catalog section" aria-label="Solar product catalog">
        <div className="container">
          <div className="product-catalog-toolbar">
            <label className="product-catalog-search">
              <span>Search products</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, brand or detail"
              />
            </label>
            <label className="product-catalog-sort">
              <span>Sort by</span>
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="name-ascending">Name: A to Z</option>
                <option value="name-descending">Name: Z to A</option>
              </select>
            </label>
          </div>

          <div className="product-category-filters" role="group" aria-label="Filter products by category">
            <button
              type="button"
              className="product-category-filter"
              aria-pressed={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
            >
              All products
            </button>
            {categories.map((category) => (
              <button
                type="button"
                className="product-category-filter"
                aria-pressed={activeCategory === category.slug}
                onClick={() => setActiveCategory(category.slug)}
                key={category.slug}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="product-catalog-results">
            <p aria-live="polite">
              Showing {visibleProducts.length} of {products.length} {products.length === 1 ? "product" : "products"}
            </p>
            {hasActiveFilters && (
              <button className="product-filter-reset" type="button" onClick={resetFilters}>
                Clear filters
              </button>
            )}
          </div>
          {visibleProducts.length > 0 ? (
            <div className="product-catalog-list">
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} horizontal />
              ))}
            </div>
          ) : (
            <div className="product-catalog-empty" role="status">
              <h2>No matching products</h2>
              <p>Try a different search or category.</p>
              <button className="btn btn-navy" type="button" onClick={resetFilters}>Show all products</button>
            </div>
          )}
        </div>
      </section>
      <CTASection title="Not sure what you need?" text="Tell us what you want to power and we will recommend options." message={messages.general} event="whatsapp_product_click" label="Ask on WhatsApp" />
    </>
  );
}
