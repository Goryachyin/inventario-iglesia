const sharedClasses =
	"w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function Input({
	label,
	id,
	error,
	as = "input",
	className = "",
	...props
}) {
	const Component = as;

	return (
		<div className="space-y-1">
			{label ? (
				<label htmlFor={id} className="block text-sm font-medium text-slate-700">
					{label}
				</label>
			) : null}

			<Component
				id={id}
				className={`${sharedClasses} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-100" : ""} ${className}`.trim()}
				{...props}
			/>

			{error ? <p className="text-sm text-red-600">{error}</p> : null}
		</div>
	);
}
