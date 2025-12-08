import Card from "@/components/ui/Card";

export default function CertificatesPage() {
    const certificates = [
        {
            name: "Front-End Development",
            provider: "Udemy",
            year: "2023",
        },
        {
            name: "JavaScript Mastery",
            provider: "Coursera",
            year: "2022",
        },
    ];

    return (
        <div className="space-y-10">
            <h1 className="text-3xl font-bold">Certificates</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {certificates.map((c, index) => (
                    <Card key={index}>
                        <h2 className="text-xl font-semibold">{c.name}</h2>
                        <p className="text-gray-400 mt-2">{c.provider}</p>
                        <p className="text-gray-500 text-sm">{c.year}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}
