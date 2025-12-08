import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl font-bold">Hi, I'm Nassim ✨</h1>
      <h2 className="text-xl text-blue-400">Front-End Developer</h2>

      <p className="text-gray-300 max-w-lg mx-auto">
        This is my personal portfolio website built with Next.js, React and TypeScript.
      </p>

      <div className="flex justify-center gap-4 mt-10">
        <Button>View Projects</Button>
        <Button className="bg-gray-700 hover:bg-gray-800">Download Resume</Button>
      </div>
    </div>
  );
}
