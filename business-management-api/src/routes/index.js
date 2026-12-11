import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';

const router = Router();

router.use('/auth', authRoutes);

// Built step by step from here. Next up: the user module
// (Admin creates employees, assigns manager role — already
// designed, just not wired into this delivery yet), then:
// router.use('/users', userRoutes);
// router.use('/organizations', organizationRoutes);
// router.use('/attendance', attendanceRoutes);
// router.use('/leave-requests', leaveRoutes);
// router.use('/payroll', payrollRoutes);
// router.use('/payment-requests', paymentRequestRoutes);
// router.use('/activity-logs', activityLogRoutes);
// router.use('/notifications', notificationRoutes);

export default router;
