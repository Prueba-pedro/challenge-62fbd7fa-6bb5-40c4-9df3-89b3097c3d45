const request = require('supertest');
const app = require('../index');
const Product = require('../models/productModel');

describe('Product Controller', () => {
  beforeEach(async () => {
    await Product.deleteMany({});
  });

  afterAll(async () => {
    await Product.deleteMany({});
  });

  describe('GET /api/products', () => {
    it('should return an array of products', async () => {
      const response = await request(app).get('/api/products');
      expect(response.statusCode).toBe(200);
      expect(response.body).toBeInstanceOf(Array);
    });
  });

  describe('POST /api/products', () => {
    it('should create a new product', async () => {
      const response = await request(app)
       .post('/api/products')
       .send({
          name: 'Product 1',
          price: 100,
          stock: 10,
          category: 'Electronics'
        });
      expect(response.statusCode).toBe(201);
      expect(response.body).toHaveProperty('name', 'Product 1');
    });
  });
});