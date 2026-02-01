import { Request, Response, NextFunction } from 'express';
import { ProjectService } from '../services/project.service';
import { AppError } from '../utils/appError';

const projectService = new ProjectService();

export class ProjectController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            if (!req.body.title || !req.body.deadline) {
                return next(new AppError('Title and deadline are required', 400));
            }
            const project = await projectService.createProject(req.body);
            res.status(201).json({ status: 'success', data: project });
        } catch (err) {
            next(err);
        }
    }

    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await projectService.getAllProjects(req.query);
            res.status(200).json({ status: 'success', data: result });
        } catch (err) {
            next(err);
        }
    }

    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await projectService.getProjectById(req.params.id as string);
            if (!project) {
                return next(new AppError('Project not found', 404));
            }
            res.status(200).json({ status: 'success', data: project });
        } catch (err) {
            next(err);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await projectService.updateProject(req.params.id as string, req.body);
            if (!project) {
                return next(new AppError('Project not found', 404));
            }
            res.status(200).json({ status: 'success', data: project });
        } catch (err) {
            next(err);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const project = await projectService.deleteProject(req.params.id as string);
            if (!project) {
                return next(new AppError('Project not found', 404));
            }
            res.status(204).json({ status: 'success', data: null });
        } catch (err) {
            next(err);
        }
    }
}
