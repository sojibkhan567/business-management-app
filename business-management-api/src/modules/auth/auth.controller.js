import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendResponse } from '../../utils/apiResponse.js';
import { setAuthCookies, clearAuthCookies } from '../../utils/token.js';
import * as authService from './auth.service.js';

/**
 * Shapes the user + organization payload sent to the frontend after
 * login or on /me. This is exactly what the frontend needs to pick a
 * dashboard: `role` decides WHICH dashboard shell, `organization.status`
 * decides whether an Admin sees the real dashboard or a "pending approval"
 * screen. Never includes password/token internals.
 */
const shapeAuthPayload = ({ role, user, organization }) => ({
  role, // 'super_admin' | 'admin' | 'manager' | 'employee'
  id: user._id,
  name: user.name,
  email: user.email,
  status: user.status,
  organization: organization
    ? {
        id: organization._id,
        name: organization.name,
        slug: organization.slug,
        status: organization.status, // 'pending' | 'approved' | 'suspended' | 'rejected'
      }
    : null, // always null for super_admin
});

export const registerOrganizationHandler = asyncHandler(async (req, res) => {
  const { organization, admin } = await authService.registerOrganization(req.body);

  return sendResponse(
    res,
    201,
    {
      organization: {
        id: organization._id,
        name: organization.name,
        slug: organization.slug,
        status: organization.status,
      },
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    },
    'Organization registered successfully. Awaiting approval.'
  );
});

export const loginHandler = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { role, user, organization, accessToken, refreshToken } = await authService.login({
    email,
    password,
  });

  setAuthCookies(res, { accessToken, refreshToken });

  return sendResponse(
    res,
    200,
    { user: shapeAuthPayload({ role, user, organization }) },
    'Login successful.'
  );
});

/**
 * GET /auth/me — called by the frontend on every app load/refresh to decide
 * which role-based dashboard to render. Always reflects the current DB
 * state (e.g. an org that just got approved), not the possibly-stale JWT.
 */
export const getMeHandler = asyncHandler(async (req, res) => {
  const { role, user, organization } = await authService.getCurrentUser(req.user);
  return sendResponse(res, 200, { user: shapeAuthPayload({ role, user, organization }) });
});

export const refreshTokenHandler = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.refresh_token;
  const { accessToken, refreshToken } = await authService.refreshAccessToken(
    incomingRefreshToken
  );

  setAuthCookies(res, { accessToken, refreshToken });
  return sendResponse(res, 200, null, 'Token refreshed.');
});

export const logoutHandler = asyncHandler(async (req, res) => {
  clearAuthCookies(res);
  return sendResponse(res, 200, null, 'Logged out successfully.');
});

export const forgotPasswordHandler = asyncHandler(async (req, res) => {
  await authService.forgotPassword(req.body.email);
  return sendResponse(
    res,
    200,
    null,
    'If an account with that email exists, a reset link has been sent.'
  );
});

export const resetPasswordHandler = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  await authService.resetPassword(token, newPassword);
  return sendResponse(res, 200, null, 'Password reset successfully. Please log in.');
});
