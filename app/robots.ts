import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/admin-panel",
          "/checkout",
          "/checkout/",
          "/profile",
          "/my-orders",
          "/orders",
        ],
      },
    ],
    sitemap: "https://tears.co.in/sitemap.xml",
    host: "https://tears.co.in",
  };
}
