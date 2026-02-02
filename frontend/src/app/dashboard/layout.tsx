
"use client";
import Sidebar from '@/components/Sidebar';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
        } else {
            setAuthorized(true);
        }
    }, [router]);

    if (!authorized) return null;

    return (
        <div className="flex min-h-screen bg-[#FAF9F8]">
            <Sidebar />
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header Mockup */}
                <header className="h-14 bg-white border-b border-[#E1DFDD] flex items-center justify-end px-6 shadow-sm z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#0078D4] rounded-full flex items-center justify-center text-white text-xs font-bold">
                            DA
                        </div>
                    </div>
                </header>
                <div className="flex-1 overflow-auto p-6 md:p-8">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
