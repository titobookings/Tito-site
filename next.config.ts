import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      { source: "/resources", destination: "/documentation", permanent: false },
      { source: "/resources/documentation", destination: "/documentation", permanent: false },
      { source: "/resources/documentation/:slug", destination: "/documentation/:slug", permanent: false },
      { source: "/resources/help-center", destination: "/help", permanent: false },
      { source: "/resources/case-studies", destination: "/case-studies", permanent: false },
      { source: "/resources/case-studies/:slug", destination: "/case-studies/:slug", permanent: false },
      { source: "/company", destination: "/about", permanent: false },
      { source: "/book-demo", destination: "/demo", permanent: false },
      { source: "/auth/login", destination: "/partner", permanent: false },
      { source: "/legal/privacy", destination: "/privacy-policy", permanent: false },
      { source: "/legal/terms", destination: "/terms", permanent: false },
      { source: "/platform/mobile-apps", destination: "/platform/mobile", permanent: false },
      { source: "/platform/bookings", destination: "/platform/features", permanent: false },
      { source: "/platform/payments", destination: "/platform/features", permanent: false },
      { source: "/platform/reports", destination: "/platform/analytics", permanent: false },
      { source: "/platform/customers", destination: "/platform/features", permanent: false },
      { source: "/platform/operators", destination: "/platform/features", permanent: false },
      { source: "/dashboard", destination: "/platform", permanent: false },
      { source: "/dashboard/:path*", destination: "/platform", permanent: false },
    ];
  },
  async headers() {
    const scriptSrc =
      process.env.NODE_ENV === "development"
        ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
        : "script-src 'self' 'unsafe-inline'";

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              `default-src 'self'; ${scriptSrc}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://formspree.io; form-action 'self' https://formspree.io; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`,
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "geolocation=(), microphone=(), camera=(), payment=()",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "https://www.titobookings.com",
          },
          { key: "Vary", value: "Origin" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
