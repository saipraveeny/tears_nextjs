import React from "react";
import { ALL_PRODUCTS } from "@/utils/productData";
import { getSalePrice, isSaleActive } from "@/utils/saleConfig";
import ProductDetailClient from "@/components/ProductDetailClient";

const SITE_URL = "https://tears.co.in";

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const isSauce = product.category === "sauce";
  const title = isSauce
    ? `${product.name} Hot Sauce — Buy Artisanal Chilli Sauce Online`
    : `${product.name} — Official TEARS Hot Sauce Merch`;
  const description = `${product.description}. Handcrafted by TEARS Hot Sauce in India. Order online with fast pan-India delivery.`;
  const canonicalUrl = `${SITE_URL}/product/${product.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${product.name} | TEARS Hot Sauce`,
      description,
      images: product.image
        ? [
            {
              url: product.image,
              alt: `${product.name} - TEARS Hot Sauce`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | TEARS Hot Sauce`,
      description,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);

  const productSchema = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name:
          product.category === "sauce"
            ? `${product.name} — TEARS Hot Sauce`
            : `${product.name} — TEARS`,
        description: product.description,
        image: `${SITE_URL}${product.image}`,
        sku: `TEARS-${product.id}`,
        brand: {
          "@type": "Brand",
          name: "TEARS Hot Sauce",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/product/${product.slug}`,
          priceCurrency: "INR",
          price: getSalePrice(product.price),
          availability: product.available
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          ...(isSaleActive() ? { priceValidUntil: "2027-01-05" } : {}),
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: product.rating || 4.8,
          reviewCount: 42,
        },
      }
    : null;

  const breadcrumbSchema = product
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.category === "sauce" ? "Hot Sauces" : "Merchandise",
            item:
              product.category === "sauce"
                ? `${SITE_URL}/#products`
                : `${SITE_URL}/#merchandise`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${SITE_URL}/product/${product.slug}`,
          },
        ],
      }
    : null;

  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      <ProductDetailClient initialSlug={slug} />
    </>
  );
}
