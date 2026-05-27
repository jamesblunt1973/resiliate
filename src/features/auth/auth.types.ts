import type { AuthError, Session } from '@supabase/supabase-js';

export type AuthSession = Session | null;

export type AuthState = {
	loading: boolean;
	error?: AuthError;
	session: AuthSession;
	user: UserProfile | null;
};

export type AuthContextValue = AuthState & {
	resetPasswordForEmail: (email: string) => Promise<AuthResult>;
	signIn: (param: AuthParam) => Promise<AuthResult>;
	signOut: () => Promise<AuthError | null>;
	signUp: (param: AuthParam) => Promise<AuthResult>;
};

export type AuthParam = {
	email: string;
	password: string;
	name?: string;
};

export type AuthResult = {
	error?: AuthError;
	user?: UserProfile;
	session?: AuthSession;
};

export type UserProfile = {
	id: string;
	email?: string;
	name: string;
	roles: Role[];
	company?: {
		id: string;
		name: string;
	};
};

export const Roles = {
	Admin: 'admin',
	User: 'user',
	PlatformAdmin: 'platform_admin'
} as const;

export const RoleTitles: Record<Role, string> = {
	[Roles.Admin]: 'Admin',
	[Roles.User]: 'User',
	[Roles.PlatformAdmin]: 'Platform Admin'
};

export type Role = (typeof Roles)[keyof typeof Roles];
