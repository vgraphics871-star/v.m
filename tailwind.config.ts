import type { Config } from "tailwindcss";
// Brand colours taken from the official logo
export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: { colors: { brand: { red: "#BC0000", olive: "#858E00", ink: "#1A1A1A" } } } }, plugins: [] } satisfies Config;
