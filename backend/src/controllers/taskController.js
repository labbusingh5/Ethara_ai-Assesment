import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { AppError, asyncHandler } from '../utils/http.js';

export const createTask = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.body.projectId);
  if (!project || String(project.createdBy) !== String(req.user._id)) throw new AppError('Not allowed', 403);
  if (!project.members.some((m) => String(m) === req.body.assignedTo)) throw new AppError('User not in project', 422);
  const task = await Task.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(task);
});

export const listTasks = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === 'Member') filter.assignedTo = req.user._id;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.projectId) filter.projectId = req.query.projectId;
  const tasks = await Task.find(filter).populate('assignedTo', 'name email').populate('projectId', 'title');
  res.json(tasks);
});

export const updateTaskStatus = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  if (!task) throw new AppError('Task not found', 404);
  if (req.user.role === 'Member' && String(task.assignedTo) !== String(req.user._id)) throw new AppError('Forbidden', 403);
  task.status = req.body.status;
  await task.save();
  res.json(task);
});

export const dashboard = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'Admin' ? {} : { assignedTo: req.user._id };
  const tasks = await Task.find(filter);
  const now = new Date();
  const summary = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'Completed').length,
    pending: tasks.filter((t) => t.status !== 'Completed').length,
    overdue: tasks.filter((t) => t.status !== 'Completed' && t.deadline < now).length
  };
  res.json(summary);
});
