import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Obliga a Next.js a usar esta subcarpeta como raíz del build standalone
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
