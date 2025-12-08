import { connectToDB } from "@/lib/db";

export async function GET() {
    await connectToDB();
    return Response.json({ status: "Database Connected 💚" });
}
