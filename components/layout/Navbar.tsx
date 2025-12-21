"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, FileText, User, Printer, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const NavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={cn(
                "flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300",
                isActive
                    ? "text-primary bg-primary/10 font-bold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
        >
            <Icon size={18} className={isActive ? "drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" : ""} />
            <span className="text-sm font-medium uppercase tracking-wider">{label}</span>
        </Link>
    );
};

export const Navbar = () => {
    const pathname = usePathname();
    const { isAdmin, user } = useAuth();

    // Hide Navbar on auth pages or for admins
    if (pathname === "/login" || pathname === "/signup" || isAdmin) return null;

    return (
        <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-surface/40 border-b border-glass-border backdrop-blur-glass hidden md:flex items-center justify-between px-8 lg:px-16 animate-in fade-in slide-in-from-top-4 duration-500">
            <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-black shadow-[0_0_20px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-transform">
                    <Printer size={20} strokeWidth={3} />
                </div>
                <span className="text-xl font-black tracking-tighter text-white uppercase italic">
                    Print<span className="text-primary">Mate</span>
                </span>
            </Link>

            <nav className="flex items-center space-x-2 bg-glass/20 border border-glass-border p-1.5 rounded-full">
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

            <div className="flex items-center">
                {!isAdmin && (
                    <Link
                        href="/order"
                        className="btn-primary text-sm px-6 py-2 shadow-none hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                    >
                        Quick Print
                    </Link>
                )}
            </div>
        </header>
    );
};
