const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');

router.get('/products', productCtrl.getAllProducts);
router.get('/singleproducts/:id', productCtrl.getSingleProduct);
router.post('/createproducts', productCtrl.createProduct);
router.put('/updateproducts/:id', productCtrl.updateProduct);
router.delete('/deleteproducts/:id', productCtrl.deleteProduct);

module.exports = router;