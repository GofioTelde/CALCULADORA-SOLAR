/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Año en que se genera la web: el del copyright en el HTML hasta que el navegador pone el actual.
  env: { ANO_COMPILACION: String(new Date().getFullYear()) },
  swcMinify: true,
}

module.exports = nextConfig
