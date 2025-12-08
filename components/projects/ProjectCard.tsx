"use client";

import { useState } from "react";
import { Project } from "@/types/project";
import EditProjectModal from "./EditProjectModal";
import DeleteProjectDialog from "../dialogs/DeleteProjectDialog";
import { Edit } from "lucide-react";

interface ProjectCardProps {
    project: Project;
    onRefresh: () => void; // <-- تایپ تابع
}

export default function ProjectCard({ project, onRefresh }: ProjectCardProps) {
    const [openEdit, setOpenEdit] = useState(false);

    return (
        <>
            <div className="bg-[#0f141a] border border-gray-800 p-6 rounded-xl hover:shadow-lg transition">
                <h2 className="text-xl font-semibold">{project.title}</h2>
                <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech?.map((t) => (
                        <span
                            key={t}
                            className="bg-blue-600/20 text-blue-400 px-2 py-1 text-xs rounded-lg"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex justify-end gap-4 mt-6">
                    {/* EDIT BUTTON */}
                    <button
                        onClick={() => setOpenEdit(true)}
                        className="text-blue-400 hover:text-blue-300"
                    >
                        <Edit size={18} />
                    </button>

                    {/* DELETE DIALOG */}
                    <DeleteProjectDialog project={project} onDelete={onRefresh} />
                </div>
            </div>

            {/* EDIT MODAL */}
            {openEdit && (
                <EditProjectModal
                    projectId={project._id}
                    onClose={() => setOpenEdit(false)}
                    onSaved={onRefresh}
                />
            )}
        </>
    );
}
