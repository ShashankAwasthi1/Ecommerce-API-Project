const Product = require("../models/Product");
const { success } = require("../utils/response");

exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    if (!name || price === undefined || stock === undefined) {
      res.status(400);
      throw new Error("name, price and stock are required");
    }

    const product = await Product.create({ name, description, price, stock, category, image });
    success(res, 201, "Product created", product);
  } catch (error) {
    next(error);
  }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    success(res, 200, "Products fetched", products);
  } catch (error) {
    next(error);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    success(res, 200, "Product fetched", product);
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    success(res, 200, "Product updated", product);
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    success(res, 200, "Product deleted");
  } catch (error) {
    next(error);
  }
};
