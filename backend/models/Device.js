const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, unique: true },
    deviceType: { type: String, required: true }, // e.g., 'BP-Monitor', 'Pulse-Ox', 'Glucometer'
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    status: { type: String, enum: ['active', 'inactive', 'maintenance'], default: 'active' },
    lastHeartbeat: { type: Date },
    firmwareVersion: String
}, { timestamps: true });

module.exports = mongoose.model('Device', deviceSchema);
