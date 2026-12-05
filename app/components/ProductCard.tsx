import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/products/${product.id}`} className="card">
            <div className="card-top">
                <span className="category">{product.category}</span>
                <span className={product.inStock ? "status in-stock" : "status out-of-stock"}>
                    {product.inStock ? "In stock" : "Sold out"}
                </span>
            </div>

            <h2 className="card-title">{product.name}</h2>
            <p className="card-tagline">{product.tagline}</p>

            <div className="card-footer">
                <span className="price">${product.price}</span>
                <span className="view-link">View details &rarr;</span>
            </div>
        </Link>
    );
}