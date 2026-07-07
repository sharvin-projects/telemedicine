const mongoose = require('mongoose');
const User = require('./models/User');
const Patient = require('./models/Patient');
const dotenv = require('dotenv');
dotenv.config();

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Patient.deleteMany({});

        const users = [
            { name: 'Admin User', email: 'admin@telemedicine.com', password: 'admin123', role: 'Admin' },
            { name: 'Dr. Smith', email: 'doctor@telemedicine.com', password: 'doctor123', role: 'Doctor' },
            { name: 'John Doe', email: 'patient@telemedicine.com', password: 'patient123', role: 'Patient' },
        ];

        for (const u of users) {
            const user = new User(u);
            await user.save();
            console.log(`Seeded user: ${u.email}`);
        }

        const patientUser = await User.findOne({ email: 'patient@telemedicine.com' });
        const patient = new Patient({
            user: patientUser._id,
            name: 'John Doe',
            gender: 'male',
            birthDate: new Date('1990-01-01'),
            fhirId: 'PAT-001'
        });
        await patient.save();
        console.log('Seeded patient profile');

        console.log('Seeding completed successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
}

seed();
