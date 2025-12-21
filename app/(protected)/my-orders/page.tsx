"use client";

import React, { useEffect, useState } from "react";
import { databases, DATABASE_ID, ORDERS_COLLECTION_ID, account } from "@/lib/appwrite";
import { Query, Models } from "appwrite";
import { FileText, Clock, MapPin, Loader2, PackageOpen } from "lucide-react";

export default function MyOrdersPage() {
    const [orders, setOrders] = useState<Models.Document[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const user = await account.get();
            const response = await databases.listDocuments(
                DATABASE_ID,
                ORDERS_COLLECTION_ID,
                [Query.equal("userId", user.$id), Query.orderDesc("createdAt")]
            );
            setOrders(response.documents);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="flex flex-col min-h-screen px-4 py-8 space-y-8 max-w-lg mx-auto pb-32">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold text-white">My Orders</h1>
                <p className="text-slate-400 text-sm">Track your active print requests.</p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="animate-spin text-primary" size={32} />
                </div>
            ) : orders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4 opacity-50">
                    <PackageOpen size={64} className="text-slate-600" />
                    <p className="text-slate-500 font-medium">No orders found yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.$id} className="glass-card p-5 border-glass-border space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-2 text-primary">
                                        <Clock size={14} />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">{new Date(order.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <h3 className="text-white font-bold">Order #{order.$id.slice(-6).toUpperCase()}</h3>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase">
                                    {order.status}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="flex items-center space-x-2 text-slate-400">
                                    <FileText size={12} />
                                    <span>{order.printType} • {order.copies} Copies</span>
                                </div>
                                <div className="flex items-center space-x-2 text-slate-400 justify-end">
                                    <MapPin size={12} />
                                    <span className="truncate max-w-[100px]">{order.location}</span>
                                </div>
                            </div>

                            <div className="border-t border-glass-border pt-3 flex justify-between items-center">
                                <span className="text-slate-500 text-xs text-secondary font-medium tracking-wide">COD Payment</span>
                                <span className="text-xl font-bold text-white">₹{order.totalAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
