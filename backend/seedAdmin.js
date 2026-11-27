const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@elzora.in';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Admin account already exists:', adminEmail);
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('Admin@123', salt);

    await User.create({
      name: 'ELZORA Studio Admin',
      email: adminEmail,
      passwordHash,
      phone: '+91 44 2833 4910',
      address: '14 Khader Nawaz Khan Road, Nungambakkam, Chennai',
      role: 'admin',
    });

    console.log('Admin created successfully!');
    console.log('Email: admin@elzora.in | Password: Admin@123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();