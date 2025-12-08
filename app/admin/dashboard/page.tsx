export default function DashboardPage() {
    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-3xl font-semibold">👋 Welcome back</h1>
                <p className="text-gray-400 text-sm mt-1">Here is your portfolio overview</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                <div className="bg-[#0f141a] rounded-xl border border-gray-800 p-6 shadow hover:shadow-lg hover:scale-[1.01] transition">
                    <p className="text-gray-400 text-sm">Profile Status</p>
                    <h2 className="text-4xl font-bold mt-2">OK</h2>
                </div>

                <div className="bg-[#0f141a] rounded-xl border border-gray-800 p-6 shadow hover:shadow-lg hover:scale-[1.01] transition">
                    <p className="text-gray-400 text-sm">Certificates</p>
                    <h2 className="text-4xl font-bold mt-2">5</h2>
                </div>

                <div className="bg-[#0f141a] rounded-xl border border-gray-800 p-6 shadow hover:shadow-lg hover:scale-[1.01] transition">
                    <p className="text-gray-400 text-sm">Total Projects</p>
                    <h2 className="text-4xl font-bold mt-2">12</h2>
                </div>

            </div>

            {/* Placeholder for charts later */}
            <div className="bg-[#0f141a] rounded-xl border border-gray-800 p-10 text-center text-gray-500">
                Analytics & charts coming soon...
            </div>

        </div>
    );
}
