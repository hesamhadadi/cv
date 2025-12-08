export default function AdminHeader() {
    return (
        <header className="h-16 sticky top-0 bg-[#0f141a]/80 backdrop-blur-lg border-b border-gray-800/50 px-8 flex items-center justify-between shadow-sm">
            <h2 className="text-xl font-semibold tracking-wide">Dashboard</h2>

            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-400">Admin</span>
                <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm font-medium">
                    A
                </div>
            </div>
        </header>
    );
}
