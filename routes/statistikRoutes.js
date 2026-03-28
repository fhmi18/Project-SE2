// routes/statistikRoutes.js
const express = require('express');
const router = express.Router();
const statistikController = require('../controllers/statistikController');

router.get('/', statistikController.getStatistik);

module.exports = router;