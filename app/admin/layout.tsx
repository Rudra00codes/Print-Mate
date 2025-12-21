"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAdmin, loading, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.replace("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user || !isAdmin) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
                    <ShieldAlert size={48} />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold text-white">Access Denied</h1>
                    <p className="text-slate-400 max-w-sm">This section is reserved for PrintMate Administrators only.</p>
                </div>
                <Link href="/" className="btn-primary px-8">Return Home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <header className="h-16 border-b border-glass-border bg-surface/50 backdrop-blur-glass flex items-center justify-between px-4 md:px-6">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-black font-black italic">A</div>
                    <span className="font-bold text-white uppercase tracking-tighter text-sm md:text-base">Admin Panel</span>
                </div>
                <div className="flex items-center space-x-3 md:space-x-4">
                    <span className="text-[10px] md:text-xs text-slate-500 truncate max-w-[100px] md:max-w-none">{user.email}</span>
                    <button
                        onClick={logout}
                        className="text-[10px] md:text-xs text-destructive hover:underline font-bold shrink-0 uppercase tracking-widest"
                    >
                        LOGOUT
                    </button>
                </div>
            </header>
            <main className="p-4 md:p-8">
                {children}
            </main>
        </div>
    );
}
