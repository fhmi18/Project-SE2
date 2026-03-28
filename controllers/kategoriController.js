const KategoriModel = require('../models/kategoriModel');

const getKategori = async (req, res) => {
    try {
        const data = await KategoriModel.getAllKategori();
        res.status(200).json({ success: true, message: 'Berhasil mengambil data kategori', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const getKategoriById = async (req, res) => {
    try {
        const data = await KategoriModel.getKategoriById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan', data: null });
        }
        res.status(200).json({ success: true, message: 'Berhasil mengambil detail kategori', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const createKategori = async (req, res) => {
    try {
        const { nama_kategori, deskripsi } = req.body;
        
        if (!nama_kategori) {
            return res.status(400).json({ success: false, message: 'nama_kategori wajib diisi!', data: null });
        }

        const insertId = await KategoriModel.createKategori(nama_kategori, deskripsi);
        res.status(201).json({ 
            success: true, 
            message: 'Kategori berhasil ditambahkan', 
            data: { id: insertId, nama_kategori, deskripsi } 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const updateKategori = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_kategori, deskripsi } = req.body;

        if (!nama_kategori) {
            return res.status(400).json({ success: false, message: 'nama_kategori wajib diisi!', data: null });
        }

        const affectedRows = await KategoriModel.updateKategori(id, nama_kategori, deskripsi);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan', data: null });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Kategori berhasil diupdate', 
            data: { id: parseInt(id), nama_kategori, deskripsi } 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const deleteKategori = async (req, res) => {
    try {
        const { id } = req.params;

        const produkTerikat = await KategoriModel.checkProdukTerikat(id);
        if (produkTerikat > 0) {
            return res.status(400).json({ 
                success: false, 
                message: 'Gagal! Kategori masih digunakan oleh produk.', 
                data: null 
            });
        }

        const affectedRows = await KategoriModel.deleteKategori(id);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan', data: null });
        }

        res.status(200).json({ success: true, message: 'Kategori berhasil dihapus', data: null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

module.exports = {
    getKategori,
    getKategoriById,
    createKategori,
    updateKategori,
    deleteKategori
};