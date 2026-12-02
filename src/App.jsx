
import { useEffect, useState } from "react";
import axios from "axios";
import { getProduct } from "./services/api";
import ProductCard from "./components/Card";
import "./App.css";
export default function App() {
const [product, setProduct] = useState(null);  // State to hold the product data
const [loading, setLoading] = useState(true); // State to indicate loading status
const [error, setError] = useState(""); // State to hold any error messages
    useEffect(() => {
const controller = new AbortController();
  const fetchProduct = async () => {
   try {
     const { data } = await getProduct(1, controller.signal);
      setProduct(data);
     } catch (err) {
       if (!axios.isCancel(err)) {
          setError(err.message || "product is not loaded");
          }
            } finally {
                if (!controller.signal.aborted) {
          setLoading(false);
                } }
        };
        fetchProduct();
        return () => controller.abort();
    }, []);
    if (loading) return <p className="status">Loading product...</p>;
    if (error) return <p className="error">{error}</p>;
    if (!product) return <p className="status">Product not found.</p>;
    return (
        <main className="app">
            <h1>Productly</h1>
            <ProductCard product={product} />
        </main>
    );
}
