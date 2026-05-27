import * as ToastPrimitive from '@radix-ui/react-toast';
import { useCallback, useState } from 'react';
import { ToastContext } from './toast.context';
import type { Toast } from './toast.types';

export const ToastProvider = ({ children }: { children: React.ReactNode }): React.ReactNode => {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
		setToasts(prev => [
			...prev,
			{
				id: crypto.randomUUID(),
				duration: 5000,
				variant: 'default',
				...toast
			}
		]);
	}, []);

	const removeToast = (id: string): void => {
		setToasts(prev => prev.filter(t => t.id !== id));
	};

	return (
		<ToastContext.Provider value={{ showToast }}>
			<ToastPrimitive.Provider swipeDirection="right">
				{children}

				{toasts.map(toast => (
					<ToastPrimitive.Root
						key={toast.id}
						duration={toast.duration}
						onOpenChange={open => {
							if (!open) {
								setTimeout(() => {
									removeToast(toast.id);
								}, 150);
							}
						}}
						className={`toast toast--${toast.variant}`}>
						{toast.title && (
							<ToastPrimitive.Title className="toast-title">
								{toast.title}
							</ToastPrimitive.Title>
						)}
						{toast.description && (
							<ToastPrimitive.Description className="toast-description">
								{toast.description}
							</ToastPrimitive.Description>
						)}
						{toast.action && (
							<ToastPrimitive.Action
								altText={toast.action.label}
								className="toast-action"
								onClick={() => {
									toast.action!.onClick();
								}}>
								{toast.action.label}
							</ToastPrimitive.Action>
						)}
						{!toast.action && (
							<ToastPrimitive.Close className="toast-close" aria-label="Close">
								×
							</ToastPrimitive.Close>
						)}
					</ToastPrimitive.Root>
				))}

				<ToastPrimitive.Viewport className="toast-viewport" />
			</ToastPrimitive.Provider>
		</ToastContext.Provider>
	);
};
