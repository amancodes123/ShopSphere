
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1999,
    oldPrice: 2999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 1799,
    oldPrice: 2499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 4,
    name: "Backpack",
    category: "Accessories",
    price: 999,
    oldPrice: 1499,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 5,
    name: "Camera",
    category: "Electronics",
    price: 15999,
    oldPrice: 18999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    oldPrice: 1199,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    id: 7,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 599,
    oldPrice: 999,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 8,
    name: "Laptop",
    category: "Electronics",
    price: 54999,
    oldPrice: 64999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  }
];

const carts = {};
const orders = [];

module.exports = { products, carts, orders };
