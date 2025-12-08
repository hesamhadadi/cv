import { connectToDB } from "@/lib/db";
import Project from "@/models/Project";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: any) {
    await connectToDB();
    const project = await Project.findById(params.id);
    return NextResponse.json(project);
}

export async function PUT(req: Request, { params }: any) {
    await connectToDB();
    const data = await req.json();

    const project = await Project.findByIdAndUpdate(params.id, data, {
        new: true,
    });

    return NextResponse.json(project);
}

export async function DELETE(_: Request, { params }: any) {
    await connectToDB();
    await Project.findByIdAndDelete(params.id);
    return NextResponse.json({ success: true });
}
