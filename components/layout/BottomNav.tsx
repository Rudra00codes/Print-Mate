"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, FileText, User, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const NavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={cn(
                "flex flex-col items-center justify-center flex-1 h-full space-y-1 transition-colors",
                isActive ? "text-primary" : "text-slate-500 hover:text-slate-300"
            )}
        >
            <Icon size={24} className={isActive ? "drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" : ""} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
        </Link>
    );
};

export const BottomNav = () => {
    const pathname = usePathname();
    const { isAdmin } = useAuth();

    // Hide bottom nav on auth pages or for admins
    if (pathname === "/login" || pathname === "/signup" || isAdmin) return null;

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 bg-surface/80 border-t border-glass-border backdrop-blur-glass flex items-center justify-around px-2 md:hidden">
            <NavItem href="/" icon={Home} label="Home" />

            {isAdmin ? (
                <NavItem href="/admin" icon={LayoutDashboard} label="Dashboard" />
            ) : (
                <>
                    <NavItem href="/order" icon={PlusSquare} label="Order" />
                    <NavItem href="/my-orders" icon={FileText} label="Orders" />
                </>
            )}

            <NavItem href="/profile" icon={User} label="Profile" />
        </nav>
    );
};
