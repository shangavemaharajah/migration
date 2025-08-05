

interface ServiceSchemaProps {
  serviceName: string;
  description: string;
  url: string;
}

export default function ServiceSchema({ serviceName, description, url }: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": description,
    "url": url,
    "provider": {
      "@type": "EducationalOrganization",
      "name": "Ravana Migration",
      "url": "https://ravanamigration.com"
    },
    "serviceType": "Educational Consulting",
    "areaServed": ["Sri Lanka", "Tamil Nadu"],
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": url,
      "serviceLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Colombo",
          "addressCountry": "Sri Lanka",
          "streetAddress": "No.10/30/1/1 Pamankada Lane, Wellawatta, Colombo 06"
        }
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  );
}
