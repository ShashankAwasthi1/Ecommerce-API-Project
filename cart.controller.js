const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { success } = require("../utils/response");

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }

  return cart;
};

exports.getCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    await cart.populate("items.product");
    success(res, 200, "Cart fetched", cart);
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      res.status(400);
      throw new Error("productId is required");
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    if (product.stock < quantity) {
      res.status(400);
      throw new Error("Not enough stock");
    }

    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.find((cartItem) => cartItem.product.toString() === productId);

    if (item) {
      item.quantity += Number(quantity);
    } else {
      cart.items.push({ product: product._id, quantity, price: product.price });
    }

    await cart.save();
    await cart.populate("items.product");
    success(res, 200, "Product added to cart", cart);
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      res.status(400);
      throw new Error("quantity must be at least 1");
    }

    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.find((cartItem) => cartItem.product.toString() === req.params.productId);

    if (!item) {
      res.status(404);
      throw new Error("Cart item not found");
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate("items.product");
    success(res, 200, "Cart item updated", cart);
  } catch (error) {
    next(error);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = cart.items.filter((item) => item.product.toString() !== req.params.productId);

    await cart.save();
    await cart.populate("items.product");
    success(res, 200, "Product removed from cart", cart);
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = [];

    await cart.save();
    success(res, 200, "Cart cleared", cart);
  } catch (error) {
    next(error);
  }
};
