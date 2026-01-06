import { Metadata } from "next";

const siteConfig = {
  name: "DataQuor",
  description:
    "DataQuor blends research-grade modeling with product design to deliver digital tools trusted by multinational teams.",
  url: "https://dataquor.com",
  ogImage: "https://dataquor.com/images/og-image.jpg",
  links: {
    twitter: "https://twitter.com/dataquor",
    linkedin: "https://linkedin.com/company/dataquor",
    github: "https://github.com/dataquor",
  },
};

export function constructMetadata({
  title = siteConfig.name,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  icons = "/favicon.ico",
  noIndex = false,
  canonical,
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  noIndex?: boolean;
  canonical?: string;
} = {}): Metadata {
  return {
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    keywords: [
      "AI",
      "Machine Learning",
      "Data Science",
      "MLOps",
      "Enterprise AI",
      "Data Platforms",
      "AI Product Design",
      "Digital Tools",
      "Operational AI",
      "Forecasting",
      "Data Visualization",
    ],
    authors: [{ name: "DataQuor" }],
    creator: "DataQuor",
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical || siteConfig.url,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@dataquor",
    },
    icons,
    metadataBase: new URL(siteConfig.url),
    ...(canonical && { alternates: { canonical } }),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

export { siteConfig };

