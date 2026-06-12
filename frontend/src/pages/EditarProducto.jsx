import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductoForm from "../components/productos/ProductoForm";
import useProductos from "../hooks/useProductos";
import Modal from "../components/ui/Modal";

export default function EditarProducto() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { fetchProductoById, editProducto } = useProductos(false);

	const [initialValues, setInitialValues] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const formId = "editar-producto-form";

	useEffect(() => {
		const loadProducto = async () => {
			setLoading(true);
			setError("");
			try {
				const data = await fetchProductoById(id);
				setInitialValues(data);
			} catch {
				setError("No se pudo cargar el producto solicitado");
			} finally {
				setLoading(false);
			}
		};

		loadProducto();
	}, [id, fetchProductoById]);

	const handleUpdate = async (payload) => {
		setSaving(true);
		setError("");
		try {
			await editProducto(id, payload);
			navigate("/productos");
		} catch {
			setError("No se pudo actualizar el producto");
		} finally {
			setSaving(false);
		}
	};

	return (
		<Modal
			isOpen
			title="Editar producto"
			onClose={() => navigate("/productos")}
			confirmText="Confirmar"
			cancelText="Cancelar"
			confirmVariant="primary"
			loading={saving}
			badgeText="Actualizacion"
			maxWidthClass="max-w-3xl"
			confirmButtonProps={{ type: "submit", form: formId, disabled: saving || loading }}
		>
			<p className="mb-4 text-sm text-slate-600">Modifica los datos de un producto existente.</p>
			{error ? <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}

			{loading ? (
				<p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">Cargando producto...</p>
			) : null}

			{!loading && initialValues ? (
				<ProductoForm
					formId={formId}
					initialValues={initialValues}
					onSubmit={handleUpdate}
					loading={saving}
					showSubmitButton={false}
					className="border-none p-0 shadow-none"
				/>
			) : null}
		</Modal>
	);
}
