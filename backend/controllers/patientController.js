const Patient = require('../models/Patient');
const Observation = require('../models/Observation');

exports.getPatientProfile = async (req, res) => {
    try {
        const patient = await Patient.findOne({ user: req.user.id }).populate('user');
        if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
        res.json(patient);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updatePatientProfile = async (req, res) => {
    try {
        const patient = await Patient.findOneAndUpdate(
            { user: req.user.id },
            req.body,
            { new: true, upsert: true }
        );
        res.json(patient);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getVitals = async (req, res) => {
    try {
        const patient = await Patient.findOne({ user: req.user.id });
        if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
        const vitals = await Observation.find({ patient: patient._id }).sort({ effectiveDateTime: -1 });
        res.json(vitals);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addVital = async (req, res) => {
    try {
        const patient = await Patient.findOne({ user: req.user.id });
        if (!patient) return res.status(404).json({ message: 'Patient profile not found' });
        const observation = new Observation({
            ...req.body,
            patient: patient._id
        });
        await observation.save();
        res.status(201).json(observation);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
