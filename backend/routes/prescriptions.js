const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createPrescription, getPrescriptions } = require('../controllers/prescriptionController');

router.post('/', auth(['Doctor']), createPrescription);
router.get('/', auth(['Patient', 'Doctor']), getPrescriptions);

module.exports = router;
