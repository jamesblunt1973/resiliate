export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info';

export type ToastAction = {
	label: string;
	onClick: () => void;
};

export type Toast = {
	id: string;
	title?: string;
	description?: string;
	variant?: ToastVariant;
	duration?: number;
	action?: ToastAction;
};

export type ToastContextValue = {
	showToast: (toast: Omit<Toast, 'id'>) => void;
};
