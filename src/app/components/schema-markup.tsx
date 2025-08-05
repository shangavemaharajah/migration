"use client";
export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Ravana Migration",
    "description": "Expert visa consultants for Germany, Canada, and United Kingdom student visas in Sri Lanka and Tamil Nadu",
    "url": "https://ravanamigration.com",
    "logo": "https://ravanamigration.com/logo.png",
    "image": "https://ravanamigration.com/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Colombo",
      "addressCountry": "Sri Lanka",
      "streetAddress": "No.10/30/1/1 Pamankada Lane, Wellawatta, Colombo 06"
    },
    "areaServed": ["Sri Lanka", "Tamil Nadu"],
    "telephone": "+94 11 234 5678",
    "email": "info@ravanamigration.com",
    "priceRange": "$$",
    "openingHours": "Mo-Fr 09:00-18:00",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Visa Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "German Student Visa",
            "description": "Complete assistance for German student visa applications including blocked account setup and university admissions"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Canada Student Visa",
            "description": "Canada study permit assistance with education loan support and PR pathway guidance"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "UK Student Visa",
            "description": "United Kingdom student visa assistance with university applications and post-study work visa support"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Education Loan Assistance",
            "description": "Help with securing education loans from Sri Lankan and Indian banks"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "University Admissions",
            "description": "Assistance with university applications and admissions process"
          }
        }
      ]
    },
    "serviceArea": {
      "@type": "Place",
      "name": "Service Area",
      "containsPlace": [
        {
          "@type": "City",
          "name": "Colombo",
          "addressCountry": "Sri Lanka"
        },
        {
          "@type": "City",
          "name": "Chennai",
          "addressCountry": "India"
        },
        {
          "@type": "City",
          "name": "Jaffna",
          "addressCountry": "Sri Lanka"
        },
        {
          "@type": "City",
          "name": "Kandy",
          "addressCountry": "Sri Lanka"
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "127"
    },
    "sameAs": [
      "https://www.facebook.com/ravanamigration",
      "https://www.instagram.com/ravanamigration",
      "https://www.linkedin.com/company/ravanamigration"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  );
}