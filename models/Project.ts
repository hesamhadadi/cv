import { Schema, model, models } from "mongoose";

export interface IProject {
    title: string;
    slug: string;
    description: string;
    tech: string[];
    image?: string;
    demoUrl?: string;
    githubUrl?: string;
    createdAt?: Date;
}

const ProjectSchema = new Schema<IProject>(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        tech: [{ type: String }],
        image: String,
        demoUrl: String,
        githubUrl: String,
    },
    { timestamps: true }
);

export default models.Project || model<IProject>("Project", ProjectSchema);
