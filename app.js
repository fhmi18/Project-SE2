const express = require('express');
const app = express();
const port = 3002;
const logger = require('./middlewares/logger');
const kategoriRoutes = require('./routes/kategoriRoutes');
const sellerRoutes = require('./routes/sellerRoutes');
const produkRoutes = require('./routes/produkRoutes');
const orderRoutes = require('./routes/orderRoutes');
const statistikRoutes = require('./routes/statistikRoutes');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.json({ success: true, message: 'API TokoBersama Berjalan', data: null });
});

app.use('/kategori', kategoriRoutes);
app.use('/seller', sellerRoutes);
app.use('/produk', produkRoutes);
app.use('/order', orderRoutes);
app.use('/statistik', statistikRoutes);

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});