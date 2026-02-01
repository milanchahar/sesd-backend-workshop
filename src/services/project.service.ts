import { ProjectRepository } from '../repositories/project.repository';

export class ProjectService {
    private projectRepo: ProjectRepository;

    constructor() {
        this.projectRepo = new ProjectRepository();
    }

    async createProject(data: any) {
        return await this.projectRepo.create(data);
    }

    async getAllProjects(query: any) {
        const filter: any = {};
        if (query.status) filter.status = query.status;
        if (query.category) filter.category = query.category;
        if (query.search) {
            filter.title = { $regex: query.search, $options: 'i' };
        }

        const sort: any = {};
        if (query.sortBy) {
            const parts = query.sortBy.split(':');
            sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
        } else {
            sort.createdAt = -1;
        }

        const page = query.page ? parseInt(query.page) : 1;
        const limit = query.limit ? parseInt(query.limit) : 10;

        return await this.projectRepo.findAll(filter, sort, page, limit);
    }

    async getProjectById(id: string) {
        return await this.projectRepo.findById(id);
    }

    async updateProject(id: string, data: any) {
        return await this.projectRepo.update(id, data);
    }

    async deleteProject(id: string) {
        return await this.projectRepo.delete(id);
    }
}
