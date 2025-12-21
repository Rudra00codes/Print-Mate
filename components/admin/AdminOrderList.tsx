"use client";

import React, { useState, useEffect } from "react";
import {
    databases,
    DATABASE_ID,
    ORDERS_COLLECTION_ID
} from "@/lib/appwrite";
import { Query, Models } from "appwrite";
import {
    Package,
    Search,
    Filter,
    ChevronRight,
    Clock,
    AlertCircle,
    PackageOpen,
    Loader2
} from "lucide-react";
import { OrderDetailsModal } from "./OrderDetailsModal";

export const AdminOrderList = () => {
    const [orders, setOrders] = useState<Models.Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("ALL");
    const [selectedOrder, setSelectedOrder] = useState<Models.Document | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const queries = [Query.orderDesc("createdAt"), Query.limit(100)];
            if (filter !== "ALL") {
                queries.push(Query.equal("status", filter));
            }

            const response = await databases.listDocuments(
                DATABASE_ID,
                ORDERS_COLLECTION_ID,
                queries
            );
            setOrders(response.documents);
        } catch (error) {
            console.error("Failed to fetch admin orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [filter]);

    const handleStatusUpdate = async (orderId: string, newStatus: string) => {
        try {
            setIsUpdating(true);
            await databases.updateDocument(
                DATABASE_ID,
                ORDERS_COLLECTION_ID,
                orderId,
                { status: newStatus }
            );

            // Refresh list
            setOrders(prev => prev.map(o => o.$id === orderId ? { ...o, status: newStatus } : o));
            if (selectedOrder?.$id === orderId) {
                setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
            }
        } catch (error) {
            console.error("Status update failed:", error);
        } finally {
            setIsUpdating(false);
        }
    };

    const statusColors: Record<string, string> = {
        PENDING: "text-amber-500 bg-amber-500/10 border-amber-500/20",
        PROCESSING: "text-blue-500 bg-blue-500/10 border-blue-500/20",
        READY: "text-secondary bg-secondary/10 border-secondary/20",
        DELIVERED: "text-green-500 bg-green-500/10 border-green-500/20",
        CANCELLED: "text-destructive bg-destructive/10 border-destructive/20",
    };

    return (
        <div className="space-y-6 overflow-hidden">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center w-full">
                <div className="flex items-center space-x-1 bg-glass p-1 rounded-2xl border border-glass-border overflow-x-auto w-full sm:w-auto no-scrollbar">
                    {["ALL", "PENDING", "PROCESSING", "READY", "DELIVERED"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === f ? "bg-primary text-black" : "text-slate-500 hover:text-white"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="relative group w-full sm:w-64">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-primary transition-colors" size={16} />
                    <input
                        type="text"
                        placeholder="Search IDs or Locations..."
                        className="bg-surface border border-glass-border rounded-2xl pl-12 pr-6 py-3 text-sm focus:border-primary outline-none transition-all w-full"
                    />
                </div>
            </div>

            {/* Content Area */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-32 space-y-4">
                    <Loader2 className="animate-spin text-primary" size={40} />
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest italic animate-pulse">Scanning Order Database...</p>
                </div>
            ) : orders.length === 0 ? (
                <div className="glass-card flex flex-col items-center justify-center py-32 opacity-50 space-y-4 border-dashed">
                    <PackageOpen size={64} className="text-slate-700" />
                    <div className="text-center">
                        <p className="text-white font-bold uppercase tracking-widest">Queue Empty</p>
                        <p className="text-xs text-slate-500">Wait for students to start printing.</p>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {orders.map((order) => (
                        <div
                            key={order.$id}
                            onClick={() => setSelectedOrder(order)}
                            className="glass-card p-6 border-glass-border hover:border-slate-500 transition-all group cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
                        >
                            <div className="flex items-center space-x-5">
                                <div className="w-14 h-14 rounded-2xl bg-glass flex items-center justify-center text-slate-500 group-hover:text-primary group-hover:scale-110 transition-all duration-300 shadow-xl border border-white/5">
                                    <Package size={28} />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-3">
                                        <h3 className="text-lg font-black text-white italic tracking-tighter">#{order.$id.slice(-6).toUpperCase()}</h3>
                                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black border uppercase tracking-widest ${statusColors[order.status]}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-4 text-xs font-medium text-slate-500">
                                        <div className="flex items-center space-x-1 uppercase tracking-widest">
                                            <Clock size={12} />
                                            <span>{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className="flex items-center space-x-1 uppercase tracking-widest text-primary/80">
                                            <AlertCircle size={12} />
                                            <span>{order.printType} • {JSON.parse(order.files || "[]").length} Files</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between md:justify-end flex-grow md:flex-grow-0">
                                <div className="text-left sm:text-right space-y-1">
                                    <p className="text-white font-bold truncate max-w-[150px]">{order.location}</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter italic">DELIVERY POINT</p>
                                </div>
                                <div className="text-left sm:text-right min-w-[80px]">
                                    <p className="text-2xl font-black text-white leading-none tracking-tighter italic">₹{order.totalAmount}</p>
                                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest">COD DUE</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-glass flex items-center justify-center text-slate-500 group-hover:translate-x-1 group-hover:text-white transition-all">
                                    <ChevronRight size={20} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedOrder && (
                <OrderDetailsModal
                    order={selectedOrder}
                    onClose={() => setSelectedOrder(null)}
                    onStatusUpdate={handleStatusUpdate}
                    isUpdating={isUpdating}
                />
            )}
        </div>
    );
};
