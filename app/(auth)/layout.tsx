"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && user) {
            router.replace("/");
        }
    }, [user, loading, router]);

    if (loading) {
        return null; // Or a loading spinner
    }

    if (user) {
        return null; // Will redirect
    }

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-10 dot-grid-bg">
            {/* Back Button */}
            <Link
                href="/"
                className="absolute top-8 left-6 p-2 rounded-full bg-glass border border-glass-border text-white hover:bg-white/10 transition-all flex items-center space-x-2 text-xs font-bold"
            >
                <ChevronLeft size={16} />
                <span>BACK</span>
            </Link>

            {/* Background Glows */}
            <div className="fixed top-[20%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[130px] rounded-full -z-10" />
            <div className="fixed bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 blur-[120px] rounded-full -z-10" />

            <div className="w-full max-w-sm flex flex-col space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {children}
            </div>
        </div>
    );
}
