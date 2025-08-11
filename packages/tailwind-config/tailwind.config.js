// packages/tailwind-config/tailwind.config.js
import { Config } from 'tailwindcss';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "../../apps/**/*.{js,ts,jsx,tsx}",
    "../../packages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};