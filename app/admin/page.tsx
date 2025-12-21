"use client";

import React, { useEffect, useState } from "react";
import {
    databases,
    DATABASE_ID,
    ORDERS_COLLECTION_ID
} from "@/lib/appwrite";
import { Query } from "appwrite";
import { AdminOrderList } from "@/components/admin/AdminOrderList";
import {
    Package,
    Clock,
    CheckCircle,
    AlertCircle,
    TrendingUp,
    Users,
    CreditCard
} from "lucide-react";

const StatCard = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) => (
    <div className="glass-card p-6 border-glass-border flex flex-col space-y-2">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} bg-opacity-10`}>
            <Icon className={color.replace('bg-', 'text-')} size={20} />
        </div>
        <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">{label}</span>
        <span className="text-3xl font-black text-white">{value}</span>
    </div>
);

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        delivered: 0,
        revenue: 0
    });
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const allOrders = await databases.listDocuments(
                DATABASE_ID,
                ORDERS_COLLECTION_ID,
                [Query.limit(1000)]
            );

            const docs = allOrders.documents;
            setStats({
                total: docs.length,
                pending: docs.filter(o => o.status === "PENDING").length,
                delivered: docs.filter(o => o.status === "DELIVERED").length,
                revenue: docs
                    .filter(o => o.status === "DELIVERED")
                    .reduce((acc, curr) => Number(acc) + Number(curr.totalAmount || 0), 0)
            });
        } catch (error) {
            console.error("Failed to fetch admin stats:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-x-hidden pb-32 md:pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase italic">Dashboard</h1>
                    <p className="text-slate-400 text-sm md:text-base">Real-time overview of campus printing operations.</p>
                </div>
                <div className="flex items-center space-x-3 w-full md:w-auto">
                    <button
                        onClick={fetchStats}
                        className="flex-1 md:flex-none px-6 py-3 bg-glass border border-glass-border text-white text-[10px] font-bold rounded-full hover:bg-white/10 transition-all uppercase tracking-widest"
                    >
                        Refresh Data
                    </button>
                    <div className="px-6 py-3 bg-secondary/10 text-secondary rounded-full text-[10px] font-bold border border-secondary/20 flex items-center shrink-0">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse mr-2" />
                        SYSTEM LIVE
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard icon={Package} label="Total Orders" value={stats.total.toString()} color="bg-primary" />
                <StatCard icon={Clock} label="Pending" value={stats.pending.toString()} color="bg-amber-500" />
                <StatCard icon={CheckCircle} label="Delivered" value={stats.delivered.toString()} color="bg-secondary" />
                <StatCard icon={TrendingUp} label="Revenue" value={`₹${stats.revenue}`} color="bg-blue-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Active Order Queue */}
                <div className="lg:col-span-3 space-y-6 overflow-hidden">
                    <div className="flex items-center justify-between">
                        <h3 className="font-black text-white uppercase tracking-widest flex items-center italic text-sm md:text-base">
                            <AlertCircle size={20} className="mr-3 text-primary" />
                            Active Order Queue
                        </h3>
                    </div>
                    <AdminOrderList />
                </div>

                {/* Quick Actions & System Info */}
                <div className="space-y-6">
                    <div className="glass-card p-6 border-glass-border bg-primary/5">
                        <h3 className="font-bold text-white uppercase tracking-widest text-sm mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-1 gap-3">
                            <button className="flex items-center space-x-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-left group">
                                <CreditCard size={18} className="text-primary" />
                                <span className="text-sm font-medium text-white group-hover:translate-x-1 transition-transform">Generate Promo Code</span>
                            </button>
                            <button className="flex items-center space-x-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-left group">
                                <Users size={18} className="text-secondary" />
                                <span className="text-sm font-medium text-white group-hover:translate-x-1 transition-transform">Manage Riders</span>
                            </button>
                        </div>
                    </div>

                    <div className="glass-card p-6 border-glass-border">
                        <h3 className="font-bold text-white uppercase tracking-widest text-sm mb-4">Inventory Alert</h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                                    <span className="text-slate-500">Paper (A4)</span>
                                    <span className="text-secondary">85%</span>
                                </div>
                                <div className="h-1.5 w-full bg-glass rounded-full overflow-hidden">
                                    <div className="h-full bg-secondary w-[85%]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                                    <span className="text-slate-500">Black Ink</span>
                                    <span className="text-amber-500">12%</span>
                                </div>
                                <div className="h-1.5 w-full bg-glass rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500 w-[12%]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
