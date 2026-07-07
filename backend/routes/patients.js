const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getPatientProfile, updatePatientProfile, getVitals, addVital } = require('../controllers/patientController');

router.get('/profile', auth(['Patient']), getPatientProfile);
router.put('/profile', auth(['Patient']), updatePatientProfile);
router.get('/vitals', auth(['Patient', 'Doctor']), getVitals);
router.post('/vitals', auth(['Patient', 'Doctor']), addVital);

module.exports = router;
