import crypto from 'crypto';
import { ApiError } from '../../utils/apiError.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/token.js';
import { sendEmail } from '../../config/mailer.js';
import { User } from '../user/user.model.js';
import { Organization } from '../organization/organization.model.js';

const slugify = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') +
  '-' +
  crypto.randomBytes(3).toString('hex');

const buildTokens = (user) => {
  const payload = {
    id: user._id.toString(),
    role: user.role,
    // null for super_admin, since they aren't tied to any organization
    organizationId: user.organization ? user.organization._id.toString() : null,
  };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  return { accessToken, refreshToken };
};

/**
 * Registers a new Organization + its Admin user.
 * Organization status starts as 'pending' until a Super Admin approves it.
 */
export const registerOrganization = async ({
  organizationName,
  adminName,
  adminEmail,
  adminPassword,
  phone,
}) => {
  const slug = slugify(organizationName);

  const organization = await Organization.create({
    name: organizationName,
    slug,
    phone,
    status: 'pending',
  });

  const admin = await User.create({
    organization: organization._id,
    role: 'admin',
    name: adminName,
    email: adminEmail,
    password: adminPassword,
    status: 'active',
  });

  organization.admin = admin._id;
  await organization.save();

  // Fire-and-forget welcome email; do not block registration if email fails
  sendEmail({
    to: adminEmail,
    subject: 'Organization registration received',
    html: `<p>Hi ${adminName},</p><p>Your organization <b>${organizationName}</b> has been submitted and is pending approval by our team.</p>`,
  }).catch((err) => console.error('Failed to send welcome email:', err.message));

  return { organization, admin };
};

/**
 * Logs in any of the four roles — super_admin, admin, manager, employee —
 * from the single User collection. Email is globally unique, so one lookup
 * is enough; no role hint needed from the frontend. The returned `role`
 * (and, for tenant roles, `organization.status`) is what the frontend uses
 * to decide which dashboard shell to render.
 *
 * Note: tenant Admins ARE allowed to log in while their organization is
 * still 'pending' or 'suspended' — the frontend shows a status/waiting
 * screen in that case rather than the full dashboard. Business-data routes
 * are the ones that actually enforce `organization.status === 'approved'`
 * (see requireApprovedOrg middleware).
 */
export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password').populate('organization');
  if (!user) throw new ApiError(401, 'Invalid credentials.');

  if (user.status !== 'active') {
    throw new ApiError(403, 'Your account is not active. Contact your administrator.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, 'Invalid credentials.');

  const { accessToken, refreshToken } = buildTokens(user);

  return {
    role: user.role,
    user,
    organization: user.organization, // null for super_admin
    accessToken,
    refreshToken,
  };
};

/**
 * Used by GET /auth/me. Re-reads the user fresh from the DB (rather than
 * trusting the JWT payload) so the frontend always sees the latest role,
 * status, and organization approval state — e.g. right after a Super Admin
 * approves the org, the Admin's next /me call reflects that immediately.
 */
export const getCurrentUser = async ({ id }) => {
  const user = await User.findById(id).populate('organization');
  if (!user) throw new ApiError(404, 'Account not found.');

  return { role: user.role, user, organization: user.organization };
};

/**
 * Issues a new access token given a valid refresh token.
 */
export const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) throw new ApiError(401, 'Refresh token missing.');

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired refresh token.');
  }

  const payload = {
    id: decoded.id,
    role: decoded.role,
    organizationId: decoded.organizationId,
  };

  const accessToken = signAccessToken(payload);
  const newRefreshToken = signRefreshToken(payload);
  return { accessToken, refreshToken: newRefreshToken };
};

export const forgotPassword = async (email) => {
  const user = await User.findOne({ email });
  if (!user) {
    // Don't reveal whether the email exists
    return;
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  user.passwordResetToken = hashedToken;
  user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${rawToken}`;

  await sendEmail({
    to: user.email,
    subject: 'Password reset request',
    html: `<p>Hi ${user.name},</p><p>Click below to reset your password. This link expires in 1 hour.</p><p><a href="${resetUrl}">${resetUrl}</a></p>`,
  });
};

export const resetPassword = async (rawToken, newPassword) => {
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  }).select('+passwordResetToken +passwordResetExpires');

  if (!user) throw new ApiError(400, 'Invalid or expired reset token.');

  user.password = newPassword;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
};
