import { Outlet } from "react-router-dom";
import Header from "../components/Header";

const MainLayout = () => {
    return (
        <div className="min-h-dvh bg-base-100">
            <Header />
            <main className="container mx-auto p-4">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;