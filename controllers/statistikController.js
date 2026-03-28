// controllers/statistikController.js
const StatistikModel = require('../models/statistikModel');

const getStatistik = async (req, res) => {
    try {
        const data = await StatistikModel.getStatistikData();
        
        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data statistik TokoBersama',
            data: data
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message, data: null });
    }
};

module.exports = {
    getStatistik
};