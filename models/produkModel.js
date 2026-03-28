const db = require('../db/connection');

const getAllProduk = async (kategoriId, searchKeyword) => {
    let sql = `
        SELECT p.id, p.nama, p.harga, p.stok, 
               k.nama_kategori, s.nama_toko, 
               p.id_kategori, p.id_seller, p.created_at
        FROM produk p
        JOIN kategori k ON p.id_kategori = k.id
        JOIN seller s ON p.id_seller = s.id
        WHERE 1=1
    `;
    
    const params = [];

    if (kategoriId) {
        sql += ` AND p.id_kategori = ?`;
        params.push(kategoriId);
    }

    if (searchKeyword) {
        sql += ` AND p.nama LIKE ?`;
        params.push(`%${searchKeyword}%`);
    }

    sql += ` ORDER BY p.id DESC`;

    const [rows] = await db.query(sql, params);
    return rows;
};

const getProdukById = async (id) => {
    const sql = `
        SELECT p.id, p.nama, p.harga, p.stok, 
               k.nama_kategori, s.nama_toko, 
               p.id_kategori, p.id_seller, p.created_at
        FROM produk p
        JOIN kategori k ON p.id_kategori = k.id
        JOIN seller s ON p.id_seller = s.id
        WHERE p.id = ?
    `;
    const [rows] = await db.query(sql, [id]);
    return rows[0];
};

const createProduk = async (nama, harga, stok, id_kategori, id_seller) => {
    const [result] = await db.query(
        'INSERT INTO produk (nama, harga, stok, id_kategori, id_seller) VALUES (?, ?, ?, ?, ?)',
        [nama, harga, stok, id_kategori, id_seller]
    );
    return result.insertId;
};

const updateProduk = async (id, nama, harga, stok, id_kategori, id_seller) => {
    const [result] = await db.query(
        'UPDATE produk SET nama = ?, harga = ?, stok = ?, id_kategori = ?, id_seller = ? WHERE id = ?',
        [nama, harga, stok, id_kategori, id_seller, id]
    );
    return result.affectedRows;
};

const deleteProduk = async (id) => {
    const [result] = await db.query('DELETE FROM produk WHERE id = ?', [id]);
    return result.affectedRows;
};

module.exports = {
    getAllProduk,
    getProdukById,
    createProduk,
    updateProduk,
    deleteProduk
};