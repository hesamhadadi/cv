"use client";

import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Project } from "@/types/project";
import EditProjectSkeleton from "../skeletons/EditProjectSkeleton";

interface EditProjectModalProps {
    projectId: string;
    onClose: () => void;
    onSaved: () => void;
}

export default function EditProjectModal({
    projectId,
    onClose,
    onSaved,
}: EditProjectModalProps) {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [data, setData] = useState({
        title: "",
        description: "",
        tech: "",
        github: "",
        demo: "",
    });

    const fetchProject = async () => {
        try {
            const res = await fetch(`/api/projects/${projectId}`);
            const p = await res.json();

            console.log("Fetched project:", p);

            if (!p || !p.title) {
                console.error("Project not found");
                return;
            }

            setData({
                title: p.title ?? "",
                description: p.description ?? "",
                tech: Array.isArray(p.tech) ? p.tech.join(", ") : "",
                github: p.github ?? "",
                demo: p.demo ?? "",
            });
        } catch (error) {
            console.error("ERROR fetching project:", error);
        } finally {
            setLoading(false);
        }
    };



    useEffect(() => {
        fetchProject();
    }, []);

    const updateProject = async () => {
        setSaving(true);

        const res = await fetch(`/api/projects/${projectId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...data,
                tech: data.tech.split(",").map((t) => t.trim()),
            }),
        });

        setSaving(false);

        if (res.ok) {
            toast.success("Project updated");
            onSaved();
            onClose();
        } else {
            toast.error("Failed to update project");
        }
    };

    return (
        <Dialog open={true} onClose={onClose} className="relative z-50">
            ...
        </Dialog>
    );
}
