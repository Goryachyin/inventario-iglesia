import { NavLink } from "react-router-dom";

const navItems = [
    {
        to: "/",
        label: "Dashboard",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 13h8V3H3v10zm0 8h8v-4H3v4zm10 0h8V11h-8v10zm0-18v4h8V3h-8z" />
            </svg>
        ),
    },
    {
        to: "/productos",
        label: "Productos",
        icon: (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 7h18M6 3h12l3 4H3l3-4zm-1 4h14v14H5V7z" />
            </svg>
        ),
    },
    // {
    //     to: "/productos/nuevo",
    //     label: "Nuevo producto",
    //     icon: (
    //         <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    //             <path d="M12 5v14m-7-7h14" />
    //         </svg>
    //     ),
    // },
];

export default function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {isOpen ? (
                <button
                    type="button"
                    className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
                    onClick={onClose}
                    aria-label="Cerrar menu"
                />
            ) : null}

            <aside
                className={`fixed left-0 top-0 z-40 h-full w-72 border-r border-slate-200/80 bg-white/95 p-3 transition-transform lg:sticky lg:top-[5.4rem] lg:z-10 lg:h-[calc(100dvh-6.3rem)] lg:rounded-2xl lg:border lg:bg-transparent lg:p-0 lg:shadow-none lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-lg shadow-slate-200/70">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Navegacion</p>
                        </div>
                        <button
                            type="button"
                            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 lg:hidden"
                            onClick={onClose}
                        >
                            <span className="sr-only">Cerrar</span>
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>

                    <nav className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                                        isActive
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "text-slate-700 hover:bg-white hover:text-slate-900"
                                    }`
                                }
                            >
                                <span className="grid h-7 w-7 place-items-center rounded-md bg-slate-200/80 text-current transition group-hover:bg-slate-200">
                                    {item.icon}
                                </span>
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </aside>
        </>
    );
}
