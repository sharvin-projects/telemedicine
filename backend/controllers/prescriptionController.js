const Prescription = require('../models/Prescription');
const Patient = require('../models/Patient');

exports.createPrescription = async (req, res) => {
    try {
        const { patientId, medications, diagnosis, appointmentId } = req.body;
        const prescription = new Prescription({
            patient: patientId,
            doctor: req.user.id,
            medications,
            diagnosis,
            appointment: appointmentId
        });
        await prescription.save();
        res.status(201).json(prescription);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getPrescriptions = async (req, res) => {
    try {
        let filter = {};
        if (req.user.role === 'Patient') {
            const patient = await Patient.findOne({ user: req.user.id });
            filter = { patient: patient._id };
        } else if (req.user.role === 'Doctor') {
            filter = { doctor: req.user.id };
        }
        const prescriptions = await Prescription.find(filter);
        res.json(prescriptions);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
