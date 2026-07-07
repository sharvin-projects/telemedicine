const express = require('express');
const router = express.Router();
const Device = require('../models/Device');
const Observation = require('../models/Observation');

router.post('/data', async (req, res) => {
    try {
        const { deviceId, patientId, type, value, unit, component } = req.body;
        
        // Ensure device exists or create it
        let device = await Device.findOne({ deviceId });
        if (!device) {
            device = new Device({ deviceId, deviceType: type, patient: patientId });
            await device.save();
        }
        device.lastHeartbeat = new Date();
        await device.save();

        // Create FHIR Observation
        const observation = new Observation({
            patient: patientId,
            category: 'vital-signs',
            code: {
                display: type,
                code: 'iot-code-' + type.toLowerCase().replace(' ', '-')
            },
            valueQuantity: {
                value: value,
                unit: unit
            },
            component: component || [],
            deviceId: deviceId
        });
        await observation.save();

        res.status(201).json({ message: 'IoT data recorded', observation });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

router.get('/devices', async (req, res) => {
    try {
        const devices = await Device.find().populate('patient');
        res.json(devices);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
