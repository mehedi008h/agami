import Header from "@/components/layout/Header";

const DashboardLayout = ({ children }: LayoutProps<"/">) => {
    return (
        <div className="w-screen h-screen">
            {/* header  */}
            <Header />

            {/* pages  */}
            <div>{children}</div>
        </div>
    );
};

export default DashboardLayout;
