"use client";

import React from "react";
import {
    X,
    Download,
    MapPin,
    User,
    FileText,
    CheckCircle2,
    Clock,
    Printer,
    ChevronRight,
    ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import { STORAGE_BUCKET_ID } from "@/lib/appwrite";

interface OrderDetailsModalProps {
    order: any;
    onClose: () => void;
    onStatusUpdate: (id: string, newStatus: string) => Promise<void>;
    isUpdating: boolean;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({
    order,
    onClose,
    onStatusUpdate,
    isUpdating
}) => {
    if (!order) return null;

    const files = JSON.parse(order.files || "[]");

    const statusColors: Record<string, string> = {
        PENDING: "text-amber-500 bg-amber-500/10 border-amber-500/20",
        PROCESSING: "text-blue-500 bg-blue-500/10 border-blue-500/20",
        READY: "text-secondary bg-secondary/10 border-secondary/20",
        DELIVERED: "text-green-500 bg-green-500/10 border-green-500/20",
        CANCELLED: "text-destructive bg-destructive/10 border-destructive/20",
    };

    const getDownloadUrl = (fileId: string) => {
        return `https://cloud.appwrite.io/v1/storage/buckets/${STORAGE_BUCKET_ID}/files/${fileId}/download?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`;
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-2xl bg-surface border border-glass-border rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-glass-border flex items-center justify-between bg-white/[0.02]">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-black text-white tracking-widest uppercase italic">
                            Order <span className="text-primary">#{order.$id.slice(-6).toUpperCase()}</span>
                        </h2>
                        <div className={cn(
                            "inline-flex px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-widest",
                            statusColors[order.status] || statusColors.PENDING
                        )}>
                            {order.status}
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-glass hover:bg-white/10 flex items-center justify-center text-white transition-all"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-5 md:p-8 space-y-6 md:space-y-8 custom-scrollbar">
                    {/* Grid Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {/* Customer & Location */}
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2 text-primary">
                                    <User size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Customer Contact</span>
                                </div>
                                <div className="glass-card p-4 space-y-1">
                                    <p className="text-white font-bold truncate">{order.userId}</p>
                                    <p className="text-[10px] text-slate-500 uppercase">Registered Student</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center space-x-2 text-secondary">
                                    <MapPin size={16} />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Delivery Point</span>
                                </div>
                                <div className="glass-card p-4">
                                    <p className="text-white font-bold text-sm">{order.location}</p>
                                </div>
                            </div>
                        </div>

                        {/* Config Info */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2 text-blue-500">
                                <Printer size={16} />
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Print Config</span>
                            </div>
                            <div className="glass-card p-4 grid grid-cols-2 gap-y-2 text-sm">
                                <span className="text-slate-500">Type:</span>
                                <span className="text-white text-right font-bold">{order.printType}</span>
                                <span className="text-slate-500">Sides:</span>
                                <span className="text-white text-right font-bold">{order.sides}</span>
                                <span className="text-slate-500">Copies:</span>
                                <span className="text-white text-right font-bold">x{order.copies}</span>
                                <div className="col-span-2 border-t border-glass-border pt-2 mt-2 flex justify-between items-center">
                                    <span className="text-primary font-bold">Billing:</span>
                                    <span className="text-xl font-black text-white italic">₹{order.totalAmount}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Files Section */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-white/50">
                            <FileText size={16} />
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Documents ({files.length})</span>
                        </div>
                        <div className="space-y-3">
                            {files.map((file: any, idx: number) => (
                                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-white/5 border border-glass-border hover:bg-white/10 transition-all group gap-4">
                                    <div className="flex items-center space-x-4 min-w-0">
                                        <div className="w-10 h-10 rounded-xl bg-glass flex items-center justify-center text-primary group-hover:scale-110 transition-transform flex-shrink-0">
                                            <FileText size={20} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-white truncate pr-2">{file.name}</p>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest truncate">{(file.size / 1024 / 1024).toFixed(2)} MB • {file.type.split('/')[1]?.toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <a
                                        href={getDownloadUrl(file.id)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-primary text-black text-[10px] font-black uppercase hover:scale-105 transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)] w-full sm:w-auto"
                                    >
                                        <Download size={14} />
                                        <span>Download</span>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer / Actions */}
                <div className="p-5 md:p-6 bg-white/[0.03] border-t border-glass-border flex flex-col gap-4">
                    <div className="grid grid-cols-2 xs:grid-cols-4 gap-2">
                        {["PENDING", "PROCESSING", "READY", "DELIVERED"].map((status) => (
                            <button
                                key={status}
                                disabled={isUpdating || order.status === status}
                                onClick={() => onStatusUpdate(order.$id, status)}
                                className={cn(
                                    "py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                                    order.status === status
                                        ? "bg-glass border border-white/20 text-white cursor-default"
                                        : "bg-surface border border-glass-border text-slate-500 hover:text-white hover:border-slate-400"
                                )}
                            >
                                {status === "PROCESSING" ? "PROC..." : status}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => onStatusUpdate(order.$id, "CANCELLED")}
                        disabled={isUpdating || order.status === "CANCELLED"}
                        className="w-full py-3 rounded-xl bg-destructive/10 text-destructive border border-destructive/20 text-[10px] font-black uppercase hover:bg-destructive hover:text-white transition-all"
                    >
                        Cancel Order
                    </button>
                </div>
            </div>
        </div>
    );
};
