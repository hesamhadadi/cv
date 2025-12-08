import { connectToDB } from "@/lib/db";
import Project from "@/models/Project";
import { NextResponse } from "next/server";

export async function GET() {
    await connectToDB();
    const projects = await Project.find().sort({ createdAt: -1 });
    return NextResponse.json(projects);
}

export async function POST(req: Request) {
    await connectToDB();
    const data = await req.json();

    const project = await Project.create(data);

    return NextResponse.json(project);
}
