import { Link } from "react-router-dom";
import Modal from "../components/ui/Modal";
import Spinner from "../components/ui/Spinner";
import ProductoTable from "../components/productos/ProductoTable";
import Button from "../components/ui/Button";
import useProductos from "../hooks/useProductos";
import { useState } from "react";

export default function Productos() {
	const { productos, loading, error, removeProducto } = useProductos();
	const [selectedProducto, setSelectedProducto] = useState(null);
	const [deleting, setDeleting] = useState(false);

	const handleConfirmDelete = async () => {
		if (!selectedProducto) {
			return;
		}

		setDeleting(true);
		try {
			await removeProducto(selectedProducto.id);
			setSelectedProducto(null);
		} finally {
			setDeleting(false);
		}
	};

	return (
		<section className="space-y-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h1 className="text-2xl font-bold text-slate-900">Productos</h1>
					<p className="text-sm text-slate-600">Listado general de inventario.</p>
				</div>

				<Link to="/productos/nuevo">
					<Button>Nuevo producto</Button>
				</Link>
			</div>

			{loading ? <Spinner text="Cargando productos..." /> : null}
			{error ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

			{!loading ? (
				<ProductoTable
					productos={productos}
					onDelete={(producto) => setSelectedProducto(producto)}
				/>
			) : null}

			<Modal
				isOpen={Boolean(selectedProducto)}
				title="Confirmar eliminacion"
				onClose={() => setSelectedProducto(null)}
				onConfirm={handleConfirmDelete}
				confirmText="Eliminar"
				loading={deleting}
			>
				{selectedProducto
					? `Seguro que deseas eliminar el producto ${selectedProducto.nombre}?`
					: ""}
			</Modal>
		</section>
	);
}
