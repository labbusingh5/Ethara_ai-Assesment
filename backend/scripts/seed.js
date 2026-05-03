import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import User from '../src/models/User.js';
import Project from '../src/models/Project.js';
import Task from '../src/models/Task.js';

await connectDB();
await Promise.all([User.deleteMany(), Project.deleteMany(), Task.deleteMany()]);
const admin = await User.create({ name: 'Admin One', email: 'admin@example.com', password: 'Password123', role: 'Admin' });
const member = await User.create({ name: 'Member One', email: 'member@example.com', password: 'Password123', role: 'Member' });
const project = await Project.create({ title: 'Website Revamp', description: 'Q3 redesign', createdBy: admin._id, members: [admin._id, member._id] });
await Task.create({ projectId: project._id, title: 'Landing page draft', description: 'Create initial draft', priority: 'High', deadline: new Date(Date.now()+86400000), status: 'Todo', assignedTo: member._id, createdBy: admin._id });
console.log('Seeded users: admin@example.com / member@example.com (Password123)');
await mongoose.disconnect();
