"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthInput } from "@/components/ui/AuthInput";
import { account } from "@/lib/appwrite";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
import { ID } from "appwrite";

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const { checkUser } = useAuth();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            // 1. Create User
            await account.create(ID.unique(), email, password, name);

            // 2. Log In
            await account.createEmailPasswordSession(email, password);

            // 3. Update Global State & Redirect
            const user = await checkUser();
            router.replace(user?.labels?.includes("admin") ? "/admin" : "/");
        } catch (err: any) {
            setError(err.message || "Failed to create account. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="flex flex-col space-y-2">
                <h1 className="text-3xl font-bold text-white">Create <br /> your account</h1>
            </div>

            <form onSubmit={handleSignup} className="flex flex-col space-y-8">
                <AuthInput
                    label="Your Name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <AuthInput
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <AuthInput
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="flex items-start space-x-3">
                    <input
                        type="checkbox"
                        id="terms"
                        required
                        className="mt-1 w-4 h-4 rounded border-glass-border bg-glass checked:bg-primary transition-all"
                    />
                    <label htmlFor="terms" className="text-[10px] text-slate-400 leading-tight">
                        By signing up you agree to the {" "}
                        <Link href="/terms" className="text-white hover:underline">terms of service</Link> and {" "}
                        <Link href="/privacy" className="text-white hover:underline">privacy policy</Link>
                    </label>
                </div>

                {error && <p className="text-xs text-destructive">{error}</p>}

                <div className="flex flex-col space-y-4 pt-4">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-white text-black font-bold py-4 rounded-full transition-all hover:bg-slate-200 disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                        {isLoading && <Loader2 className="animate-spin h-4 w-4" />}
                        <span>Sign Up</span>
                    </button>

                    <button
                        type="button"
                        className="w-full bg-glass border border-glass-border text-white font-medium py-4 rounded-full transition-all hover:bg-white/10 flex items-center justify-center space-x-3"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.597 1.325-1.326V1.326C24 .597 23.403 0 22.675 0z" />
                        </svg>
                        <span>Sign up with Facebook</span>
                    </button>
                </div>
            </form>

            <p className="text-center text-xs text-slate-500">
                Already have account?{" "}
                <Link href="/login" className="text-white font-bold hover:underline">
                    Log In
                </Link>
            </p>
        </>
    );
}
