import React, { useEffect, useMemo, useState, type JSX } from 'react';
import { ThemeContext, type Appearance, type ThemeContextValue } from './theme.context';

const STORAGE_KEY = 'theme-mode';

/* --- helpers --- */
const getSystemAppearance = (): Appearance =>
	window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const ThemeProvider = ({ children }: { children: React.ReactNode }): JSX.Element => {
	const [mode, setModeState] = useState<Appearance>('inherit');
	const [systemAppearance, setSystemAppearance] = useState<Appearance>(getSystemAppearance);

	/* Load initial mode */
	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY) as Appearance | null;
		if (stored) {
			setModeState(stored);
		}
	}, []);

	/* Persist mode */
	useEffect(() => {
		if (mode === 'light' || mode === 'dark') {
			localStorage.setItem(STORAGE_KEY, mode);
		} else {
			localStorage.removeItem(STORAGE_KEY);
		}
	}, [mode]);

	/* Sync system theme changes */
	useEffect(() => {
		const media = window.matchMedia('(prefers-color-scheme: dark)');

		const handler = (): void => {
			setSystemAppearance(media.matches ? 'dark' : 'light');
		};

		media.addEventListener('change', handler);
		return (): void => media.removeEventListener('change', handler);
	}, []);

	/* Sync across tabs */
	useEffect(() => {
		const onStorage = (e: StorageEvent): void => {
			if (e.key !== STORAGE_KEY) return;

			window.setTimeout(() => {
				setModeState(e.newValue as Appearance);
			}, 100);
		};

		window.addEventListener('storage', onStorage);
		return (): void => window.removeEventListener('storage', onStorage);
	}, [mode]);

	/* Resolve actual Radix appearance */
	const appearance: Appearance = useMemo(() => {
		return !mode || mode === 'inherit' ? systemAppearance : mode;
	}, [mode, systemAppearance]);

	const setMode = (m: Appearance): void => setModeState(m);

	const toggle = (): void => {
		setModeState(prev => {
			if (prev === 'inherit') return 'light';
			if (prev === 'light') return 'dark';
			return 'inherit';
		});
	};

	return (
		<ThemeContext.Provider value={{ mode, appearance, setMode, toggle }}>
			{children}
		</ThemeContext.Provider>
	);
};

export { ThemeContext, ThemeProvider, type ThemeContextValue };
