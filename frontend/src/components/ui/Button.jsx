const baseClasses =
	"inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
	primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
	secondary: "bg-slate-700 text-white hover:bg-slate-800 focus:ring-slate-500",
	danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
	ghost: "bg-transparent text-slate-700 hover:bg-slate-100 focus:ring-slate-400",
};

export default function Button({
	type = "button",
	variant = "primary",
	className = "",
	children,
	...props
}) {
	const variantClass = variants[variant] || variants.primary;

	return (
		<button
			type={type}
			className={`${baseClasses} ${variantClass} ${className}`.trim()}
			{...props}
		>
			{children}
		</button>
	);
}
