import Link from "next/link";

export default function NotFound() {
    return (
        <main className="container not-found">
            <p className="eyebrow">404</p>
            <h1>Product not found</h1>
            <p className="subtitle">
                We could not find the item you were looking for in the ShipYard catalog.
            </p>
            <Link href="/" className="back-button">
                Return to catalog
            </Link>
        </main>
    );
}