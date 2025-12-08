"use client";

import dynamic from "next/dynamic";
import AdminHeader from "@/components/AdminHeader";

const AdminSidebar = dynamic(() => import("@/components/AdminSidebar"), {
    ssr: false,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#0a0f14] text-gray-200 flex relative">

            {/* --- MAIN CONTENT --- */}
            <div className="flex flex-col flex-1 lg:pr-64">
                <AdminHeader />

                <main className="p-8">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            {/* --- SIDEBAR (RIGHT FIXED) --- */}
            <aside className="hidden lg:block fixed top-0 right-0 h-full w-64 border-l border-gray-800 bg-[#0d131a]">
                <AdminSidebar />
            </aside>
        </div>
    );
}
