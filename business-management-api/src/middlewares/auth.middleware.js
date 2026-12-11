import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { verifyAccessToken } from '../utils/token.js';

export const verifyToken = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.access_token ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.split(' ')[1]
      : null);

  if (!token) {
    throw new ApiError(401, 'Access token missing. Please log in.');
  }

  try {
    const decoded = verifyAccessToken(token);
    // decoded = { id, role, organizationId }
    req.user = decoded;
    next();
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired access token.');
  }
});
