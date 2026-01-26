import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,tsx}",
		"./src/components/**/*.{ts,tsx}",
		"./src/app/**/*.{ts,tsx}",
	],
	theme: {
		extend: {
			colors: {
				background: "var(--background)",
				foreground: "var(--foreground)",
				"foreground-border": "var(--foreground-border)",
				primary: "var(--primary)",
				muted: "var(--muted)",
				"muted-foreground": "var(--muted-foreground)",
				light: "var(--text)",
			},
			fontFamily: {
				barlow: "var(--font-barlow)",
			},
		},
	},
	plugins: [],
};
export default config;
