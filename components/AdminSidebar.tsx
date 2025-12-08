"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, LayoutDashboard, FolderGit2, FileBadge, UserCog } from "lucide-react";

const menu = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
    { name: "Certificates", href: "/admin/certificates", icon: FileBadge },
    { name: "Profile", href: "/admin/profile", icon: UserCog },
];

export default function AdminSidebar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Mobile menu button */}
            <button
                className="lg:hidden fixed top-4 left-4 z-50 bg-[#11161d] p-2 rounded-md text-gray-300 shadow-md"
                onClick={() => setOpen(true)}
            >
                <Menu size={22} />
            </button>

            {/* Backdrop */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-[#0c1117] 
          border-r border-gray-800/50 shadow-xl 
          transform transition-transform duration-300
          lg:translate-x-0 
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800/40">
                    <h1 className="text-lg font-semibold tracking-wide">Admin Panel</h1>

                    <button
                        className="lg:hidden text-gray-400"
                        onClick={() => setOpen(false)}
                    >
                        <X size={22} />
                    </button>
                </div>

                <nav className="px-4 py-6 space-y-1">
                    {menu.map((item) => (
                        <Link
                            href={item.href}
                            key={item.href}
                            className="
                flex items-center gap-3 px-4 py-3 rounded-lg 
                text-gray-300 hover:bg-gray-800/50 hover:text-white 
                transition-all duration-200 text-[15px]
              "
                        >
                            <item.icon size={18} /> {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>
        </>
    );
}
