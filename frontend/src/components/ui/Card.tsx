
import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
    actions?: React.ReactNode;
}

export const Card = ({ children, className = '', title, subtitle, actions }: CardProps) => {
    return (
        <div className={`bg-white border border-[#E1DFDD] rounded-sm shadow-sm ${className}`}>
            {(title || subtitle || actions) && (
                <div className="px-5 py-4 border-b border-[#E1DFDD] flex justify-between items-start">
                    <div>
                        {title && <h3 className="text-lg font-semibold text-[#201F1E]">{title}</h3>}
                        {subtitle && <p className="text-sm text-[#605E5C] mt-1">{subtitle}</p>}
                    </div>
                    {actions && <div>{actions}</div>}
                </div>
            )}
            <div className="p-5">
                {children}
            </div>
        </div>
    );
};
