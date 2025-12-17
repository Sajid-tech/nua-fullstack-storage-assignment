const AuditLog = require('../models/AuditLog');


const getLogsController = async (req, res) => {
    try {
        const logs = await AuditLog.find({ user: req.user.id })
            .populate('file', 'filename')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: logs });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};


const createLog = async (data) => {
    try {
        await AuditLog.create(data);
    } catch (err) {
        console.error('Audit Log Error:', err);
    }
};

module.exports = {
    getLogsController,
    createLog
};
