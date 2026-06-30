const Product = require('../models/Product');
const mongoose = require('mongoose');

const isValidId = id => mongoose.Types.ObjectId.isValid(id);
const invalidId = res => res.status(400).json({ error: 'Invalid product ID format' });

exports.listProducts = async (_req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.getProduct = async (req, res, next) => {
  if (!isValidId(req.params.id)) return invalidId(res);
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.createProduct = async (req, res, next) => {
  const { title } = req.body;
  if (!title || String(title).trim() === '') {
    return res.status(400).json({ error: 'Product title is required' });
  }
  try {
    const saved = await new Product(req.body).save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0]?.message ?? err.message;
      return res.status(400).json({ error: msg });
    }
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  if (!isValidId(req.params.id)) return invalidId(res);
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0]?.message ?? err.message;
      return res.status(400).json({ error: msg });
    }
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  if (!isValidId(req.params.id)) return invalidId(res);
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully', id: req.params.id });
  } catch (err) {
    next(err);
  }
};
