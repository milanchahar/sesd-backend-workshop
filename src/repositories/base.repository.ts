import mongoose, { Model, Document } from 'mongoose';

export class BaseRepository<T extends Document> {
    private model: Model<T>;

    constructor(model: Model<T>) {
        this.model = model;
    }

    async create(data: Partial<T>): Promise<T> {
        return await this.model.create(data);
    }

    async findById(id: string): Promise<T | null> {
        return await this.model.findById(id);
    }

    async findAll(
        filter: any = {},
        sort: any = { createdAt: -1 },
        page: number = 1,
        limit: number = 10
    ): Promise<{ data: T[]; total: number; pages: number }> {
        const skip = (page - 1) * limit;
        const data = await this.model.find(filter).sort(sort).skip(skip).limit(limit);
        const total = await this.model.countDocuments(filter);
        const pages = Math.ceil(total / limit);

        return { data, total, pages };
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        return await this.model.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id: string): Promise<T | null> {
        return await this.model.findByIdAndDelete(id);
    }
}
