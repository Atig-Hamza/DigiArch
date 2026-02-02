
"use client";
import { useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', res.data.access_token);
            localStorage.setItem('role', res.data.role);
            router.push('/dashboard');
        } catch (err) {
            alert('Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F3F2F1] pattern-grid-lg">
            <div className="bg-white p-10 rounded-sm shadow-md w-full max-w-md border border-[#E1DFDD]">
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-[#0078D4] mb-2">DigiArch</h1>
                    <p className="text-[#605E5C] text-sm">Sign in to your account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <Input
                        label="Username"
                        placeholder="Enter your username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        disabled={loading}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        disabled={loading}
                    />
                    <Button className="w-full mt-4" type="submit" isLoading={loading}>
                        Sign In
                    </Button>
                </form>

                <div className="mt-6 text-center text-xs text-[#605E5C]">
                    Protected by DigiArch Security
                </div>
            </div>
        </div>
    );
}
