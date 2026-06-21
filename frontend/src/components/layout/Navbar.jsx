import { Link } from "react-router-dom";
import {
	//icono hamburguesa
	Menu,
	PanelRight,
} from "lucide-react";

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
						<Menu size={18} strokeWidth={2} />
					</button>

					<Link to="/" className="flex items-center gap-3">
						<PanelRight size={18} strokeWidth={2} />
						<span>
							<span className="block text-sm font-semibold uppercase tracking-wide text-slate-500">
								Panel
							</span>
							<span className="block text-base font-bold text-slate-900">Inventario Iglesia</span>
						</span>
					</Link>
				</div>

			</div>
		</header>
	);
}
