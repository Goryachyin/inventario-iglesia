import { useCallback, useEffect, useState } from "react";

export default function useFetch(fetcher, immediate = true) {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(immediate);
	const [error, setError] = useState("");

	const execute = useCallback(async (...args) => {
		setLoading(true);
		setError("");
		try {
			const result = await fetcher(...args);
			setData(result);
			return result;
		} catch (fetchError) {
			setError(fetchError?.message || "Error al cargar datos");
			throw fetchError;
		} finally {
			setLoading(false);
		}
	}, [fetcher]);

	useEffect(() => {
		if (!immediate) {
			return;
		}

		const timeoutId = setTimeout(() => {
			execute().catch(() => {});
		}, 0);

		return () => {
			clearTimeout(timeoutId);
		};
	}, [immediate, execute]);

	return { data, loading, error, execute };
}
