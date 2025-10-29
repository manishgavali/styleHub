const express = require("express");
const cors = require("cors");
const path = require("path");
const sequelize = require("./config/database");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const userRoutes = require("./routes/users");

const app = express();
app.use(cors());

// body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);

// static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// mount routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

// expose initDb to server.js (sync models)
app.initDb = async function initDb() {
  // sync models without dropping
  await sequelize.authenticate();
  await sequelize.sync();
  console.info("Database connected and models synced");
};

module.exports = app;