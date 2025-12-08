const Navbar = () => {
    return (
        <nav className="bg-gray-900 py-4 shadow-md">
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">

                <h1 className="text-xl font-bold">Nassim Portfolio</h1>

                <ul className="flex gap-6 text-sm">
                    <li><a href="/" className="hover:text-blue-400">Home</a></li>
                    <li><a href="/projects" className="hover:text-blue-400">Projects</a></li>
                    <li><a href="/certificates" className="hover:text-blue-400">Certificates</a></li>
                    <li><a href="/resume" className="hover:text-blue-400">Resume</a></li>
                    <li><a href="/contact" className="hover:text-blue-400">Contact</a></li>

                    {/* Admin Panel - coming soon */}
                    <li><a href="/admin/login" className="hover:text-red-400">Admin</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
