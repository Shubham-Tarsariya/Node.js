const mongoose = require("mongoose");
const productModel = require("./product.model");

let OrderSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  items: [
    {
      productId: String,
      quantity: Number,
      price: Number,
      total: Number
    },
  ],
  total: {
    type: Number,
  },
  status: {
    type: String,
    enum: ["pending", "conform", "cancel"],
    default: "pending",
  },
});

module.exports = mongoose.model("order", OrderSchema);