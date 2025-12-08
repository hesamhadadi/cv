interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
}

export default function Button({ children, className = "", ...rest }: ButtonProps) {
    return (
        <button
            {...rest}
            className={`px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition ${className}`}
        >
            {children}
        </button>
    );
}
