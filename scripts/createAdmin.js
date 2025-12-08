require("dotenv").config({ path: ".env.local" });

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../models/User.js");

async function connect() {
    const uri = process.env.MONGODB_URI;

    console.log("Loaded URI:", uri);
    console.log("Connecting to MongoDB...");

    if (!uri) {
        throw new Error("❌ MONGODB_URI is missing from .env.local");
    }

    await mongoose.connect(uri);

    console.log("Connected to MongoDB!");
}

async function createAdmin() {
    await connect();

    const email = "hesamaddadinx@gmail.com";
    const password = "hesam1367";

    const hashed = await bcrypt.hash(password, 10);

    const exists = await User.findOne({ email });

    if (exists) {
        console.log("Admin already exists.");
        process.exit(0);
    }

    await User.create({
        email,
        password: hashed,
        role: "admin",
    });

    console.log("Admin created successfully!");
    process.exit(0);
}

createAdmin();
