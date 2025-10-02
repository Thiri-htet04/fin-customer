// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     instrumentationHook: true,
//   },
// };

// export default nextConfig;


/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/fin-customer',
  experimental: {
    instrumentationHook: true,
  },
  async rewrites() {
    return [
      {
        source: '/app/stock/favicon.ico',
        destination: '/favicon.ico',
      },
    ];
  }
};

export default nextConfig;
