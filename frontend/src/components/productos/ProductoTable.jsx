import ProductoRow from "./ProductoRow";

export default function ProductoTable({ productos, onDelete }) {
	if (!productos.length) {
		return (
			<div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
				No hay productos registrados.
			</div>
		);
	}

	return (
		<div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
			<div className="overflow-x-auto">
				<table className="min-w-full">
					<thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
						<tr>
							<th className="px-4 py-3">Codigo</th>
							<th className="px-4 py-3">Nombre</th>
							<th className="px-4 py-3">Descripcion</th>
							<th className="px-4 py-3">Cantidad</th>
							<th className="px-4 py-3">Acciones</th>
						</tr>
					</thead>
					<tbody>
						{productos.map((producto) => (
							<ProductoRow key={producto.id} producto={producto} onDelete={onDelete} />
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
