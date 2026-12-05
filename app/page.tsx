import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">SHIPYARD STOREFRONT</p>
        <h1>Coastal Gear, Built to Last</h1>
        <p className="subtitle">
          Explore {products.length} essentials designed for daily carry and rough weather.
        </p>
      </header>

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}