const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const API_URL = 'http://localhost:5000/api/devices/data';
const DEVICES = [
    { id: 'DEV-BP-001', type: 'Blood Pressure', unit: 'mmHg' },
    { id: 'DEV-PO-002', type: 'Pulse Oximeter', unit: '%' },
    { id: 'DEV-GL-003', type: 'Glucometer', unit: 'mg/dL' },
];

// Use a dummy patient ID (this would normally come from the DB)
// I'll fetch a patient ID from the DB first
const mongoose = require('mongoose');
const Patient = require('./models/Patient');

async function simulate() {
    await mongoose.connect(process.env.MONGO_URI);
    const patient = await Patient.findOne();
    if (!patient) {
        console.log('No patient found. Please seed the database first.');
        process.exit(1);
    }

    console.log(`Simulating data for patient: ${patient._id}`);

    setInterval(async () => {
        const device = DEVICES[Math.floor(Math.random() * DEVICES.length)];
        let value;
        let component = [];

        if (device.type === 'Blood Pressure') {
            value = 120; // Systolic
            component = [
                { code: { display: 'Diastolic' }, valueQuantity: { value: 80, unit: 'mmHg' } }
            ];
        } else if (device.type === 'Pulse Oximeter') {
            value = 95 + Math.floor(Math.random() * 5);
        } else {
            value = 90 + Math.floor(Math.random() * 30);
        }

        try {
            await axios.post(API_URL, {
                deviceId: device.id,
                patientId: patient._id,
                type: device.type,
                value: value,
                unit: device.unit,
                component: component
            });
            console.log(`Sent ${device.type} data: ${value} ${device.unit}`);
        } catch (err) {
            console.error('Error sending data:', err.message);
        }
    }, 5000);
}

simulate();
