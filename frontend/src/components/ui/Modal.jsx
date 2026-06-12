import Button from "./Button";

export default function Modal({
	isOpen,
	title,
	children,
	onClose,
	onConfirm,
	confirmText = "Confirmar",
	cancelText = "Cancelar",
	confirmVariant = "danger",
	loading = false,
	badgeText = "Confirmacion",
	maxWidthClass = "max-w-md",
	confirmButtonProps,
}) {
	if (!isOpen) {
		return null;
	}

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
			onClick={onClose}
		>
			<div
				className={`w-full ${maxWidthClass} rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl`}
				onClick={(event) => event.stopPropagation()}
			>
				{badgeText ? (
					<div className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
						{badgeText}
					</div>
				) : null}
				<h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>

				<div className="mt-3 text-sm text-slate-600">{children}</div>

				<div className="mt-6 flex justify-end gap-3">
					<Button variant="ghost" onClick={onClose} disabled={loading}>
						{cancelText}
					</Button>
					<Button
						variant={confirmVariant}
						onClick={onConfirm}
						disabled={loading}
						{...confirmButtonProps}
					>
						{loading ? "Procesando..." : confirmText}
					</Button>
				</div>
			</div>
		</div>
	);
}
