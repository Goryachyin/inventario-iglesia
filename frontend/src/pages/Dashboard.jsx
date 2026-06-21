import { Link } from "react-router-dom";

const cards = [
	{
		title: "Inventario de Productos",
		description: "Consulta y administra el inventario actual.",
		to: "/productos",
	},
	{
		title: "Registrar Producto",
		description: "Agrega un nuevo producto al inventario.",
		to: "/productos/nuevo",
	},
];

export default function Dashboard() {
	return (
		<section className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
				<p className="mt-1 text-sm text-slate-600">
					Panel principal de gestion del inventario.
				</p>
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				{cards.map((card) => (
					<Link
						key={card.title}
						to={card.to}
						className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow"
					>
						<h2 className="text-lg font-semibold text-slate-900">{card.title}</h2>
						<p className="mt-2 text-sm text-slate-600">{card.description}</p>
					</Link>
				))}
			</div>
		</section>
	);
}
