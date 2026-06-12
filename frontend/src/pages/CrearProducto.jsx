import { useNavigate } from "react-router-dom";
import ProductoForm from "../components/productos/ProductoForm";
import useProductos from "../hooks/useProductos";
import { useState } from "react";
import Modal from "../components/ui/Modal";

export default function CrearProducto() {
	const navigate = useNavigate();
	const { addProducto } = useProductos(false);
	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const formId = "crear-producto-form";

	const handleCreate = async (payload) => {
		setSaving(true);
		setError("");
		try {
			await addProducto(payload);
			navigate("/productos");
		} catch (createError) {
			setError(createError?.response?.data?.detail || "No se pudo crear el producto");
		} finally {
			setSaving(false);
		}
	};

	return (
		<Modal
			isOpen
			title="Crear producto"
			onClose={() => navigate("/productos")}
			confirmText="Confirmar"
			cancelText="Cancelar"
			confirmVariant="primary"
			loading={saving}
			badgeText="Nuevo registro"
			maxWidthClass="max-w-3xl"
			confirmButtonProps={{ type: "submit", form: formId }}
		>
			<p className="mb-4 text-sm text-slate-600">Registra un nuevo elemento de inventario.</p>
			{error ? <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
			<ProductoForm
				formId={formId}
				onSubmit={handleCreate}
				loading={saving}
				showSubmitButton={false}
				className="border-none p-0 shadow-none"
			/>
		</Modal>
	);
}
