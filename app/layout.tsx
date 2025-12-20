import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const sora = Sora({
    subsets: ["latin"],
    variable: "--font-sora",
});

const jetbrains = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
    title: "PrintMate | Campus Printing Service",
    description: "Fast, reliable, and convenient printing delivered to your campus location.",
};

import { BottomNav } from "@/components/layout/BottomNav";
import { Navbar } from "@/components/layout/Navbar";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={cn(
                    "min-h-screen bg-background font-sans antialiased pb-16 md:pb-0",
                    sora.variable,
                    jetbrains.variable
                )}
            >
                <AuthProvider>
                    <Navbar />
                    <main className="relative flex min-h-screen flex-col pt-20 md:pt-0">
                        {children}
                    </main>
                    <BottomNav />
                </AuthProvider>
            </body>
        </html>
    );
}
