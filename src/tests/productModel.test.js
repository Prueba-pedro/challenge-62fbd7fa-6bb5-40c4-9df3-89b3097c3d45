const mongoose = require('mongoose');
const Product = require('../models/productModel');

describe('Product Model', () => {
  beforeAll(async () => {
    await mongoose.connect('mongodb://localhost:27017/testdb', { useNewUrlParser: true, useUnifiedTopology: true });
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('should validate product fields', async () => {
    const product = new Product({
      name: 'Product 1',
      price: 100,
      stock: 10,
      category: 'Electronics'
    });
    await expect(product.validate()).resolves.toBeUndefined();
  });

  it('should enforce unique product names', async () => {
    const product1 = new Product({
      name: 'Product 1',
      price: 100,
      stock: 10,
      category: 'Electronics'
    });
    await product1.save();

    const product2 = new Product({
      name: 'Product 1',
      price: 100,
      stock: 10,
      category: 'Electronics'
    });
    await expect(product2.validate()).rejects.toThrow(/duplicate key error/);
  });
});