import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    // Null only for role: 'super_admin' — a Super Admin is platform-level,
    // not tied to any single organization.
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      default: null,
      required: function organizationRequired() {
        return this.role !== 'super_admin';
      },
    },
    role: {
      type: String,
      enum: ['super_admin', 'admin', 'manager', 'employee'],
      required: true,
    },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', default: null },

    name: { type: String, required: true, trim: true },
    // Globally unique (not just per-organization): login looks up a user by
    // email alone (no org context at login time), so one email = one account
    // across the whole platform, regardless of role.
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String },
    password: { type: String, required: true, select: false },

    designation: { type: String },
    dateOfJoining: { type: Date },
    status: { type: String, enum: ['active', 'inactive', 'terminated'], default: 'active' },
    profileImageUrl: { type: String },

    qrToken: { type: String, unique: true, sparse: true, select: false },
    qrGeneratedAt: { type: Date },
    qrGeneratedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

    // refresh token rotation / revocation support
    refreshTokenHash: { type: String, select: false },

    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

// Helpful for scoping queries by org in every other module (attendance,
// leave, payroll, etc.) even though email itself is globally unique.
userSchema.index({ organization: 1 });

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export const User = mongoose.model('User', userSchema);
