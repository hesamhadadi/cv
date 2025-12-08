"use client";

import { useState } from "react";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        setError("");

        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            setError(data.error || "Login failed");
            return;
        }

        window.location.href = "/admin/dashboard";
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">

            <div className="bg-gray-900 p-8 rounded-xl w-full max-w-sm shadow-lg space-y-6">

                <h1 className="text-2xl font-bold text-center">Admin Login</h1>

                {error && (
                    <p className="text-red-400 text-center text-sm">{error}</p>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 rounded bg-gray-800 border border-gray-700 outline-none"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                    Login
                </button>
            </div>

        </div>
    );
}
