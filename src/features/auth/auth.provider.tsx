import { useEffect, useState } from 'react';
import { supabase } from '../../lib/database/client';
import { AuthContext } from './auth.context';
import { authService } from './auth.service';
import type { AuthParam, AuthSession, UserProfile } from './auth.types';

const AuthProvider = ({ children }: { children: React.ReactNode }): React.ReactNode => {
	const [session, setSession] = useState<AuthSession>(null);
	const [user, setUser] = useState<UserProfile | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
			setSession(session);
			setUser(session?.user ? authService.getUserProfile(session.user) : null);
			setLoading(false);
		});

		return (): void => sub.subscription.unsubscribe();
	}, []);

	return (
		<AuthContext.Provider
			value={{
				session,
				user,
				loading,
				signIn: (param: AuthParam) => authService.signInWithPassword(param),
				signOut: () => authService.signOut(),
				signUp: (param: AuthParam) => authService.signUp(param),
				resetPasswordForEmail: (email: string) => authService.resetPasswordForEmail(email)
			}}>
			{children}
		</AuthContext.Provider>
	);
};

export { AuthProvider };
