import { Router } from 'express';
import {
  addEquipment,
  editEquipment,
  getEquipment,
  getStats,
  listEquipment,
  removeEquipment,
} from '../controllers/equipment.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', authMiddleware, listEquipment);
router.get('/stats', authMiddleware, getStats);
router.get('/:id', authMiddleware, getEquipment);
router.post('/', authMiddleware, addEquipment);
router.put('/:id', authMiddleware, editEquipment);
router.delete('/:id', authMiddleware, removeEquipment);

export default router;
