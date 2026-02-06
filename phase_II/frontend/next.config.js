/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // output: "standalone", // Commented out for development

  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  },

  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
      config.optimization.minimize = false;
    }
    return config;
  },
};

module.exports = nextConfig;

 