"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronRight, ChevronLeft, Check } from "lucide-react";
import { FileUpload } from "@/components/order/FileUpload";
import { PrintOptions } from "@/components/order/PrintOptions";
import { LocationSelector } from "@/components/order/LocationSelector";
import { OrderSummary } from "@/components/order/OrderSummary";

type Step = "UPLOAD" | "OPTIONS" | "LOCATION" | "SUMMARY";

const STEPS: Step[] = ["UPLOAD", "OPTIONS", "LOCATION", "SUMMARY"];

export default function OrderPage() {
    const [currentStep, setCurrentStep] = useState<Step>("UPLOAD");
    const [orderData, setOrderData] = useState({
        files: [] as any[],
        options: {
            printType: "B&W",
            copies: 1,
            sides: "Single",
            pages: 1,
        },
        location: "",
    });

    const nextStep = () => {
        const currentIndex = STEPS.indexOf(currentStep);
        if (currentIndex < STEPS.length - 1) {
            setCurrentStep(STEPS[currentIndex + 1]);
        }
    };

    const prevStep = () => {
        const currentIndex = STEPS.indexOf(currentStep);
        if (currentIndex > 0) {
            setCurrentStep(STEPS[currentIndex - 1]);
        }
    };

    const stepIndex = STEPS.indexOf(currentStep);

    return (
        <div className="flex flex-col min-h-screen px-4 py-8 space-y-8 max-w-lg mx-auto pb-32">
            {/* Progress Indicator */}
            <div className="flex items-center justify-between w-full px-2">
                {STEPS.map((step, idx) => (
                    <React.Fragment key={step}>
                        <div
                            className={cn(
                                "flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all",
                                idx <= stepIndex
                                    ? "border-primary bg-primary text-black"
                                    : "border-glass-border bg-glass text-slate-500"
                            )}
                        >
                            {idx < stepIndex ? <Check size={16} strokeWidth={3} /> : idx + 1}
                        </div>
                        {idx < STEPS.length - 1 && (
                            <div
                                className={cn(
                                    "flex-1 h-0.5 mx-2 transition-all",
                                    idx < stepIndex ? "bg-primary" : "bg-glass-border"
                                )}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1">
                {currentStep === "UPLOAD" && (
                    <FileUpload
                        onNext={(files) => {
                            const totalPages = files.reduce((acc, f) => acc + (f.pages || 0), 0);
                            setOrderData((prev) => ({
                                ...prev,
                                files,
                                options: { ...prev.options, pages: totalPages }
                            }));
                            nextStep();
                        }}
                    />
                )}
                {currentStep === "OPTIONS" && (
                    <PrintOptions
                        data={orderData.options}
                        onBack={prevStep}
                        onNext={(options: any) => {
                            setOrderData((prev) => ({ ...prev, options }));
                            nextStep();
                        }}
                    />
                )}
                {currentStep === "LOCATION" && (
                    <LocationSelector
                        location={orderData.location}
                        onBack={prevStep}
                        onNext={(location: string) => {
                            setOrderData((prev) => ({ ...prev, location }));
                            nextStep();
                        }}
                    />
                )}
                {currentStep === "SUMMARY" && (
                    <OrderSummary
                        orderData={orderData}
                        onBack={prevStep}
                    />
                )}
            </div>
        </div>
    );
}
