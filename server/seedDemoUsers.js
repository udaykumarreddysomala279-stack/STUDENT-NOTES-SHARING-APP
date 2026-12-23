require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('./models/User');

const demoUsers = [
  {
    name: 'Admin User',
    email: 'admin@notesapp.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'Alice Johnson',
    email: 'alice@student.com',
    password: 'student123',
    role: 'student'
  }
];

const seedDemoUsers = async () => {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Demo accounts cannot be created in production');
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI must be configured');
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const demoUser of demoUsers) {
      const existingUser = await User.exists({ email: demoUser.email });
      if (existingUser) {
        console.log(`Skipped existing account: ${demoUser.email}`);
        continue;
      }

      const password = await bcrypt.hash(demoUser.password, 12);
      await User.create({ ...demoUser, password });
      console.log(`Created demo account: ${demoUser.email}`);
    }
  } finally {
    await mongoose.disconnect();
  }
};

seedDemoUsers().catch((error) => {
  console.error('Demo account setup failed:', error.message);
  process.exitCode = 1;
});
