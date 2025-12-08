import AdminSidebar from "@/components/AdminSidebar";
import AdminHeader from "@/components/AdminHeader";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[#0a0f14] text-gray-200 flex">

            {/* CONTENT AREA (Left side) */}
            <div className="flex flex-col flex-1 lg:pr-64">

                <AdminHeader />

                <main className="p-8">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            {/* SIDEBAR — on the right side */}
            <div className="hidden lg:block fixed top-0 right-0 h-full w-64">
                <AdminSidebar />
            </div>
        </div>
    );
}
