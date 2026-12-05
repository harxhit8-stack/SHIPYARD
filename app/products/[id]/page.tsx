import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <main className="container">
            <Link href="/" className="back-link">
                &larr; Back to catalog
            </Link>

            <article className="detail-card">
                <div className="card-top">
                    <span className="category">{product.category}</span>
                    <span className={product.inStock ? "status in-stock" : "status out-of-stock"}>
                        {product.inStock ? "In stock" : "Sold out"}
                    </span>
                </div>

                <h1 className="detail-title">{product.name}</h1>
                <p className="detail-price">${product.price}</p>
                <p className="detail-tagline">{product.tagline}</p>
                <p className="detail-description">{product.description}</p>
            </article>
        </main>
    );
}