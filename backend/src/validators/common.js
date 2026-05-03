import { validationResult } from 'express-validator';
import { AppError } from '../utils/http.js';

export const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new AppError(errors.array().map((e) => e.msg).join(', '), 422);
  next();
};
