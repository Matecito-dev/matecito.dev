import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/opengraph-image",
        destination: "/social/matecito.png",
        permanent: true,
      },
      {
        source: "/landing-pages/opengraph-image",
        destination: "/social/landing-pages.png",
        permanent: true,
      },
      { source: "/productos", destination: "/proyectos", permanent: true },
      { source: "/commerce", destination: "/proyectos", permanent: true },
      { source: "/estudio", destination: "/studio", permanent: true },
      { source: "/docs", destination: "/", permanent: true },
      { source: "/docs/:path*", destination: "/", permanent: true },
      { source: "/dashboard", destination: "/", permanent: true },
      { source: "/dashboard/:path*", destination: "/", permanent: true },
      { source: "/login", destination: "/", permanent: true },
      { source: "/forgot-password", destination: "/", permanent: true },
      { source: "/reset-password", destination: "/", permanent: true },
      { source: "/verify-email", destination: "/", permanent: true },
      { source: "/servicios", destination: "/studio", permanent: true },
      { source: "/consultoria", destination: "/studio", permanent: true },
      { source: "/matecitodb", destination: "/", permanent: true },
      { source: "/apps", destination: "/proyectos", permanent: true },
      { source: "/web", destination: "/studio", permanent: true },
      { source: "/api/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
