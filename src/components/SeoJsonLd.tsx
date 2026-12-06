import React from "react";
import { ALL_PRODUCTS } from "@/utils/productData";
import { getSalePrice, isSaleActive } from "@/utils/saleConfig";

const SITE_URL = "https://tears.co.in";

export default function SeoJsonLd() {
  const sauces = ALL_PRODUCTS.filter((p) => p.category === "sauce");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TEARS Hot Sauce",
    alternateName: "TEARS",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.png`,
    email: "tearshxd@gmail.com",
    description:
      "TEARS crafts 100% natural, small-batch lacto-fermented artisanal hot sauces in India. Bold chilli heat balanced with real fruit, herbs, and clean ingredients.",
    sameAs: ["https://www.instagram.com/tearshotsauce"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TEARS Hot Sauce",
    url: SITE_URL,
    description:
      "Buy artisanal lacto-fermented hot sauce online in India. Small-batch natural chilli sauces crafted for bold flavor and clean heat.",
    inLanguage: "en-IN",
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TEARS Artisanal Hot Sauce Collection",
    description:
      "Small-batch lacto-fermented hot sauces crafted in India with fresh chillies and natural ingredients.",
    itemListElement: sauces.map((product, index) => {
      const effectivePrice = getSalePrice(product.price);
      return {
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/product/${product.slug}`,
        item: {
          "@type": "Product",
          name: `${product.name} — TEARS Hot Sauce`,
          description: product.description,
          image: `${SITE_URL}${product.image}`,
          sku: `TEARS-${product.id}`,
          brand: {
            "@type": "Brand",
            name: "TEARS Hot Sauce",
          },
          category: "Hot Sauce",
          offers: {
            "@type": "Offer",
            url: `${SITE_URL}/product/${product.slug}`,
            priceCurrency: "INR",
            price: effectivePrice,
            availability: product.available
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
            ...(isSaleActive()
              ? { priceValidUntil: "2027-01-05" }
              : {}),
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating || 4.8,
            reviewCount: 42,
          },
        },
      };
    }),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What makes TEARS Hot Sauce different from regular hot sauce?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "TEARS Hot Sauce is handcrafted in small batches using traditional lacto-fermentation and 100% natural, seasonal ingredients—with zero artificial preservatives, synthetic colors, or extracts—delivering complex flavor and clean heat.",
        },
      },
      {
        "@type": "Question",
        name: "Which TEARS hot sauce flavor should I try first?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For balanced everyday heat, try Green (100ml) with green chilli and kaffir lime, or M△M (100ml) with mango and chilli. For intense spice lovers, Wild (100ml) and Glitch (100ml) deliver bold, smoky, and tangy fire.",
        },
      },
      {
        "@type": "Question",
        name: "Can I buy TEARS Hot Sauce online across India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Order directly from tears.co.in with fast pan-India shipping and secure UPI checkout.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
