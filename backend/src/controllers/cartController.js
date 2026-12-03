
const { products, carts } = require("../data/store");

const CART_ID = "guest";

const getCart = (req, res) => {
  const cart = carts[CART_ID] || [];

  res.json({
    success: true,
    cart
  });
};

const addToCart = (req, res) => {
  const { productId } = req.body;

  const product = products.find(
    item => item.id === Number(productId)
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  if (!carts[CART_ID]) {
    carts[CART_ID] = [];
  }

  const existing = carts[CART_ID].find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    carts[CART_ID].push({
      ...product,
      quantity: 1
    });
  }

  res.status(200).json({
    success: true,
    cart: carts[CART_ID]
  });
};

const updateCart = (req, res) => {
  const productId = Number(req.params.productId);
  const { quantity } = req.body;

  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a positive integer"
    });
  }

  const cart = carts[CART_ID] || [];

  const item = cart.find(p => p.id === productId);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Cart item not found"
    });
  }

  item.quantity = quantity;

  res.json({ success: true, cart });
};

const removeFromCart = (req, res) => {
  const productId = Number(req.params.productId);

  carts[CART_ID] = (carts[CART_ID] || []).filter(
    item => item.id !== productId
  );

  res.json({
    success: true,
    cart: carts[CART_ID]
  });
};

module.exports = {
  getCart,
  addToCart,
  updateCart,
  removeFromCart
};
