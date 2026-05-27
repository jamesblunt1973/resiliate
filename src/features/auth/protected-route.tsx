import type { JSX } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './auth.hook';
import type { Role } from './auth.types';

export const ProtectedRoute = ({
	children,
	allowedRoles
}: {
	children: JSX.Element;
	allowedRoles?: Role[];
}): JSX.Element => {
	const { user } = useAuth();
	const location = useLocation();

	if (!user) {
		return <Navigate to="/login" replace state={{ redirectTo: location.pathname }} />;
	}

	if (allowedRoles?.length && user?.roles?.length) {
		const hasRole = user.roles.some(role => allowedRoles.includes(role));

		if (!hasRole) {
			return <Navigate to="/unauthorized" replace state={{ allowedRoles }} />;
		}
	}

	return children;
};
