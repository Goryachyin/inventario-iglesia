import { useMemo, useState } from "react";
import ProductoRow from "./ProductoRow";
import {
	ArrowUpAZ,
	ArrowDownAZ,
	ArrowUpDown,
} from "lucide-react";


export default function ProductoTable({ productos, onDelete }) {
	const [sortField, setSortField] = useState(null);
	const [sortDirection, setSortDirection] = useState("asc");

	const handleSort = (field) => {
		if (sortField === field) {
			setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
			return;
		}

		setSortField(field);
		setSortDirection("asc");
	};

	const productosOrdenados = useMemo(() => {
		const copia = [...productos];

		if (!sortField) return copia;

		copia.sort((a, b) => {
			let valorA = a[sortField];
			let valorB = b[sortField];

			// Comparación para texto
			if (typeof valorA === "string") {
				const resultado = valorA.localeCompare(valorB);

				return sortDirection === "asc"
					? resultado
					: -resultado;
			}

			// Comparación para números
			const resultado = valorA - valorB;

			return sortDirection === "asc"
				? resultado
				: -resultado;
		});

		return copia;
	}, [productos, sortField, sortDirection]);

	const renderSortIcon = (field) => {
	if (sortField !== field) {
		return <ArrowUpDown size={14} className="inline ml-1" />;
	}

	return sortDirection === "asc" ? (
		<ArrowUpAZ size={14} className="inline ml-1" />
	) : (
		<ArrowDownAZ size={14} className="inline ml-1" />
	);
};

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
							<th
								onClick={() => handleSort("codigo")}
								className="cursor-pointer px-4 py-3 transition hover:bg-slate-100"
							>
								<div className="flex items-center gap-1">
									<span>Código</span>
									{renderSortIcon("codigo")}
								</div>
							</th>

							<th
								onClick={() => handleSort("nombre")}
								className="cursor-pointer px-4 py-3 transition hover:bg-slate-100"
							>
								<div className="flex items-center gap-1">
									<span>Nombre</span>
									{renderSortIcon("nombre")}
								</div>
							</th>

							<th className="px-4 py-3">
								Descripción
							</th>

							<th
								onClick={() => handleSort("cantidad")}
								className="cursor-pointer px-4 py-3 transition hover:bg-slate-100"
							>
								<div className="flex items-center gap-1">
									<span>Cantidad</span>
									{renderSortIcon("cantidad")}
								</div>
							</th>

							<th className="px-4 py-3">
								Acciones
							</th>
						</tr>
					</thead>

					<tbody>
						{productosOrdenados.map((producto) => (
							<ProductoRow
								key={producto.id}
								producto={producto}
								onDelete={onDelete}
							/>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}