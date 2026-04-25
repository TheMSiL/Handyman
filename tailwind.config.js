/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
	theme: {
		extend: {
			colors: {
				bg: '#E3E5DF',
				primary: '#2E3328',
				cement: '#6E745B',
				parchment: '#D5C7AF',
				akaroa: '#A89579',
			},
			fontSize: {
				'3xx': '30px',
			},
			borderRadius: {
				x: '20px',
			},
		},
	},
	plugins: [],
};
