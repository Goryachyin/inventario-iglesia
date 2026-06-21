import { Link } from "react-router-dom";

export default function NotFound() {
	return (
		<section className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
			<img src="src/assets/not-found.png" alt="Not found" className="mx-auto mb-6 h-48 w-48 object-contain" />
			<p className="mt-2 text-sm text-slate-600">La pagina que buscas no existe.</p>
			<Link
				to="/"
				className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
			>
				Volver al dashboard
			</Link>
		</section>
	);
}
