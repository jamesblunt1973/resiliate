import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettierConfig from 'eslint-config-prettier';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default [
	{ ignores: ['dist', 'node_modules'] },
	{
		files: ['src/**/*.{ts,tsx,js,jsx}'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				project: ['./tsconfig.app.json'],
				tsconfigRootDir: import.meta.dirname,
				ecmaVersion: 2020,
				sourceType: 'module',
				ecmaFeatures: { jsx: true }
			},
			globals: globals.browser
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
			react: react,
			prettier: prettier
		},
		rules: {
			curly: 'error',
			'no-underscore-dangle': 'error',
			'no-console': 'warn',
			'no-empty-function': 'error',
			'spaced-comment': 'error',
			'padding-line-between-statements': [
				'error',
				{ blankLine: 'always', prev: ['block-like', 'multiline-block-like'], next: '*' }
			],
			'@typescript-eslint/member-ordering': 'error',
			'@typescript-eslint/no-inferrable-types': 'error',
			'@typescript-eslint/explicit-function-return-type': 'error',
			'@typescript-eslint/explicit-member-accessibility': 'error',
			'@typescript-eslint/unbound-method': ['error', { ignoreStatic: true }],

			// React rules
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',
			'react-refresh/only-export-components': ['error', { allowConstantExport: true }],
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'error',

			// Prettier
			...prettierConfig.rules,
			'prettier/prettier': 'warn'
		},
		settings: {
			react: { version: 'detect' }
		}
	}
];
