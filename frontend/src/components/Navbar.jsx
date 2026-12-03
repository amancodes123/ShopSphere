
import { ShoppingCart, Store } from "lucide-react";

function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <Store size={27} />
        <span>ShopSphere</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </div>

      <button className="cart-button" onClick={onCartClick}>
        <ShoppingCart size={21} />
        Cart
        <span className="cart-count">{cartCount}</span>
      </button>
    </nav>
  );
}

export default Navbar;
