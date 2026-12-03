
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Card";

import products from "./data/products";

import "./App.css";

function App() {

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  // Add product to cart
  const addToCart = (product) => {
    setCart(previous => {
      const existing = previous.find(
        item => item.id === product.id
      );

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  // Update quantity
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart(previous =>
      previous.filter(item => item.id !== id)
    );
  };

  // Cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Search and category filtering
  const filteredProducts = products.filter(product => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">

      <Navbar
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
      />

      <section className="hero" id="home">
        <div>
          <span className="hero-tag">
            WELCOME TO SHOPSPHERE
          </span>

          <h1>
            Discover Products.
            <br />
            Shop Smarter.
          </h1>

          <p>
            Find your favourite products at amazing prices.
            Experience a better way to shop.
          </p>

          <a href="#products" className="hero-button">
            Explore Products
          </a>
        </div>
      </section>

      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <h2>Our Products</h2>
            <p>Explore our latest collection</p>
          </div>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="categories">
          {["All", "Electronics", "Fashion", "Accessories"].map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))
          ) : (
            <p>No products found.</p>
          )}

        </div>
      </section>

      <footer id="about">
        <h2>ShopSphere</h2>
        <p>Your everyday shopping destination.</p>
        <p>© 2026 ShopSphere. All rights reserved.</p>
      </footer>

      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdate={updateQuantity}
          onRemove={removeFromCart}
        />
      )}

    </div>
  );
}

export default App;
