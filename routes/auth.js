const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ✅ Middleware — Agar user login hai to register/login page access na kare
function redirectIfLoggedIn(req, res, next) {
  if (req.session.user) return res.redirect("/index");
  next();
}

// ✅ Register Page
router.get("/register", redirectIfLoggedIn, (req, res) => res.render("register"));

// ✅ Register POST
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      req.flash("error", "Email already exists! Please login.");
      return res.redirect("/login");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    req.flash("success", "Registration Successful! Redirecting to Login...");
    res.redirect("/success");
  } catch (error) {
    console.error(error);
    req.flash("error", "Something went wrong during registration!");
    res.redirect("/register");
  }
});

// ✅ Success Page
router.get("/success", (req, res) => {
  const msg = req.flash("success");
  res.render("success", { message: msg });
});

// ✅ Login Page
router.get("/login", redirectIfLoggedIn, (req, res) => res.render("login"));

// ✅ Login POST
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      req.flash("error", "User not found!");
      return res.redirect("/login");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash("error", "Incorrect password!");
      return res.redirect("/login");
    }

    req.session.user = user;
    req.flash("success", "Login successful! Welcome to your store!");
    res.redirect("/index"); // ✅ Goes to store page
  } catch (error) {
    console.error(error);
    req.flash("error", "Login failed! Please try again.");
    res.redirect("/login");
  }
});

// ✅ Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/login"));
});

module.exports = router;
