import type { AuthError, User } from '@supabase/supabase-js';
import { supabase } from '../../lib/database/client';
import { type AuthParam, type AuthResult, type UserProfile } from './auth.types';

class AuthService {
	public async signInWithPassword(param: AuthParam): Promise<AuthResult> {
		const { data, error } = await supabase.auth.signInWithPassword({ ...param });

		if (error) {
			return {
				error
			};
		}

		return {
			session: data.session,
			user: this.getUserProfile(data.user)
		};
	}

	public async signUp(param: AuthParam): Promise<AuthResult> {
		const { data, error } = await supabase.auth.signUp({
			email: param.email,
			password: param.password,
			options: {
				data: {
					full_name: param.name,
					roles: [],
					company: null
				}
			}
		});

		if (error) {
			return {
				error
			};
		}

		return {
			session: data.session,
			user: data.user ? this.getUserProfile(data.user) : undefined
		};
	}

	public async signOut(): Promise<AuthError | null> {
		const { error } = await supabase.auth.signOut();

		return error;
	}

	public async resetPasswordForEmail(email: string): Promise<AuthResult> {
		const { error } = await supabase.auth.resetPasswordForEmail(email);

		if (error) {
			return {
				error
			};
		}

		return {};
	}

	public getUserProfile(user: User): UserProfile {
		return {
			id: user.id,
			email: user.email,
			name: user.user_metadata.full_name,
			roles: user.user_metadata.roles,
			company: user.user_metadata.company
		};
	}
}

export const authService = new AuthService();
