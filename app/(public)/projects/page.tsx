import Card from "@/components/ui/Card";

export default function ProjectsPage() {
    const projects = [
        {
            title: "Portfolio Website",
            description: "A modern personal portfolio built with Next.js and TypeScript.",
            tech: ["Next.js", "TypeScript", "TailwindCSS"],
        },
        {
            title: "E-commerce Dashboard",
            description: "Admin dashboard UI with charts and user management.",
            tech: ["React", "Redux", "Chart.js"],
        },
    ];

    return (
        <div className="space-y-10">
            <h1 className="text-3xl font-bold">Projects</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <Card key={index}>
                        <h2 className="text-xl font-semibold">{project.title}</h2>
                        <p className="text-gray-400 mt-2">{project.description}</p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.tech.map((t, i) => (
                                <span
                                    key={i}
                                    className="px-2 py-1 bg-gray-800 rounded text-xs text-blue-400"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
