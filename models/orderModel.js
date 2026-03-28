const db = require('../db/connection');

const getAllOrder = async () => {
    const sql = `
        SELECT o.id, o.id_produk, p.nama AS nama_produk, o.jumlah, o.total_harga, o.status, o.created_at
        FROM \`order\` o
        JOIN produk p ON o.id_produk = p.id
        ORDER BY o.id DESC
    `;
    const [rows] = await db.query(sql);
    return rows;
};

const getOrderById = async (id) => {
    const sql = `
        SELECT o.id, o.id_produk, p.nama AS nama_produk, o.jumlah, o.total_harga, o.status, o.created_at
        FROM \`order\` o
        JOIN produk p ON o.id_produk = p.id
        WHERE o.id = ?
    `;
    const [rows] = await db.query(sql, [id]);
    return rows[0];
};

const createOrder = async (id_produk, jumlah) => {
    const conn = await db.getConnection();
    
    try {
        await conn.beginTransaction();

        const [produkRows] = await conn.query('SELECT harga, stok FROM produk WHERE id = ? FOR UPDATE', [id_produk]);
        
        if (produkRows.length === 0) {
            throw new Error('Produk tidak ditemukan');
        }

        const produk = produkRows[0];
        if (produk.stok < jumlah) {
            throw new Error('Stok produk tidak mencukupi');
        }

        const total_harga = produk.harga * jumlah;

        await conn.query('UPDATE produk SET stok = stok - ? WHERE id = ?', [jumlah, id_produk]);

        const [result] = await conn.query(
            'INSERT INTO \`order\` (id_produk, jumlah, total_harga, status) VALUES (?, ?, ?, ?)',
            [id_produk, jumlah, total_harga, 'pending']
        );

        await conn.commit();
        
        return {
            id: result.insertId,
            total_harga: total_harga
        };
        
    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};

const updateStatusOrder = async (id, status) => {
    const [result] = await db.query('UPDATE \`order\` SET status = ? WHERE id = ?', [status, id]);
    return result.affectedRows;
};

const deleteOrder = async (id) => {
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

        const [orderRows] = await conn.query('SELECT id_produk, jumlah, status FROM \`order\` WHERE id = ? FOR UPDATE', [id]);
        
        if (orderRows.length === 0) {
            throw new Error('Order tidak ditemukan');
        }

        const order = orderRows[0];
        
        if (['pending', 'proses'].includes(order.status)) {
            await conn.query('UPDATE produk SET stok = stok + ? WHERE id = ?', [order.jumlah, order.id_produk]);
        }

        const [result] = await conn.query('DELETE FROM \`order\` WHERE id = ?', [id]);

        await conn.commit();
        return result.affectedRows;
    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};

module.exports = {
    getAllOrder,
    getOrderById,
    createOrder,
    updateStatusOrder,
    deleteOrder
};