
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Card";

import {
  getProducts,
  getCart,
  addToCart as addCartAPI,
  updateCart,
  removeFromCart
} from "./services/api";

import "./App.css";

function App() {
  // Application states
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [showCart, setShowCart] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products and cart from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productResponse, cartResponse] =
          await Promise.all([
            getProducts(),
            getCart()
          ]);

        setProducts(productResponse.data.products);
        setCart(cartResponse.data.cart);

      } catch (err) {
        console.error("API Error:", err);

        setError(
          "Unable to connect to ShopSphere API. Please try again."
        );

      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Add product to cart
  const handleAddToCart = async (product) => {
    try {
      const response = await addCartAPI(product.id);

      setCart(response.data.cart);

    } catch (err) {
      console.error("Add to cart error:", err);
      alert("Unable to add product to cart.");
    }
  };

  // Update product quantity
  const handleUpdateQuantity = async (id, quantity) => {
    if (quantity < 1) return;

    try {
      const response = await updateCart(id, quantity);

      setCart(response.data.cart);

    } catch (err) {
      console.error("Update cart error:", err);
      alert("Unable to update cart.");
    }
  };

  // Remove product from cart
  const handleRemoveFromCart = async (id) => {
    try {
      const response = await removeFromCart(id);

      setCart(response.data.cart);

    } catch (err) {
      console.error("Remove cart error:", err);
      alert("Unable to remove product from cart.");
    }
  };

  // Calculate cart item count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Search and category filtering
  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">

      {/* Navigation */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
      />

      {/* Hero Section */}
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

      {/* Products Section */}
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
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Categories */}
        <div className="categories">

          {[
            "All",
            "Electronics",
            "Fashion",
            "Accessories"
          ].map((item) => (

            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Product Display */}
        {loading ? (

          <p className="loading-message">
            Loading products...
          </p>

        ) : error ? (

          <div className="error-message">
            <p>{error}</p>

            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>

        ) : (

          <div className="product-grid">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />

              ))

            ) : (

              <p className="empty-products">
                No products found.
              </p>

            )}

          </div>

        )}

      </section>

      {/* Footer */}
      <footer id="about">

        <h2>ShopSphere</h2>

        <p>Your everyday shopping destination.</p>

        <p>
          © 2026 ShopSphere. All rights reserved.
        </p>

      </footer>

      {/* Shopping Cart */}
      {showCart && (

        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdate={handleUpdateQuantity}
          onRemove={handleRemoveFromCart}
        />

      )}

    </div>
  );
}

export default App;
