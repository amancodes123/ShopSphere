
import { ShoppingCart, Star } from "lucide-react";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <span className="category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="rating">
          <Star size={15} fill="currentColor" />
          {product.rating}
        </div>

        <div className="price">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
        </div>

        <button
          className="add-button"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
