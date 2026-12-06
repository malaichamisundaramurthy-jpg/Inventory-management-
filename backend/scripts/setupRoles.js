
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');

const setupRoles = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        await User.updateMany(
            { role: { $exists: false } },
            { $set: { role: 'member' } }
        );

        const admin = await User.findOneAndUpdate(
            { email: 'malai@gmail.com' },
            { $set: { role: 'admin' } },
            { new: true }
        );

        if (!admin) {
            console.log('Admin email not found. Please register this email first.');
            return;
        }

        console.log('Admin role assigned successfully!');
        console.log('Admin Email:', admin.email);
        console.log('Admin Role:', admin.role);

    } catch (error) {
        console.error('Role setup failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

setupRoles();
