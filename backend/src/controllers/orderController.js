
const { carts, orders } = require("../data/store");
const crypto = require("crypto");

const CART_ID = "guest";

const createOrder = (req, res) => {
  const { customerName, email, address } = req.body;

  if (!customerName || !email || !address) {
    return res.status(400).json({
      success: false,
      message: "Customer name, email and address are required"
    });
  }

  const cart = carts[CART_ID] || [];

  if (cart.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Your cart is empty"
    });
  }

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const order = {
    orderId: crypto.randomUUID(),
    customerName,
    email,
    address,
    items: cart.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    })),
    totalAmount,
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  carts[CART_ID] = [];

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    order
  });
};

const getOrders = (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    orders
  });
};

const getOrderById = (req, res) => {
  const order = orders.find(
    item => item.orderId === req.params.id
  );

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found"
    });
  }

  res.json({ success: true, order });
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};
