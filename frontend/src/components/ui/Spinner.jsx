export default function Spinner({ text = "Cargando..." }) {
	return (
		<div className="flex items-center gap-3 text-slate-600" role="status" aria-live="polite">
			<span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
			<span className="text-sm">{text}</span>
		</div>
	);
}
