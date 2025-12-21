"use client";

import React, { useState } from "react";
import { ChevronLeft, Loader2, CheckCircle2, FileText, MapPin, ReceiptText } from "lucide-react";
import { databases, DATABASE_ID, ORDERS_COLLECTION_ID, account } from "@/lib/appwrite";
import { OrderSchema } from "@/lib/validation";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";

interface OrderSummaryProps {
    orderData: {
        files: any[];
        options: {
            printType: string;
            copies: number;
            sides: string;
            pages: number;
        };
        location: string;
    };
    onBack: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ orderData, onBack }) => {
    const [isConfirming, setIsConfirming] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const PRICE_BW = 4;
    const PRICE_COLOR = 10;
    const MIN_PAGES = 5;

    const calculateTotal = () => {
        const rate = orderData.options.printType === "B&W" ? PRICE_BW : PRICE_COLOR;
        const effectivePages = Math.max(orderData.options.pages, MIN_PAGES);
        return rate * effectivePages * orderData.options.copies;
    };

    const totalAmount = calculateTotal();

    const handleConfirm = async () => {
        setIsConfirming(true);
        setError("");

        try {
            const user = await account.get();

            const orderPayload = {
                userId: user.$id,
                files: orderData.files.map(f => ({
                    id: f.$id || f.id,
                    name: f.name,
                    size: f.size,
                    type: f.type,
                    pages: f.pages,
                })),
                printType: orderData.options.printType === "B&W" ? "BW" : "COLOR",
                copies: orderData.options.copies,
                sides: orderData.options.sides.toUpperCase() as "SINGLE" | "DOUBLE",
                totalAmount: totalAmount,
                location: orderData.location,
                status: "PENDING",
            };

            // Zod Validation
            const validatedData = OrderSchema.parse(orderPayload);

            const payloadForAppwrite = {
                ...validatedData,
                files: JSON.stringify(validatedData.files),
                createdAt: new Date().toISOString(),
            };

            await databases.createDocument(
                DATABASE_ID,
                ORDERS_COLLECTION_ID,
                ID.unique(),
                payloadForAppwrite
            );

            setIsSuccess(true);
            setTimeout(() => {
                router.push("/my-orders");
            }, 3000);
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Failed to place order. Ensure collection 'orders' exists and has correct attributes (userId, files, printType, copies, sides, totalAmount, location, status, createdAt).");
        } finally {
            setIsConfirming(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="flex flex-col items-center justify-center space-y-6 py-12 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <CheckCircle2 size={48} />
                </div>
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-bold text-white">Order Placed!</h2>
                    <p className="text-slate-400">Your prints will be delivered shortly.</p>
                </div>
                <div className="text-center">
                    <p className="text-xs text-slate-500">Redirecting to your orders...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Order Summary</h2>
                <p className="text-slate-400 text-sm">One last look before we start printing.</p>
            </div>

            <div className="space-y-4">
                {/* Document Card */}
                <div className="glass-card p-5 border-glass-border space-y-4">
                    <div className="flex items-center space-x-3 text-primary">
                        <FileText size={20} />
                        <span className="font-bold uppercase text-[10px] tracking-widest">Documents</span>
                    </div>
                    <div className="space-y-2">
                        {orderData.files.map((file, idx) => (
                            <p key={idx} className="text-sm text-white truncate px-8">• {file.name}</p>
                        ))}
                    </div>
                </div>

                {/* Config & Price Card */}
                <div className="glass-card p-5 border-glass-border space-y-4">
                    <div className="flex items-center space-x-3 text-primary">
                        <ReceiptText size={20} />
                        <span className="font-bold uppercase text-[10px] tracking-widest">Configuration</span>
                    </div>
                    <div className="grid grid-cols-2 gap-y-3 px-8 text-sm">
                        <span className="text-slate-500">Color Mode:</span>
                        <span className="text-white text-right font-medium">{orderData.options.printType}</span>
                        <span className="text-slate-500">Sides:</span>
                        <span className="text-white text-right font-medium">{orderData.options.sides} Sided</span>
                        <span className="text-slate-500">Pages:</span>
                        <span className="text-white text-right font-medium">{orderData.options.pages} {orderData.options.pages < MIN_PAGES ? "(Billed as 5)" : ""}</span>
                        <span className="text-slate-500">Copies:</span>
                        <span className="text-white text-right font-medium">{orderData.options.copies}</span>
                    </div>
                    <div className="border-t border-glass-border pt-3 mt-3 flex justify-between items-baseline px-8">
                        <span className="text-slate-400">Total Bill:</span>
                        <span className="text-2xl font-bold text-white">₹{totalAmount}</span>
                    </div>
                </div>

                {/* Location Card */}
                <div className="glass-card p-5 border-glass-border space-y-4">
                    <div className="flex items-center space-x-3 text-secondary">
                        <MapPin size={20} />
                        <span className="font-bold uppercase text-[10px] tracking-widest text-secondary">Delivery To</span>
                    </div>
                    <p className="text-sm text-white px-8 font-medium">{orderData.location}</p>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-4">
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-widest mb-1">Payment Method</p>
                    <p className="text-sm text-white font-medium">Cash on Delivery (COD)</p>
                </div>
            </div>

            {error && (
                <p className="text-xs text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">{error}</p>
            )}

            <div className="pt-4 flex space-x-3">
                <button
                    onClick={onBack}
                    disabled={isConfirming}
                    className="flex items-center justify-center w-14 h-14 rounded-full border border-glass-border bg-glass/20 text-white transition-all hover:bg-glass/40 disabled:opacity-50"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={handleConfirm}
                    disabled={isConfirming}
                    className="btn-primary flex-1 py-4 text-lg font-bold disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                    {isConfirming ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            <span>Confirming...</span>
                        </>
                    ) : (
                        <span>Place Order (COD)</span>
                    )}
                </button>
            </div>
        </div>
    );
};
