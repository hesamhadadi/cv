export interface Project {
    _id: string;
    title: string;
    description: string;
    tech: string[];
    github?: string;
    demo?: string;
    createdAt?: string;
    updatedAt?: string;
}
