import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
export default defineConfig(({command}) => ({base:command === 'build' ? '/Project_site/' : '/',build:{target:'es2018'},plugins:[react(),tailwind()]}));
