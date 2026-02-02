
"use client";
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useParams, useRouter } from 'next/navigation';
import { Download, ArrowLeft, Printer, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function DocumentPage() {
    const { id } = useParams();
    const router = useRouter();
    const [doc, setDoc] = useState<any>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        api.get(`/documents/${id}`).then(res => setDoc(res.data))
            .catch(err => alert('Failed to load document'));

        api.get(`/documents/${id}/file`, { responseType: 'blob' })
            .then(res => {
                const url = URL.createObjectURL(res.data);
                setPdfUrl(url);
            })
            .catch(err => console.error(err));
    }, [id]);

    if (!doc) return <div className="flex items-center justify-center h-full text-[#605E5C]">Loading document viewer...</div>;

    return (
        <div className="flex flex-col h-[calc(100vh-100px)] gap-6">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <button onClick={() => router.back()} className="text-[#605E5C] hover:text-[#201F1E]">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-[#201F1E]">{doc.originalName}</h1>
                        <p className="text-xs text-[#605E5C]">ID: {doc._id}</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => window.print()}>
                        <Printer size={18} /> Print
                    </Button>
                    {pdfUrl && (
                        <a href={pdfUrl} download={doc.originalName}>
                            <Button variant="primary">
                                <Download size={18} /> Download PDF
                            </Button>
                        </a>
                    )}
                </div>
            </div>

            <div className="flex flex-1 gap-6 overflow-hidden">
                {/* Document Preview */}
                <div className="flex-1 bg-[#505050] rounded-sm overflow-hidden flex flex-col shadow-md">
                    {pdfUrl ? (
                        <iframe
                            src={pdfUrl}
                            className="w-full h-full"
                            title="PDF Viewer"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-white/50">Loading PDF...</div>
                    )}
                </div>

                {/* Metadata Sidebar */}
                <div className="w-80 overflow-y-auto">
                    <Card title="Properties" className="h-full">
                        <div className="space-y-6">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-[#605E5C] uppercase tracking-wider">Status</label>
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${doc.metadata?.document_status === 'valid' ? 'bg-[#107C10]' : 'bg-[#D83B01]'}`} />
                                    <span className="text-sm font-medium capitalize">{doc.metadata?.document_status}</span>
                                </div>
                            </div>

                            <div className="space-y-4 border-t border-[#E1DFDD] pt-4">
                                <InfoItem label="First Name" value={doc.metadata?.first_name} />
                                <InfoItem label="Last Name" value={doc.metadata?.last_name} />
                                <InfoItem label="CIN Number" value={doc.metadata?.cin || 'N/A'} />
                                <InfoItem label="Department" value={doc.metadata?.department} />
                                <InfoItem label="Document Type" value={doc.metadata?.document_type} />
                                <InfoItem label="Digital Signature" value={doc.metadata?.signature_detected ? 'Verified' : 'Not Detected'} />
                            </div>

                            <div className="border-t border-[#E1DFDD] pt-4 mt-6">
                                <InfoItem label="Uploaded By" value={doc.uploader} />
                                <InfoItem label="Archived On" value={new Date(doc.createdAt).toLocaleString()} />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

const InfoItem = ({ label, value }: { label: string, value: string }) => (
    <div>
        <label className="text-xs text-[#605E5C] block mb-0.5">{label}</label>
        <p className="text-sm font-medium text-[#201F1E] break-words">{value}</p>
    </div>
);
