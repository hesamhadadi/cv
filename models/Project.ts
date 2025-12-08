import mongoose, { Schema } from "mongoose";

const ProjectSchema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        tech: [{ type: String }],
        github: { type: String },
        demo: { type: String },
        image: { type: String }, // بعداً امکان آپلود هم اضافه می‌کنیم
    },
    { timestamps: true }
);

export default mongoose.models.Project ||
    mongoose.model("Project", ProjectSchema);
