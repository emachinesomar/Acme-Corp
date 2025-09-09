import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind"; // Importar la integración oficial

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()] // Añadir la integración de Tailwind
  // Ya no se necesita la configuración manual de Vite para Tailwind
});
