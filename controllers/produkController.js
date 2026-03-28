const ProdukModel = require('../models/produkModel');

const getProduk = async (req, res) => {
    try {
        const { kategori, search } = req.query;
        
        const data = await ProdukModel.getAllProduk(kategori, search);
        
        let message = 'Berhasil mengambil data produk';
        if (kategori || search) message = 'Berhasil memfilter data produk';

        res.status(200).json({ success: true, message, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const getProdukById = async (req, res) => {
    try {
        const data = await ProdukModel.getProdukById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Produk tidak ditemukan', data: null });
        }
        res.status(200).json({ success: true, message: 'Berhasil mengambil detail produk', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const createProduk = async (req, res) => {
    try {
        const { nama, harga, stok, id_kategori, id_seller } = req.body;
        
        if (!nama || harga === undefined || stok === undefined || !id_kategori || !id_seller) {
            return res.status(400).json({ 
                success: false, 
                message: 'Semua field (nama, harga, stok, id_kategori, id_seller) wajib diisi!', 
                data: null 
            });
        }

        const insertId = await ProdukModel.createProduk(nama, harga, stok, id_kategori, id_seller);
        res.status(201).json({ 
            success: true, 
            message: 'Produk berhasil ditambahkan', 
            data: { id: insertId, nama, harga, stok, id_kategori, id_seller } 
        });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ success: false, message: 'ID Kategori atau ID Seller tidak valid!', data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const updateProduk = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, harga, stok, id_kategori, id_seller } = req.body;

        if (!nama || harga === undefined || stok === undefined || !id_kategori || !id_seller) {
            return res.status(400).json({ 
                success: false, 
                message: 'Semua field wajib diisi!', 
                data: null 
            });
        }

        const affectedRows = await ProdukModel.updateProduk(id, nama, harga, stok, id_kategori, id_seller);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Produk tidak ditemukan', data: null });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Produk berhasil diupdate', 
            data: { id: parseInt(id), nama, harga, stok, id_kategori, id_seller } 
        });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ success: false, message: 'ID Kategori atau ID Seller tidak valid!', data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const deleteProduk = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await ProdukModel.deleteProduk(id);
        
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Produk tidak ditemukan', data: null });
        }

        res.status(200).json({ success: true, message: 'Produk berhasil dihapus', data: null });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ success: false, message: 'Produk tidak bisa dihapus karena sudah ada di riwayat pesanan (order)!', data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

module.exports = {
    getProduk,
    getProdukById,
    createProduk,
    updateProduk,
    deleteProduk
};