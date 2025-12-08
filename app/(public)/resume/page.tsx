import Button from "@/components/ui/Button";

export default function ResumePage() {
    return (
        <div className="space-y-6 text-center">
            <h1 className="text-3xl font-bold">Resume</h1>

            <p className="text-gray-400">
                Soon you will be able to download my resume directly from here.
            </p>

            <Button className="bg-gray-700 hover:bg-gray-800">
                Download Resume (coming soon)
            </Button>
        </div>
    );
}
