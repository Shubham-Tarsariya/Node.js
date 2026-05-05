const cartModel = require("../models/cart.model");

module.exports.addToCart = async ({ userId, item }) => {
  let cart = await cartModel.findOne({ userId });

  if (!cart) {
    cart = new cartModel({ userId, item: [] });
  }

  cart.item.push(item);
  return await cart.save();
};

module.exports.getCart = async ({ userId }) => {
  return await cartModel.find({ userId });
};

module.exports.removeSingleProduct = async ({ userId, productId }) => {
  const cart = await cartModel.findOne({ userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  // fetch or find index number of product
  const itemIndex = cart.item.findIndex((i) => {
    i.productId.toString() === productId ;
  });

  console.log(itemIndex);

  // if product index is not available into cart then show error
  if (itemIndex === 0) {
    throw new Error("Item not into Cart");
  }

  cart.item.splice(itemIndex, 1);
  return await cart.save();
};
