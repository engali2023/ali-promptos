import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}','./components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink:'#0b0d10', panel:'#14171c', amber:'#f6a623', muted:'#9299a5' } } }, plugins: [] };
export default config;