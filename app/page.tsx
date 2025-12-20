import Link from "next/link";
import { ChevronRight, Printer, Sparkles, Zap } from "lucide-react";

export default function Home() {
    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden dot-grid-bg">
            {/* Dynamic Background Elements */}
            <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[130px] rounded-full -z-10 animate-pulse-slow" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 blur-[130px] rounded-full -z-10 animate-pulse-slow delay-1000" />

            {/* Hero Content */}
            <section className="flex flex-col items-center text-center space-y-8 max-w-4xl z-10 py-20">
                <div className="inline-flex items-center rounded-full border border-glass-border bg-glass/40 backdrop-blur-glass px-4 py-1.5 text-xs font-semibold text-primary animate-float">
                    <Sparkles size={14} className="mr-2 text-primary" />
                    <span>Launching at Amity University</span>
                    <div className="ml-2 h-4 w-[1px] bg-glass-border mx-2" />
                    <span className="text-secondary">Beta Access</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight">
                    Print <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent italic">Smart.</span> <br />
                    Delivered <span className="bg-gradient-to-r from-secondary to-emerald-500 bg-clip-text text-transparent italic">Fast.</span>
                </h1>

                <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                    The high-tech printing infrastructure for modern campuses.
                    <span className="text-white"> Upload, pay COD, and get delivered </span> in minutes.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto pt-8">
                    <Link
                        href="/order"
                        className="group relative overflow-hidden bg-primary px-10 py-4 rounded-full text-black font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
                    >
                        <div className="relative z-10 flex items-center justify-center">
                            <span>Start Printing</span>
                            <ChevronRight className="ml-2 transition-transform group-hover:translate-x-1" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700 ease-in-out" />
                    </Link>

                    <Link
                        href="/how-it-works"
                        className="inline-flex items-center justify-center rounded-full border border-glass-border bg-glass/20 backdrop-blur-glass px-10 py-4 text-xl font-bold text-white transition-all hover:bg-glass/40 hover:border-slate-500"
                    >
                        <Zap size={20} className="mr-2 text-primary" />
                        Explore Flow
                    </Link>
                </div>
            </section>

            {/* Abstract Floating UI Elements (Mobile Hidden) */}
            <div className="hidden lg:block absolute top-[20%] left-[10%] p-4 glass-card border-glass-border animate-float delay-700">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                        <Printer size={16} />
                    </div>
                    <div className="space-y-1">
                        <div className="w-20 h-2 bg-glass-border rounded" />
                        <div className="w-12 h-1 bg-glass-border/50 rounded" />
                    </div>
                </div>
            </div>

            <div className="hidden lg:block absolute bottom-[30%] right-[10%] p-4 glass-card border-glass-border animate-float">
                <div className="flex items-center space-x-3 text-secondary">
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-secondary/30 flex items-center justify-center">
                        <Zap size={20} />
                    </div>
                    <div className="space-y-1 text-left">
                        <span className="block text-[10px] font-bold uppercase tracking-widest">Delivery Time</span>
                        <span className="block text-lg font-bold text-white">~ 8 Minutes</span>
                    </div>
                </div>
            </div>

            {/* Bottom Grid Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </div>
    );
}
