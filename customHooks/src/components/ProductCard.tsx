import { FaShoppingCart } from "react-icons/fa";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product:Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="product-cart">
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button onClick={() => onAddToCart(product)}>
        <FaShoppingCart/> Add to Cart
      </button>
    </div>
  );
}