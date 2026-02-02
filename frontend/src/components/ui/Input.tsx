
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = ({ label, error, className = '', ...props }: InputProps) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-semibold text-[#323130]">{label}</label>}
            <input
                className={`w-full px-3 py-2 border ${error ? 'border-[#A80000]' : 'border-[#8A8886]'} hover:border-[#323130] focus:border-[#0078D4] focus:outline-none rounded-sm transition-colors text-sm placeholder:text-[#605E5C] ${className}`}
                {...props}
            />
            {error && <span className="text-xs text-[#A80000]">{error}</span>}
        </div>
    );
};
