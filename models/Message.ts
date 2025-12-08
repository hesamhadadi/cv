import { Schema, model, models } from "mongoose";

export interface IMessage {
    name: string;
    email: string;
    message: string;
    createdAt?: Date;
}

const MessageSchema = new Schema<IMessage>(
    {
        name: String,
        email: String,
        message: String,
    },
    { timestamps: true }
);

export default models.Message || model("Message", MessageSchema);
