
import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger';
    isLoading?: boolean;
}

export const Button = ({
    children,
    variant = 'primary',
    isLoading,
    className = '',
    disabled,
    ...props
}: ButtonProps) => {
    const baseStyles = "px-5 py-2 rounded-sm font-semibold text-sm transition-all focus:ring-2 focus:ring-offset-1 focus:outline-none flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-[#0078D4] hover:bg-[#106EBE] text-white active:bg-[#005A9E] focus:ring-[#0078D4]",
        secondary: "bg-white border border-[#8A8886] hover:bg-[#F3F2F1] text-[#201F1E] focus:ring-[#605E5C]",
        danger: "bg-[#A80000] hover:bg-[#C50F1F] text-white focus:ring-[#A80000]"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${disabled || isLoading ? 'opacity-60 cursor-not-allowed' : ''} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="animate-spin" size={16} />}
            {children}
        </button>
    );
};
