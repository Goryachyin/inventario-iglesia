import { useCallback, useEffect, useState } from "react";
import {
	createProducto,
	deleteProducto,
	getProductoById,
	getProductos,
	updateProducto,
} from "../services/productoServices";

function mapErrorMessage(error, fallback) {
	return (
		error?.response?.data?.detail ||
		error?.response?.data?.message ||
		error?.message ||
		fallback
	);
}

export default function useProductos(autoFetch = true) {
	const [productos, setProductos] = useState([]);
	const [loading, setLoading] = useState(autoFetch);
	const [error, setError] = useState("");

	const fetchProductos = useCallback(async () => {
		setLoading(true);
		setError("");
		try {
			const response = await getProductos();
			setProductos(response.data || []);
			return response.data || [];
		} catch (fetchError) {
			const message = mapErrorMessage(fetchError, "No se pudieron cargar los productos");
			setError(message);
			throw fetchError;
		} finally {
			setLoading(false);
		}
	}, []);

	const fetchProductoById = useCallback(async (id) => {
		setError("");
		const response = await getProductoById(id);
		return response.data;
	}, []);

	const addProducto = useCallback(async (producto) => {
		setError("");
		const response = await createProducto(producto);
		setProductos((prev) => [...prev, response.data]);
		return response.data;
	}, []);

	const editProducto = useCallback(async (id, producto) => {
		setError("");
		const response = await updateProducto(id, producto);
		setProductos((prev) =>
			prev.map((item) => (item.id === response.data.id ? response.data : item))
		);
		return response.data;
	}, []);

	const removeProducto = useCallback(async (id) => {
		setError("");
		await deleteProducto(id);
		setProductos((prev) => prev.filter((item) => item.id !== id));
	}, []);

	useEffect(() => {
		if (!autoFetch) {
			return;
		}

		const timeoutId = setTimeout(() => {
			fetchProductos().catch((fetchError) => {
				setError(mapErrorMessage(fetchError, "No se pudieron cargar los productos"));
			});
		}, 0);

		return () => {
			clearTimeout(timeoutId);
		};
	}, [autoFetch, fetchProductos]);

	return {
		productos,
		loading,
		error,
		fetchProductos,
		fetchProductoById,
		addProducto,
		editProducto,
		removeProducto,
	};
}
