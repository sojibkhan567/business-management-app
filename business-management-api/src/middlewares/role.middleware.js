import { ApiError } from '../utils/apiError.js';

/**
 * Usage: requireRole(['admin', 'manager'])
 * Must run AFTER verifyToken, since it relies on req.user being set.
 */
export const requireRole = (allowedRoles = []) => (req, res, next) => {
  if (!req.user) {
    throw new ApiError(401, 'Not authenticated.');
  }

  if (!allowedRoles.includes(req.user.role)) {
    throw new ApiError(403, 'You do not have permission to perform this action.');
  }

  next();
};
