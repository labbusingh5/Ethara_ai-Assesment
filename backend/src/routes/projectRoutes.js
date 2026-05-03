import { Router } from 'express';
import { addMember, createProject, deleteProject, listProjects, removeMember } from '../controllers/projectController.js';
import { permit, protect } from '../middleware/auth.js';
import { validate } from '../validators/common.js';
import { createProjectRules, membersRules } from '../validators/projectValidators.js';

const router = Router();
router.use(protect);
router.get('/', listProjects);
router.post('/', permit('Admin'), createProjectRules, validate, createProject);
router.delete('/:projectId', permit('Admin'), deleteProject);
router.patch('/:projectId/members/add', permit('Admin'), membersRules, validate, addMember);
router.patch('/:projectId/members/remove', permit('Admin'), membersRules, validate, removeMember);
export default router;
