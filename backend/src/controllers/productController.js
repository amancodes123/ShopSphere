
const { products } = require("../data/store");

// GET all products
const getProducts = (req, res) => {
  const { search, category } = req.query;

  let result = [...products];

  if (search) {
    result = result.filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category && category !== "All") {
    result = result.filter(product =>
      product.category === category
    );
  }

  res.status(200).json({
    success: true,
    count: result.length,
    products: result
  });
};

// GET single product
const getProductById = (req, res) => {
  const product = products.find(
    item => item.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  res.json({ success: true, product });
};

// ADD product
const addProduct = (req, res) => {
  const { name, category, price, oldPrice, rating, image } = req.body;

  if (!name || !category || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid name, category and price are required"
    });
  }

  const newProduct = {
    id: Math.max(0, ...products.map(p => p.id)) + 1,
    name,
    category,
    price,
    oldPrice: oldPrice ?? price,
    rating: rating ?? 0,
    image: image ?? ""
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    product: newProduct
  });
};

// DELETE product
const deleteProduct = (req, res) => {
  const index = products.findIndex(
    item => item.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  const deletedProduct = products.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Product deleted",
    product: deletedProduct
  });
};

module.exports = {
  getProducts,
  getProductById,
  addProduct,
  deleteProduct
};
