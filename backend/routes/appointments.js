const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { bookAppointment, getAppointments, updateAppointmentStatus } = require('../controllers/appointmentController');

router.post('/book', auth(['Patient']), bookAppointment);
router.get('/', auth(['Patient', 'Doctor', 'Admin']), getAppointments);
router.patch('/:id/status', auth(['Doctor', 'Admin']), updateAppointmentStatus);

module.exports = router;
