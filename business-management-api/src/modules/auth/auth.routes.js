import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { validate } from '../../middlewares/validate.middleware.js';
import { verifyToken } from '../../middlewares/auth.middleware.js';
import {
  registerOrganizationSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from './auth.validation.js';
import {
  registerOrganizationHandler,
  loginHandler,
  refreshTokenHandler,
  logoutHandler,
  forgotPasswordHandler,
  resetPasswordHandler,
  getMeHandler,
} from './auth.controller.js';

const router = Router();

// Protect login/forgot-password from brute force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts. Please try again later.' },
});

router.post(
  '/register-organization',
  validate(registerOrganizationSchema),
  registerOrganizationHandler
);

router.post('/login', authLimiter, validate(loginSchema), loginHandler);

router.post('/refresh-token', refreshTokenHandler);

router.post('/logout', logoutHandler);

router.post(
  '/forgot-password',
  authLimiter,
  validate(forgotPasswordSchema),
  forgotPasswordHandler
);

router.post('/reset-password', validate(resetPasswordSchema), resetPasswordHandler);

router.get('/me', verifyToken, getMeHandler);

export default router;
