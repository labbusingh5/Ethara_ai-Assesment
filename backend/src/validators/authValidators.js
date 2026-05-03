import { body } from 'express-validator';

export const signupRules = [
  body('name').isLength({ min: 2 }).withMessage('Name too short'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
  body('role').optional().isIn(['Admin', 'Member'])
];

export const loginRules = [body('email').isEmail(), body('password').notEmpty()];
