// routes/sellerRoutes.js
const express = require('express');
const router = express.Router();
const sellerController = require('../controllers/sellerController');

router.get('/', sellerController.getSeller);
router.get('/:id', sellerController.getSellerById);
router.get('/:id/produk', sellerController.getProdukBySeller); // Endpoint Bintang
router.post('/', sellerController.createSeller);
router.put('/:id', sellerController.updateSeller);
router.delete('/:id', sellerController.deleteSeller);

module.exports = router;