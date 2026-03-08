// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(),tailwindcss(), console.log('ENV:', process.env.VITE_USER_REGISTER_API)],
  
// })


import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // console.log('ENV 👉', env.VITE_USER_REGISTER_API)

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
  }
})
