import express from 'express';
import cors from 'cors';
import projectRoutes from './routes/project.routes';
import { globalErrorHandler } from './middlewares/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/projects', projectRoutes);

app.use(globalErrorHandler);

export default app;
