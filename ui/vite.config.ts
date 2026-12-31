import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { brand } from "./brand.ts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), brand("Stranger")],
});
