export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 pb-10 dot-grid-bg">
            {/* Background Glows */}
            <div className="fixed top-[20%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[130px] rounded-full -z-10" />
            <div className="fixed bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 blur-[120px] rounded-full -z-10" />

            <div className="w-full max-w-sm flex flex-col space-y-12">
                {children}
            </div>
        </div>
    );
}
