const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minlength: 3,
      required: true,
    },
    category: {
      type: String,
      minlength: 5,
      required: true,
    },
    brand: {
      type: String,
      minlength: 3,
      required: true,
    },
    price: {
      type: Number,
      default: 0,
      minlength: 0,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
      minlength: 0,
    },
    stock: {
      type: Number,
      default: 0,
      minlength: 0,
      required: true,
    },
    image: [
      {
        type: String,
        required: true,
      },
    ],
    sku: {
      type: String,
      unique: true,
      required: true,
    },
    discription: {
      type: String,
      minlength: 10,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("product", ProductSchema);
