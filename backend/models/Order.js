const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      _id: String,
      name: String,
      price: Number,
      image: String,
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  customerInfo: {
    name: String,
    address: String,
    phone: String,
  },
  status: {
    type: String,
    default: "pending",
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Order", orderSchema);