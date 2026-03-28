const db = require('../db/connection');

const getAllKategori = async () => {
    const [rows] = await db.query('SELECT * FROM kategori ORDER BY id DESC');
    return rows;
};

const getKategoriById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kategori WHERE id = ?', [id]);
    return rows[0];
};

const createKategori = async (nama_kategori, deskripsi) => {
    const [result] = await db.query(
        'INSERT INTO kategori (nama_kategori, deskripsi) VALUES (?, ?)',
        [nama_kategori, deskripsi || null]
    );
    return result.insertId;
};

const updateKategori = async (id, nama_kategori, deskripsi) => {
    const [result] = await db.query(
        'UPDATE kategori SET nama_kategori = ?, deskripsi = ? WHERE id = ?',
        [nama_kategori, deskripsi, id]
    );
    return result.affectedRows;
};

const checkProdukTerikat = async (id) => {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM produk WHERE id_kategori = ?', [id]);
    return rows[0].total;
};

const deleteKategori = async (id) => {
    const [result] = await db.query('DELETE FROM kategori WHERE id = ?', [id]);
    return result.affectedRows;
};

module.exports = {
    getAllKategori,
    getKategoriById,
    createKategori,
    updateKategori,
    checkProdukTerikat,
    deleteKategori
};