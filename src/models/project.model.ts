import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
    title: string;
    description: string;
    category: string;
    status: 'Pending' | 'In Progress' | 'Completed';
    tags: string[];
    deadline: Date;
    createdAt: Date;
    updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        category: { type: String, required: true },
        status: {
            type: String,
            enum: ['Pending', 'In Progress', 'Completed'],
            default: 'Pending',
        },
        tags: { type: [String], default: [] },
        deadline: { type: Date, required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IProject>('Project', ProjectSchema);
