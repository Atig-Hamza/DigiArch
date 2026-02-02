
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Upload, Search, LogOut, FileText, Menu } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        router.push('/login');
    };

    const links = [
        { href: '/dashboard', label: 'Overview', icon: Home },
        { href: '/dashboard/upload', label: 'Upload Document', icon: Upload },
        { href: '/dashboard/search', label: 'Search Archive', icon: Search },
    ];

    return (
        <div className={`h-screen bg-[#F3F2F1] border-r border-[#E1DFDD] flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
            <div className="p-4 flex items-center justify-between border-b border-[#E1DFDD] bg-white">
                {!collapsed && <h1 className="text-xl font-bold text-[#0078D4] tracking-tight flex items-center gap-2"><FileText size={24} /> DigiArch</h1>}
                <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-[#E1DFDD] rounded-sm text-[#605E5C]">
                    <Menu size={20} />
                </button>
            </div>

            <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${isActive
                                ? 'bg-white text-[#0078D4] border-l-4 border-[#0078D4] shadow-sm'
                                : 'text-[#605E5C] hover:bg-[#E1DFDD] hover:text-[#201F1E] border-l-4 border-transparent'
                                }`}
                        >
                            <Icon size={20} />
                            {!collapsed && <span>{link.label}</span>}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-2 border-t border-[#E1DFDD] bg-[#F8F8F8]">
                <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm text-sm font-medium text-[#A80000] hover:bg-[#E1DFDD] transition-colors ${collapsed ? 'justify-center' : ''}`}
                >
                    <LogOut size={20} />
                    {!collapsed && <span>Sign Out</span>}
                </button>
            </div>
        </div>
    );
}
