import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { AppError, asyncHandler } from '../utils/http.js';

export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create({ ...req.body, createdBy: req.user._id, members: [req.user._id] });
  res.status(201).json(project);
});
export const listProjects = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'Admin' ? { createdBy: req.user._id } : { members: req.user._id };
  const projects = await Project.find(filter).populate('members', 'name email role').populate('createdBy', 'name');
  res.json(projects);
});
export const addMember = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ _id: req.params.projectId, createdBy: req.user._id });
  if (!project) throw new AppError('Project not found', 404);
  if (!project.members.includes(req.body.memberId)) project.members.push(req.body.memberId);
  await project.save();
  res.json(project);
});
export const removeMember = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ _id: req.params.projectId, createdBy: req.user._id });
  if (!project) throw new AppError('Project not found', 404);
  project.members = project.members.filter((m) => String(m) !== req.body.memberId);
  await project.save();
  await Task.deleteMany({ projectId: project._id, assignedTo: req.body.memberId });
  res.json(project);
});
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findOneAndDelete({ _id: req.params.projectId, createdBy: req.user._id });
  if (!project) throw new AppError('Project not found', 404);
  await Task.deleteMany({ projectId: project._id });
  res.json({ message: 'Project deleted' });
});
