const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');

exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, start, end, reason, serviceType } = req.body;
        const patientUser = await Patient.findOne({ user: req.user.id });
        if (!patientUser) return res.status(400).json({ message: 'Patient profile required' });

        const appointment = new Appointment({
            patient: patientUser._id,
            doctor: doctorId,
            start,
            end,
            reason,
            serviceType
        });
        await appointment.save();
        res.status(201).json(appointment);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAppointments = async (req, res) => {
    try {
        let filter = {};
        if (req.user.role === 'Doctor') {
            filter = { doctor: req.user.id };
        } else if (req.user.role === 'Patient') {
            const patient = await Patient.findOne({ user: req.user.id });
            filter = { patient: patient._id };
        }
        const appointments = await Appointment.find(filter).populate('patient user');
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(appointment);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};
