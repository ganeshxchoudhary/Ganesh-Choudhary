/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#f97316",
                "primary-dark": "#ea580c",
                accent: "#3b82f6",
                secondary: "#6366f1",
            },
            fontFamily: {
                sans: ["Outfit", "system-ui", "-apple-system", "sans-serif"],
            },
        },
    },
    plugins: [],
}
