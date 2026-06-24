const Product = require('../models/productModel');

const checkUniqueProductName = async (req, res, next) => {
  try {
    const existingProduct = await Product.findOne({ name: req.body.name });
    if (existingProduct) return res.status(400).json({ message: 'Product name must be unique' });
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { checkUniqueProductName };