const SellerModel = require('../models/sellerModel');

const getSeller = async (req, res) => {
    try {
        const data = await SellerModel.getAllSeller();
        res.status(200).json({ success: true, message: 'Berhasil mengambil data seller', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const getSellerById = async (req, res) => {
    try {
        const data = await SellerModel.getSellerById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Seller tidak ditemukan', data: null });
        }
        res.status(200).json({ success: true, message: 'Berhasil mengambil detail seller', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const getProdukBySeller = async (req, res) => {
    try {
        const { id } = req.params;
        const seller = await SellerModel.getSellerById(id);
        if (!seller) {
            return res.status(404).json({ success: false, message: 'Seller tidak ditemukan', data: null });
        }

        const data = await SellerModel.getProdukBySellerId(id);
        res.status(200).json({ success: true, message: `Berhasil mengambil produk dari toko ${seller.nama_toko}`, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const createSeller = async (req, res) => {
    try {
        const { nama_toko, email, no_hp, alamat } = req.body;
        
        if (!nama_toko || !email || !no_hp) {
            return res.status(400).json({ success: false, message: 'nama_toko, email, dan no_hp wajib diisi!', data: null });
        }

        const insertId = await SellerModel.createSeller(nama_toko, email, no_hp, alamat);
        res.status(201).json({ 
            success: true, 
            message: 'Seller berhasil didaftarkan', 
            data: { id: insertId, nama_toko, email, no_hp, alamat } 
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ success: false, message: 'Email sudah terdaftar!', data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const updateSeller = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_toko, email, no_hp, alamat } = req.body;

        if (!nama_toko || !email || !no_hp) {
            return res.status(400).json({ success: false, message: 'nama_toko, email, dan no_hp wajib diisi!', data: null });
        }

        const affectedRows = await SellerModel.updateSeller(id, nama_toko, email, no_hp, alamat);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Seller tidak ditemukan', data: null });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Data seller berhasil diupdate', 
            data: { id: parseInt(id), nama_toko, email, no_hp, alamat } 
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ success: false, message: 'Email sudah digunakan seller lain!', data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const deleteSeller = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await SellerModel.deleteSeller(id);
        
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Seller tidak ditemukan', data: null });
        }

        res.status(200).json({ success: true, message: 'Seller berhasil dihapus', data: null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

module.exports = {
    getSeller,
    getSellerById,
    getProdukBySeller,
    createSeller,
    updateSeller,
    deleteSeller
};