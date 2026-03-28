const db = require('../db/connection');

const getAllSeller = async () => {
    const [rows] = await db.query('SELECT * FROM seller ORDER BY id DESC');
    return rows;
};

const getSellerById = async (id) => {
    const [rows] = await db.query('SELECT * FROM seller WHERE id = ?', [id]);
    return rows[0];
};

const getProdukBySellerId = async (id_seller) => {
    const [rows] = await db.query('SELECT * FROM produk WHERE id_seller = ?', [id_seller]);
    return rows;
};

const createSeller = async (nama_toko, email, no_hp, alamat) => {
    const [result] = await db.query(
        'INSERT INTO seller (nama_toko, email, no_hp, alamat) VALUES (?, ?, ?, ?)',
        [nama_toko, email, no_hp, alamat]
    );
    return result.insertId;
};

const updateSeller = async (id, nama_toko, email, no_hp, alamat) => {
    const [result] = await db.query(
        'UPDATE seller SET nama_toko = ?, email = ?, no_hp = ?, alamat = ? WHERE id = ?',
        [nama_toko, email, no_hp, alamat, id]
    );
    return result.affectedRows;
};

const deleteSeller = async (id) => {
    const [result] = await db.query('DELETE FROM seller WHERE id = ?', [id]);
    return result.affectedRows;
};

module.exports = {
    getAllSeller,
    getSellerById,
    getProdukBySellerId,
    createSeller,
    updateSeller,
    deleteSeller
};