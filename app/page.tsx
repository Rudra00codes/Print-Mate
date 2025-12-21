import Link from "next/link";
import {
    ChevronRight,
    Printer,
    Sparkles,
    Zap,
    ShieldCheck,
    Truck,
    Smartphone,
    CreditCard,
    Layers,
    CheckCircle2,
    Clock,
    MapPin
} from "lucide-react";

export default function Home() {
    return (
        <div className="relative flex flex-col items-center min-h-screen px-4 overflow-x-hidden dot-grid-bg scroll-smooth">
            {/* Dynamic Background Elements */}
            <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[130px] rounded-full -z-10 animate-pulse-slow" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/15 blur-[130px] rounded-full -z-10 animate-pulse-slow delay-1000" />

            {/* Hero Section */}
            <section className="flex flex-col items-center text-center space-y-8 max-w-4xl z-10 pt-32 pb-20 md:pt-48 md:pb-32">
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
                        href="#how-it-works"
                        className="inline-flex items-center justify-center rounded-full border border-glass-border bg-glass/20 backdrop-blur-glass px-10 py-4 text-xl font-bold text-white transition-all hover:bg-glass/40 hover:border-slate-500"
                    >
                        <Zap size={20} className="mr-2 text-primary" />
                        Explore Flow
                    </Link>
                </div>
            </section>

            {/* Abstract Floating UI Elements (Mobile Hidden) */}
            <div className="hidden lg:block absolute top-[15%] left-[5%] p-4 glass-card border-glass-border animate-float delay-700">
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

            <div className="hidden lg:block absolute top-[25%] right-[5%] p-4 glass-card border-glass-border animate-float">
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

            {/* Features Section - Bento Grid */}
            <section id="features" className="w-full max-w-6xl z-10 py-20">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Everything you need.</h2>
                    <p className="text-slate-400 max-w-lg mx-auto">High-tech infrastructure built to solve the campus printing chaos.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Card 1: Fast Upload */}
                    <div className="md:col-span-8 glass-card p-8 flex flex-col justify-between space-y-10 group">
                        <div className="space-y-4">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <Smartphone size={28} />
                            </div>
                            <h3 className="text-3xl font-bold text-white tracking-tight">Mobile First Upload</h3>
                            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                                Upload PDFs, DOCX, or Images directly from your phone. No logins needed for quick previews. Highly optimized for cellular data.
                            </p>
                        </div>
                        <div className="flex items-center space-x-2 text-primary font-bold">
                            <span>Experience Speed</span>
                            <ChevronRight size={20} />
                        </div>
                    </div>

                    {/* Card 2: Security */}
                    <div className="md:col-span-4 glass-card p-8 flex flex-col space-y-6 group">
                        <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:rotate-12 transition-transform">
                            <ShieldCheck size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white">Encrypted & Secure</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Your documents are encrypted at rest and automatically purged after delivery. Privacy is our top priority.
                        </p>
                    </div>

                    {/* Card 3: Hotspots */}
                    <div className="md:col-span-4 glass-card p-8 flex flex-col space-y-6 group">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:-translate-y-1 transition-transform">
                            <MapPin size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white">Campus Hotspots</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            We deliver to pre-defined hotspots like the Library, Cafeteria, and major Blocks. Never leave your study spot.
                        </p>
                    </div>

                    {/* Card 4: Delivery */}
                    <div className="md:col-span-8 glass-card p-8 flex flex-col justify-between space-y-10 group">
                        <div className="space-y-4">
                            <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:translate-x-2 transition-transform">
                                <Truck size={28} />
                            </div>
                            <h3 className="text-3xl font-bold text-white tracking-tight">Swift Delivery</h3>
                            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                                Our student fleet ensures your prints reach you in under 10 minutes. Real-time tracking and notifications included.
                            </p>
                        </div>
                        <div className="flex items-center space-x-2 text-secondary font-bold">
                            <span>Under 10 Mins Guaranteed</span>
                            <ChevronRight size={20} />
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="w-full max-w-5xl z-10 py-20 px-4">
                <div className="text-center space-y-4 mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight text-gradient">How it works.</h2>
                    <p className="text-slate-400 max-w-lg mx-auto">Get your prints in four simple steps.</p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[70px] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-glass-border to-transparent -z-10" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {[
                            { icon: Smartphone, title: "Upload", desc: "Choose your files directly from your device." },
                            { icon: Layers, title: "Configure", desc: "Select color, sides, and number of copies." },
                            { icon: MapPin, title: "Locate", desc: "Choose your nearest campus delivery hotspot." },
                            { icon: CreditCard, title: "Pay COD", desc: "Pay cash only when your prints reach your desk." },
                        ].map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center space-y-6">
                                <div className="w-16 h-16 rounded-full bg-glass border-2 border-primary flex items-center justify-center text-primary shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                                    <step.icon size={24} />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-bold text-white">{step.title}</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="w-full max-w-4xl z-10 py-20">
                <div className="glass-card p-10 md:p-16 border-primary/20 bg-primary/5 text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Simple, honest pricing.</h2>
                        <p className="text-slate-400">No hidden costs. Just the print rate and a small delivery convenience.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                        <div className="p-8 rounded-3xl bg-glass border border-glass-border space-y-6">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Black & White</p>
                            <div className="flex items-baseline justify-center">
                                <span className="text-5xl font-black text-white">₹4</span>
                                <span className="text-slate-500 ml-2">/ page</span>
                            </div>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center space-x-2 text-sm text-slate-400">
                                    <CheckCircle2 size={16} className="text-primary" />
                                    <span>Standard A4 Sheet</span>
                                </li>
                                <li className="flex items-center space-x-2 text-sm text-slate-400">
                                    <CheckCircle2 size={16} className="text-primary" />
                                    <span>Single or Double Sided</span>
                                </li>
                            </ul>
                        </div>

                        <div className="p-8 rounded-3xl bg-glass border border-primary/40 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 bg-primary text-black text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">Premium</div>
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Vibrant Color</p>
                            <div className="flex items-baseline justify-center">
                                <span className="text-5xl font-black text-white">₹10</span>
                                <span className="text-slate-500 ml-2">/ page</span>
                            </div>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-center space-x-2 text-sm text-slate-400">
                                    <CheckCircle2 size={16} className="text-secondary" />
                                    <span>High-Res Photo Quality</span>
                                </li>
                                <li className="flex items-center space-x-2 text-sm text-slate-400">
                                    <CheckCircle2 size={16} className="text-secondary" />
                                    <span>Premium Inkjet Finish</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="bg-glass-border/30 rounded-2xl p-6 flex items-center justify-center space-x-8 max-w-sm mx-auto">
                        <div className="flex items-center space-x-2 text-slate-400 text-xs">
                            <Clock size={16} className="text-primary" />
                            <span>Min. 5 Pages</span>
                        </div>
                        <div className="w-[1px] h-4 bg-glass-border" />
                        <div className="flex items-center space-x-2 text-slate-400 text-xs">
                            <Truck size={16} className="text-secondary" />
                            <span>Free Delivery</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full max-w-6xl z-10 py-32 text-center space-y-12">
                <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">Ready to print?</h2>
                <Link
                    href="/order"
                    className="inline-flex items-center justify-center bg-white text-black px-16 py-6 rounded-full text-2xl font-black transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                    Get Started Now
                    <ChevronRight className="ml-2 w-8 h-8" />
                </Link>
                <p className="text-slate-500 text-sm uppercase tracking-[0.3em]">Join 500+ Amity Students Today</p>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-6xl z-10 py-10 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-6 pb-24 md:pb-10">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-black">
                        <Printer size={16} strokeWidth={3} />
                    </div>
                    <span className="text-lg font-black text-white uppercase italic">Print<span className="text-primary">Mate</span></span>
                </div>

                <div className="flex items-center space-x-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                    <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                </div>

                <p className="text-[10px] text-slate-700 uppercase tracking-widest">© 2024 PrintMate Infrastructure</p>
            </footer>

            {/* Background Glows (Static positioned section specific blurs if needed) */}
            <div className="absolute top-[1200px] left-[-20%] w-[60%] h-[40%] bg-primary/5 blur-[150px] rounded-full -z-10" />
            <div className="absolute top-[2500px] right-[-20%] w-[60%] h-[40%] bg-secondary/5 blur-[150px] rounded-full -z-10" />
        </div>
    );
}
