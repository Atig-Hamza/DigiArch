
"use client";
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { Search as SearchIcon, Filter, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    // Initialize search on mount
    useEffect(() => {
        search('');
    }, []);

    const search = async (q: string) => {
        setLoading(true);
        try {
            const res = await api.get(`/documents?search=${q}`);
            setResults(res.data);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-semibold text-[#201F1E]">Archive Search</h2>
                    <p className="text-[#605E5C]">Find documents by name, CIN, or department.</p>
                </div>
            </div>

            <Card className="flex gap-4 items-end bg-[#F8F8F8]">
                <div className="flex-1">
                    <Input
                        placeholder="Search keywords..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && search(query)}
                    />
                </div>
                <Button onClick={() => search(query)} isLoading={loading} className="mb-[1px]">
                    <SearchIcon size={18} /> Search
                </Button>
            </Card>

            <div className="bg-white border border-[#E1DFDD] rounded-sm shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-12 text-center text-[#605E5C]">Searching archives...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#F3F2F1] border-b border-[#E1DFDD]">
                                <tr>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">Document Type</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">Name</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">CIN No.</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">Department</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">Date</th>
                                    <th className="py-3 px-4 text-sm font-semibold text-[#323130]">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E1DFDD]">
                                {results.map((doc: any) => (
                                    <tr key={doc._id} className="hover:bg-[#F8F8F8] transition-colors group">
                                        <td className="py-3 px-4 text-sm text-[#201F1E] font-medium">{doc.metadata?.document_type}</td>
                                        <td className="py-3 px-4 text-sm text-[#201F1E]">
                                            {doc.metadata?.last_name.toUpperCase()} {doc.metadata?.first_name}
                                        </td>
                                        <td className="py-3 px-4 text-sm font-mono text-[#605E5C]">{doc.metadata?.cin || '-'}</td>
                                        <td className="py-3 px-4 text-sm text-[#605E5C]">{doc.metadata?.department}</td>
                                        <td className="py-3 px-4 text-sm text-[#605E5C]">{new Date(doc.createdAt).toLocaleDateString()}</td>
                                        <td className="py-3 px-4">
                                            <Link href={`/dashboard/documents/${doc._id}`} className="text-[#0078D4] hover:underline flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                                Open <ExternalLink size={14} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {!loading && results.length === 0 && <div className="p-12 text-center text-[#605E5C]">No documents found for your search.</div>}
            </div>
        </div>
    );
}
