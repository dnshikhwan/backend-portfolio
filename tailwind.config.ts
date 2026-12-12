import type { Config } from 'tailwindcss';

export default {
	content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			fontFamily: { sans: ['Golos Text', 'system-ui', 'sans-serif'] },
			colors: {
				paper: 'var(--paper)',
				'paper-light': 'var(--paper-light)',
				ink: 'var(--ink)',
				'ink-soft': 'var(--ink-soft)',
				'line-red': 'var(--line-red)',
				'line-green': 'var(--line-green)',
				'line-blue': 'var(--line-blue)',
				'line-orange': 'var(--line-orange)',
				'line-red-ink': 'var(--line-red-ink)',
				'line-green-ink': 'var(--line-green-ink)',
			},
		},
	},
	plugins: [],
} satisfies Config;
