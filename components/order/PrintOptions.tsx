"use client";

import React, { useState } from "react";
import { ChevronLeft, Check, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrintOptionsProps {
    data: {
        printType: string;
        copies: number;
        sides: string;
        pages: number;
    };
    onBack: () => void;
    onNext: (options: any) => void;
}

export const PrintOptions: React.FC<PrintOptionsProps> = ({ data, onBack, onNext }) => {
    const [options, setOptions] = useState(data);

    const PRICE_BW = 4;
    const PRICE_COLOR = 10;
    const MIN_PAGES = 5;

    const calculateTotal = () => {
        const rate = options.printType === "B&W" ? PRICE_BW : PRICE_COLOR;
        const effectivePages = Math.max(options.pages, MIN_PAGES);
        return rate * effectivePages * options.copies;
    };

    return (
        <div className="flex flex-col space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">Print Options</h2>
                <p className="text-slate-400 text-sm">Configure how you want your documents printed.</p>
            </div>

            <div className="space-y-6">
                {/* Print Type Selection */}
                <div className="space-y-3">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Color Mode</p>
                    <div className="grid grid-cols-2 gap-4">
                        {["B&W", "Color"].map((type) => (
                            <button
                                key={type}
                                onClick={() => setOptions((prev) => ({ ...prev, printType: type }))}
                                className={cn(
                                    "relative p-4 rounded-xl border-2 transition-all text-left overflow-hidden",
                                    options.printType === type
                                        ? "border-primary bg-primary/5 text-white"
                                        : "border-glass-border bg-glass/20 text-slate-400 hover:border-slate-500"
                                )}
                            >
                                <span className="block font-bold">{type === "B&W" ? "Black & White" : "Full Color"}</span>
                                <span className="block text-xs text-slate-500 mt-1">₹{type === "B&W" ? PRICE_BW : PRICE_COLOR} / page</span>
                                {options.printType === type && (
                                    <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-black">
                                        <Check size={12} strokeWidth={4} />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sides Selection */}
                <div className="space-y-3">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Printing Sides</p>
                    <div className="flex space-x-2 bg-glass/20 p-1 rounded-lg border border-glass-border">
                        {["Single", "Double"].map((side) => (
                            <button
                                key={side}
                                onClick={() => setOptions((prev) => ({ ...prev, sides: side }))}
                                className={cn(
                                    "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                                    options.sides === side
                                        ? "bg-white text-black"
                                        : "text-slate-400 hover:text-white"
                                )}
                            >
                                {side} Sided
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pages Display */}
                <div className="flex items-center justify-between glass-card p-4 border-glass-border bg-white/5">
                    <div>
                        <p className="font-bold text-white uppercase text-[10px] tracking-widest mb-1 opacity-50">Detected Content</p>
                        <p className="text-sm font-medium text-white flex items-center">
                            <span className="text-primary mr-2 font-black italic">{options.pages}</span> Total Pages detected from files
                        </p>
                    </div>
                </div>

                {/* Copies Selection */}
                <div className="flex items-center justify-between glass-card p-4 border-glass-border">
                    <div>
                        <p className="font-bold text-white">Number of Copies</p>
                        <p className="text-xs text-slate-500">Standard A4 sheets</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setOptions((prev) => ({ ...prev, copies: Math.max(1, prev.copies - 1) }))}
                            className="w-8 h-8 rounded-full bg-glass-border flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
                        >
                            -
                        </button>
                        <span className="text-xl font-bold text-white w-6 text-center">{options.copies}</span>
                        <button
                            onClick={() => setOptions((prev) => ({ ...prev, copies: prev.copies + 1 }))}
                            className="w-8 h-8 rounded-full bg-glass-border flex items-center justify-center text-white hover:bg-slate-700 transition-colors"
                        >
                            +
                        </button>
                    </div>
                </div>

                {/* Minimum Order Info */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start space-x-3">
                    <Info size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-slate-400 leading-relaxed">
                        <span className="text-primary font-bold">Note:</span> Minimum checkout policy of 5 pages applies. Sub-5 page orders will be billed at the 5-page rate.
                    </p>
                </div>
            </div>

            <div className="pt-4 space-y-4">
                <div className="flex items-baseline justify-between">
                    <p className="text-slate-400">Total Estimate</p>
                    <p className="text-3xl font-bold text-white">₹{calculateTotal()}</p>
                </div>

                <div className="flex space-x-3">
                    <button
                        onClick={onBack}
                        className="flex items-center justify-center w-14 h-14 rounded-full border border-glass-border bg-glass/20 text-white transition-all hover:bg-glass/40"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => onNext(options)}
                        className="btn-primary flex-1 py-4 text-lg font-bold"
                    >
                        Continue to Delivery
                    </button>
                </div>
            </div>
        </div>
    );
};
