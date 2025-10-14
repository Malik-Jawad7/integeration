const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// ✅ Middleware — to protect private routes
function ensureAuth(req, res, next) {
  if (!req.session.user) {
    req.flash("error", "Please login to access the store!");
    return res.redirect("/login");
  }
  next();
}

// ✅ Store Page — shows all products
router.get("/index", ensureAuth, async (req, res) => {
  try {
    const products = await Product.find();
    res.render("store", { products, user: req.session.user });
  } catch (err) {
    console.error(err);
    res.send("Error loading products");
  }
});

// ✅ My Products Page — shows only logged-in user's products
router.get("/my-products", ensureAuth, async (req, res) => {
  try {
    const myProducts = await Product.find({ userId: req.session.user._id });
    res.render("my-products", { products: myProducts, user: req.session.user });
  } catch (err) {
    console.error(err);
    res.send("Error loading your products");
  }
});

// ✅ Add Product
router.post("/add", ensureAuth, async (req, res) => {
  const { name, price, description, image } = req.body;

  try {
    const newProduct = new Product({
      name,
      price,
      description,
      image,
      userId: req.session.user._id,
    });

    await newProduct.save();
    res.redirect("/index");
  } catch (error) {
    console.error(error);
    res.send("Error adding product");
  }
});

module.exports = router;
