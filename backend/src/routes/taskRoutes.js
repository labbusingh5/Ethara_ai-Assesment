import { Router } from 'express';
import { createTask, dashboard, listTasks, updateTaskStatus } from '../controllers/taskController.js';
import { permit, protect } from '../middleware/auth.js';
import { validate } from '../validators/common.js';
import { createTaskRules, updateStatusRules } from '../validators/taskValidators.js';

const router = Router();
router.use(protect);
router.get('/', listTasks);
router.get('/dashboard/summary', dashboard);
router.post('/', permit('Admin'), createTaskRules, validate, createTask);
router.patch('/:taskId/status', updateStatusRules, validate, updateTaskStatus);
export default router;
