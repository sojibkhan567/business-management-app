import mongoose from 'mongoose';

const organizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    logoUrl: { type: String },
    address: { type: String },
    phone: { type: String },
    email: { type: String },
    plan: { type: String, enum: ['free', 'basic', 'pro'], default: 'free' },
    status: {
      type: String,
      enum: ['pending', 'approved', 'suspended', 'rejected'],
      default: 'pending',
    },
    admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    // References a User whose role is 'super_admin'
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    approvedAt: { type: Date },
  },
  { timestamps: true }
);

export const Organization = mongoose.model('Organization', organizationSchema);
