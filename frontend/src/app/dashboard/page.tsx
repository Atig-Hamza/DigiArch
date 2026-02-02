
"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Card } from '@/components/ui/Card';
import { FileText, Clock, FileCheck } from 'lucide-react';

export default function DashboardHome() {
    const [stats, setStats] = useState({ totalDocs: 0, recentUploads: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/documents').then(res => {
            setStats({
                totalDocs: res.data.length,
                recentUploads: res.data.slice(0, 5)
            });
            setLoading(false);
        });
    }, []);

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-2xl font-semibold text-[#201F1E]">Dashboard Overview</h2>
                <p className="text-[#605E5C]">Welcome back, here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-[#0078D4]">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#E5F1FB] rounded-full text-[#0078D4]">
                            <FileText size={24} />
                        </div>
                        <div>
                            <h3 className="text-[#605E5C] font-medium text-sm">Total Documents</h3>
                            <p className="text-3xl font-bold text-[#201F1E] mt-1">
                                {loading ? '...' : stats.totalDocs}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-l-[#107C10]">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#E6F4E9] rounded-full text-[#107C10]">
                            <FileCheck size={24} />
                        </div>
                        <div>
                            <h3 className="text-[#605E5C] font-medium text-sm">Validated Docs</h3>
                            <p className="text-3xl font-bold text-[#201F1E] mt-1">
                                {loading ? '...' : stats.totalDocs}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card className="border-l-4 border-l-[#D83B01]">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#FDE7E9] rounded-full text-[#D83B01]">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h3 className="text-[#605E5C] font-medium text-sm">Pending Review</h3>
                            <p className="text-3xl font-bold text-[#201F1E] mt-1">0</p>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Recent Activity" subtitle="Latest archived documents">
                <div className="overflow-x-auto mt-4">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#E1DFDD]">
                                <th className="py-3 px-2 text-sm font-semibold text-[#323130]">Document Name</th>
                                <th className="py-3 px-2 text-sm font-semibold text-[#323130]">Type</th>
                                <th className="py-3 px-2 text-sm font-semibold text-[#323130]">Date</th>
                                <th className="py-3 px-2 text-sm font-semibold text-[#323130]">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentUploads.map((doc: any) => (
                                <tr key={doc._id} className="border-b border-[#F3F2F1] hover:bg-[#F8F8F8]">
                                    <td className="py-3 px-2 text-sm text-[#201F1E] font-medium max-w-[200px] truncate" title={doc.originalName}>
                                        {doc.originalName}
                                    </td>
                                    <td className="py-3 px-2 text-sm text-[#605E5C]">{doc.metadata?.document_type}</td>
                                    <td className="py-3 px-2 text-sm text-[#605E5C]">{new Date(doc.createdAt).toLocaleDateString()}</td>
                                    <td className="py-3 px-2">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#E6F4E9] text-[#107C10]">
                                            Valid
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {!loading && stats.recentUploads.length === 0 && (
                                <tr><td colSpan={4} className="py-8 text-center text-[#605E5C]">No activity found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
