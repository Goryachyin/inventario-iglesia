import { Link } from "react-router-dom";

export default function Navbar({ onMenuClick }) {
	return (
		<header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur">
			<div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between px-3 sm:px-4 lg:px-6">
				<div className="flex items-center gap-3">
					<button
						type="button"
						className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
						onClick={onMenuClick}
					>
						<span className="sr-only">Abrir menu</span>
						<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M4 7h16M4 12h16M4 17h16" />
						</svg>
					</button>

					<Link to="/" className="flex items-center gap-3">
						<span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-900 text-xs font-bold text-white">
							II
						</span>
						<span>
							<span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">
								Panel
							</span>
							<span className="block text-base font-bold text-slate-900">Inventario Iglesia</span>
						</span>
					</Link>
				</div>

				<p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
					Gestion de productos
				</p>
			</div>
		</header>
	);
}
