import { Router } from 'express';
import { login, signup } from '../controllers/authController.js';
import { validate } from '../validators/common.js';
import { loginRules, signupRules } from '../validators/authValidators.js';

const router = Router();
router.post('/signup', signupRules, validate, signup);
router.post('/login', loginRules, validate, login);
export default router;
