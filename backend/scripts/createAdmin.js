const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const path = require('path');

// Load .env from parent directory
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const createAdmin = async () => {
  try {
    // Debug: Print the URI (without exposing password in production)
    console.log('Attempting to connect to MongoDB...');
    console.log('URI defined:', !!process.env.MONGO_URI);
    
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in .env file');
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@placedesk.com' });

    if (existingAdmin) {
      console.log('⚠️  Admin already exists!');
      console.log('📧 Email: admin@placedesk.com');
      console.log('🔑 Password: Admin@123');
      process.exit(0);
    }

    // Create new admin
    const admin = await Admin.create({
      name: 'Admin',
      email: 'admin@placedesk.com',
      password: 'Admin@123',
      position: 'Placement Officer',
      department: 'Training & Placement'
    });

    console.log('✅ Admin user created successfully!');
    console.log('📧 Email:', admin.email);
    console.log('🔑 Password: Admin@123');
    console.log('👤 Name:', admin.name);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
};

createAdmin();