import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";

const AdminLayout = () => {
    return (
        <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#07070a] via-[#0d0d12] to-[#050508]">
            {/* Immersive Background Glowing Orbs */}
            <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-primary/15 rounded-full blur-[120px] pointer-events-none animate-mesh" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-accent/10 rounded-full blur-[150px] pointer-events-none animate-mesh animation-delay-2000" />
            
            <Navbar />
            <div className="relative z-10 mx-auto max-w-7xl pt-28 pb-16 px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-80px)]">
                <Outlet />
            </div>
        </main>
    )
}

export default AdminLayout;