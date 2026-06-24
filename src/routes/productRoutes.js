const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { validateProduct } = require('../middlewares/validationMiddleware');
const { checkUniqueProductName } = require('../middlewares/uniqueProductName');
const { errorHandler } = require('../middlewares/errorMiddleware');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', validateProduct, checkUniqueProductName, productController.createProduct);
router.put('/:id', validateProduct, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

router.use(errorHandler);

module.exports = router;