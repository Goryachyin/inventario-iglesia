import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function ProductoRow({ producto, onDelete }) {
	return (
		<tr className="border-b border-slate-100 text-sm text-slate-700">
			<td className="px-4 py-3 font-medium text-slate-900">{producto.codigo}</td>
			<td className="px-4 py-3">{producto.nombre}</td>
			<td className="px-4 py-3">{producto.descripcion || "-"}</td>
			<td className="px-4 py-3">{producto.cantidad}</td>
			<td className="px-4 py-3">
				<div className="flex flex-wrap gap-2">
					<Link to={`/productos/editar/${producto.id}`}>
						<Button variant="secondary" className="px-3 py-1.5 text-xs">
							Editar
						</Button>
					</Link>
					<Button
						variant="danger"
						className="px-3 py-1.5 text-xs"
						onClick={() => onDelete(producto)}
					>
						Eliminar
					</Button>
				</div>
			</td>
		</tr>
	);
}
