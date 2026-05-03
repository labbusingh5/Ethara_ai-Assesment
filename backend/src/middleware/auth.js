import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../utils/http.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw new AppError('Unauthorized', 401);
  const token = header.split(' ')[1];
  const payload = jwt.verify(token, env.jwtSecret);
  const user = await User.findById(payload.id);
  if (!user) throw new AppError('Unauthorized', 401);
  req.user = user;
  next();
});

export const permit = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) throw new AppError('Forbidden', 403);
  next();
};
