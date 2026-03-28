const OrderModel = require('../models/orderModel');

const getOrder = async (req, res) => {
    try {
        const data = await OrderModel.getAllOrder();
        res.status(200).json({ success: true, message: 'Berhasil mengambil data pesanan', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const getOrderById = async (req, res) => {
    try {
        const data = await OrderModel.getOrderById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan', data: null });
        }
        res.status(200).json({ success: true, message: 'Berhasil mengambil detail pesanan', data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const createOrder = async (req, res) => {
    try {
        const { id_produk, jumlah } = req.body;

        if (!id_produk || !jumlah || jumlah <= 0) {
            return res.status(400).json({ success: false, message: 'id_produk dan jumlah wajib diisi dengan benar!', data: null });
        }

        const dataOrder = await OrderModel.createOrder(id_produk, jumlah);
        
        res.status(201).json({ 
            success: true, 
            message: 'Order berhasil dibuat, stok otomatis dikurangi', 
            data: {
                id_order: dataOrder.id,
                id_produk,
                jumlah,
                total_harga: dataOrder.total_harga,
                status: 'pending'
            } 
        });
    } catch (error) {
        if (error.message === 'Stok produk tidak mencukupi' || error.message === 'Produk tidak ditemukan') {
            return res.status(400).json({ success: false, message: error.message, data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const updateStatusOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatus = ['pending', 'proses', 'selesai', 'batal'];
        if (!status || !validStatus.includes(status)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Status wajib diisi (pending, proses, selesai, atau batal)!', 
                data: null 
            });
        }

        const affectedRows = await OrderModel.updateStatusOrder(id, status);
        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan', data: null });
        }

        res.status(200).json({ 
            success: true, 
            message: `Status pesanan berhasil diupdate menjadi '${status}'`, 
            data: { id: parseInt(id), status } 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await OrderModel.deleteOrder(id);

        if (affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Order tidak ditemukan', data: null });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Order berhasil dibatalkan/dihapus. Stok dikembalikan untuk status pending & proses.', 
            data: null 
        });
    } catch (error) {
        if (error.message === 'Order tidak ditemukan') {
            return res.status(404).json({ success: false, message: error.message, data: null });
        }
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

module.exports = {
    getOrder,
    getOrderById,
    createOrder,
    updateStatusOrder,
    deleteOrder
};