import { Router } from 'express';
import { listActivities } from '../controllers/activity.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', authMiddleware, listActivities);

export default router;
