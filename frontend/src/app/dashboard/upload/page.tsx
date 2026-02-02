
"use client";
import { useState } from 'react';
import api from '@/lib/api';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const router = useRouter();

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            await api.post('/documents/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            router.push('/dashboard/search');
        } catch (error) {
            alert('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-semibold text-[#201F1E]">Upload Document</h2>
                <p className="text-[#605E5C]">Drag and drop scanned PDFs to automatically extract metadata and archive them.</p>
            </div>

            <Card className="min-h-[400px] flex flex-col justify-center">
                <div
                    className={`flex-1 border-2 border-dashed rounded-md flex flex-col items-center justify-center p-12 transition-colors ${dragActive ? 'border-[#0078D4] bg-[#F3F9FD]' : 'border-[#C8C6C4] hover:border-[#8A8886]'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    {!file ? (
                        <>
                            <div className="bg-[#F3F2F1] p-4 rounded-full mb-4">
                                <Upload className="text-[#0078D4]" size={32} />
                            </div>
                            <h3 className="text-lg font-semibold text-[#323130] mb-2">Drag and drop your PDF here</h3>
                            <p className="text-[#605E5C] text-sm mb-6">or click to browse your files</p>
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                accept="application/pdf"
                                onChange={handleFileChange}
                            />
                            <label htmlFor="file-upload">
                                <span className="bg-white border border-[#8A8886] hover:bg-[#F3F2F1] text-[#201F1E] px-6 py-2 rounded-sm font-semibold cursor-pointer shadow-sm transition-colors">
                                    Browse Files
                                </span>
                            </label>
                        </>
                    ) : (
                        <div className="flex flex-col items-center animate-in zoom-in-50 duration-300">
                            <FileText size={48} className="text-[#0078D4] mb-4" />
                            <p className="font-semibold text-lg text-[#201F1E]">{file.name}</p>
                            <p className="text-[#605E5C] text-sm mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                            <div className="flex gap-4">
                                <Button variant="secondary" onClick={() => setFile(null)}>Cancel</Button>
                                <Button onClick={handleUpload} isLoading={loading}>
                                    {loading ? 'Analyzing...' : 'Confirm Upload'}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Card>

            <div className="bg-[#E6F4E9] border border-[#107C10] p-4 rounded-sm flex items-start gap-3">
                <CheckCircle2 className="text-[#107C10] mt-0.5" size={20} />
                <div>
                    <h4 className="font-semibold text-[#107C10] text-sm">Automatic Naming Convention</h4>
                    <p className="text-[#107C10] text-sm mt-1">
                        Files named <strong>lastname_firstname_cin.pdf</strong> will be automatically sorted and tagged.
                    </p>
                </div>
            </div>
        </div>
    );
}
