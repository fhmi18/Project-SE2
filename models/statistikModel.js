const db = require('../db/connection');

const getStatistikData = async () => {
    const [produk] = await db.query('SELECT COUNT(*) as total FROM produk');
    
    const [seller] = await db.query('SELECT COUNT(*) as total FROM seller');
    
    const [order] = await db.query('SELECT COUNT(*) as total FROM \`order\`');
    
    const [revenue] = await db.query('SELECT SUM(total_harga) as total FROM \`order\` WHERE status = "selesai"');

    return {
        total_produk: produk[0].total,
        total_seller: seller[0].total,
        total_order: order[0].total,
        total_revenue: revenue[0].total || 0 
    };
};

module.exports = {
    getStatistikData
};