"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EditProjectSkeleton from "@/components/skeletons/ProjectCardSkeleton";

export default function EditProjectPage({ params }: any) {
    const router = useRouter();
    const { id } = params;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [data, setData] = useState({
        title: "",
        description: "",
        tech: "",
        github: "",
        demo: "",
    });

    // Fetch existing project
    const fetchProject = async () => {
        const res = await fetch(`/api/projects/${id}`);
        const json = await res.json();

        setData({
            title: json.title,
            description: json.description,
            tech: json.tech.join(", "),
            github: json.github || "",
            demo: json.demo || "",
        });

        setLoading(false);
    };

    useEffect(() => {
        fetchProject();
    }, []);

    // Update handler
    const updateProject = async () => {
        setSaving(true);

        const res = await fetch(`/api/projects/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...data,
                tech: data.tech.split(",").map((t) => t.trim()),
            }),
        });

        setSaving(false);

        if (res.ok) {
            toast.success("Project updated");
            router.push("/admin/projects");
        } else {
            toast.error("Error updating project");
        }
    };

    if (loading) return <EditProjectSkeleton />;

    return (
        <div className="space-y-6 max-w-2xl">
            <h1 className="text-3xl font-semibold">Edit Project</h1>

            <input
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
                placeholder="Project Title"
                className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
            />

            <textarea
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                placeholder="Project Description"
                className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none h-32"
            />

            <input
                value={data.tech}
                onChange={(e) => setData({ ...data, tech: e.target.value })}
                placeholder="Technologies (React, Next.js)"
                className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
            />

            <input
                value={data.github}
                onChange={(e) => setData({ ...data, github: e.target.value })}
                placeholder="GitHub URL"
                className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
            />

            <input
                value={data.demo}
                onChange={(e) => setData({ ...data, demo: e.target.value })}
                placeholder="Live Demo URL"
                className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
            />

            <button
                onClick={updateProject}
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
            >
                {saving ? "Saving..." : "Save Changes"}
            </button>
        </div>
    );
}
