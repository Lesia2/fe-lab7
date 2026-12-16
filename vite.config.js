import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    base: "./",
    build: {
        outDir: "docs" // зібраний сайт кладеться в docs/ - звідти його показує GitHub Pages
    }
});
