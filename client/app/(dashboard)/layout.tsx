import Header from "@/components/layout/Header";

const DashboardLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div className="min-h-screen w-full bg-amber-50">
            {/* Header */}
            <Header />

            {/* Page Content */}
            <main className="mx-auto w-full max-w-[1600px] px-3 py-4 sm:px-5 sm:py-6 md:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
