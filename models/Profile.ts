import { Schema, model, models } from "mongoose";

export interface IProfile {
    name: string;
    title: string;
    bio: string;
    avatar?: string;
    resume?: string;
    socials?: {
        github?: string;
        linkedin?: string;
        website?: string;
    };
}

const ProfileSchema = new Schema<IProfile>({
    name: { type: String, required: true },
    title: { type: String, required: true },
    bio: { type: String, required: true },
    avatar: String,
    resume: String,
    socials: {
        github: String,
        linkedin: String,
        website: String,
    },
});

export default models.Profile || model("Profile", ProfileSchema);
