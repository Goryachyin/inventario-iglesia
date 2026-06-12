import { Outlet, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

import Dashboard from "../pages/Dashboard";
import Productos from "../pages/Productos";
import CrearProducto from "../pages/CrearProducto";
import EditarProducto from "../pages/EditarProducto";
import NotFound from "../pages/NotFound";

function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-dvh bg-gradient-to-b from-slate-100 to-slate-50">
            <Navbar onMenuClick={() => setSidebarOpen(true)} />
            <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-5 px-3 py-4 sm:px-4 lg:grid-cols-[18rem_1fr] lg:gap-7 lg:px-6 lg:py-6">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <main className="min-h-[calc(100dvh-10rem)] rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-sm sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
            <Footer />
        </div>
    );
}

export default function AppRouter() {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<Dashboard />} />

                <Route path="/productos" element={<Productos />} />

                <Route path="/productos/nuevo" element={<CrearProducto />} />

                <Route path="/productos/editar/:id" element={<EditarProducto />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}