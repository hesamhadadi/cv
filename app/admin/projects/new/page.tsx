"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewProjectPage() {
    const router = useRouter();

    const [data, setData] = useState({
        title: "",
        description: "",
        tech: "",
        github: "",
        demo: "",
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);

        await fetch("/api/projects", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...data,
                tech: data.tech.split(",").map((t) => t.trim()),
            }),
        });

        router.push("/admin/projects");
    };

    return (
        <div className="max-w-2xl space-y-6">
            <h1 className="text-3xl font-semibold">Add New Project</h1>

            <div className="space-y-4">

                <input
                    placeholder="Project Title"
                    className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                />

                <textarea
                    placeholder="Project Description"
                    className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none h-32"
                    onChange={(e) => setData({ ...data, description: e.target.value })}
                />

                <input
                    placeholder="Technologies (React, Node.js, MongoDB)"
                    className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
                    onChange={(e) => setData({ ...data, tech: e.target.value })}
                />

                <input
                    placeholder="GitHub URL"
                    className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
                    onChange={(e) => setData({ ...data, github: e.target.value })}
                />

                <input
                    placeholder="Live Demo URL"
                    className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800 focus:border-blue-500 outline-none"
                    onChange={(e) => setData({ ...data, demo: e.target.value })}
                />
            </div>

            <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
                {loading ? "Saving..." : "Save Project"}
            </button>
        </div>
    );
}
