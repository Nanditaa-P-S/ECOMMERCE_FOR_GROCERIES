const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();


const authRoutes = require("./routes/authRoutes");

const app = express();

//  Connect MongoDB
connectDB();

//  Middlewares
app.use(cors());
app.use(express.json());

//  Test route
app.get("/", (req, res) => {
  res.send("Backend is running bro..");
});

//  Auth routes
app.use("/api/auth", authRoutes);

// Product routes
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Order routes
const orderRoutes = require("./routes/orderRoutes");
app.use("/api/orders", orderRoutes);

// Cart routes
const cartRoutes = require("./routes/cartRoutes");
app.use("/api/cart", cartRoutes);

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
