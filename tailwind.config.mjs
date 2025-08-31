/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: {
					50: '#ecfdf5',
					100: '#d1fae5', 
					200: '#a7f3d0',
					300: '#6ee7b7',
					400: '#34d399',
					500: '#059669', // Main green
					600: '#047857',
					700: '#065f46',
					800: '#064e3b',
					900: '#022c22',
				},
				secondary: {
					50: '#fffbeb',
					100: '#fef3c7',
					200: '#fde68a',
					300: '#fcd34d',
					400: '#fbbf24',
					500: '#F59E0B', // Main gold
					600: '#d97706',
					700: '#b45309',
					800: '#92400e',
					900: '#78350f',
				},
				accent: {
					50: '#f0f9ff',
					100: '#e0f2fe',
					200: '#bae6fd',
					300: '#7dd3fc',
					400: '#38bdf8',
					500: '#0ea5e9',
					600: '#0284c7',
					700: '#0369a1',
					800: '#075985',
					900: '#0c4a6e',
				}
			},
			fontFamily: {
				arabic: ['Tajawal', 'system-ui', 'sans-serif'],
				sans: ['Inter', 'system-ui', 'sans-serif'],
			},
			spacing: {
				'18': '4.5rem',
				'88': '22rem',
			}
		},
	},
	plugins: [
		require('@tailwindcss/typography'),
	],
}