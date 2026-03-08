import ProductCard from "../components/ProductCard.jsx"
import { getProducts } from "../data/products"
import { Link } from "react-router-dom"

export default function Home() {
    // Call the helper to get the array (not the function reference)
    const products = getProducts()

    return (
        <div className="page">
            <div className="home-hero">
                <h1 className="home-title">Welcome to your ShopHub</h1>
                <p className="home-subtitle">Discover Amazing Products at great price</p>
            </div>
            <div className="container">
                <h2 className="page-title">Our Products</h2>
                <div className="product-grid">
                    {products.map((product) => (
                       <ProductCard product={product} key={product.id} />
                    ))}
                </div>
            </div>
        </div>
    )
}