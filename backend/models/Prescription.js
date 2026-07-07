const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
    // FHIR MedicationRequest Resource mapping
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medications: [{
        medication: { type: String, required: true },
        dosage: { type: String, required: true },
        frequency: { type: String, required: true },
        duration: { type: String },
        instructions: String
    }],
    diagnosis: String,
    status: { type: String, default: 'active' },
    writtenDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
