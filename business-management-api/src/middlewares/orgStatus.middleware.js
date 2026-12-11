import { ApiError } from '../utils/apiError.js';
import { User } from '../modules/user/user.model.js';

/**
 * Use on any business-data route (attendance, leave, payroll, etc.) that
 * tenant users hit, AFTER verifyToken. Login itself does not block on this —
 * a pending/suspended org's Admin can still log in and call /auth/me to see
 * their status, but cannot read/write real data until Super Admin approves.
 * Does not apply to req.user.role === 'super_admin' (platform routes skip it).
 */
export const requireApprovedOrg = async (req, res, next) => {
  if (req.user.role === 'super_admin') return next();

  try {
    const user = await User.findById(req.user.id).populate('organization');
    if (!user) throw new ApiError(401, 'Account not found.');

    if (user.organization.status !== 'approved') {
      throw new ApiError(
        403,
        `Your organization is currently '${user.organization.status}'. Access is limited until it is approved.`
      );
    }

    next();
  } catch (err) {
    next(err);
  }
};
