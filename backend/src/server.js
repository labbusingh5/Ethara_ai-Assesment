import cors from 'cors';
import express from 'express';
import http from 'http';
import morgan from 'morgan';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();
app.use(cors({ origin: env.clientUrl }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use(errorHandler);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: env.clientUrl } });
io.on('connection', (socket) => {
  socket.on('join', (userId) => socket.join(String(userId)));
});

connectDB().then(() => {
  server.listen(env.port, () => console.log(`Server on ${env.port}`));
});
