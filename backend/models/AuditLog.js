const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Might be null for public link access if we tracked IPs, but mostly we track users
    },
    action: {
        type: String,
        enum: ['UPLOAD', 'SHARE', 'ACCESS', 'DOWNLOAD', 'DELETE'],
        required: true,
    },
    file: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'File',
        required: true,
    },
    details: {
        type: String,
    },
    ipAddress: String,
    userAgent: String,
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);
