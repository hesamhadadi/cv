interface CardProps {
    children: React.ReactNode;
}

export default function Card({ children }: CardProps) {
    return (
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-md">
            {children}
        </div>
    );
}
