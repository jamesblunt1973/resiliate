import type { ThemeProps } from '@radix-ui/themes';
import { createContext } from 'react';

export type Appearance = ThemeProps['appearance'];

export type ThemeContextValue = {
	mode: Appearance;
	appearance: Appearance; // resolved (light | dark)
	setMode: (mode: Appearance) => void;
	toggle: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);
