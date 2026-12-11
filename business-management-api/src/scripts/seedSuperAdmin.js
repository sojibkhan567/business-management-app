/**
 * One-time CLI script to create the platform's first Super Admin — seeded
 * directly as a User document with role: 'super_admin' and organization: null.
 * There is deliberately NO public API route to register a Super Admin —
 * that account must be created manually by whoever runs the platform.
 *
 * Usage:
 *   node src/scripts/seedSuperAdmin.js "Jane Doe" jane@platform.com "StrongPass123"
 */
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../modules/user/user.model.js';

const [, , name, email, password] = process.argv;

if (!name || !email || !password) {
  console.error('Usage: node src/scripts/seedSuperAdmin.js "<name>" <email> <password>');
  process.exit(1);
}

const run = async () => {
  await connectDB();

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`A user with email ${email} already exists (role: ${existing.role}).`);
    await mongoose.disconnect();
    process.exit(0);
  }

  const superAdmin = await User.create({
    name,
    email,
    password,
    role: 'super_admin',
    organization: null,
    status: 'active',
  });
  console.log(`✅ Super Admin created: ${superAdmin.email} (id: ${superAdmin._id})`);

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error('Failed to seed Super Admin:', err);
  process.exit(1);
});
