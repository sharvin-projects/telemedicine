const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    // FHIR Patient Resource mapping
    fhirId: { type: String, unique: true },
    gender: { type: String, enum: ['male', 'female', 'other', 'unknown'] },
    birthDate: { type: Date },
    telecom: [{
        system: { type: String }, // e.g., 'phone', 'email'
        value: { type: String },
        use: { type: String } // e.g., 'home', 'work'
    }],
    address: [{
        line: [String],
        city: String,
        state: String,
        postalCode: String,
        country: String
    }],
    medicalHistory: [{
        condition: String,
        diagnosedDate: Date,
        status: String
    }],
    bloodGroup: String,
    emergencyContact: {
        name: String,
        phone: String,
        relationship: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
