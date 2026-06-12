import { useMemo, useState } from "react";
import Button from "../ui/Button";
import Input from "../ui/Input";

const defaultValues = {
	codigo: "",
	nombre: "",
	descripcion: "",
	cantidad: 0,
};

export default function ProductoForm({
	initialValues,
	onSubmit,
	loading = false,
	submitLabel = "Guardar",
	showSubmitButton = true,
	formId,
	className = "",
}) {
	const initialState = useMemo(
		() => ({ ...defaultValues, ...(initialValues || {}) }),
		[initialValues]
	);
	const [formData, setFormData] = useState(initialState);
	const [errors, setErrors] = useState({});

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormData((prev) => ({
			...prev,
			[name]: name === "cantidad" ? Number(value) : value,
		}));
	};

	const validate = () => {
		const nextErrors = {};

		if (!formData.codigo.trim()) {
			nextErrors.codigo = "El codigo es obligatorio";
		}
		if (!formData.nombre.trim()) {
			nextErrors.nombre = "El nombre es obligatorio";
		}
		if (Number.isNaN(formData.cantidad) || formData.cantidad < 0) {
			nextErrors.cantidad = "La cantidad debe ser un numero mayor o igual a 0";
		}

		setErrors(nextErrors);
		return Object.keys(nextErrors).length === 0;
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		if (!validate()) {
			return;
		}
		await onSubmit(formData);
	};

	return (
		<form
			id={formId}
			onSubmit={handleSubmit}
			className={`space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
		>
			<Input
				id="codigo"
				name="codigo"
				label="Codigo"
				value={formData.codigo}
				onChange={handleChange}
				error={errors.codigo}
				placeholder="PRD-001"
			/>

			<Input
				id="nombre"
				name="nombre"
				label="Nombre"
				value={formData.nombre}
				onChange={handleChange}
				error={errors.nombre}
				placeholder="Producto"
			/>

			<Input
				id="descripcion"
				name="descripcion"
				as="textarea"
				rows={4}
				label="Descripcion"
				value={formData.descripcion}
				onChange={handleChange}
				placeholder="Descripcion opcional"
			/>

			<Input
				id="cantidad"
				name="cantidad"
				type="number"
				min="0"
				label="Cantidad"
				value={formData.cantidad}
				onChange={handleChange}
				error={errors.cantidad}
			/>

			{showSubmitButton ? (
				<div className="flex justify-end">
					<Button type="submit" disabled={loading}>
						{loading ? "Guardando..." : submitLabel}
					</Button>
				</div>
			) : null}
		</form>
	);
}
