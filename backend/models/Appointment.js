const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    // FHIR Appointment Resource mapping
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    status: { 
        type: String, 
        enum: ['proposed', 'pending', 'booked', 'arrived', 'fulfilled', 'cancelled'], 
        default: 'booked' 
    },
    serviceType: { type: String }, // e.g., 'General Consultation', 'ENT'
    reason: String,
    videoCallId: String, // VideoSDK room ID
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
