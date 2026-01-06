/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://dataquor.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*", "/admin/*"],
      },
    ],
    additionalSitemaps: [],
  },
  exclude: ["/api/*", "/admin/*"],
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, path) => {
    // Custom priority for important pages
    const priorities: Record<string, number> = {
      "/": 1.0,
      "/case-studies": 0.9,
      "/contact": 0.8,
      "/blog": 0.8,
    };
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: priorities[path] || config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};

