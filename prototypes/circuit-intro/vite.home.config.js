import { defineConfig } from 'vite';

export default defineConfig({
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
        outDir: '../../assets',
        emptyOutDir: false,
        lib: {
            entry: 'mount-home.jsx',
            name: 'PortfolioCircuitIntro',
            formats: ['iife'],
            fileName: () => 'circuit-intro.js',
        },
    },
});
