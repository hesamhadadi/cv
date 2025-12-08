import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Nassim Portfolio",
  description: "Portfolio website built with Next.js + TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-gray-950 text-white">
        <Navbar />

        <main className="min-h-screen max-w-6xl mx-auto px-4 py-10">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
