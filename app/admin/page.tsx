"use client";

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
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">Dashboard</h1>
                    <p className="text-slate-400">Real-time overview of campus printing operations.</p>
                </div>
                <div className="flex items-center space-x-3">
                    <div className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-xs font-bold border border-secondary/20 flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse mr-2" />
                        SYSTEM LIVE
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Package} label="Total Orders" value="128" color="bg-primary" />
                <StatCard icon={Clock} label="Pending" value="12" color="bg-amber-500" />
                <StatCard icon={CheckCircle} label="Delivered" value="114" color="bg-secondary" />
                <StatCard icon={TrendingUp} label="Revenue" value="₹2,450" color="bg-blue-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders Table Shell */}
                <div className="lg:col-span-2 glass-card p-6 border-glass-border">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-white uppercase tracking-widest text-sm flex items-center">
                            <AlertCircle size={16} className="mr-2 text-primary" />
                            Active Order Queue
                        </h3>
                        <button className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest">View All</button>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-glass-border transition-all group">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-glass flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                                        <Package size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">#ORD-290{i}</p>
                                        <p className="text-xs text-slate-500">Block C • 2 mins ago</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-bold text-white">₹48.00</p>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">B&W • 12 pgs</p>
                                    </div>
                                    <span className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-[10px] font-bold border border-amber-500/20 uppercase tracking-widest">
                                        PENDING
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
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
