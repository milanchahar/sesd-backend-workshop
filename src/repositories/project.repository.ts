import Project, { IProject } from '../models/project.model';
import { BaseRepository } from './base.repository';

export class ProjectRepository extends BaseRepository<IProject> {
    constructor() {
        super(Project);
    }

    // Add specific custom queries here if needed
}
