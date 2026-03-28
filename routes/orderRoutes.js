// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/', orderController.getOrder);
router.get('/:id', orderController.getOrderById);
router.post('/', orderController.createOrder); // Endpoint Bintang (Transaction + Kurangi Stok)
router.put('/:id/status', orderController.updateStatusOrder); // Update status order
router.delete('/:id', orderController.deleteOrder); // Hapus & kembalikan stok

module.exports = router;