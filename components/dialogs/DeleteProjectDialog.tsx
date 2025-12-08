"use client";

import { Dialog } from "@headlessui/react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Project } from "@/types/project";

interface DeleteDialogProps {
    project: Project;
    onDelete: () => void;
}

export default function DeleteProjectDialog({ project, onDelete }: DeleteDialogProps) {
    const [open, setOpen] = useState(false);

    const confirmDelete = async () => {
        const res = await fetch(`/api/projects/${project._id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            toast.success("Deleted");
            onDelete();
        } else {
            toast.error("Failed to delete project");
        }

        setOpen(false);
    };

    return (
        <>
            <button
                className="text-red-400 hover:text-red-300"
                onClick={() => setOpen(true)}
            >
                🗑
            </button>

            <Dialog open={open} onClose={() => setOpen(false)}>
                ...
            </Dialog>
        </>
    );
}
