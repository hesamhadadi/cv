"use client";

import { useEffect, useState } from "react";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCardSkeleton from "@/components/skeletons/ProjectCardSkeleton";
import { PlusCircle } from "lucide-react";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProjects = async () => {
        setLoading(true);

        try {
            const res = await fetch("/api/projects");
            const data = await res.json();
            setProjects(data);
        } catch (err) {
            console.error("Error fetching projects:", err);
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    return (
        <div className="space-y-10">
            {/* HEADER */}
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold">Projects</h1>

                <a
                    href="/admin/projects/new"
                    className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition text-white"
                >
                    <PlusCircle size={18} />
                    Add Project
                </a>
            </div>

            {/* PROJECT LIST */}
            {loading ? (
                // Skeleton Loader for projects
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <ProjectCardSkeleton key={i} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard key={project._id} project={project} onRefresh={fetchProjects} />
                    ))}
                </div>
            )}
        </div>
    );
}
