import { Theme } from '@radix-ui/themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { JSX } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import { AuthProvider } from './features/auth/auth.provider';
import { Roles } from './features/auth/auth.types';
import { ProtectedRoute } from './features/auth/protected-route';
import { useTheme } from './features/theme/theme.hook';
import { ThemeProvider } from './features/theme/theme.provider';
import { ToastProvider } from './features/toast';
import About from './pages/About';
import Home from './pages/Home';
import ForgotPassword from './pages/auth/ForgotPassword';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Unauthorized from './pages/auth/Unauthorized';

const AppContent = (): JSX.Element => {
	const { appearance } = useTheme();

	return (
		<Theme appearance={appearance} accentColor="purple">
			<BrowserRouter>
				<AuthProvider>
					<ToastProvider>
						<Routes>
							<Route element={<MainLayout />}>
								<Route path="/" element={<Home />} />
								<Route path="/login" element={<Login />} />
								<Route path="/register" element={<Register />} />
								<Route path="/unauthorized" element={<Unauthorized />} />
								<Route path="/forgot-password" element={<ForgotPassword />} />

								<Route
									path="/about"
									element={
										<ProtectedRoute
											allowedRoles={[Roles.PlatformAdmin, Roles.Admin]}>
											<About />
										</ProtectedRoute>
									}
								/>
							</Route>
						</Routes>
					</ToastProvider>
				</AuthProvider>
			</BrowserRouter>
		</Theme>
	);
};

const queryClient = new QueryClient();

const App = (): JSX.Element => {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider>
				<AppContent />
			</ThemeProvider>
		</QueryClientProvider>
	);
};

export default App;
