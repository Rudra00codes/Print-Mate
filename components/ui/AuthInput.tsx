"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    rightElement?: React.ReactNode;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
    ({ label, error, rightElement, className, ...props }, ref) => {
        return (
            <div className="flex flex-col space-y-2 w-full">
                <div className="relative group">
                    <input
                        ref={ref}
                        className={cn(
                            "peer w-full bg-transparent border-b border-glass-border py-2 text-white placeholder-transparent focus:outline-none focus:border-primary transition-colors",
                            className
                        )}
                        placeholder={label}
                        {...props}
                    />
                    <label
                        className={cn(
                            "absolute left-0 -top-3.5 text-slate-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-primary peer-focus:text-xs pointer-events-none"
                        )}
                    >
                        {label}
                    </label>
                    {rightElement && (
                        <div className="absolute right-0 top-2">
                            {rightElement}
                        </div>
                    )}
                </div>
                {error && <span className="text-[10px] text-destructive">{error}</span>}
            </div>
        );
    }
);

AuthInput.displayName = "AuthInput";
