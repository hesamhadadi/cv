import { Schema, model, models } from "mongoose";

export interface ICertificate {
    title: string;
    provider: string;
    year: string;
    fileUrl?: string;
}

const CertificateSchema = new Schema<ICertificate>(
    {
        title: { type: String, required: true },
        provider: { type: String, required: true },
        year: { type: String, required: true },
        fileUrl: String,
    },
    { timestamps: true }
);

export default models.Certificate || model("Certificate", CertificateSchema);
