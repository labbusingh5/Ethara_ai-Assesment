import { body, param } from 'express-validator';

export const createProjectRules = [body('title').notEmpty(), body('description').optional().isString()];
export const membersRules = [param('projectId').isMongoId(), body('memberId').isMongoId()];
