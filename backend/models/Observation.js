const mongoose = require('mongoose');

const observationSchema = new mongoose.Schema({
    // FHIR Observation Resource mapping
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    category: { type: String, required: true }, // e.g., 'vital-signs'
    code: { 
        system: { type: String, default: 'http://loinc.org' }, 
        code: { type: String, required: true }, // LOINC code (e.g., 85354-9 for BP)
        display: { type: String, required: true } // e.g., 'Blood Pressure'
    },
    effectiveDateTime: { type: Date, default: Date.now },
    valueQuantity: {
        value: { type: Number, required: true },
        unit: { type: String },
        system: { type: String, default: 'http://unitsofmeasure.org' },
        code: { type: String }
    },
    // For BP which has systolic/diastolic, we can use a nested object or separate observations
    component: [{
        code: { 
            system: { type: String, default: 'http://loinc.org' }, 
            code: { type: String }, 
            display: { type: String } 
        },
        valueQuantity: {
            value: { type: Number },
            unit: { type: String }
        }
    }],
    status: { type: String, default: 'final' },
    deviceId: { type: String } // IoT device ID
}, { timestamps: true });

module.exports = mongoose.model('Observation', observationSchema);
