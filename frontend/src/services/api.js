
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const getProducts = () => API.get("/products");

export const getCart = () => API.get("/cart");

export const addToCart = (productId) =>
  API.post("/cart", { productId });

export const updateCart = (id, quantity) =>
  API.patch(`/cart/${id}`, { quantity });

export const removeFromCart = (id) =>
  API.delete(`/cart/${id}`);

export const createOrder = (customer) =>
  API.post("/orders", customer);

export default API;
