import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Canonical host: www.avitus-materia.com -> avitus-materia.com (web-only, no DNS change).
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.avitus-materia.com' }],
        destination: 'https://avitus-materia.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
