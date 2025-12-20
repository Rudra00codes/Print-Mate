import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 dot-grid-bg">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center space-y-6 max-w-3xl">
                <div className="inline-flex items-center rounded-full border border-glass-border bg-glass px-3 py-1 text-xs font-medium text-primary">
                    Launching soon at Amity University
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                    Print <span className="text-primary italic">Smart.</span> <br />
                    Delivered <span className="text-primary italic">Fast.</span>
                </h1>

                <p className="text-lg text-slate-400 max-w-xl">
                    The essential printing infrastructure for students. Upload your documents and get them delivered to your desk in minutes.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-6">
                    <Link href="/order" className="btn-primary text-lg text-center flex items-center justify-center">
                        Start Printing
                    </Link>
                    <Link href="/how-it-works" className="inline-flex items-center justify-center rounded-full border border-glass-border bg-transparent px-6 py-3 text-lg font-medium text-white transition-all hover:bg-glass">
                        How it works
                    </Link>
                </div>
            </section>

            {/* Feature Preview (Bento-ish) */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-24 w-full max-w-5xl">
                <div className="glass-card p-8 flex flex-col space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" x2="12" y1="3" y2="15" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold">Fast Upload</h3>
                    <p className="text-slate-400 text-sm">
                        Directly upload PDF, DOCX, or images from your phone. No logins required for quick previews.
                    </p>
                </div>

                <div className="glass-card p-8 flex flex-col space-y-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold">Campus Delivery</h3>
                    <p className="text-slate-400 text-sm">
                        Select your building or library hotspot. We deliver directly to you, so you don't miss a minute of class.
                    </p>
                </div>
            </section>

            {/* Background Glows (Nebula style) */}
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full -z-10" />
            <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full -z-10" />
        </div>
    );
}
