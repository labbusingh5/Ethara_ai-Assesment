import { body, param } from 'express-validator';

export const createTaskRules = [
  body('projectId').isMongoId(),
  body('assignedTo').isMongoId(),
  body('title').notEmpty(),
  body('priority').isIn(['Low', 'Medium', 'High']),
  body('status').optional().isIn(['Todo', 'In Progress', 'Completed']),
  body('deadline').isISO8601()
];

export const updateStatusRules = [param('taskId').isMongoId(), body('status').isIn(['Todo', 'In Progress', 'Completed'])];
