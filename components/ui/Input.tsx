import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
}

export default function Input({ className = "", ...rest }: InputProps) {
    return (
        <input
            {...rest}
            className={`w-full p-3 rounded bg-gray-900 border border-gray-700 text-white focus:border-blue-500 outline-none ${className}`}
        />
    );
}
